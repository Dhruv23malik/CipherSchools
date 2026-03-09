import { useNavigate } from 'react-router-dom'
import { AssignmentListPage } from '../AssignmentListPage/AssignmentListPage.jsx'

export default function Assignments() {
  const navigate = useNavigate()

  const handleOpenAssignment = (assignment) => {
    navigate('/editor', { state: { assignment } })
  }

  return <AssignmentListPage onOpenAssignment={handleOpenAssignment} />
}

