import type { CSSProperties, ElementType, HTMLAttributes } from 'react'
import { fontFamily, fontWeight, type ScaleWeights } from '../tokens/typography'

type Variant<Weights> = {
  [Scale in keyof Weights & string]: `${Scale}.${keyof Weights[Scale] & number}`
}[keyof Weights & string]

const englishWeights = { 1: fontWeight.semibold, 2: fontWeight.medium } as const

export type TypographyProps<Weights> = HTMLAttributes<HTMLElement> & {
  as?: ElementType
  isCode?: boolean
} & (
    | { isEn?: false; variant: Variant<Weights> }
    | { isEn?: boolean; variant: `${keyof Weights & string}.${keyof typeof englishWeights}` }
  )

export function createTypography<Scale extends string, Weights extends Record<Scale, ScaleWeights>>(
  scales: Record<Scale, CSSProperties>,
  weights: Weights,
) {
  return function Typography({
    variant,
    as: Component = 'span',
    isEn = false,
    isCode = false,
    style,
    children,
    ...rest
  }: TypographyProps<Weights>) {
    const [scale, weightKey] = variant.split('.') as [Scale, `${keyof ScaleWeights}`]
    const allowed: ScaleWeights = isEn ? englishWeights : weights[scale]
    const weight = allowed?.[weightKey]
    if (!scales[scale] || !weight) throw new Error(`지원하지 않는 Typography variant: ${variant}`)

    const family = isCode ? fontFamily.code : isEn ? fontFamily.title : fontFamily.primary

    return (
      <Component
        style={{
          ...scales[scale],
          fontWeight: weight,
          fontFamily: family,
          ...style,
        }}
        {...rest}
      >
        {children}
      </Component>
    )
  }
}
