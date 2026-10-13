import { CheckIcon } from '../components/Icon.tsx'
import { ReportCard } from '../components/ReportCard.tsx'
import { ResultSheet } from '../components/ResultSheet.tsx'
import { Tabs } from '../components/Tabs.tsx'
import type { Level } from '../lib/levels.ts'
import './Levels.css'

const TABS = [
  { id: 'secondary', label: 'Secondary' },
  { id: 'tertiary', label: 'Tertiary' },
] as const

const PANELS: Record<Level, { intro: string; points: string[] }> = {
  secondary: {
    intro: 'For JSS and SSS schools',
    points: [
      'Classes from JSS1 to SS3, with arms and subjects per class',
      'CA and exam scores entered once, totals and grades computed',
      'Report cards with averages, class positions and remarks',
      'CBT practice in the WAEC, NECO and JAMB style',
      'Printable report cards and broadsheets for the principal',
    ],
  },
  tertiary: {
    intro: 'For polytechnics, colleges and universities',
    points: [
      'Faculties, departments, levels and course registration',
      'Lecture notes, slides and assignments for each course',
      'CBT tests and exams with randomised questions and options',
      'Result sheets with GPA and CGPA on 5-point or 4-point scales',
      'Broadsheets ready for departmental boards and the registry',
    ],
  },
}

type LevelsProps = {
  level: Level
  onChange: (level: Level) => void
}

export function Levels({ level, onChange }: LevelsProps) {
  const panel = PANELS[level]

  return (
    <section id="levels" className="levels" aria-labelledby="levels-heading">
      <div className="container section">
        <div className="levels__head">
          <h2 id="levels-heading">Made for how your institution runs.</h2>
          <Tabs
            label="Institution type"
            tabs={TABS}
            value={level}
            onChange={onChange}
            idPrefix="levels-tab"
            panelId="levels-panel"
            className="levels__tabs"
          />
        </div>

        <div
          id="levels-panel"
          role="tabpanel"
          aria-labelledby={`levels-tab-${level}`}
          tabIndex={0}
          className="levels__panel"
        >
          <div className="levels__copy">
            <p className="levels__intro">{panel.intro}</p>
            <ul className="check-list">
              {panel.points.map((point) => (
                <li key={point}>
                  <CheckIcon />
                  {point}
                </li>
              ))}
            </ul>
          </div>
          {level === 'secondary' ? <ReportCard /> : <ResultSheet />}
        </div>
      </div>
    </section>
  )
}
