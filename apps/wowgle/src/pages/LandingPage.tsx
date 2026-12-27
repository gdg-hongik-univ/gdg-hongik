import Footer from '../components/common/Footer'
import Closing from '../components/landing/Closing'
import Community from '../components/landing/Community'
import Hero from '../components/landing/Hero'
import MemberStatus from '../components/landing/MemberStatus'
import Partners from '../components/landing/Partners'
import Statement from '../components/landing/Statement'

const LandingPage = () => {
  return (
    <>
      <main className="bg-landing">
        <Hero />
        <MemberStatus />
        <Statement />
        <Community />
        <Partners />
        <Closing />
      </main>
      <Footer />
    </>
  )
}

export default LandingPage
