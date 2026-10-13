import { HubDiagram } from '../components/HubDiagram.tsx'
import './HowItWorks.css'

const STEPS = [
  {
    title: 'We install the Akada Hub',
    body: 'A small server goes into your school office, on your power and a UPS. We load your classes, staff and students.',
  },
  {
    title: 'Everyone joins the school Wi-Fi',
    body: 'Students on phones, the CBT lab and staff laptops open Akada in a browser. No data, no app store.',
  },
  {
    title: 'Teach, test and publish results',
    body: 'Lessons, CBT and report cards run on site. Sync a copy to the cloud only when you choose to.',
  },
]

export function HowItWorks() {
  return (
    <section id="how" className="how" aria-labelledby="how-heading">
      <div className="container section how__inner">
        <div className="how__copy">
          <p className="eyebrow">How it works</p>
          <h2 id="how-heading">Your school&apos;s own network, doing the work.</h2>
          <ol className="how__steps">
            {STEPS.map((step, index) => (
              <li key={step.title}>
                <span className="how__number" aria-hidden="true">
                  {index + 1}
                </span>
                <div>
                  <h3>{step.title}</h3>
                  <p>{step.body}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
        <HubDiagram />
      </div>
    </section>
  )
}
