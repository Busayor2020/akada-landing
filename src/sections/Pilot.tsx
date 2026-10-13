import pilotIllustration from '../assets/pilot-illustration.svg'
import { CheckIcon } from '../components/Icon.tsx'
import { PilotForm } from '../components/PilotForm.tsx'
import { WHATSAPP_URL } from '../config.ts'
import './Pilot.css'

const INCLUDED = [
  'Hub installed and configured on site',
  'Training for teachers, exam officers and admins',
  'Your classes, subjects and students imported',
  'WhatsApp support during school hours',
  'An end-of-term review with your results',
]

export function Pilot() {
  return (
    <section id="pilot" className="pilot" aria-labelledby="pilot-heading">
      <div className="container section pilot__inner">
        <div className="pilot__copy">
          <p className="eyebrow">Pilot programme</p>
          <h2 id="pilot-heading">Run Akada for one term before you decide.</h2>
          <p className="pilot__lead">
            We set up a hub in your school, train your staff and load your classes, so you see Akada working with your
            own students first.
          </p>
          <ul className="check-list pilot__list">
            {INCLUDED.map((item) => (
              <li key={item}>
                <CheckIcon />
                {item}
              </li>
            ))}
          </ul>
          <img
            className="pilot__art"
            src={pilotIllustration}
            alt=""
            width="360"
            height="250"
            loading="lazy"
            decoding="async"
          />
          <p className="pilot__talk desktop-only">
            Prefer to talk first? <a href={WHATSAPP_URL}>Chat with us on WhatsApp</a>
          </p>
        </div>
        <PilotForm />
      </div>
    </section>
  )
}
