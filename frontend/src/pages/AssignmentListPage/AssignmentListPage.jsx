import './AssignmentListPage.scss'
import { AssignmentCard } from '../../components/AssignmentCard/AssignmentCard.jsx'

const MOCK_ASSIGNMENTS = [
  {
    id: 1,
    title: 'Filter active users',
    summary: 'Select only active users from the users table ordered by creation date.',
    level: 'Beginner',
    topic: 'Filtering & ordering',
    estimated: 10,
    tables: 'users',
    tests: 6,
  },
  {
    id: 2,
    title: 'Aggregate revenue per plan',
    summary: 'Use GROUP BY to calculate monthly revenue grouped by subscription plan.',
    level: 'Intermediate',
    topic: 'Aggregation',
    estimated: 18,
    tables: 'subscriptions, payments',
    tests: 8,
  },
  {
    id: 3,
    title: 'Find power users by joins',
    summary: 'Join events and users to find users with more than 50 events.',
    level: 'Advanced',
    topic: 'JOINs & HAVING',
    estimated: 25,
    tables: 'users, events',
    tests: 10,
  },
]

export function AssignmentListPage({ onOpenAssignment }) {
  return (
    <section className="assignment-page" aria-label="SQL assignments">
      <header className="assignment-page__header">
        <div className="assignment-page__title-group">
          <h1 className="assignment-page__title">Assignment library</h1>
          <p className="assignment-page__subtitle">
            Practice real-world SQL questions with instant feedback in a code-editor experience.
          </p>
        </div>

        <div className="assignment-page__meta">
          <span className="assignment-page__pill">3 curated practice sets</span>
          <span className="assignment-page__pill assignment-page__pill--accent">
            Dark theme • Keyboard-friendly
          </span>
        </div>
      </header>

      <div className="assignment-page__grid">
        {MOCK_ASSIGNMENTS.map((assignment) => (
          <AssignmentCard key={assignment.id} assignment={assignment} onOpen={onOpenAssignment} />
        ))}
      </div>
    </section>
  )
}

