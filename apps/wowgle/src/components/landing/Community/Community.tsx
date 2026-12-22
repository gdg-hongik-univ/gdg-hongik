import { useEffect, useState, type CSSProperties, type MouseEvent } from 'react'
import { cn, Typography } from '@gdg/design-system'
import { COMMUNITY_LINKS } from '../../../constants/communityLinks'
import CommunityLink from './CommunityLink'

const LAUNCH_DURATION_MS = 620
const NAVIGATION_DELAY_MS = LAUNCH_DURATION_MS + 80

const Community = () => {
  const [pendingHref, setPendingHref] = useState<string | null>(null)

  useEffect(() => {
    if (!pendingHref) return
    const timer = window.setTimeout(() => {
      setPendingHref(null)
      window.location.assign(pendingHref)
    }, NAVIGATION_DELAY_MS)
    return () => window.clearTimeout(timer)
  }, [pendingHref])

  const handleClick = (event: MouseEvent<HTMLAnchorElement>, href: string) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) {
      return
    }
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    event.preventDefault()
    setPendingHref(href)
  }

  return (
    <section aria-labelledby="community-title" className="xl:bg-landing">
      <div
        className={cn(
          'mx-auto flex w-full flex-col gap-10 pt-15 pb-35 text-gray-950',
          'px-4 xl:max-w-(--grid-xl-container-width) xl:px-0',
        )}
      >
        <Typography
          as="h2"
          id="community-title"
          variant="display1.1"
          className="text-balance break-keep xl:text-[60px]! xl:leading-[1.35]! xl:tracking-[-0.04em]!"
        >
          GDG Hongik과 연결되는 곳
        </Typography>

        <ul
          className="divide-outline divide-y"
          style={{ '--launch-duration': `${LAUNCH_DURATION_MS}ms` } as CSSProperties}
        >
          {COMMUNITY_LINKS.map((link) => (
            <li key={link.href}>
              <CommunityLink
                link={link}
                isLaunching={pendingHref === link.href}
                onClick={(event) => handleClick(event, link.href)}
              />
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

export default Community
