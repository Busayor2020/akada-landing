import { Logo } from '../components/Logo.tsx'
import { CITY, EMAIL_ADDRESS, PHONE_NUMBER, PRIVACY_URL, WHATSAPP_URL } from '../config.ts'
import type { Level } from '../lib/levels.ts'
import './Footer.css'

type FooterProps = {
  onPickLevel: (level: Level) => void
}

export function Footer({ onPickLevel }: FooterProps) {
  return (
    <footer className="site-footer">
      <div className="container site-footer__inner">
        <div className="site-footer__top">
          <div className="site-footer__brand">
            <Logo />
            <p className="site-footer__tagline">
              Zero bars. Full class.
              <span className="desktop-only">
                <br />
                The offline LMS for Nigerian schools.
              </span>
            </p>
          </div>

          <nav className="site-footer__col" aria-label="Product">
            <p className="site-footer__heading">Product</p>
            <a href="#how">How it works</a>
            <a href="#features">Features</a>
            <a href="#faq">FAQ</a>
          </nav>

          <nav className="site-footer__col" aria-label="Institutions">
            <p className="site-footer__heading">Institutions</p>
            <a href="#levels" onClick={() => onPickLevel('secondary')}>
              Secondary schools
            </a>
            <a href="#levels" onClick={() => onPickLevel('tertiary')}>
              Polytechnics
            </a>
            <a href="#levels" onClick={() => onPickLevel('tertiary')}>
              Universities
            </a>
          </nav>

          <div className="site-footer__contact">
            <p className="site-footer__heading">Contact</p>
            <p className="site-footer__address">
              <a href={WHATSAPP_URL}>WhatsApp {PHONE_NUMBER}</a>
              <br />
              <a href={`mailto:${EMAIL_ADDRESS}`}>{EMAIL_ADDRESS}</a>
              <br />
              {CITY}, Nigeria
            </p>
          </div>
        </div>

        <div className="site-footer__bottom">
          <span>&copy; {new Date().getFullYear()} Akada</span>
          <a href={PRIVACY_URL}>Privacy policy</a>
        </div>
      </div>
    </footer>
  )
}
