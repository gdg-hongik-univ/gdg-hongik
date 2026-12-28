import mainGraphic from '../../assets/MainGraphic.svg'
import { Header } from '../Header/Header'

const Hero = () => {
  return (
    <section className="mx-auto max-w-[1440px] p-4 pb-0">
      <div className="w-full overflow-hidden rounded-[40px] bg-linear-to-b from-primary from-[15.349%] to-[#327fff] pt-7 pb-[60px]">
        <div className="px-10">
          <Header />
        </div>
        <img
          src={mainGraphic}
          alt="WOWGLE"
          className="mx-auto mt-[calc(100%*80/1408)] h-auto w-[calc(100%*1246/1408)]"
        />
        <h1 className="text-text-white mt-[99px] ml-[74px] max-w-[918px] text-[80px] leading-[1.35] font-semibold tracking-[-0.02em]">
          GDG Hongik Univ.의
          <br />
          모든 순간이 이어지는 와글
        </h1>
      </div>
    </section>
  )
}

export default Hero
