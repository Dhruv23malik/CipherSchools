import { BrowserRouter, Routes, Route, useLocation, useNavigate } from 'react-router-dom'
import { Navbar } from './components/Navbar/Navbar.jsx'
import Assignments from './pages/Assignments'
import Editor from './pages/Editor'

function AppLayout() {
  const location = useLocation()
  const navigate = useNavigate()

  const activePage = location.pathname.startsWith('/editor') ? 'editor' : 'assignments'

  return (
    <div className="app__shell">
      <div className="layout__shell">
        <Navbar
          activePage={activePage}
          onNavigateAssignments={() => navigate('/')}
          onNavigateEditor={() => navigate('/editor')}
        />

        <main className="layout__content" aria-label="CipherSQLStudio main content">
          <Routes>
            <Route path="/" element={<Assignments />} />
            <Route path="/editor" element={<Editor />} />
          </Routes>
        </main>
      </div>
    </div>
  )
}

function App() {
  return (
    <BrowserRouter>
      <AppLayout />
    </BrowserRouter>
  )
}

export default App
