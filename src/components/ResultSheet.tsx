import './MockCard.css'

// Course, title, units, score, grade, points
const ROWS = [
  ['CSC 301', 'Data Structures', 3, 74, 'A', 15],
  ['CSC 305', 'Operating Systems', 3, 66, 'B', 12],
  ['CSC 307', 'Database Systems', 3, 71, 'A', 15],
  ['MTH 301', 'Numerical Analysis', 2, 58, 'C', 6],
  ['GST 301', 'Entrepreneurship', 2, 63, 'B', 8],
] as const

// Sample tertiary result sheet, as drawn in the design.
export function ResultSheet() {
  return (
    <div className="mock-card">
      <div className="mock-card__head">
        <strong className="mock-card__title">Result sheet</strong>
        <span className="mock-card__meta">
          <span className="mobile-only">2025/26 · 2nd semester</span>
          <span className="desktop-only">2025/26 · Second semester</span>
        </span>
      </div>
      <p className="mock-card__sub">
        <span className="mobile-only">Ibrahim Musa · 300L Computer Science</span>
        <span className="desktop-only">Ibrahim Musa · 300 Level · B.Sc. Computer Science</span>
      </p>
      <div className="mock-card__scroll">
        <table className="mock-table">
          <thead>
            <tr>
              <th scope="col">Course</th>
              <th scope="col" className="desktop-only">
                Title
              </th>
              <th scope="col" className="mock-table__num">
                Units
              </th>
              <th scope="col" className="mock-table__num">
                Score
              </th>
              <th scope="col" className="mock-table__num">
                Grade
              </th>
              <th scope="col" className="mock-table__num">
                <span className="mobile-only">Pts</span>
                <span className="desktop-only">Points</span>
              </th>
            </tr>
          </thead>
          <tbody>
            {ROWS.map(([course, title, units, score, grade, points]) => (
              <tr key={course}>
                <td>{course}</td>
                <td className="desktop-only">{title}</td>
                <td className="mock-table__num">{units}</td>
                <td className="mock-table__num">{score}</td>
                <td className="mock-table__num mock-table__strong">{grade}</td>
                <td className="mock-table__num">{points}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="mock-card__stats">
        <div className="mock-stat desktop-only">
          <div className="mock-stat__label">Units this semester</div>
          <div className="mock-stat__value">13</div>
        </div>
        <div className="mock-stat">
          <div className="mock-stat__label">
            <span className="mobile-only">GPA · 13 units</span>
            <span className="desktop-only">GPA</span>
          </div>
          <div className="mock-stat__value">4.31</div>
        </div>
        <div className="mock-stat mock-stat--highlight">
          <div className="mock-stat__label">CGPA</div>
          <div className="mock-stat__value">4.18 / 5.00</div>
        </div>
      </div>
    </div>
  )
}
