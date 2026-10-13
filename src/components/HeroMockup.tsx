import { WifiIcon } from './Icon.tsx'
import './HeroMockup.css'

const OPTIONS = ['A. 4', 'B. 6', 'C. 18', 'D. 3']

// Phone running a CBT question with no signal, in front of a laptop showing a report card.
// The whole picture is one image for screen readers, described by its label.
export function HeroMockup() {
  return (
    <div
      className="hero-visual"
      role="img"
      aria-label="A phone with no mobile signal, connected to the Akada Hub over the school Wi-Fi and showing a CBT maths question, in front of a laptop showing a student's report card."
    >
      <div className="hero-visual__backdrop" />
      <div className="hero-visual__bars desktop-only">
        <span />
        <span />
        <span />
        <span />
      </div>

      <div className="laptop">
        <div className="laptop__frame">
          <div className="laptop__screen">
            <div className="laptop__head">
              <strong className="laptop__title">Report card</strong>
              <span className="laptop__term">
                <span className="mobile-only">First term</span>
                <span className="desktop-only">First term 2026/27</span>
              </span>
            </div>
            <div className="laptop__student">Chidinma Eze · SS2 Gold</div>
            <div className="laptop__row">
              <span>Mathematics</span>
              <span>78 · A1</span>
            </div>
            <div className="laptop__row">
              <span>English Language</span>
              <span>71 · B2</span>
            </div>
            <div className="laptop__row">
              <span>Biology</span>
              <span>84 · A1</span>
            </div>
            <div className="laptop__row desktop-only">
              <span>Chemistry</span>
              <span>68 · B3</span>
            </div>
            <div className="laptop__summary">
              <span>Average 76.4</span>
              <strong>Position 3rd of 42</strong>
            </div>
          </div>
        </div>
        <div className="laptop__base" />
      </div>

      <div className="phone">
        <div className="phone__screen">
          <div className="phone__status">
            <span>No service</span>
            <span className="phone__signals">
              <svg className="phone__bars" width="16" height="12" viewBox="0 0 16 12">
                <g fill="none" stroke="currentColor">
                  <rect x="0.5" y="8.5" width="2.5" height="3" rx="0.5" />
                  <rect x="4.5" y="6.5" width="2.5" height="5" rx="0.5" />
                  <rect x="8.5" y="4" width="2.5" height="7.5" rx="0.5" />
                  <rect x="12.5" y="1" width="2.5" height="10.5" rx="0.5" />
                </g>
              </svg>
              <WifiIcon className="phone__wifi" />
            </span>
          </div>
          <div className="phone__hub">
            <span className="phone__hub-dot" />
            Connected to Akada Hub
          </div>
          <div className="phone__meta">Mathematics · SS2 · Q12 of 40</div>
          <div className="phone__question">If 3x − 7 = 11, what is the value of x?</div>
          <div className="phone__options">
            {OPTIONS.map((option) => (
              <div key={option} className={option === 'B. 6' ? 'phone__option phone__option--picked' : 'phone__option'}>
                {option}
              </div>
            ))}
          </div>
          <div className="phone__footer">
            <span className="phone__time">18:42 left</span>
            <span className="phone__next">Next</span>
          </div>
        </div>
      </div>
    </div>
  )
}
