import { globSync, readFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { getBrandCondition } from '../packages/ds/vite.ts'

for (const file of globSync('apps/*/package.json')) {
  const app = JSON.parse(readFileSync(file, 'utf8'))
  if (!app.dependencies?.['@gdg/design-system']) continue

  const tsconfig = join(dirname(file), 'tsconfig.app.json')
  const config = JSON.parse(readFileSync(tsconfig, 'utf8'))
  try {
    getBrandCondition(config.compilerOptions?.customConditions)
  } catch (error) {
    throw new Error(`${app.name} — ${error.message}`, { cause: error })
  }
}
