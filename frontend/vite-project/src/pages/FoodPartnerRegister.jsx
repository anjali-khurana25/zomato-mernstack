import React from 'react'
import '../styles/vars.css'
import '../App.css'
import axios from 'axios'
import { useNavigate } from 'react-router-dom'

const FoodPartnerRegister = ()=>{
  const navigate = useNavigate()

  const handleSubmit = async (e) => {
    e.preventDefault()

    const formData = new FormData(e.target)

    const name = formData.get('name')
    const contactName = formData.get('contactName')
    const phone = formData.get('phone')
    const email = formData.get('email')
    const address = formData.get('address')
    const password = formData.get('password')

    const data = { name, contactName, phone, address, email, password }

    try {
      const response = await axios.post(
        'http://localhost:3000/api/food-partner/register',
        data,
        { withCredentials: true }
      )

      console.log('Registration successful:', response.data)
      navigate('/create-food')

    } catch (error) {
      console.error('Registration failed:', error.response?.data || error.message)
    }
  }

  return (
    <div className="page-wrap">
      <main className="auth-card small">
        <div className="auth-brand">
          <div className="auth-logo">P</div>
          <div>
            <div className="auth-title">Partner sign up</div>
            <div className="auth-subtle">Join as a food partner to start receiving orders</div>
          </div>
        </div>

        <form className="auth-form" onSubmit={handleSubmit}>
          <div className="form-row">
            <label>Business name</label>
            <input name="name" type="text" placeholder="My Kitchen" required />
          </div>

          <div className="form-row">
            <label>Contact name</label>
            <input name="contactName" type="text" placeholder="Full name" required />
          </div>

          <div className="form-row two-col">
            <div className="col">
              <label>Phone</label>
              <input name="phone" type="tel" placeholder="+1 555 555 5555" required />
            </div>
            <div className="col">
              <label>Contact email</label>
              <input name="email" type="email" placeholder="partner@example.com" required />
            </div>
          </div>

          <div className="form-row">
            <label>Address</label>
            <input name="address" type="text" placeholder="123 Main St, City" required />
          </div>

          <div className="form-row">
            <label>Password</label>
            <input name="password" type="password" placeholder="Choose a password" required />
          </div>

          <div className="form-actions">
            <div style={{flex:1}}>
              <button className="btn primary" type="submit" style={{width:'100%'}}>Create account</button>
            </div>
          </div>

          <div className="sep" />

        </form>
      </main>
    </div>
  )
}

export default FoodPartnerRegister
