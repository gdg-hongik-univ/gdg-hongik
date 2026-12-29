import {
  headingWeights,
  sharedTypography,
  sharedTypographyWeights,
  type ScaleWeights,
} from '../../core/tokens/typography.ts'

export const typography = {
  ...sharedTypography,
  hero1: {
    fontSize: 'var(--text-hero1)',
    lineHeight: 'var(--text-hero1--line-height)',
    letterSpacing: 'var(--text-hero1--letter-spacing)',
  },
} as const

export const typographyWeights = {
  ...sharedTypographyWeights,
  hero1: headingWeights,
} satisfies Record<keyof typeof typography, ScaleWeights>
