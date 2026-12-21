import { sharedPalette } from '../../core/tokens/color'

/** WOW 원시 색상 팔레트. 컴포넌트에서는 가급적 의미 토큰(color)을 사용한다. */
export const palette = {
  core: {
    lime: {
      25: 'var(--color-core-lime-25)',
      50: 'var(--color-core-lime-50)',
      100: 'var(--color-core-lime-100)',
      500: 'var(--color-core-lime-500)',
    },
    blue: {
      25: 'var(--color-core-blue-25)',
      50: 'var(--color-core-blue-50)',
      100: 'var(--color-core-blue-100)',
      500: 'var(--color-core-blue-500)',
    },
    skyBlue: {
      25: 'var(--color-core-sky-blue-25)',
      50: 'var(--color-core-sky-blue-50)',
      100: 'var(--color-core-sky-blue-100)',
      500: 'var(--color-core-sky-blue-500)',
    },
  },

  blue: {
    25: 'var(--color-blue-25)',
    50: 'var(--color-blue-50)',
    100: 'var(--color-blue-100)',
    200: 'var(--color-blue-200)',
    300: 'var(--color-blue-300)',
    400: 'var(--color-blue-400)',
    500: 'var(--color-blue-500)',
    600: 'var(--color-blue-600)',
    700: 'var(--color-blue-700)',
    800: 'var(--color-blue-800)',
  },

  ...sharedPalette,
} as const
