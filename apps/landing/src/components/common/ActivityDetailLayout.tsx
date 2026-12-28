import type { ReactNode } from 'react'
import { ChevronIcon, Tabs, Typography } from '@gdg/design-system'
import { Link, useNavigate } from 'react-router-dom'
import { CONTENT_LAYOUT_CLASS } from '../../constants/layout'

const ACTIVITY_PAGES = {
  study: {
    label: '정규 스터디',
    tabClassName:
      'border-b-0 px-3 py-2 font-primary text-body2 whitespace-nowrap aria-selected:shadow-[inset_0_-2px_var(--color-black)] min-[600px]:px-4 min-[600px]:py-3.5 min-[600px]:text-subtitle4 min-[600px]:aria-selected:font-bold',
  },
  'project-track': {
    label: '프로젝트 트랙',
    tabClassName:
      'px-3 py-2 font-primary text-[14px] leading-[1.5] tracking-[-0.015em] whitespace-nowrap min-[600px]:px-4 min-[600px]:py-3.5 min-[600px]:text-[18px] min-[1024px]:text-[20px] aria-selected:font-bold',
  },
  part: {
    label: '파트',
    tabClassName:
      'px-3 py-2 font-primary text-body2 whitespace-nowrap min-[600px]:px-4 min-[600px]:py-3.5 min-[600px]:text-subtitle4 aria-selected:font-bold',
  },
}

interface ActivityDetailLayoutProps {
  activePage: keyof typeof ACTIVITY_PAGES
  contentClassName: string
  children: ReactNode
  floatingAction?: ReactNode
}

export function ActivityDetailLayout({
  activePage,
  contentClassName,
  children,
  floatingAction,
}: ActivityDetailLayoutProps) {
  const navigate = useNavigate()
  const isStudyPage = activePage === 'study'
  const { tabClassName } = ACTIVITY_PAGES[activePage]
  const tabList = (
    <Tabs.List
      aria-label="학습 활동 종류"
      className={isStudyPage ? 'min-w-0 flex-1 border-b-0' : undefined}
    >
      {Object.entries(ACTIVITY_PAGES).map(([value, { label }]) => (
        <Tabs.Trigger key={value} value={value} className={tabClassName}>
          {label}
        </Tabs.Trigger>
      ))}
    </Tabs.List>
  )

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
        <Tabs value={activePage} onValueChange={(value) => navigate(`/${value}`)}>
          {isStudyPage ? (
            <div className="flex items-center border-b-2 border-gray-100">{tabList}</div>
          ) : (
            tabList
          )}
          <Tabs.Content value={activePage} className={contentClassName}>
            {children}
          </Tabs.Content>
        </Tabs>
        {floatingAction}
      </div>
    </div>
  )
}
