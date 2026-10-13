import { StrokeIcon } from '../components/Icon.tsx'
import './Features.css'

const FEATURES = [
  {
    title: 'Lesson library',
    body: 'Notes, slides, audio and video stored on the hub. Students stream them over Wi-Fi with no data.',
    icon: 'M4 5.5A1.5 1.5 0 0 1 5.5 4H11v16H5.5A1.5 1.5 0 0 1 4 18.5ZM20 5.5A1.5 1.5 0 0 0 18.5 4H13v16h5.5a1.5 1.5 0 0 0 1.5-1.5Z',
  },
  {
    title: 'CBT exams',
    body: 'Timed tests with shuffled questions and options, marked the moment a student submits.',
    icon: 'M9 4h6v3H9ZM6 6H5v14h14V6h-1M8.5 13l2.5 2.5 4.5-4.5',
  },
  {
    title: 'Results and report cards',
    body: 'CA and exam scores roll up into report cards, positions, GPA and broadsheets.',
    icon: 'M5 20V10M10 20V5M15 20v-7M20 20V8',
  },
  {
    title: 'Assignments',
    body: 'Teachers set work, students submit from their phones, and grades go straight to the record.',
    icon: 'M15.5 4.5l4 4L9 19H5v-4ZM13 7l4 4',
  },
  {
    title: 'Attendance',
    body: 'Mark registers by class or course in seconds, with term summaries for parents and boards.',
    icon: 'M4 6h16v14H4ZM8 3v5M16 3v5M8.5 14l2.5 2.5 4.5-4.5',
  },
  {
    title: 'Roles and records',
    body: 'Separate access for students, teachers, exam officers and admins, with every change logged.',
    icon: 'M12 3l7 3v5c0 4.5-3 8-7 10-4-2-7-5.5-7-10V6ZM9 12l2 2 4-4',
  },
]

export function Features() {
  return (
    <section id="features" className="features" aria-labelledby="features-heading">
      <div className="container section">
        <p className="eyebrow">Features</p>
        <h2 id="features-heading" className="features__heading">
          Everything the school day needs, on one hub.
        </h2>
        <div className="features__grid">
          {FEATURES.map((feature) => (
            <article key={feature.title} className="feature">
              <div className="icon-tile">
                <StrokeIcon d={feature.icon} />
              </div>
              <div>
                <h3>{feature.title}</h3>
                <p>{feature.body}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
