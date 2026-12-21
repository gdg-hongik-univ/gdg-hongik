import { useEffect, useState, type MouseEvent } from 'react'
import { cn, Typography } from '@gdg/design-system'
import arrowHead from '../../assets/landing/community/arrow-head.svg'
import arrowHeadWhite from '../../assets/landing/community/arrow-head-white.svg'
import { COMMUNITY_LINKS } from '../../constants/communityLinks'
import styles from './Community.module.css'

const NAVIGATION_DELAY_MS = 700

const ICON_CLASSES = {
  gdg: "bg-core-blue-25 bg-[url('./assets/landing/community/gdg-blue.svg')]",
  discord: "bg-[url('./assets/landing/community/discord.svg')]",
  instagram:
    "bg-[url('./assets/landing/community/instagram.svg'),linear-gradient(45deg,#feda75,#fa7e1e,#d62976,#962fbf,#4f5bd5)]",
  kakao: "bg-[url('./assets/landing/community/kakao.svg')]",
  youtube: "bg-[#ff0000] bg-[url('./assets/landing/community/youtube.svg')]",
  wowClass: "bg-background bg-[url('./assets/landing/community/gdg-logo.svg')]",
}

const CommunityArrow = ({ isLaunching }: { isLaunching: boolean }) => (
  <span
    aria-hidden="true"
    className={cn(
      styles.arrowButton,
      'grid size-12 shrink-0 place-items-center overflow-hidden rounded-full border',
      isLaunching
        ? 'border-transparent bg-hover-blue text-text-white'
        : [
            'border-outline bg-white',
            'group-hover:border-transparent group-hover:bg-primary group-hover:text-text-white',
            'group-focus-visible:border-transparent group-focus-visible:bg-primary group-focus-visible:text-text-white',
          ],
    )}
  >
    <span className={cn(styles.arrow, 'relative h-3.5 w-5.5 -rotate-45')}>
      <span
        className={cn(styles.shaft, 'absolute top-1.5 right-0.5 h-0.5 w-5 origin-right bg-current')}
      />
      <img
        alt=""
        src={arrowHead}
        className={cn(
          'absolute right-0 group-hover:hidden group-focus-visible:hidden',
          isLaunching && 'hidden',
        )}
      />
      <img
        alt=""
        src={arrowHeadWhite}
        className={cn(
          'absolute right-0 group-hover:block group-focus-visible:block',
          !isLaunching && 'hidden',
        )}
      />
    </span>
  </span>
)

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
          'px-(--grid-xs-margin) s:px-(--grid-s-margin) m:px-(--grid-m-margin) l:px-(--grid-l-margin)',
          'xl:max-w-(--grid-xl-container-width) xl:px-0',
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

        <ul className="divide-outline divide-y">
          {COMMUNITY_LINKS.map(({ icon, name, description, href }) => {
            const isHomepage = icon === 'gdg'
            return (
              <li key={icon}>
                <a
                  href={href}
                  data-launching={pendingHref === href || undefined}
                  className={cn(
                    styles.link,
                    'group flex items-center gap-4.5 px-2 py-6 focus-visible:outline-2 focus-visible:outline-primary',
                  )}
                  onClick={isHomepage ? undefined : (event) => handleClick(event, href)}
                >
                  <span
                    aria-hidden="true"
                    className={cn(
                      'size-13 shrink-0 rounded-[14px] bg-center bg-no-repeat',
                      ICON_CLASSES[icon],
                    )}
                  />
                  <span
                    className={cn(
                      'grid min-w-0 flex-1 items-center gap-x-6 gap-y-1 break-keep',
                      'm:grid-cols-[34%_1fr] l:grid-cols-[34%_1fr] xl:mr-1.5 xl:grid-cols-[370px_1fr]',
                    )}
                  >
                    <Typography variant="subtitle3.3">{name}</Typography>
                    <Typography variant="body2.3" className="text-sub">
                      {description}
                    </Typography>
                  </span>
                  {isHomepage ? (
                    <Typography
                      aria-hidden="true"
                      variant="body1.2"
                      className="flex size-12 shrink-0 items-center justify-center rounded-full bg-primary text-text-white"
                    >
                      ↗
                    </Typography>
                  ) : (
                    <CommunityArrow isLaunching={pendingHref === href} />
                  )}
                </a>
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}

export default Community
