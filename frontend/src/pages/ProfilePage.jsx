import { PageFrame } from '../components/PageFrame'

export function ProfilePage() {
  return (
    <PageFrame
      title="Profile"
      subtitle="Manage your identity, focus mode, and long-term targets."
      badge="Level 7 Citizen"
    >
      <section className="grid two">
        <article className="panel">
          <h3>Personal Snapshot</h3>
          <p className="metric-note">Name: Alex Rivera</p>
          <p className="metric-note">Focus Mode: Balanced Growth</p>
          <p className="metric-note">Weekly Target: 85% daily completion</p>
        </article>

        <article className="panel">
          <h3>Preferences</h3>
          <form className="form-grid" onSubmit={(event) => event.preventDefault()}>
            <div className="field">
              <label htmlFor="reminder-time">Reminder Time</label>
              <input id="reminder-time" type="time" defaultValue="07:30" />
            </div>
            <div className="field">
              <label htmlFor="theme">Theme</label>
              <select id="theme" defaultValue="Aurora Night">
                <option>Aurora Night</option>
                <option>City Sunrise</option>
                <option>Forest Calm</option>
              </select>
            </div>
            <button className="btn" type="submit">
              Save Preferences
            </button>
          </form>
        </article>
      </section>
    </PageFrame>
  )
}
