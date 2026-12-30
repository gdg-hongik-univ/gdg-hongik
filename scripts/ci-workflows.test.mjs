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

test('pull requests run only the required QA job and both workflows share its steps', () => {
  const pr = parse(readConfig('workflows/pr-ci.yml'))
  const branch = parse(readConfig('workflows/ci.yml'))
  const ruleset = JSON.parse(readConfig('main-release-ruleset.json'))
  const required = ruleset.rules.find(({ type }) => type === 'required_status_checks')
  const qaName = 'QA & Build Verification'
  const qaAction = './.github/actions/verify-workspace'

  assert.deepEqual(pr.on, { pull_request: { branches: ['main', 'develop'] } })
  assert.deepEqual(
    Object.values(pr.jobs).map(({ name }) => name),
    [qaName],
  )
  assert.ok(required.parameters.required_status_checks.some(({ context }) => context === qaName))
  assert.ok(Object.values(branch.jobs).every(({ name }) => name !== qaName))
  assert.deepEqual(Object.keys(branch.on), ['push', 'workflow_dispatch'])

  assert.ok(pr.jobs['quality-assurance'].steps.some(({ uses }) => uses === qaAction))
  assert.ok(branch.jobs['quality-assurance'].steps.some(({ uses }) => uses === qaAction))
  for (const id of ['sync', 'prepare-version', 'tag-packages']) {
    assert.equal(branch.jobs[id].needs, 'quality-assurance')
  }
})

test('bundle summaries compare file totals and distinguish new apps from unavailable baselines', () => {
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
    assert.match(unavailable, /Base build unavailable/)
  } finally {
    rmSync(fixture, { recursive: true, force: true })
  }
})
