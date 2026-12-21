import { Typography } from '@gdg/design-system'
import wowgleLogo from '../../../assets/logo/Dark.svg'
import { NEW_TAB_PROPS } from '../../../constants/footerLinks'
import { ORGANIZATION_INFO } from '../../../constants/organization'
import { EXTERNAL_URLS } from '../../../constants/urls'

const { name, representativeName, registrationNumber, address, contactEmail } = ORGANIZATION_INFO

const Separator = () => (
  <span aria-hidden="true" className="px-1.5">
    ·
  </span>
)

const FooterInfo = () => (
  <div className="flex flex-col items-start gap-5">
    <div className="flex h-8.25 items-center">
      <img src={wowgleLogo} alt="wowgle" width={120} height={25} className="h-auto" />
    </div>

    <Typography as="p" variant="caption1.3" className="text-sub">
      GDG Hongik Univ. 멤버 활동 플랫폼
    </Typography>

    <Typography as="div" variant="caption2.3" className="text-gray-500">
      <p className="inline">{name}</p>
      <dl className="inline [&>*]:inline">
        <dt>
          <Separator />
          대표자
        </dt>{' '}
        <dd>{representativeName}</dd>
        <dt>
          <Separator />
          고유번호
        </dt>{' '}
        <dd>{registrationNumber}</dd>
      </dl>
      <address className="not-italic">
        <p>{address}</p>
        <p>
          {`${name} 문의 `}
          <a href={`mailto:${contactEmail}`}>{contactEmail}</a>
          <Separator />
          <a href={EXTERNAL_URLS.kakaoSupportChannel} {...NEW_TAB_PROPS}>
            GDG 문의 카카오톡 채널 ↗
          </a>
        </p>
      </address>
    </Typography>

    <Typography as="small" variant="caption2.3" className="text-gray-500">
      {`© 2026 ${name}`}
    </Typography>
  </div>
)

export default FooterInfo
