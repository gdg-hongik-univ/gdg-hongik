import type { ComponentPropsWithRef } from 'react'
import { cn, Typography } from '@gdg/design-system'

interface SmallButtonProps extends ComponentPropsWithRef<'button'> {
  variant?: 'mono' | 'login'
}

export function SmallButton({
  variant = 'mono',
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
        variant === 'login' ? 'px-4 py-2.5' : 'px-[18px] py-[11px]',
        className,
      )}
    >
      <Typography variant="caption1.2" className="truncate">
        {children}
      </Typography>
    </button>
  )
}
