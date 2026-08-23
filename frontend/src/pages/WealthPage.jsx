import { PageFrame } from '../components/PageFrame'
import { transactions } from '../data'

export function WealthPage() {
  return (
    <PageFrame
      title="Wealth"
      subtitle="Track your virtual finances and monitor your growth strategy."
      badge="Balance $4,280"
    >
      <section className="grid two">
        <article className="panel">
          <h3>Balance Overview</h3>
          <p className="metric-value">$4,280</p>
          <p className="metric-note">Savings rate: 32% this cycle</p>
          <div className="progress-track" aria-label="Savings progress">
            <div className="progress-bar" style={{ width: '62%' }} />
          </div>
        </article>

        <article className="panel">
          <h3>Transaction Area</h3>
          <div className="grid">
            {transactions.map((transaction) => (
              <div className="split-line" key={transaction.title}>
                <span>{transaction.title}</span>
                <strong>{transaction.amount}</strong>
              </div>
            ))}
          </div>
        </article>
      </section>
    </PageFrame>
  )
}
