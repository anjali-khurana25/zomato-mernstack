import React, { useState } from 'react'
import '../styles/vars.css'
import '../App.css'
import axios from 'axios'
import { useNavigate } from 'react-router-dom'

const FoodPartnerLogin = ()=>{
  const navigate = useNavigate()
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  const handleSubmit = async (e) => {
    e.preventDefault()

    const formData = new FormData(e.target)
    const email = formData.get('email')
    const password = formData.get('password')

    setError(null)
    setLoading(true)
    try {
      const response = await axios.post(
        'http://localhost:3000/api/food-partner/login',
        { email, password },
        { withCredentials: true }
      )

      console.log('Login successful:', response.data)
      navigate('/create-food')

    } catch (err) {
      console.error('Login failed:', err.response?.data || err.message)
      setError(err.response?.data?.message || err.response?.data || err.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="page-wrap">
      <main className="auth-card small">
        <div className="auth-brand">
          <div className="auth-logo">P</div>
          <div>
            <div className="auth-title">Partner sign in</div>
            <div className="auth-subtle">Access your partner dashboard</div>
          </div>
        </div>

        <form className="auth-form" onSubmit={handleSubmit}>
          <div className="form-row">
            <label>Email</label>
            <input name="email" type="email" placeholder="partner@example.com" required />
          </div>

          <div className="form-row">
            <label>Password</label>
            <input name="password" type="password" placeholder="Your password" required />
          </div>

          <div className="form-actions">
            <button className="btn secondary" type="button">Forgot?</button>
            <button className="btn primary" type="submit" disabled={loading}>
              {loading ? 'Signing in...' : 'Sign in'}
            </button>
          </div>

          {error && (
            <div className="form-error" style={{color:'red',marginTop:8}}>
              {error}
            </div>
          )}

          <div className="sep" />

          <div className="alt">
            New partner? <a href="/food-partner/register">Create account</a>
          </div>
        </form>
      </main>
    </div>
  )
}

export default FoodPartnerLogin
