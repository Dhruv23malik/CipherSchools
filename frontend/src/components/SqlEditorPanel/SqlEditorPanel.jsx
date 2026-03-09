import './SqlEditorPanel.scss'
import { Editor } from '@monaco-editor/react'

const DEFAULT_SQL_SNIPPET = `-- Write a SELECT query that returns:
-- • all columns from the users table
-- • only active users
-- • ordered by created_at (newest first)

SELECT
  *
FROM users
WHERE is_active = TRUE
ORDER BY created_at DESC;
`

export function SqlEditorPanel({ value, onChange, onRun, onHint }) {
  const handleChange = (nextValue) => {
    onChange(nextValue ?? '')
  }

  const handleUseTemplate = () => {
    onChange(DEFAULT_SQL_SNIPPET)
  }

  return (
    <section className="sql-panel" aria-label="SQL editor">
      <div className="sql-panel__toolbar">
        <div className="sql-panel__toolbar-left">
          <span className="sql-panel__label">SQL Query</span>
          <span className="sql-panel__hint-chip">Ctrl + Enter to run</span>
        </div>

        <div className="sql-panel__toolbar-actions">
          <button
            type="button"
            className="sql-panel__secondary-button"
            onClick={handleUseTemplate}
          >
            Insert template
          </button>

          <button type="button" className="sql-panel__primary-button" onClick={onRun}>
            Run query
          </button>
        </div>
      </div>

      <div className="sql-panel__editor">
        <Editor
          value={value || DEFAULT_SQL_SNIPPET}
          onChange={handleChange}
          language="sql"
          theme="vs-dark"
          height="300px"
          options={{
            minimap: { enabled: false },
            fontSize: 13,
            lineNumbers: 'on',
            scrollBeyondLastLine: false,
            automaticLayout: true,
          }}
        />
      </div>

      <div className="sql-panel__actions-below">
        <button
          type="button"
          className="sql-panel__primary-button sql-panel__primary-button--inline"
          onClick={onRun}
        >
          Execute Query
        </button>
      </div>

      <button type="button" className="sql-panel__hint-button" onClick={onHint}>
        <span className="sql-panel__hint-icon">?</span>
        <span className="sql-panel__hint-text">Need a hint</span>
      </button>
    </section>
  )
}

