import { useState } from 'react'
import { WhatsAppFab } from './components/WhatsAppFab.tsx'
import type { Level } from './lib/levels.ts'
import { Faq } from './sections/Faq.tsx'
import { Features } from './sections/Features.tsx'
import { FinalCta } from './sections/FinalCta.tsx'
import { Footer } from './sections/Footer.tsx'
import { Hero } from './sections/Hero.tsx'
import { HowItWorks } from './sections/HowItWorks.tsx'
import { Levels } from './sections/Levels.tsx'
import { Nav } from './sections/Nav.tsx'
import { Pilot } from './sections/Pilot.tsx'
import { Problem } from './sections/Problem.tsx'
import { Realities } from './sections/Realities.tsx'

// Composes the page sections in order.
export default function App() {
  // Shared so the nav and footer links can open the matching Levels tab.
  const [level, setLevel] = useState<Level>('secondary')

  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <Nav onPickLevel={setLevel} />
      <main id="main">
        <Hero />
        <Problem />
        <HowItWorks />
        <Levels level={level} onChange={setLevel} />
        <Features />
        <Realities />
        <Pilot />
        <Faq />
        <FinalCta />
      </main>
      <Footer onPickLevel={setLevel} />
      <WhatsAppFab />
    </>
  )
}
