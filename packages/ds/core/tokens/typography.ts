// 타이포그래피 토큰 (Figma 5.0 Renewal, 반응형 스케일). 사용법은 README 참고.

/** 폰트 패밀리. theme.css의 CSS 변수를 참조한다. */
export const fontFamily = {
  /** 한글·UI 전역 기본 서체 */
  primary: 'var(--font-primary)',
  /** 영문·타이틀 서체 */
  title: 'var(--font-title)',
  /** 코드 서체 */
  code: 'var(--font-code)',
} as const

/** 폰트 굵기. theme.css의 CSS 변수를 참조하며, typography와 조합해 쓴다. */
export const fontWeight = {
  bold: 'var(--font-weight-bold)',
  semibold: 'var(--font-weight-semibold)',
  medium: 'var(--font-weight-medium)',
} as const

/**
 * 크기·행간·자간은 theme.css의 CSS 변수를 참조하며, 크기는 화면 너비에 따라 자동 전환된다.
 * Small: XS, Medium: S·M, Large: L·XL. 자간은 일괄 -0.015em.
 * 굵기(fontWeight)는 포함하지 않는다 — fontWeight 토큰과 조합한다.
 */
export const sharedTypography = {
  display1: {
    fontSize: 'var(--text-display1)',
    lineHeight: 'var(--text-display1--line-height)',
    letterSpacing: 'var(--text-display1--letter-spacing)',
  },
  display2: {
    fontSize: 'var(--text-display2)',
    lineHeight: 'var(--text-display2--line-height)',
    letterSpacing: 'var(--text-display2--letter-spacing)',
  },
  display3: {
    fontSize: 'var(--text-display3)',
    lineHeight: 'var(--text-display3--line-height)',
    letterSpacing: 'var(--text-display3--letter-spacing)',
  },

  title1: {
    fontSize: 'var(--text-title1)',
    lineHeight: 'var(--text-title1--line-height)',
    letterSpacing: 'var(--text-title1--letter-spacing)',
  },
  title2: {
    fontSize: 'var(--text-title2)',
    lineHeight: 'var(--text-title2--line-height)',
    letterSpacing: 'var(--text-title2--letter-spacing)',
  },

  subtitle1: {
    fontSize: 'var(--text-subtitle1)',
    lineHeight: 'var(--text-subtitle1--line-height)',
    letterSpacing: 'var(--text-subtitle1--letter-spacing)',
  },
  subtitle2: {
    fontSize: 'var(--text-subtitle2)',
    lineHeight: 'var(--text-subtitle2--line-height)',
    letterSpacing: 'var(--text-subtitle2--letter-spacing)',
  },
  subtitle3: {
    fontSize: 'var(--text-subtitle3)',
    lineHeight: 'var(--text-subtitle3--line-height)',
    letterSpacing: 'var(--text-subtitle3--letter-spacing)',
  },
  subtitle4: {
    fontSize: 'var(--text-subtitle4)',
    lineHeight: 'var(--text-subtitle4--line-height)',
    letterSpacing: 'var(--text-subtitle4--letter-spacing)',
  },

  body1: {
    fontSize: 'var(--text-body1)',
    lineHeight: 'var(--text-body1--line-height)',
    letterSpacing: 'var(--text-body1--letter-spacing)',
  },
  body2: {
    fontSize: 'var(--text-body2)',
    lineHeight: 'var(--text-body2--line-height)',
    letterSpacing: 'var(--text-body2--letter-spacing)',
  },

  caption1: {
    fontSize: 'var(--text-caption1)',
    lineHeight: 'var(--text-caption1--line-height)',
    letterSpacing: 'var(--text-caption1--letter-spacing)',
  },
  caption2: {
    fontSize: 'var(--text-caption2)',
    lineHeight: 'var(--text-caption2--line-height)',
    letterSpacing: 'var(--text-caption2--letter-spacing)',
  },
} as const

// 인라인 스타일로 펼치는 스케일과 Typography에서 허용하는 굵기를 분리한다.
export type ScaleWeights = { 1: string; 2: string; 3?: string }

export const headingWeights = { 1: fontWeight.bold, 2: fontWeight.semibold } as const
const textWeights = { ...headingWeights, 3: fontWeight.medium } as const

export const sharedTypographyWeights = {
  display1: headingWeights,
  display2: headingWeights,
  display3: headingWeights,
  title1: headingWeights,
  title2: headingWeights,
  subtitle1: textWeights,
  subtitle2: textWeights,
  subtitle3: textWeights,
  subtitle4: textWeights,
  body1: textWeights,
  body2: textWeights,
  caption1: textWeights,
  caption2: textWeights,
} satisfies Record<keyof typeof sharedTypography, ScaleWeights>
