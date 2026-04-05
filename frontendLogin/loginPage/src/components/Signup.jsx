import React, { useState } from 'react'

const Signup = () => {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [status, setStatus] = useState('')

  const handleSubmit = async (event) => {
    event.preventDefault()
    setStatus('')

    try {
      const response = await fetch('/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, password }),
      })

      const data = await response.json()

      if (!response.ok) {
        setStatus(data.message || 'Signup failed')
        return
      }

      setStatus(data.message || 'Account created')
    } catch (error) {
      setStatus('Unable to reach server')
    }
  }

  return (
    <form className="auth-form" noValidate onSubmit={handleSubmit}>
      <h2>Create account</h2>

      <label htmlFor="signup-name">Full name</label>
      <input
        id="signup-name"
        type="text"
        placeholder="Your name"
        value={name}
        onChange={(event) => setName(event.target.value)}
      />

      <label htmlFor="signup-email">Email</label>
      <input
        id="signup-email"
        type="email"
        placeholder="you@example.com"
        value={email}
        onChange={(event) => setEmail(event.target.value)}
      />

      <label htmlFor="signup-password">Password</label>
      <input
        id="signup-password"
        type="password"
        placeholder="Create a secure password"
        value={password}
        onChange={(event) => setPassword(event.target.value)}
      />

      <button type="submit" className="auth-submit">
        Create account
      </button>

      {status ? <p>{status}</p> : null}
    </form>
  )
}

export default Signup