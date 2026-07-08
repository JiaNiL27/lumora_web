import StickyNav from './components/StickyNav'
import Hero from './components/Hero'
import Noise from './components/sections/Noise'
import Features from './components/sections/Features'
import HowItWorks from './components/sections/HowItWorks'
import Pricing from './components/sections/Pricing'
import Faq from './components/sections/Faq'
import Footer from './components/sections/Footer'
import BgScene from './components/BgScene'

export default function App() {
  return (
    <div id="top" className="page-bg min-h-screen">
      {/* Fixed dreamy twilight scene (crossfade-looped) behind the sections */}
      <BgScene />
      <StickyNav />
      <Hero />
      <Noise />
      <Features />
      <HowItWorks />
      <Pricing />
      <Faq />
      <Footer />
    </div>
  )
}
