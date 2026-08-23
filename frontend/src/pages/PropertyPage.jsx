import { PageFrame } from '../components/PageFrame'
import { properties } from '../data'

export function PropertyPage() {
  return (
    <PageFrame
      title="Property"
      subtitle="Expand your portfolio with unlockable property upgrades."
      badge="2 unlocked / 2 locked"
    >
      <section className="grid two">
        {properties.map((property) => {
          const isLocked = property.status === 'Locked'
          return (
            <article className="panel" key={property.name}>
              <h3>{property.name}</h3>
              <p className="metric-note">{property.detail}</p>
              <div className="goal-footer">
                <span className={`status-chip ${isLocked ? 'locked' : 'unlocked'}`}>
                  {property.status}
                </span>
                <button className="btn" type="button">
                  {isLocked ? 'View Requirement' : 'Manage'}
                </button>
              </div>
            </article>
          )
        })}
      </section>
    </PageFrame>
  )
}
