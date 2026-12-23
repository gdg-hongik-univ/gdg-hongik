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

function designSystemImportRules(path, message) {
  return {
    rules: {
      'no-restricted-imports': ['error', { patterns: [{ regex: path.source, message }] }],
      'no-restricted-syntax': [
        'error',
        {
          selector: `ImportExpression[source.value=/${path.source}/]`,
          message,
        },
        {
          selector: `ImportExpression > TemplateLiteral > TemplateElement[value.cooked=/${path.source}/]`,
          message,
        },
      ],
    },
  }
}

export const designSystemAppRules = designSystemImportRules(
  /(^|\/)(packages\/ds|node_modules\/@gdg\/design-system)(\/|$)/,
  '디자인 시스템은 @gdg/design-system 공개 경로에서 가져오세요.',
)

export const designSystemCoreRules = designSystemImportRules(
  /^@gdg\/design-system(?:\/|$)|(?:^|\/)brands(?:\/|$)/,
  '디자인 시스템 core에서는 공통 모듈만 가져오세요.',
)
