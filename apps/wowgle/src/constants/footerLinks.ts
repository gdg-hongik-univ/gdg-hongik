import { ORGANIZATION_INFO } from './organization'
import { EXTERNAL_URLS } from './urls'

export const NEW_TAB_PROPS = { target: '_blank', rel: 'noreferrer' } as const

interface FooterLink {
  label: string
  href: string
  openInNewTab?: boolean
}

export const FOOTER_LINK_GROUPS: { title: string; links: FooterLink[] }[] = [
  {
    title: '사이트맵',
    links: [
      // TODO: 내 정보 페이지 구현 후 실제 경로로 변경
      { label: '내 정보', href: '/' },
      { label: 'GDG Hongik Univ.', href: EXTERNAL_URLS.gdgHomepage, openInNewTab: true },
      { label: ORGANIZATION_INFO.name, href: EXTERNAL_URLS.wowDevelopers, openInNewTab: true },
    ],
  },
  {
    title: '서비스 정책',
    links: [
      { label: '커뮤니티 가이드라인', href: EXTERNAL_URLS.communityGuidelines },
      { label: '이용약관', href: EXTERNAL_URLS.termsOfUse },
      { label: '개인정보처리방침', href: EXTERNAL_URLS.privacyPolicy },
    ],
  },
]
