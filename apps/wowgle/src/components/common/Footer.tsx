import type { HTMLAttributes } from 'react'
import { cn, Typography } from '@gdg/design-system'
import wowgleLogo from '../../assets/logo/Dark.svg'
import { CONTACT_EMAIL, FOOTER_LINK_GROUPS, KAKAO_CHANNEL_URL } from '../../constants/footerLinks'

const externalLinkProps = { target: '_blank', rel: 'noreferrer' } as const

const Separator = () => (
  <span aria-hidden="true" className="px-1.5">
    ·
  </span>
)

export type FooterProps = HTMLAttributes<HTMLElement>

const Footer = ({ className, ...props }: FooterProps) => {
  return (
    <footer className={cn('w-full bg-gray-50 pt-16 pb-18', className)} {...props}>
      <div
        className={cn(
          'mx-auto flex w-full items-start justify-between gap-10',
          'px-(--grid-xs-margin) s:px-(--grid-s-margin) m:px-(--grid-m-margin) l:px-(--grid-l-margin)',
          'xl:max-w-[1120px] xl:px-0',
          'xs:flex-col s:flex-col',
        )}
      >
        <div className="flex flex-col items-start gap-5">
          <div className="flex h-8.25 items-center">
            <img src={wowgleLogo} alt="wowgle" width={120} height={25} className="h-auto" />
          </div>

          <Typography as="p" variant="caption1.3" className="text-sub">
            GDG Hongik Univ. 멤버 활동 플랫폼
          </Typography>

          <Typography as="address" variant="caption2.3" className="text-gray-500 not-italic">
            <p>
              와우디벨로퍼스
              <Separator />
              대표자 박유빈
              <Separator />
              고유번호 311-82-77953
            </p>
            <p>서울특별시 동작구 상도로53길 8, 325동 606호</p>
            <p>
              와우디벨로퍼스 문의 <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
              <Separator />
              <a href={KAKAO_CHANNEL_URL} {...externalLinkProps}>
                GDG 문의 카카오톡 채널 ↗
              </a>
            </p>
          </Typography>

          <Typography as="p" variant="caption2.3" className="text-gray-500">
            © 2026 와우디벨로퍼스
          </Typography>
        </div>

        <nav
          aria-label="푸터"
          className="flex shrink-0 items-start gap-18 xl:grid xl:grid-cols-[116px_96px]"
        >
          {FOOTER_LINK_GROUPS.map(({ title, links }) => (
            <div key={title} className="flex flex-col items-start gap-3.5">
              <Typography as="h2" variant="caption1.2" className="text-gray-950">
                {title}
              </Typography>
              <ul className="flex flex-col items-start gap-3.5">
                {links.map(({ label, href, isExternal }) => (
                  <li key={label} className="flex">
                    <Typography variant="caption2.3" className="text-sub">
                      <a href={href} {...(isExternal ? externalLinkProps : {})}>
                        {isExternal ? `${label} ↗` : label}
                      </a>
                    </Typography>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </nav>
      </div>
    </footer>
  )
}

export default Footer
