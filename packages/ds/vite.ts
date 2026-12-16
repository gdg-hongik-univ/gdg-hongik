import { fileURLToPath } from 'node:url'
import manifest from './package.json' with { type: 'json' }

const themes = manifest.exports['./theme.css']

export function designSystemResolve(
  defaultConditions: readonly string[],
  conditions: string[] = [],
) {
  const brand = conditions[0] as keyof typeof themes
  return {
    conditions: [...defaultConditions, ...conditions],
    alias: [
      {
        // Tailwind는 CSS를 해석할 때 Vite의 브랜드 조건을 사용하지 않는다.
        find: '@gdg/design-system/theme.css',
        replacement: fileURLToPath(new URL(themes[brand], import.meta.url)),
      },
    ],
  }
}
