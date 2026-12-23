import baseConfig from '@gdg/config/eslint/base'
import { designSystemAppRules, designSystemCoreRules, reactRules } from '@gdg/config/eslint/react'
import { defineConfig } from 'eslint/config'

export default defineConfig([
  ...baseConfig,
  {
    files: ['apps/{landing,wowgle}/**/*.{ts,tsx}', 'packages/ds/**/*.{ts,tsx}'],
    ...reactRules,
  },
  {
    files: ['apps/*/src/**/*.{ts,tsx}'],
    ...designSystemAppRules,
  },
  {
    files: ['packages/ds/core/**/*.{ts,tsx}'],
    ...designSystemCoreRules,
  },
])
