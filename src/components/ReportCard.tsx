import './MockCard.css'

// Mobile name, desktop name, CA, exam, total, grade
const ROWS = [
  ['Mathematics', 'Mathematics', 32, 46, 78, 'A1'],
  ['English', 'English Language', 28, 43, 71, 'B2'],
  ['Biology', 'Biology', 35, 49, 84, 'A1'],
  ['Chemistry', 'Chemistry', 30, 38, 68, 'B3'],
  ['Civic Education', 'Civic Education', 34, 47, 81, 'A1'],
] as const

// Sample secondary school report card, as drawn in the design.
export function ReportCard() {
  return (
    <div className="mock-card">
      <div className="mock-card__head">
        <strong className="mock-card__title">Report card</strong>
        <span className="mock-card__meta">First term 2026/27</span>
      </div>
      <p className="mock-card__sub">Chidinma Eze · SS2 Gold</p>
      <div className="mock-card__scroll">
        <table className="mock-table">
          <thead>
            <tr>
              <th scope="col">Subject</th>
              <th scope="col" className="mock-table__num">
                CA<span className="desktop-only"> (40)</span>
              </th>
              <th scope="col" className="mock-table__num">
                Exam<span className="desktop-only"> (60)</span>
              </th>
              <th scope="col" className="mock-table__num">
                Total
              </th>
              <th scope="col" className="mock-table__num">
                Grade
              </th>
            </tr>
          </thead>
          <tbody>
            {ROWS.map(([mobileName, desktopName, ca, exam, total, grade]) => (
              <tr key={desktopName}>
                <td>
                  {mobileName === desktopName ? (
                    desktopName
                  ) : (
                    <>
                      <span className="mobile-only">{mobileName}</span>
                      <span className="desktop-only">{desktopName}</span>
                    </>
                  )}
                </td>
                <td className="mock-table__num">{ca}</td>
                <td className="mock-table__num">{exam}</td>
                <td className="mock-table__num mock-table__strong">{total}</td>
                <td className="mock-table__num">{grade}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="mock-card__stats">
        <div className="mock-stat">
          <div className="mock-stat__label">Average</div>
          <div className="mock-stat__value">76.4</div>
        </div>
        <div className="mock-stat mock-stat--highlight">
          <div className="mock-stat__label">Class position</div>
          <div className="mock-stat__value">3rd of 42</div>
        </div>
        <div className="mock-stat desktop-only">
          <div className="mock-stat__label">Teacher&apos;s remark</div>
          <div className="mock-stat__remark">A steady, hardworking term.</div>
        </div>
      </div>
    </div>
  )
}
