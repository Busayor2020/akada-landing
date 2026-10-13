import { StrokeIcon } from '../components/Icon.tsx'
import './Realities.css'

const REALITIES = [
  {
    title: 'Power cuts',
    body: 'Answers save as they are typed. The hub runs on a UPS, and a CBT picks up where it stopped when light returns.',
    icon: 'M13 2L5 13h6l-1 9 8-11h-6Z',
  },
  {
    title: 'No data',
    body: 'Students learn and write exams with zero mobile data. Nothing leaves your network unless you switch on sync.',
    icon: 'M5 19v-2M10 19v-5M15 19v-8M20 19V8M3 4l18 16',
  },
  {
    title: 'Everyday phones',
    body: 'Runs in the browser of a basic Android phone. Light pages, small files, no app store needed.',
    icon: 'M8 3h8a1.5 1.5 0 0 1 1.5 1.5v15A1.5 1.5 0 0 1 16 21H8a1.5 1.5 0 0 1-1.5-1.5v-15A1.5 1.5 0 0 1 8 3ZM11 18h2',
  },
  {
    title: 'Protected records',
    body: 'Role-based access for every staff member. Approved results are locked, and every change is logged.',
    icon: 'M6 11h12v10H6ZM8.5 11V7.5a3.5 3.5 0 0 1 7 0V11M12 15v2',
  },
]

export function Realities() {
  return (
    <section className="realities on-dark" aria-labelledby="realities-heading">
      <div className="container section">
        <div className="realities__head">
          <div>
            <div className="realities__bars" aria-hidden="true">
              <span />
              <span />
              <span />
              <span />
            </div>
            <h2 id="realities-heading">Built for Nigerian realities.</h2>
          </div>
          <p className="realities__intro">
            Light goes, data runs out, phones are basic. Akada was designed around all three.
          </p>
        </div>
        <div className="realities__grid">
          {REALITIES.map((reality) => (
            <div key={reality.title} className="reality">
              <div className="reality__icon">
                <StrokeIcon d={reality.icon} size={22} />
              </div>
              <div>
                <h3>{reality.title}</h3>
                <p>{reality.body}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
