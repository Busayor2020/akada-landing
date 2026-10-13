import { StrokeIcon } from '../components/Icon.tsx'
import './Problem.css'

const PROBLEMS = [
  {
    title: 'Data is expensive',
    body: "One video lesson can use up a student's data for the week. Many simply stop logging in.",
    // Naira sign
    icon: 'M8 19V5l8 14V5M5 10h14M5 14h14',
  },
  {
    title: 'The network drops',
    body: 'Cloud CBT stops the moment the signal does, often in the middle of an exam, with forty students waiting.',
    icon: 'M4 19v-2M9 19v-5M14 19v-8M19 19V8M3 4l18 16',
  },
  {
    title: 'Results take weeks',
    body: 'Scores move from scripts to spreadsheets to broadsheets by hand, and report cards reach parents late.',
    icon: 'M6 5h12a2 2 0 0 1 2 2v11a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2ZM4 10h16M9 3v4M15 3v4',
  },
]

export function Problem() {
  return (
    <section className="problem" aria-labelledby="problem-heading">
      <div className="container section problem__inner">
        <h2 id="problem-heading" className="problem__heading">
          Online learning keeps failing the students who need it.
        </h2>
        <p className="section-intro problem__intro">
          Most school platforms assume steady internet. Most Nigerian classrooms don&apos;t have it.
        </p>
        <div className="problem__grid">
          {PROBLEMS.map((problem) => (
            <article key={problem.title} className="problem__card">
              <div className="icon-tile">
                <StrokeIcon d={problem.icon} strokeWidth={2} />
              </div>
              <h3>{problem.title}</h3>
              <p>{problem.body}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
