import React, { useState } from 'react'

const Login = () => {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [status, setStatus] = useState('')

  const handleSubmit = async (event) => {
    event.preventDefault()
    setStatus('')

    try {
      const response = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      })

      const data = await response.json()

      if (!response.ok) {
        setStatus(data.message || 'Login failed')
        return
      }

      setStatus(data.message || 'Login successful')
    } catch (error) {
      setStatus('Unable to reach server')
    }
  }

  return (
    <form className="auth-form" noValidate onSubmit={handleSubmit}>
      <h2>Welcome back</h2>

      <label htmlFor="login-email">Email</label>
      <input
        id="login-email"
        type="email"
        placeholder="you@example.com"
        value={email}
        onChange={(event) => setEmail(event.target.value)}
      />

      <label htmlFor="login-password">Password</label>
      <input
        id="login-password"
        type="password"
        placeholder="Enter your password"
        value={password}
        onChange={(event) => setPassword(event.target.value)}
      />

      <button type="submit" className="auth-submit">
        Continue
      </button>

      {status ? <p>{status}</p> : null}
    </form>
  )
}

export default Login