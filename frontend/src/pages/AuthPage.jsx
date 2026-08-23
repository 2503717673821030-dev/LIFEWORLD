import { PageFrame } from '../components/PageFrame'

export function AuthPage({ mode }) {
  const isLogin = mode === 'login'

  return (
    <PageFrame
      className="auth-wrap"
      title={isLogin ? 'Welcome back' : 'Create your LifeWorld'}
      subtitle={
        isLogin
          ? 'Sign in to continue your growth and world progress.'
          : 'Set up your account and start your journey.'
      }
      badge={isLogin ? 'Login' : 'Register'}
    >
      <form className="form-grid" onSubmit={(event) => event.preventDefault()}>
        {!isLogin ? (
          <div className="field">
            <label htmlFor="full-name">Full Name</label>
            <input id="full-name" type="text" placeholder="Alex Rivera" />
          </div>
        ) : null}

        <div className="field">
          <label htmlFor={`${mode}-email`}>Email</label>
          <input id={`${mode}-email`} type="email" placeholder="you@example.com" />
        </div>

        <div className="field">
          <label htmlFor={`${mode}-password`}>Password</label>
          <input id={`${mode}-password`} type="password" placeholder="••••••••" />
        </div>

        {!isLogin ? (
          <div className="field">
            <label htmlFor="goal-focus">Primary Focus</label>
            <select id="goal-focus" defaultValue="Balanced Growth">
              <option>Balanced Growth</option>
              <option>Health</option>
              <option>Wealth</option>
              <option>Productivity</option>
            </select>
          </div>
        ) : null}

        <button className="btn primary" type="submit">
          {isLogin ? 'Enter LifeWorld' : 'Create Account'}
        </button>
      </form>
    </PageFrame>
  )
}
