import { Logo } from '../components/Logo.tsx'
import { COMPANY_NAME, EMAIL_ADDRESS, WHATSAPP_URL } from '../config.ts'
import './PrivacyPage.css'

const LAST_UPDATED = '13 October 2026'

export default function PrivacyPage() {
  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>

      <header className="privacy-header">
        <div className="container privacy-header__inner">
          <Logo href="/" />
          <a className="privacy-header__back" href="/">
            Back to home
          </a>
        </div>
      </header>

      <main id="main" className="container privacy">
        <p className="privacy__draft" role="note">
          <strong>Draft for review.</strong> This policy is not final and is not yet in force.
        </p>

        <h1>Privacy policy</h1>
        <p className="privacy__updated">Last updated: {LAST_UPDATED}</p>

        <p className="privacy__intro">
          This policy explains what {COMPANY_NAME} (&ldquo;Akada&rdquo;, &ldquo;we&rdquo;) collects
          when you request a pilot on akadalms.com, why we collect it, how long we keep it and how
          you can ask us to delete it. We follow the Nigeria Data Protection Act 2023.
        </p>

        <section aria-labelledby="who">
          <h2 id="who">Who we are</h2>
          <p>
            {COMPANY_NAME} runs Akada, an offline learning management system for Nigerian schools,
            and this website. We are responsible for the information described here. You can reach
            us at <a href={`mailto:${EMAIL_ADDRESS}`}>{EMAIL_ADDRESS}</a>.
          </p>
        </section>

        <section aria-labelledby="collect">
          <h2 id="collect">What we collect</h2>
          <p>When you fill in the pilot request form, we collect:</p>
          <ul>
            <li>your full name</li>
            <li>your role</li>
            <li>your institution&rsquo;s name, type and state</li>
            <li>the number of students at your institution, as a range</li>
            <li>your WhatsApp number</li>
            <li>your email address, if you give it</li>
            <li>your message, if you write one</li>
            <li>your agreement to be contacted, and the date and time you gave it</li>
          </ul>
          <p>
            Please do not put student records or other people&rsquo;s personal details in your
            message.
          </p>
          <p>
            This website does not use cookies, advertising trackers or analytics. Our hosting
            provider may keep basic technical logs, such as IP addresses, to keep the site secure
            and working.
          </p>
        </section>

        <section aria-labelledby="why">
          <h2 id="why">Why we collect it</h2>
          <ul>
            <li>to reply to your request and arrange a pilot</li>
            <li>
              to understand the size and set-up of your institution, so we can plan the hub,
              training and data import
            </li>
            <li>to keep a record that you agreed to be contacted</li>
          </ul>
          <p>
            We rely on your consent, which you give by ticking the box on the form, and on the
            steps you ask us to take before any agreement with your institution.
          </p>
          <p>
            We do not sell your information, and we do not use it for marketing that has nothing
            to do with your request.
          </p>
        </section>

        <section aria-labelledby="share">
          <h2 id="share">Who we share it with</h2>
          <p>
            We share your information only with service providers who help us run this website and
            receive form requests, such as our hosting and email providers. They may use it only to
            provide their service to us.
          </p>
          <p>
            Some of these providers may store data outside Nigeria. Where that happens, we make sure
            the transfer meets the requirements of the Nigeria Data Protection Act 2023.
          </p>
          <p>
            If you message us on WhatsApp, WhatsApp&rsquo;s own privacy policy also applies to that
            conversation.
          </p>
        </section>

        <section aria-labelledby="keep">
          <h2 id="keep">How long we keep it</h2>
          <p>
            We keep pilot requests for 12 months after our last contact with you. If your
            institution goes ahead with Akada, we keep the contact details we need for as long as
            we work together. After that, we delete the information or make it anonymous.
          </p>
        </section>

        <section aria-labelledby="protect">
          <h2 id="protect">How we protect it</h2>
          <p>
            We use sensible technical and organisational measures to protect your information, such
            as encrypted connections (HTTPS) and limiting access to the staff who handle pilot
            requests.
          </p>
        </section>

        <section aria-labelledby="rights">
          <h2 id="rights">Your rights</h2>
          <p>Under the Nigeria Data Protection Act 2023, you can ask us to:</p>
          <ul>
            <li>tell you what information we hold about you and give you a copy</li>
            <li>correct information that is wrong or incomplete</li>
            <li>delete your information</li>
            <li>stop or limit how we use it</li>
            <li>send your information to another organisation</li>
          </ul>
          <p>
            You can also withdraw your consent at any time. This does not affect anything we did
            before you withdrew it.
          </p>
        </section>

        <section aria-labelledby="delete">
          <h2 id="delete">How to ask us to delete your information</h2>
          <p>
            Email <a href={`mailto:${EMAIL_ADDRESS}`}>{EMAIL_ADDRESS}</a> with the subject &ldquo;Delete my data&rdquo;, or send the same
            message to us on <a href={WHATSAPP_URL}>WhatsApp</a>. Tell us the name and phone number
            you used on the form so we can find your request. We may ask you to confirm who you
            are.
          </p>
          <p>
            We will delete your information within 30 days and tell you when it is done. You can
            use the same contact details for any of the other requests above.
          </p>
        </section>

        <section aria-labelledby="complain">
          <h2 id="complain">Complaints</h2>
          <p>
            If you are not happy with how we handle your information, please tell us first so we
            can put it right. You also have the right to complain to the Nigeria Data Protection
            Commission at <a href="https://ndpc.gov.ng">ndpc.gov.ng</a>.
          </p>
        </section>

        <section aria-labelledby="changes">
          <h2 id="changes">Changes to this policy</h2>
          <p>We will post any changes on this page and update the date at the top.</p>
        </section>
      </main>

      <footer className="privacy-footer">
        <div className="container privacy-footer__inner">
          <span>&copy; 2026 Akada</span>
          <a href="/">Back to home</a>
        </div>
      </footer>
    </>
  )
}
