import './AssignmentCard.scss'

export function AssignmentCard({ assignment, onOpen }) {
  return (
    <article className="assignment-card">
      <header className="assignment-card__header">
        <div className="assignment-card__title-group">
          <h2 className="assignment-card__title">{assignment.title}</h2>
          <span className="assignment-card__tag">{assignment.level}</span>
        </div>
        <span className="assignment-card__meta">
          {assignment.topic} • {assignment.estimated} min
        </span>
      </header>

      <p className="assignment-card__description">{assignment.summary}</p>

      <footer className="assignment-card__footer">
        <div className="assignment-card__details">
          <span className="assignment-card__detail">
            Tables: <strong>{assignment.tables}</strong>
          </span>
          <span className="assignment-card__detail">
            Test cases: <strong>{assignment.tests}</strong>
          </span>
        </div>

        <button type="button" className="assignment-card__cta" onClick={() => onOpen(assignment)}>
          Open in SQL editor
        </button>
      </footer>
    </article>
  )
}

