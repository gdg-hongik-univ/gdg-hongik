import type { ComponentPropsWithRef, ReactElement } from 'react'
import { cn, Typography } from '@gdg/design-system'

type SmallButtonProps = ComponentPropsWithRef<'button'> &
  (
    | { variant?: 'mono' | 'login'; rightIcon?: never }
    | { variant: 'withIcon'; rightIcon: ReactElement }
  )

const variantStyles = {
  mono: 'px-[18px] py-[11px]',
  login: 'px-4 py-2.5',
  withIcon: 'gap-2.5 py-3 pr-5 pl-6',
}

export function SmallButton({
  variant = 'mono',
  rightIcon,
  type = 'button',
  className,
  children,
  ...props
}: SmallButtonProps) {
  return (
    <button
      {...props}
      type={type}
      className={cn(
        'inline-flex w-fit max-w-full cursor-pointer items-center justify-center rounded-full bg-gray-950 text-text-white disabled:cursor-not-allowed disabled:opacity-50',
        variantStyles[variant],
        className,
      )}
    >
      <Typography variant={variant === 'withIcon' ? 'body2.2' : 'caption1.2'} className="truncate">
        {children}
      </Typography>
      {rightIcon && (
        <span
          aria-hidden="true"
          className="flex size-5 shrink-0 items-center justify-center [&>svg]:size-full"
        >
          {rightIcon}
        </span>
      )}
    </button>
  )
}
