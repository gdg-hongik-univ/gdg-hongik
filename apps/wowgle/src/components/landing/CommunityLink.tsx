import type { MouseEventHandler } from 'react'
import { cn, Typography } from '@gdg/design-system'
import arrowHead from '../../assets/landing/community/arrow-head.svg'
import type { COMMUNITY_LINKS } from '../../constants/communityLinks'
import styles from './Community.module.css'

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
      <span
        className="absolute right-0 h-3.5 w-2.5 bg-current mask-size-[100%_100%]"
        style={{ maskImage: `url("${arrowHead}")` }}
      />
    </span>
  </span>
)

interface CommunityLinkProps {
  link: (typeof COMMUNITY_LINKS)[number]
  isLaunching: boolean
  onClick: MouseEventHandler<HTMLAnchorElement>
}

const CommunityLink = ({ link, isLaunching, onClick }: CommunityLinkProps) => {
  const { icon, name, description, href, animated } = link

  return (
    <a
      href={href}
      data-launching={isLaunching || undefined}
      className={cn(
        styles.link,
        'group flex items-center gap-4.5 px-2 py-6 focus-visible:outline-2 focus-visible:outline-primary',
      )}
      onClick={animated ? onClick : undefined}
    >
      <span
        aria-hidden="true"
        className={cn('size-13 shrink-0 rounded-[14px] bg-center bg-no-repeat', ICON_CLASSES[icon])}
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
      {animated ? (
        <CommunityArrow isLaunching={isLaunching} />
      ) : (
        <Typography
          aria-hidden="true"
          variant="body1.2"
          className="flex size-12 shrink-0 items-center justify-center rounded-full bg-primary text-text-white"
        >
          ↗
        </Typography>
      )}
    </a>
  )
}

export default CommunityLink
