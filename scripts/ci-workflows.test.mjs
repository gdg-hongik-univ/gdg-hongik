import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import test from 'node:test'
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
