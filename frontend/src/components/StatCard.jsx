export function StatCard({ title, value, note, progress }) {
  return (
    <article className="panel">
      <h3>{title}</h3>
      <p className="metric-value">{value}</p>
      <p className="metric-note">{note}</p>
      {typeof progress === 'number' ? (
        <div className="progress-track" aria-label={`${title} progress`}>
          <div
            className="progress-bar"
            style={{ width: `${Math.max(0, Math.min(progress, 100))}%` }}
          />
        </div>
      ) : null}
    </article>
  )
}
