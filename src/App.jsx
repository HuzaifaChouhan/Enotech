import { useEffect, useState } from 'react'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Intro from './components/Intro'
import CustomCursor from './components/CustomCursor'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Introduction from './components/Introduction'
import Services from './components/Services'
import StructuralScene from './components/StructuralScene'
import BeforeAfter from './components/BeforeAfter'
import WorkGallery from './components/WorkGallery'
import Process from './components/Process'
import Approach from './components/Approach'
import Careers from './components/Careers'
import About from './components/About'
import Contact from './components/Contact'
import Footer from './components/Footer'

export default function App() {
  const [introDone, setIntroDone] = useState(false)

  useEffect(() => {
    if (introDone) {
      const id = requestAnimationFrame(() => ScrollTrigger.refresh())
      return () => cancelAnimationFrame(id)
    }
  }, [introDone])

  return (
    <>
      <CustomCursor />
      {!introDone && <Intro onComplete={() => setIntroDone(true)} />}
      <Navbar visible={introDone} />
      <main>
        <Hero ready={introDone} />
        <Introduction />
        <Services />
        <StructuralScene />
        <BeforeAfter />
        <WorkGallery />
        <Process />
        <Approach />
        <Careers />
        <About />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
