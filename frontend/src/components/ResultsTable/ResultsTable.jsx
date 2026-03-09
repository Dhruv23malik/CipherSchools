import './ResultsTable.scss'

export function ResultsTable({ rows, error }) {
  const hasRows = Array.isArray(rows) && rows.length > 0
  const hasError = Boolean(error)

  const badgeClassName = hasError
    ? 'results-table__badge results-table__badge--error'
    : hasRows
      ? 'results-table__badge'
      : 'results-table__badge results-table__badge--muted'

  return (
    <section className="results-table" aria-label="Query results">
      <header className="results-table__header">
        <span className="results-table__title">Results</span>
        <span className={badgeClassName}>
          {hasError
            ? 'Query failed'
            : hasRows
              ? `${rows.length} rows`
              : 'No rows returned yet'}
        </span>
      </header>

      <div className="results-table__body">
        {hasError ? (
          <div className="results-table__error">
            <span className="results-table__error-label">Error</span>
            <p className="results-table__error-message">{error}</p>
          </div>
        ) : hasRows ? (
          <table className="results-table__table">
            <thead>
              <tr>
                {Object.keys(rows[0]).map((column) => (
                  <th key={column} className="results-table__cell results-table__cell--header">
                    {column}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rows.map((row, index) => (
                <tr key={index} className="results-table__row">
                  {Object.values(row).map((value, cellIndex) => (
                    <td key={cellIndex} className="results-table__cell">
                      {String(value)}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        ) : (
          <div className="results-table__empty">
            <span className="results-table__empty-pill">Run a query to see results here.</span>
          </div>
        )}
      </div>
    </section>
  )
}

