import { cn, Typography } from '@gdg/design-system'
import symbol from '../../assets/landing/symbol.svg'
import wordmark from '../../assets/landing/wordmark.svg'
import SlideToStart from '../common/SlideToStart'

export interface ClosingProps {
  onStart?: () => void
}

const Closing = ({ onStart }: ClosingProps) => {
  return (
    <section className="flex w-full flex-col items-center gap-10 py-15 xl:bg-landing">
      <div className="flex flex-col items-center gap-9">
        <img src={symbol} alt="" width={56} height={56} />

        <div className="flex flex-col items-center gap-8">
          <Typography
            as="h2"
            variant="display1.1"
            className={cn(
              'text-center text-gray-950 tracking-[-0.02em]!',
              'text-[40px]! s:text-[56px]! m:text-[64px]! l:text-[80px]! xl:text-[80px]!',
              'xl:leading-[1.35]!',
            )}
          >
            와글에서
            <br />
            함께 이어가요
          </Typography>

          <SlideToStart label="와글 시작하기" onComplete={onStart} />
        </div>
      </div>

      <div
        aria-hidden="true"
        className={cn(
          'w-full overflow-hidden pt-5 xl:h-[378px] xl:max-w-[1440px]',
          'px-(--grid-xs-margin) s:px-(--grid-s-margin) m:px-(--grid-m-margin) l:px-10 xl:px-10',
        )}
      >
        <img src={wordmark} alt="" width={1360} height={358} className="h-auto w-full" />
      </div>
    </section>
  )
}

export default Closing
