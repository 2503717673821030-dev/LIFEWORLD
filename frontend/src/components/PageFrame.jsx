export function PageFrame({ title, subtitle, badge, children, className = '' }) {
  return (
    <section className={`page-wrap ${className}`.trim()}>
      <header className="page-head">
        <div>
          <h2>{title}</h2>
          <p>{subtitle}</p>
        </div>
        {badge ? <span className="badge">{badge}</span> : null}
      </header>
      {children}
    </section>
  )
}
