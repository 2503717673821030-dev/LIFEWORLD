import { useMemo, useState } from 'react'
import './App.css'
import { DashboardPage } from './pages/DashboardPage'
import { DailyGoalsPage } from './pages/DailyGoalsPage'
import { AuthPage } from './pages/AuthPage'
import { WealthPage } from './pages/WealthPage'
import { PropertyPage } from './pages/PropertyPage'
import { MyWorldPage } from './pages/MyWorldPage'
import { ProfilePage } from './pages/ProfilePage'

const navItems = [
  'Login',
  'Register',
  'Dashboard',
  'Daily Goals',
  'Wealth',
  'Property',
  'My World',
  'Profile',
]

function App() {
  const [activePage, setActivePage] = useState('Dashboard')

  const pageContent = useMemo(() => {
    switch (activePage) {
      case 'Login':
        return <AuthPage mode="login" />
      case 'Register':
        return <AuthPage mode="register" />
      case 'Daily Goals':
        return <DailyGoalsPage />
      case 'Wealth':
        return <WealthPage />
      case 'Property':
        return <PropertyPage />
      case 'My World':
        return <MyWorldPage />
      case 'Profile':
        return <ProfilePage />
      default:
        return <DashboardPage />
    }
  }, [activePage])

  return (
    <div className="app-shell">
      <header className="topbar">
        <div className="brand-block">
          <p className="eyebrow">LifeWorld</p>
          <h1>Build your life, one day at a time.</h1>
        </div>
        <p className="subtitle">
          A modern life tracker, wealth dashboard, and world-building experience.
        </p>
      </header>

      <nav className="nav-grid" aria-label="LifeWorld pages">
        {navItems.map((item) => (
          <button
            key={item}
            type="button"
            className={`nav-pill ${activePage === item ? 'active' : ''}`}
            onClick={() => setActivePage(item)}
          >
            {item}
          </button>
        ))}
      </nav>

      <main className="page-zone">{pageContent}</main>
    </div>
  )
}

export default App
