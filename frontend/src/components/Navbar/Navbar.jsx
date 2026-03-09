import './Navbar.scss'

export function Navbar({ activePage, onNavigateAssignments, onNavigateEditor }) {
  return (
    <header className="navbar">
      <div className="navbar__brand">
        <span className="navbar__logo">◇</span>
        <div className="navbar__titles">
          <span className="navbar__title">CipherSQLStudio</span>
          <span className="navbar__subtitle">Practice SQL like writing code</span>
        </div>
      </div>

      <nav className="navbar__nav" aria-label="Primary navigation">
        <button
          type="button"
          className={
            activePage === 'assignments'
              ? 'navbar__tab navbar__tab--active'
              : 'navbar__tab'
          }
          onClick={onNavigateAssignments}
        >
          Assignments
        </button>

        <button
          type="button"
          className={
            activePage === 'editor'
              ? 'navbar__tab navbar__tab--active'
              : 'navbar__tab'
          }
          onClick={onNavigateEditor}
        >
          SQL Editor
        </button>
      </nav>
    </header>
  )
}

