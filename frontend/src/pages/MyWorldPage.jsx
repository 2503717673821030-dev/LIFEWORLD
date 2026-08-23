import { PageFrame } from '../components/PageFrame'

export function MyWorldPage() {
  return (
    <PageFrame
      title="My World"
      subtitle="Your world evolves as you complete goals and grow your wealth."
      badge="World Level 7"
    >
      <section className="scene" aria-label="LifeWorld scene">
        <div className="sun" />
        <div className="house" />
        <div className="tree" />
      </section>
      <article className="panel">
        <h3>World Status</h3>
        <p className="metric-note">
          Keep your streak active to unlock decorations, neighborhoods, and premium properties.
        </p>
      </article>
    </PageFrame>
  )
}
