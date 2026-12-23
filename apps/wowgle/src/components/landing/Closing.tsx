import { Typography } from '@gdg/design-system'
import symbol from '../../assets/landing/symbol.svg'
import wordmark from '../../assets/landing/wordmark.svg'
import SlideToStart from '../common/SlideToStart'

const Closing = () => {
  return (
    <section className="flex w-full flex-col items-center gap-10 py-15 xl:bg-landing">
      <div className="flex flex-col items-center gap-9">
        <img src={symbol} alt="" width={56} height={56} />

        <div className="flex flex-col items-center gap-8">
          <Typography
            as="h2"
            variant="display1.1"
            className="text-center text-gray-950 xl:text-[80px]! xl:leading-[1.35]! xl:tracking-[-0.02em]!"
          >
            와글에서
            <br />
            함께 이어가요
          </Typography>

          {/* TODO: 와글 시작하기의 이동 경로가 확정되면 변경 */}
          <SlideToStart label="와글 시작하기" to="/" />
        </div>
      </div>

      <div
        aria-hidden="true"
        className="w-full overflow-hidden px-4 pt-5 xl:h-[378px] xl:max-w-[1440px] xl:px-10"
      >
        <img src={wordmark} alt="" width={1360} height={358} className="h-auto w-full" />
      </div>
    </section>
  )
}

export default Closing
