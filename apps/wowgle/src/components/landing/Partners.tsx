import { cn, Typography } from '@gdg/design-system'
import gdgHongikLogo from '../../assets/landing/partners/gdg-hongik.webp'
import hongikUnivLogo from '../../assets/landing/partners/hongik-univ.webp'
import loadingDots from '../../assets/landing/partners/loading-dots.svg'

const PARTNERS = [
  { name: 'GDG Hongik Univ.', logo: gdgHongikLogo, logoClassName: 'rounded-lg' },
  { name: '홍익대학교', logo: hongikUnivLogo, logoClassName: '' },
] as const

const Partners = () => {
  return (
    <section className="flex w-full flex-col items-center gap-8 px-(--grid-xs-margin) pt-5 pb-35 xl:bg-landing">
      <Typography as="h2" variant="subtitle1.3" className="text-gray-500">
        함께하는 곳
      </Typography>

      <ul className="flex flex-wrap items-center justify-center gap-x-16 gap-y-5 xl:grid xl:grid-cols-[266px_164px_195px]">
        {PARTNERS.map(({ name, logo, logoClassName }) => (
          <li key={name} className="flex items-center gap-3">
            <img
              src={logo}
              alt=""
              width={48}
              height={48}
              className={cn('size-12 object-contain', logoClassName)}
            />
            <Typography variant="subtitle2.2" className="text-gray-950">
              {name}
            </Typography>
          </li>
        ))}
        <li className="flex items-center gap-3">
          <span aria-hidden="true" className="relative size-12 shrink-0 rounded-xl bg-gray-50">
            <img
              src={loadingDots}
              alt=""
              width={17.33}
              height={8.67}
              className="absolute top-[20.65px] left-[16.34px]"
            />
          </span>
          <Typography variant="subtitle2.3" className="text-gray-500">
            파트너 모집 중
          </Typography>
        </li>
      </ul>
    </section>
  )
}

export default Partners
