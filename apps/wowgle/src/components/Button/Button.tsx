import type { ComponentPropsWithRef } from 'react'
import { cn, Typography } from '@gdg/design-system'

interface ButtonProps extends ComponentPropsWithRef<'button'> {
  variant?: 'primary' | 'secondary'
}

export function Button({
  variant = 'primary',
  type = 'button',
  disabled,
  className,
  children,
  ...props
}: ButtonProps) {
  return (
    <button
      {...props}
      type={type}
      disabled={disabled}
      className={cn(
        'inline-flex h-[60px] w-full max-w-[480px] cursor-pointer items-center justify-center rounded-full px-4 disabled:cursor-not-allowed',
        disabled
          ? 'bg-[#d1e3ff] text-[#79acff]'
          : variant === 'secondary'
            ? 'border border-outline bg-background text-text-black'
            : 'bg-[linear-gradient(107.044deg,#327fff_-6.1526%,#005efa_92.294%)] text-text-white text-shadow-[0_0_4px_#0003]',
        className,
      )}
    >
      <Typography variant="body1.2" className="truncate">
        {children}
      </Typography>
    </button>
  )
}
