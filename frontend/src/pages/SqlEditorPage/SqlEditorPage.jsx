import { useState } from 'react'
import styles from './SqlEditorPage.module.scss'
import { SqlEditorPanel } from '../../components/SqlEditorPanel/SqlEditorPanel.jsx'
import { ResultsTable } from '../../components/ResultsTable/ResultsTable.jsx'

const SAMPLE_RESULT_ROWS = [
  {
    id: 1,
    email: 'neo@cipher.dev',
    is_active: true,
    created_at: '2025-11-10',
  },
  {
    id: 2,
    email: 'trinity@cipher.dev',
    is_active: true,
    created_at: '2025-11-09',
  },
]

export function SqlEditorPage({ assignment, onBack }) {
  const [sql, setSql] = useState('')
  const [rows, setRows] = useState([])
  const [queryError, setQueryError] = useState('')
  const [hintVisible, setHintVisible] = useState(false)
  const [hintText, setHintText] = useState('')
  const [hintLoading, setHintLoading] = useState(false)
  const [hintError, setHintError] = useState('')

  const handleRun = async () => {
    setQueryError('')

    const trimmedSql = sql.trim()
    if (!trimmedSql) {
      setRows([])
      setQueryError('Please write a SQL query before executing.')
      return
    }

    try {
      const response = await fetch('http://localhost:4000/execute-query', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          sql: trimmedSql,
          params: [],
        }),
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data?.error || 'Query failed to execute.')
      }

      setRows(Array.isArray(data.rows) ? data.rows : [])
    } catch (error) {
      setRows([])
      setQueryError(error.message || 'Failed to execute query.')
    }
  }

  const handleHint = async () => {
    setHintVisible(true)
    setHintLoading(true)
    setHintError('')

    try {
      const response = await fetch('http://localhost:4000/hint', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          assignmentQuestion:
            assignment?.summary ||
            'Write a SQL query that returns results from the training database.',
          userQuery: sql,
        }),
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data?.error || 'Failed to fetch hint.')
      }

      setHintText(data.hint || '')
    } catch (error) {
      setHintError(error.message || 'Failed to fetch hint.')
    } finally {
      setHintLoading(false)
    }
  }

  return (
    <section className={styles['editor-page']} aria-label="SQL editor workspace">
      <header className={styles['editor-page__header']}>
        <button
          type="button"
          className={styles['editor-page__back']}
          onClick={onBack}
        >
          <span className={styles['editor-page__back-icon']}>{'←'}</span>
          <span className={styles['editor-page__back-label']}>Back to assignments</span>
        </button>

        <div className={styles['editor-page__titles']}>
          <h1 className={styles['editor-page__title']}>
            {assignment?.title || 'Untitled SQL challenge'}
          </h1>
          <p className={styles['editor-page__subtitle']}>
            Craft your query in the editor, then run it to see results in the table below.
          </p>
        </div>
      </header>

      <div className={styles['editor-page__layout']}>
        <div className={styles['editor-page__left']}>
          <div
            className={`${styles['editor-page__panel']} ${styles['editor-page__panel--problem']}`}
          >
            <h2 className={styles['editor-page__panel-title']}>Question</h2>
            <p className={styles['editor-page__panel-text']}>
              {assignment?.summary ||
                'Write a SQL query that returns results from the training database.'}
            </p>

            <div className={styles['editor-page__chip-row']}>
              <span className={styles['editor-page__chip']}>
                Level: <strong>{assignment?.level || 'Any'}</strong>
              </span>
              <span className={styles['editor-page__chip']}>
                Topic: <strong>{assignment?.topic || 'SQL practice'}</strong>
              </span>
            </div>
          </div>

          <div
            className={`${styles['editor-page__panel']} ${styles['editor-page__panel--sample-data']}`}
          >
            <h2 className={styles['editor-page__panel-title']}>Sample data</h2>
            <p className={styles['editor-page__panel-text']}>
              Preview of the <code>users</code> table used in this exercise.
            </p>

            <div className={styles['editor-page__sample-table-wrapper']}>
              <table className={styles['editor-page__sample-table']}>
                <thead>
                  <tr className={styles['editor-page__sample-row']}>
                    <th
                      className={`${styles['editor-page__sample-cell']} ${styles['editor-page__sample-cell--header']}`}
                    >
                      id
                    </th>
                    <th
                      className={`${styles['editor-page__sample-cell']} ${styles['editor-page__sample-cell--header']}`}
                    >
                      email
                    </th>
                    <th
                      className={`${styles['editor-page__sample-cell']} ${styles['editor-page__sample-cell--header']}`}
                    >
                      is_active
                    </th>
                    <th
                      className={`${styles['editor-page__sample-cell']} ${styles['editor-page__sample-cell--header']}`}
                    >
                      created_at
                    </th>
                  </tr>
                </thead>
                <tbody>
                  <tr className={styles['editor-page__sample-row']}>
                    <td className={styles['editor-page__sample-cell']}>1</td>
                    <td className={styles['editor-page__sample-cell']}>neo@cipher.dev</td>
                    <td className={styles['editor-page__sample-cell']}>true</td>
                    <td className={styles['editor-page__sample-cell']}>2025-11-10</td>
                  </tr>
                  <tr className={styles['editor-page__sample-row']}>
                    <td className={styles['editor-page__sample-cell']}>2</td>
                    <td className={styles['editor-page__sample-cell']}>trinity@cipher.dev</td>
                    <td className={styles['editor-page__sample-cell']}>true</td>
                    <td className={styles['editor-page__sample-cell']}>2025-11-09</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>

        <div className={styles['editor-page__right']}>
          <SqlEditorPanel value={sql} onChange={setSql} onRun={handleRun} onHint={handleHint} />
        </div>
      </div>

      <div className={styles['editor-page__bottom']}>
        <ResultsTable rows={rows} error={queryError} />

        {hintVisible && (
          <div className={styles['editor-page__hint-banner']}>
            <span className={styles['editor-page__hint-label']}>
              {hintLoading ? 'Fetching hint…' : 'Hint'}
            </span>
            <p className={styles['editor-page__hint-text']}>
              {hintError
                ? hintError
                : hintText ||
                  'Think about which table you should start from, and what conditions the WHERE clause needs to enforce.'}
            </p>
          </div>
        )}
      </div>
    </section>
  )
}
