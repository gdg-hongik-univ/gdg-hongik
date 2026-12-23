import whiteLogo from '../../assets/logo/White.svg'
import profile from '../../assets/profile.svg'
import { GlobalNavigationBar } from './GlobalNavigationBar'

export function Header() {
  return (
    <header className="bg-primary mx-auto">
      <div className="mx-auto flex max-w-[1328px] flex-wrap items-center justify-between gap-x-6 gap-y-3">
        <a href="/" className="mr-auto grid h-[42px] w-[155.55px] place-items-center">
          <img src={whiteLogo} alt="WOWGLE" width={144} />
        </a>
        <GlobalNavigationBar />
        <div className="grid size-11 place-items-center rounded-full bg-[#a8c9ff]">
          <img src={profile} alt="프로필" />
        </div>
      </div>
    </header>
  )
}
