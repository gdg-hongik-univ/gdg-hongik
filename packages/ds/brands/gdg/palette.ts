import { color } from '../../core/tokens/color'

/** 원시 색상 팔레트. 컴포넌트에서는 가급적 의미 토큰(color)을 사용. */
export const palette = {
  // Core colors — 브랜드 핵심 4색 (Google 계열). status 와는 별개 값·의미.
  core: {
    blue: {
      25: 'var(--color-core-blue-25)',
      50: 'var(--color-core-blue-50)',
      100: 'var(--color-core-blue-100)',
      500: 'var(--color-core-blue-500)',
    },
    green: {
      25: 'var(--color-core-green-25)',
      50: 'var(--color-core-green-50)',
      100: 'var(--color-core-green-100)',
      500: 'var(--color-core-green-500)',
    },
    yellow: {
      25: 'var(--color-core-yellow-25)',
      50: 'var(--color-core-yellow-50)',
      100: 'var(--color-core-yellow-100)',
      500: 'var(--color-core-yellow-500)',
    },
    red: {
      25: 'var(--color-core-red-25)',
      50: 'var(--color-core-red-50)',
      100: 'var(--color-core-red-100)',
      500: 'var(--color-core-red-500)',
    },
  },

  // Main Bluescale — Core Blue(500) 확장 스케일. 주 브랜드 컬러.
  blue: {
    100: 'var(--color-blue-100)',
    200: 'var(--color-blue-200)',
    300: 'var(--color-blue-300)',
    400: 'var(--color-blue-400)',
    500: 'var(--color-blue-500)',
    600: 'var(--color-blue-600)',
    700: 'var(--color-blue-700)',
  },

  // Grayscale
  gray: {
    50: 'var(--color-gray-50)',
    100: 'var(--color-gray-100)',
    200: 'var(--color-gray-200)',
    300: 'var(--color-gray-300)',
    400: 'var(--color-gray-400)',
    500: 'var(--color-gray-500)',
    600: 'var(--color-gray-600)',
    700: 'var(--color-gray-700)',
    800: 'var(--color-gray-800)',
    900: 'var(--color-gray-900)',
    950: 'var(--color-gray-950)',
  },

  white: 'var(--color-white)',
  black: 'var(--color-black)',

  status: color.status,
} as const
