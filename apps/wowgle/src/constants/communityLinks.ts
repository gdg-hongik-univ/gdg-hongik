import { EXTERNAL_URLS } from './urls'

export const COMMUNITY_LINKS = [
  {
    icon: 'gdg',
    name: 'GDG 홈페이지',
    description: '활동 소식과 공지를 확인해요',
    href: EXTERNAL_URLS.gdgHomepage,
  },
  {
    icon: 'discord',
    name: 'Discord',
    description: '멤버들과 실시간으로 이야기해요',
    href: EXTERNAL_URLS.discordGuide,
  },
  {
    icon: 'instagram',
    name: 'Instagram',
    description: '활동 사진과 이야기를 구경해요',
    href: EXTERNAL_URLS.instagram,
  },
  {
    icon: 'kakao',
    name: '카카오톡 공지방',
    description: '놓치면 안 되는 공지 알림을 확인해요',
    href: EXTERNAL_URLS.kakaoNoticeRoom,
  },
  {
    icon: 'youtube',
    name: 'YouTube',
    description: '세미나와 행사를 다시 봐요',
    href: EXTERNAL_URLS.youtube,
  },
  {
    icon: 'wowClass',
    name: '와우클래스',
    description: '스터디 신청과 수강은 여기서 해요',
    href: EXTERNAL_URLS.wowClass,
  },
] as const
