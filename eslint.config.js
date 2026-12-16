import baseConfig from '@gdg/config/eslint/base'
import { designSystemAppRules, reactRules } from '@gdg/config/eslint/react'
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
    rules: {
      'no-restricted-imports': [
        'error',
        {
          patterns: [
            {
              regex: '^@gdg/design-system(?:/|$)|(?:^|/)brands(?:/|$)',
              message: '디자인 시스템 core에서는 공통 모듈만 가져오세요.',
            },
          ],
        },
      ],
    },
  },
])
