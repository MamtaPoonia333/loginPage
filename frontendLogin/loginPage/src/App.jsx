
import { useState } from 'react'
import './App.css'
import Login from './components/Login'
import Signup from './components/Signup'

function App() {
  const [mode, setMode] = useState('signup')

  return (
    <main className="auth-shell">
      <section className="auth-panel auth-panel--brand">
        <div className="star-cluster" aria-hidden="true">
          <div className="star" />
          <div className="star" />
          <div className="star" />
          <div className="star" />
          <div className="star" />
          <div className="star" />
          <div className="star" />
          <div className="star" />
          <div className="star" />
          <div className="star" />
          <div className="star" />
          <div className="star" />
        </div>
      </section>

      <section className="auth-panel auth-panel--form">
        <div className="auth-header">
          <p className="auth-kicker">Account</p>
          <div className="auth-toggle" role="tablist" aria-label="Authentication mode">
            <button
              type="button"
              className={mode === 'login' ? 'active' : ''}
              onClick={() => setMode('login')}
            >
              Login
            </button>
            <button
              type="button"
              className={mode === 'signup' ? 'active' : ''}
              onClick={() => setMode('signup')}
            >
              Sign up
            </button>
          </div>
        </div>

        {mode === 'login' ? (
          <Login onSwitchToSignup={() => setMode('signup')} />
        ) : (
          <Signup onSwitchToLogin={() => setMode('login')} />
        )}
      </section>
    </main>
  )
}

export default App
