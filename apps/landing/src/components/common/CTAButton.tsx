import React, { forwardRef } from 'react'
import { Typography } from '@gdg/design-system'

export type CTAButtonProperty = 'main' | 'sub'
export type CTAButtonSize = 'auto' | 'sm' | 'md' | 'lg'

export interface CTAButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  property: CTAButtonProperty
  size?: CTAButtonSize
}

const PROPERTY_BASE_STYLES: Record<
  CTAButtonProperty,
  { border: string; inner: string; disabledBackground: string }
> = {
  main: {
    border:
      'bg-[conic-gradient(from_0deg,#CCDFFF_0%_20%,var(--color-blue-700)_25%_25%,#CCDFFF_30%_70%,var(--color-blue-700)_75%_75%,#CCDFFF_80%_100%)]',
    inner: 'bg-gradient-to-r from-blue-700/90 to-[#5897ff]/90 text-white',
    disabledBackground: 'bg-disabled-blue',
  },
  sub: {
    border:
      'bg-[conic-gradient(from_0deg,#E8F7FC_0%_20%,#C1D8FF_25%_25%,#E8F7FC_30%_70%,#C1D8FF_75%_75%,#E8F7FC_80%_100%)]',
    inner: 'text-blue-500 bg-white',
    disabledBackground: 'bg-disabled-light',
  },
}

const PROPERTY_SIZE_STYLES: Record<CTAButtonProperty, Record<CTAButtonSize, string>> = {
  main: {
    auto: 'px-[26.5px] py-[12.5px] s:px-[34.5px] s:py-[16.5px] m:px-[34.5px] m:py-[16.5px] l:px-[52.5px] l:py-[22.5px] xl:px-[52.5px] xl:py-[22.5px]',
    sm: 'px-[26.5px] py-[12.5px]',
    md: 'px-[34.5px] py-[16.5px]',
    lg: 'px-[52.5px] py-[22.5px]',
  },
  sub: {
    auto: 'px-[26.5px] py-[10.5px] l:px-[34.5px] l:py-[18.5px] xl:px-[34.5px] xl:py-[18.5px]',
    sm: 'px-[26.5px] py-[10.5px]', // s사이즈는 정의X, 오류 방지용 md로 대체
    md: 'px-[26.5px] py-[10.5px]',
    lg: 'px-[34.5px] py-[18.5px]',
  },
}

const PROPERTY_TYPOGRAPHY: Record<
  CTAButtonProperty,
  Record<
    CTAButtonSize,
    { variant: React.ComponentProps<typeof Typography>['variant']; className?: string }
  >
> = {
  main: {
    auto: {
      variant: 'subtitle4.1',
      className: 'xs:text-body2! s:text-body1! m:text-body1!',
    },
    sm: { variant: 'body2.1', className: 'min-[1024px]:text-caption1!' },
    md: { variant: 'body1.1' },
    lg: { variant: 'subtitle4.1' },
  },
  sub: {
    auto: { variant: 'caption1.1', className: 'min-[1024px]:text-body2!' },
    sm: { variant: 'caption1.1' },
    md: { variant: 'caption1.1' },
    lg: { variant: 'body2.1' },
  },
}

const CTAButton = forwardRef<HTMLButtonElement, CTAButtonProps>(
  (
    {
      property = 'main',
      size = 'auto',
      type = 'button',
      disabled = false,
      className = '',
      children,
      ...restProps
    },
    ref,
  ) => {
    const buttonBaseStyle =
      'inline-flex p-[1.5px] rounded-full transition-all select-none cursor-pointer disabled:cursor-not-allowed'

    const innerBaseStyle =
      'w-full h-full rounded-full inline-flex items-center justify-center gap-2.5'

    const { border, inner, disabledBackground } = PROPERTY_BASE_STYLES[property]
    const buttonStyle = disabled ? disabledBackground : border
    const innerStyle = disabled
      ? 'text-disabled-text-blue'
      : `${inner} [text-shadow:_0_0_12px_color-mix(in_srgb,var(--color-blue-600)_15%,transparent)]`
    const sizeStyle = PROPERTY_SIZE_STYLES[property][size]
    const { variant, className: typographyClassName = '' } = PROPERTY_TYPOGRAPHY[property][size]

    return (
      <button
        ref={ref}
        type={type}
        disabled={disabled}
        className={`font-primary ${buttonBaseStyle} ${buttonStyle} ${className}`}
        {...restProps}
      >
        <Typography
          as="span"
          variant={variant}
          className={`${innerBaseStyle} ${innerStyle} ${sizeStyle} ${typographyClassName}`}
        >
          {children}
        </Typography>
      </button>
    )
  },
)

CTAButton.displayName = 'CTAButton'

export default CTAButton
