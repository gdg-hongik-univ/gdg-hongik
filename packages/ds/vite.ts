import { fileURLToPath } from 'node:url'
import manifest from './package.json' with { type: 'json' }

const themes = manifest.exports['./theme.css']

export function getBrandCondition(conditions: string[] = []) {
  const brands = conditions.filter((condition) => condition.startsWith('brand-'))
  const [brand] = brands
  if (
    brands.length !== 1 ||
    !Object.hasOwn(themes, brand) ||
    !Object.hasOwn(manifest.exports['.'], brand)
  ) {
    throw new Error(
      `tsconfig.app.json의 customConditions에 ${Object.keys(themes).join(', ')} 중 하나만 지정하세요.`,
    )
  }
  return brand as keyof typeof themes
}

export function designSystemResolve(
  defaultConditions: readonly string[],
  conditions: string[] = [],
) {
  const brand = getBrandCondition(conditions)
  return {
    conditions: [...defaultConditions, ...conditions],
    alias: [
      {
        // Tailwind는 CSS를 해석할 때 Vite의 브랜드 조건을 사용하지 않는다.
        find: '@gdg/design-system/theme.css',
        replacement: fileURLToPath(new URL(themes[brand], import.meta.url)),
      },
      {
        // 상대 경로로 내부 파일을 요청해도 패키지의 exports 검사를 거치게 한다.
        find: /^(?:\.\.?\/)+(?:packages\/ds|node_modules\/@gdg\/design-system)\/brands\//,
        replacement: '@gdg/design-system/brands/',
      },
    ],
  }
}
