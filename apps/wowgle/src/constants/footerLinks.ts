import { GDG_HOMEPAGE_URL } from './communityLinks'

interface FooterLink {
  label: string
  href: string
  isExternal?: boolean
}

export const FOOTER_LINK_GROUPS: { title: string; links: FooterLink[] }[] = [
  {
    title: '사이트맵',
    links: [
      { label: '내 정보', href: '/my' },
      { label: 'GDG Hongik Univ.', href: GDG_HOMEPAGE_URL, isExternal: true },
      { label: '와우디벨로퍼스', href: 'https://wowdevelopers.or.kr', isExternal: true },
    ],
  },
  {
    title: '서비스 정책',
    links: [
      {
        label: '커뮤니티 가이드라인',
        href: 'https://docs.gdghongik.com/onboard-guide/community-guideline',
      },
      { label: '이용약관', href: 'https://docs.gdghongik.com/wowdevelopers/term-of-use' },
      {
        label: '개인정보처리방침',
        href: 'https://docs.gdghongik.com/wowdevelopers/privacy-policy',
      },
    ],
  },
]

export const CONTACT_EMAIL = 'eden@wowdevelopers.or.kr'
export const KAKAO_CHANNEL_URL = 'https://pf.kakao.com/_dWxmen'
