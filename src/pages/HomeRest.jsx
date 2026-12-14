import { useEffect } from 'react'
import HowItWorks from '../components/sections/HowItWorks'
import DesignTools from '../components/sections/DesignTools'
import Vision from '../components/sections/Vision'
import Portfolio from '../components/sections/Portfolio'
import Inspector from '../components/sections/Inspector'
import Philosophy from '../components/sections/Philosophy'
import About from '../components/sections/About'
import Services from '../components/sections/Services'
import Team from '../components/sections/Team'
import Group from '../components/sections/Group'
import Testimonials from '../components/sections/Testimonials'
import FAQ from '../components/sections/FAQ'
import Contact from '../components/sections/Contact'
import { SECTIONS_EVENT } from '../hooks/useActiveSection'

/** Everything below the first screen. Loaded as its own chunk so the hero paints first. */
export default function HomeRest() {
  useEffect(() => {
    window.dispatchEvent(new Event(SECTIONS_EVENT))
  }, [])

  return (
    <>
      <HowItWorks />
      <DesignTools />
      <Vision />
      <Portfolio />
      <Inspector />
      <Philosophy />
      <About />
      <Services />
      <Team />
      <Group />
      <Testimonials />
      <FAQ />
      <Contact />
    </>
  )
}
