import { useLocation, useNavigate } from 'react-router-dom'
import { SqlEditorPage } from '../SqlEditorPage/SqlEditorPage.jsx'

export default function Editor() {
  const location = useLocation()
  const navigate = useNavigate()

  const assignment = location.state?.assignment || null

  return <SqlEditorPage assignment={assignment} onBack={() => navigate('/')} />
}

