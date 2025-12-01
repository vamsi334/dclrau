import React, { useState } from 'react'

export default function Login() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState(null)
  const [success, setSuccess] = useState(false)

  function validate() {
    if (!email) return 'Email is required.'
    // simple email check
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return 'Enter a valid email.'
    if (!password) return 'Password is required.'
    if (password.length < 6) return 'Password must be at least 6 characters.'
    return null
  }

  function handleSubmit(e) {
    e.preventDefault()
    const v = validate()
    if (v) {
      setError(v)
      setSuccess(false)
      return
    }
    setError(null)
    // Fake login flow: in a real app, send to backend
    console.log('Logging in with', { email, password })
    setSuccess(true)
  }

  return (
    <div className="login-card">
      <h1>Sign In</h1>
      <form onSubmit={handleSubmit} className="login-form">
        <label>
          Email
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
            required
          />
        </label>

        <label>
          Password
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="••••••••"
            required
          />
        </label>

        {error && <div className="error">{error}</div>}
        {success && <div className="success">Logged in (demo)</div>}

        <button type="submit" className="btn">Sign in</button>
      </form>
    </div>
  )
}
