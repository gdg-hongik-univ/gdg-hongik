import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import test from 'node:test'
import { fileURLToPath } from 'node:url'
import { gzipSync } from 'node:zlib'
import { parse } from 'yaml'

const readConfig = (path) => readFileSync(new URL(`../.github/${path}`, import.meta.url), 'utf8')

test('pull requests keep shared QA as the required check and isolate bundle commenting', () => {
  const pr = parse(readConfig('workflows/pr-ci.yml'))
  const branch = parse(readConfig('workflows/ci.yml'))
  const ruleset = JSON.parse(readConfig('main-release-ruleset.json'))
  const required = ruleset.rules.find(({ type }) => type === 'required_status_checks')
  const qaName = 'QA & Build Verification'
  const qaAction = './.github/actions/verify-workspace'
  const qa = pr.jobs['quality-assurance']
  const comment = pr.jobs['bundle-report-comment']

  assert.deepEqual(pr.on, { pull_request: { branches: ['main', 'develop'] } })
  assert.deepEqual(pr.permissions, { contents: 'read' })
  assert.equal(qa.name, qaName)
  assert.equal(qa.permissions, undefined)
  assert.ok(required.parameters.required_status_checks.some(({ context }) => context === qaName))
  assert.ok(
    required.parameters.required_status_checks.every(({ context }) => context !== comment.name),
  )
  assert.ok(Object.values(branch.jobs).every(({ name }) => name !== qaName))
  assert.deepEqual(Object.keys(branch.on), ['push', 'workflow_dispatch'])

  assert.ok(qa.steps.some(({ uses }) => uses === qaAction))
  assert.ok(branch.jobs['quality-assurance'].steps.some(({ uses }) => uses === qaAction))
  for (const id of ['sync', 'prepare-version', 'tag-packages']) {
    assert.equal(branch.jobs[id].needs, 'quality-assurance')
  }

  assert.equal(qa.outputs['bundle-report'], '${{ steps.bundle-report.outputs.markdown }}')
  assert.equal(comment.needs, 'quality-assurance')
  assert.equal(
    comment.if,
    "github.event.pull_request.head.repo.full_name == github.repository && needs.quality-assurance.outputs.bundle-report != ''",
  )
  assert.deepEqual(comment.permissions, { 'pull-requests': 'write' })
  assert.deepEqual(
    comment.steps.map(({ uses }) => uses),
    ['actions/github-script@v9'],
  )
  assert.equal(
    comment.steps[0].env.BUNDLE_REPORT,
    '${{ needs.quality-assurance.outputs.bundle-report }}',
  )
})

test('publishes one bundle comment, updates it on rerun, and skips old PR heads', async () => {
  const pr = parse(readConfig('workflows/pr-ci.yml'))
  const [step] = pr.jobs['bundle-report-comment'].steps
  const AsyncFunction = Object.getPrototypeOf(async function () {}).constructor
  const publish = new AsyncFunction('github', 'context', 'core', 'process', step.with.script)

  const repo = { owner: 'sample', repo: 'project' }
  const pull = { number: 30, head: { sha: 'current' }, base: { ref: 'develop' } }
  const context = {
    repo,
    payload: { pull_request: pull },
    serverUrl: 'https://github.com',
    runId: 42,
  }
  const marker = '<!-- gdg-bundle-report -->'
  const bot = { login: 'github-actions[bot]' }
  const comments = [
    { id: 1, user: bot, body: 'Another report' },
    { id: 2, user: { login: 'author' }, body: `${marker}\nUser comment` },
  ]
  const writes = []
  const listComments = () => {}
  const github = {
    paginate: async (method, params) => {
      assert.equal(method, listComments)
      assert.deepEqual(params, { ...repo, issue_number: 30, per_page: 100 })
      return comments
    },
    rest: {
      pulls: {
        get: async (params) => {
          assert.deepEqual(params, { ...repo, pull_number: 30 })
          return { data: { state: 'open', head: { sha: 'current' }, base: pull.base } }
        },
      },
      issues: {
        listComments,
        createComment: async (params) => {
          writes.push(params)
          comments.push({ id: 3, user: bot, body: params.body })
        },
        updateComment: async (params) => writes.push(params),
      },
    },
  }

  const report = '### Bundle sizes\n\n**Production build time**'
  const first = `${report} 2.000 s (\`pnpm build\`)`
  const second = `${report} 1.000 s (\`pnpm build\`)`
  const body = (markdown) =>
    `${marker}\n${markdown}\n\n[Pull Request CI](https://github.com/sample/project/actions/runs/42)`
  const run = (markdown) =>
    publish(github, context, { info() {} }, { env: { BUNDLE_REPORT: markdown } })
  await run(first)
  await run(second)
  pull.head.sha = 'previous'
  await run(first)

  assert.deepEqual(writes, [
    { ...repo, issue_number: 30, body: body(first) },
    { ...repo, comment_id: 3, body: body(second) },
  ])
})

