import type { ReactNode } from 'react'
import { ChevronIcon, Typography } from '@gdg/design-system'
import { Link } from 'react-router-dom'
import { CONTENT_LAYOUT_CLASS } from '../../constants/layout'

export function ActivityDetailLayout({ children }: { children: ReactNode }) {
  return (
    <div
      className={`${CONTENT_LAYOUT_CLASS} flex flex-col gap-8 pt-22 pb-30 min-[600px]:gap-13 min-[600px]:pb-80 s:pt-26 min-[768px]:pt-38`}
    >
      <Link
        to="/"
        className="flex w-fit items-center py-1 text-gray-400 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-600"
      >
        <ChevronIcon direction="left" size="lg" aria-hidden="true" />
        <Typography variant="body1.2" className="max-[599px]:text-[14px]!">
          뒤로 가기
        </Typography>
      </Link>

      <div>
        <Typography
          as="h1"
          variant="display3.1"
          isEn
          className="mb-3 text-[24px]! leading-[1.5]! min-[600px]:mb-4 min-[600px]:text-[36px]! min-[600px]:leading-[1.4]! min-[1024px]:text-[44px]!"
        >
          Learn &amp; Build
        </Typography>
        {children}
      </div>
    </div>
  )
}
