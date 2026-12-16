import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import test from 'node:test'
import { parse } from 'yaml'

test('adds the title label only when missing and keeps the previous type label', async () => {
  const workflow = parse(
    readFileSync(new URL('../.github/workflows/pr-title.yml', import.meta.url), 'utf8'),
  )
  const steps = workflow.jobs['pr-title'].steps
  const step = steps.find(({ name }) => name === 'Add PR type label')
  const AsyncFunction = Object.getPrototypeOf(async function () {}).constructor
  const label = new AsyncFunction('github', 'context', step.with.script)

  const repo = { owner: 'sample', repo: 'project' }
  const pull = { number: 30, title: '[CHORE] Update workflow', labels: [] }
  const context = { repo, payload: { pull_request: pull } }
  const requests = []
  const github = {
    rest: {
      issues: {
        addLabels: async (params) => {
          requests.push(params)
          pull.labels.push(...params.labels.map((name) => ({ name })))
        },
      },
    },
  }

  await label(github, context)
  await label(github, context)
  pull.title = '[FIX] Update workflow'
  await label(github, context)

  assert.deepEqual(requests, [
    { ...repo, issue_number: 30, labels: ['chore'] },
    { ...repo, issue_number: 30, labels: ['bug'] },
  ])
  assert.deepEqual(pull.labels, [{ name: 'chore' }, { name: 'bug' }])
})
