import { CloudIcon, WifiIcon } from './Icon.tsx'
import './HubDiagram.css'

// The hub serving phones, lab PCs and laptops over the school Wi-Fi.
// One image for screen readers, described by its label.
export function HubDiagram() {
  return (
    <figure
      className="hub-diagram"
      role="img"
      aria-label="Diagram: the Akada Hub serves phones, lab PCs and staff laptops over the school Wi-Fi, with optional cloud sync"
    >
      <div className="hub-diagram__top">
        <div className="hub-diagram__hub">
          <svg className="hub-diagram__server" width="30" height="30" viewBox="0 0 30 30">
            <g fill="none" stroke="currentColor" strokeWidth="1.6">
              <rect x="4" y="6" width="22" height="8" rx="2" />
              <rect x="4" y="16" width="22" height="8" rx="2" />
            </g>
            <circle cx="9" cy="10" r="1.4" fill="var(--signal)" />
            <circle cx="9" cy="20" r="1.4" fill="var(--signal)" />
          </svg>
          <div>
            <div className="hub-diagram__name">Akada Hub</div>
            <div className="hub-diagram__place">In your school office</div>
          </div>
        </div>
        <div className="hub-diagram__link" />
        <div className="hub-diagram__cloud">
          <CloudIcon className="hub-diagram__cloud-icon" />
          <span className="mobile-only">Cloud sync, optional</span>
          <span className="desktop-only">
            Cloud sync
            <br />
            optional
          </span>
        </div>
      </div>

      <div className="hub-diagram__line hub-diagram__line--top" />
      <div className="hub-diagram__wifi">
        <WifiIcon className="hub-diagram__wifi-icon" />
        School Wi-Fi
      </div>
      <div className="hub-diagram__line hub-diagram__line--bottom" />
      <div className="hub-diagram__bracket" />

      <div className="hub-diagram__devices">
        <div className="hub-diagram__device">
          <svg width="26" height="26" viewBox="0 0 26 26">
            <g fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round">
              <rect x="8" y="3" width="10" height="20" rx="2.5" />
              <path d="M12 19.5h2" />
            </g>
          </svg>
          <strong>Phones</strong>
          <span>Students</span>
        </div>
        <div className="hub-diagram__device">
          <svg width="26" height="26" viewBox="0 0 26 26">
            <g fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round">
              <rect x="3" y="4" width="20" height="13" rx="2" />
              <path d="M10 21h6M13 17v4" />
            </g>
          </svg>
          <strong>Lab PCs</strong>
          <span>CBT centre</span>
        </div>
        <div className="hub-diagram__device">
          <svg width="26" height="26" viewBox="0 0 26 26">
            <g fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round">
              <rect x="5" y="6" width="16" height="11" rx="1.5" />
              <path d="M2.5 20h21" />
            </g>
          </svg>
          <strong>
            <span className="mobile-only">Laptops</span>
            <span className="desktop-only">Staff laptops</span>
          </strong>
          <span>
            <span className="mobile-only">Staff</span>
            <span className="desktop-only">Teachers and admin</span>
          </span>
        </div>
      </div>
    </figure>
  )
}
