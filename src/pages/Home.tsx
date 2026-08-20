import HeroCarousel from '../components/HeroCarousel'
import VirtueStrip from '../components/VirtueStrip'
import SignatureCookies from '../components/SignatureCookies'
import './Home.css'

function Home() {
  return (
    <div className="home-page">
      <HeroCarousel />
      <VirtueStrip />
      <div className="home-divider" />
      <SignatureCookies />
    </div>
  )
}

export default Home
