import { Accordion } from '../components/Accordion.tsx'
import { CONCURRENT_USERS_PER_HUB, HARDWARE_SCOPE, PILOT_PRICE, WHATSAPP_URL } from '../config.ts'
import './Faq.css'

const FAQS = [
  {
    question: 'Do we need internet to use Akada?',
    answer:
      'No. Everything runs on the Akada Hub inside your school, and students and staff connect over the school Wi-Fi. Internet is only needed if you choose to sync a copy to the cloud.',
  },
  {
    question: 'What hardware do we need?',
    answer: `The Akada Hub and Wi-Fi that covers your classrooms and CBT lab. We supply and set up the hub for the pilot, and connect to your existing Wi-Fi if you have it. ${HARDWARE_SCOPE}`,
  },
  {
    question: 'How many students can connect at the same time?',
    answer: `It depends on the hub and your Wi-Fi access points. We size the setup to your enrolment during the pilot: ${CONCURRENT_USERS_PER_HUB}.`,
  },
  {
    question: 'What happens during a power cut?',
    answer:
      'The hub runs on a UPS, and Akada saves every answer as it is entered. When power returns, a student continues a CBT from the last saved question.',
  },
  {
    question: 'Do students need to install an app?',
    answer:
      'No. Akada opens in the browser of any everyday Android phone, tablet or PC. Students join the school Wi-Fi and open the Akada page.',
  },
  {
    question: 'Can it work with our existing portal or result system?',
    answer:
      'Results export to Excel and PDF. When internet is available, the hub can sync to a cloud copy for parents and alumni. Integrations are scoped during the pilot.',
  },
  {
    question: 'Who owns our data?',
    answer:
      'Your institution does. Records stay on your hub, and nothing leaves the school network unless you switch on cloud sync.',
  },
  {
    question: 'What does a pilot cost, and how long does it run?',
    answer: `A pilot runs for one term or one semester. Pricing: ${PILOT_PRICE}. Send a request and we will share the full terms.`,
  },
]

export function Faq() {
  return (
    <section id="faq" className="faq" aria-labelledby="faq-heading">
      <div className="container section faq__inner">
        <div className="faq__head">
          <h2 id="faq-heading">Questions schools ask us</h2>
          <p className="section-intro desktop-only">
            Something else on your mind? <a href={WHATSAPP_URL}>Ask on WhatsApp</a>
          </p>
        </div>
        <Accordion items={FAQS} idPrefix="faq" className="faq__list" />
      </div>
    </section>
  )
}
