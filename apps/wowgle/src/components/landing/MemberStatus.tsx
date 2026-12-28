import { Typography } from '@gdg/design-system'
import { MemberStatusBadge } from '../common/MemberStatusBadge'

const memberStatusData = {
  badgeLabel: '준회원',
  name: '홍와우',
  message: '와글에서 먼저 함께해요',
  description: '정회원 신청은 다음 모집 때 열려요',
}

const MemberStatus = () => {
  const { badgeLabel, name, message, description } = memberStatusData

  return (
    <section aria-label="회원 상태" className="mx-auto max-w-[1440px] p-4">
      <div className="bg-background flex min-h-20 items-center justify-between rounded-full px-10 py-4 shadow-[0_0_12px_#12121214]">
        <div className="flex items-center gap-5">
          <MemberStatusBadge label={badgeLabel} />
          <div className="flex items-center gap-3">
            <Typography as="p" variant="body1.3" className="text-gray-950">
              {name} 님, {message}
            </Typography>
            <Typography as="p" variant="caption1.3" className="text-gray-500">
              {description}
            </Typography>
          </div>
        </div>
      </div>
    </section>
  )
}

export default MemberStatus
