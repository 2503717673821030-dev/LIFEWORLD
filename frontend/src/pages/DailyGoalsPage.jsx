import { PageFrame } from '../components/PageFrame'
import { goals } from '../data'

export function DailyGoalsPage() {
  return (
    <PageFrame
      title="Daily Goals"
      subtitle="Complete your missions to grow your streak, wealth, and world."
      badge="4 goals today"
    >
      <section className="grid two">
        {goals.map((goal) => (
          <article className="panel" key={goal.title}>
            <h3>{goal.title}</h3>
            <p className="metric-note">{goal.reward}</p>
            <div className="goal-footer">
              <span className="mini-label">{goal.status}</span>
              <button className="btn primary" type="button">
                Mark Complete
              </button>
            </div>
          </article>
        ))}
      </section>
    </PageFrame>
  )
}
