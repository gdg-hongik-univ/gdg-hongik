import type { HTMLAttributes } from 'react'
import { cn } from '@gdg/design-system'
import FooterInfo from './FooterInfo'
import FooterNavigation from './FooterNavigation'

export type FooterProps = HTMLAttributes<HTMLElement>

const Footer = ({ className, ...props }: FooterProps) => {
  return (
    <footer className={cn('w-full bg-gray-50 pt-16 pb-18', className)} {...props}>
      <div
        className={cn(
          'mx-auto flex w-full items-start justify-between gap-10',
          'px-grid xs:flex-col s:flex-col xl:max-w-[1120px]',
        )}
      >
        <FooterInfo />
        <FooterNavigation />
      </div>
    </footer>
  )
}

export default Footer
