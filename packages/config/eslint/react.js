import reactHooks from 'eslint-plugin-react-hooks'
import reactRefresh from 'eslint-plugin-react-refresh'
import globals from 'globals'
import { defineConfig } from 'eslint/config'
import { baseConfig } from './base.js'

export const reactRules = {
  extends: [reactHooks.configs.flat.recommended, reactRefresh.configs.vite],
  languageOptions: { globals: globals.browser },
}

export const reactConfig = defineConfig([
  ...baseConfig,
  {
    files: ['**/*.{ts,tsx}'],
    ...reactRules,
  },
])

export default reactConfig

const internalPath = /(^|\/)(packages\/ds|node_modules\/@gdg\/design-system)(\/|$)/
const message = '디자인 시스템은 @gdg/design-system 공개 경로에서 가져오세요.'

export const designSystemAppRules = {
  rules: {
    'no-restricted-imports': ['error', { patterns: [{ regex: internalPath.source, message }] }],
    'no-restricted-syntax': [
      'error',
      {
        selector: `ImportExpression[source.value=/${internalPath.source}/]`,
        message,
      },
      {
        selector: `ImportExpression > TemplateLiteral > TemplateElement[value.cooked=/${internalPath.source}/]`,
        message,
      },
    ],
  },
}
