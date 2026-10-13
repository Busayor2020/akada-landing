import { Button } from '../components/Button.tsx'
import { WHATSAPP_URL } from '../config.ts'
import './FinalCta.css'

export function FinalCta() {
  return (
    <section className="final-cta on-dark" aria-labelledby="final-cta-heading">
      <div className="container final-cta__inner">
        <div>
          <div className="final-cta__bar" aria-hidden="true" />
          <h2 id="final-cta-heading">Ready when your network isn&apos;t.</h2>
          <p className="final-cta__text">Book a pilot for next term, or ask us anything on WhatsApp.</p>
        </div>
        <div className="final-cta__actions">
          <Button href="#pilot" variant="light">
            Request a pilot
          </Button>
          <Button href={WHATSAPP_URL} variant="outline-light">
            Chat on WhatsApp
          </Button>
        </div>
      </div>
    </section>
  )
}
