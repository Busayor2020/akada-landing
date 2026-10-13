import { Button } from '../components/Button.tsx'
import { HeroMockup } from '../components/HeroMockup.tsx'
import { CheckIcon, WhatsAppIcon } from '../components/Icon.tsx'
import { DEMO_URL, WHATSAPP_URL } from '../config.ts'
import './Hero.css'

const HIGHLIGHTS = ['No mobile data needed', 'Works on everyday phones', 'Secondary and tertiary']

export function Hero() {
  return (
    <section id="top" className="hero" aria-labelledby="hero-heading">
      <div className="container hero__inner">
        <div className="hero__copy">
          <p className="eyebrow hero__eyebrow">
            <span className="hero__dot" aria-hidden="true" />
            Zero bars. Full class.
          </p>
          <h1 id="hero-heading">The school LMS that runs without internet.</h1>
          <p className="hero__lead">
            Akada runs on a small server inside your school. Students and staff connect over the school Wi-Fi for
            lessons, CBT and results, with no mobile data and no network to wait for.
          </p>
          <div className="hero__actions">
            <Button href="#pilot">Request a pilot</Button>
            <Button href={WHATSAPP_URL} variant="secondary">
              <WhatsAppIcon />
              Chat on WhatsApp
            </Button>
            {DEMO_URL && (
              <Button href={DEMO_URL} variant="ghost">
                Try the demo
              </Button>
            )}
          </div>
          <ul className="hero__chips" aria-label="Highlights">
            {HIGHLIGHTS.map((highlight) => (
              <li key={highlight}>
                <CheckIcon />
                {highlight}
              </li>
            ))}
          </ul>
        </div>
        <HeroMockup />
      </div>
    </section>
  )
}