test('bundle summaries compare file totals and JS chunks across available builds', () => {
  const fixture = mkdtempSync(join(tmpdir(), 'gdg-bundle-summary-'))
  const base = join(fixture, 'base')
  const pr = join(fixture, 'pr')
  const script = fileURLToPath(new URL('./report-bundle-size.mjs', import.meta.url))
  const assets = [
    { root: base, app: 'landing', files: { 'a.js': 1024, 'a.css': 2048 } },
    { root: pr, app: 'landing', files: { 'a.js': 1024, 'b.js': 1024, 'a.css': 1024 } },
    { root: pr, app: 'wowgle', files: { 'a.js': 1024, 'a.css': 1024 } },
  ]

  try {
    for (const { root, app, files } of assets) {
      const appDir = join(root, 'apps', app)
      const dist = join(appDir, 'dist', 'assets')
      mkdirSync(dist, { recursive: true })
      writeFileSync(join(appDir, 'package.json'), '{}')
      writeFileSync(join(dist, 'ignored.js.map'), Buffer.alloc(4096))
      for (const [name, bytes] of Object.entries(files)) {
        writeFileSync(join(dist, name), Buffer.alloc(bytes))
      }
    }

    const run = (baseDirectory) =>
      execFileSync(process.execPath, [script], {
        cwd: pr,
        env: { ...process.env, BUNDLE_BASE_DIR: baseDirectory },
        encoding: 'utf8',
      })
    const compressedKiB = (gzipSync(Buffer.alloc(1024)).length / 1024).toFixed(2)
    const summary = run(base)
    assert.ok(
      summary.includes(`| Landing | JS | 1.00 KiB | 2.00 KiB | +1.00 KiB | ${compressedKiB} KiB |`),
    )
    assert.match(summary, /\| Landing \| JS \|.*\| \+\d+\.\d+ KiB \|$/m)
    assert.match(
      summary,
      /\| Landing \| CSS \| 2\.00 KiB \| 1\.00 KiB \| -1\.00 KiB \|.*\| -\d+ B \|$/m,
    )
    assert.ok(
      summary.includes(
        `| WOWGLE | CSS | 0.00 KiB | 1.00 KiB | +1.00 KiB | 0.00 KiB | ${compressedKiB} KiB |`,
      ),
    )

    const unavailable = run('')
    assert.ok(
      unavailable.includes(`| WOWGLE | CSS | — | 1.00 KiB | — | — | ${compressedKiB} KiB | — |`),
    )
    assert.ok(unavailable.includes('| WOWGLE | — | 1.02 kB | — | — | 0 |'))
    assert.match(unavailable, /Base build unavailable/)

    const prLanding = join(pr, 'apps', 'landing')
    const baseAssets = join(base, 'apps', 'landing', 'dist', 'assets')
    const prAssets = join(prLanding, 'dist', 'assets')
    writeFileSync(join(baseAssets, 'a.js'), Buffer.alloc(600_000))
    writeFileSync(join(prAssets, 'a.js'), Buffer.alloc(500_000))
    writeFileSync(join(prAssets, 'b.js'), Buffer.alloc(100_000))
    writeFileSync(join(prAssets, 'a.css'), Buffer.alloc(700_000))
    mkdirSync(join(prLanding, 'public'))
    const publicScript = Buffer.alloc(800_000)
    writeFileSync(join(prLanding, 'public', 'copied.js'), publicScript)
    writeFileSync(join(prLanding, 'dist', 'copied.js'), publicScript)

    const split = run(base)
    assert.ok(split.includes('| Landing | 600.00 kB | 500.00 kB | -100.00 kB | 1 | 0 |'))
    assert.ok(split.includes('| WOWGLE | 0.00 kB | 1.02 kB | +1.02 kB | 0 | 0 |'))
  } finally {
    rmSync(fixture, { recursive: true, force: true })
  }
})
