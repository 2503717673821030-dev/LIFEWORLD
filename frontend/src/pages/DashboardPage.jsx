import { PageFrame } from '../components/PageFrame'
import { StatCard } from '../components/StatCard'
import { dashboardStats } from '../data'

export function DashboardPage() {
  return (
    <PageFrame
      title="Dashboard"
      subtitle="Your daily momentum, finances, and world progression at a glance."
      badge="Today"
    >
      <section className="grid three">
        {dashboardStats.map((metric) => (
          <StatCard key={metric.title} {...metric} />
        ))}
      </section>
    </PageFrame>
  )
}
