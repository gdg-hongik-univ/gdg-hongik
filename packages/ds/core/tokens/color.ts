export const status = {
  // 기존 키는 기본 단계의 별칭을 유지한다.
  danger: 'var(--color-status-danger)',
  warning: 'var(--color-status-warning)',
  success: 'var(--color-status-success)',
  information: 'var(--color-status-information)',

  danger5: 'var(--color-status-danger-5)',
  danger10: 'var(--color-status-danger-10)',
  danger50: 'var(--color-status-danger-50)',
  warning5: 'var(--color-status-warning-5)',
  warning10: 'var(--color-status-warning-10)',
  warning30: 'var(--color-status-warning-30)',
  success5: 'var(--color-status-success-5)',
  success20: 'var(--color-status-success-20)',
  success50: 'var(--color-status-success-50)',
  information5: 'var(--color-status-information-5)',
  information20: 'var(--color-status-information-20)',
  information60: 'var(--color-status-information-60)',
} as const

export const sharedPalette = {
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
  status,
} as const

/** 용도별(의미) 컬러 토큰. default/disabled/hover/pressed 역할 색상. */
export const color = {
  // 기본 상태
  background: 'var(--color-background)',
  primary: 'var(--color-primary)',
  sub: 'var(--color-sub)',
  outline: 'var(--color-outline)',
  textBlack: 'var(--color-text-black)',
  textWhite: 'var(--color-text-white)',

  // 비활성(Disabled)
  disabled: {
    dark: 'var(--color-disabled-dark)',
    light: 'var(--color-disabled-light)',
    textBlue: 'var(--color-disabled-text-blue)',
    blue: 'var(--color-disabled-blue)',
  },

  // 호버(Hover)
  hover: {
    blue: 'var(--color-hover-blue)',
    mono: 'var(--color-hover-mono)',
    elevated: 'var(--color-hover-elevated)', // Elevated(Shadow)
  },

  // 눌림(Pressed)
  pressed: {
    blue: 'var(--color-pressed-blue)',
    blueBackground: 'var(--color-pressed-blue-background)',
    monoBackground: 'var(--color-pressed-mono-background)',
  },

  // 상태(Status) 알림 색상
  status,
} as const
