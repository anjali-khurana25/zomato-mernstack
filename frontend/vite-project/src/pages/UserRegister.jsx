import React from 'react'
import '../styles/vars.css'
import '../App.css'
import axios from 'axios'
import { useNavigate, Link } from 'react-router-dom'

const UserRegister = () => {
 const navigate = useNavigate();
   const handleSubmit = async (e) => {
     e.preventDefault()

     const formData = new FormData(e.target)

     const firstName = formData.get('firstName')
     const lastName = formData.get('lastName')
     const email = formData.get('email')
     const password = formData.get('password')

     const data = {
       firstName,
       lastName,
       email,
       password
     }

     try {
       const response = await axios.post(
         'http://localhost:3000/api/user/register',
         data,
         { withCredentials: true }
       )

       console.log('Registration successful:', response.data)
      // navigate to home/feed after successful registration
      navigate('/')

     } catch (error) {
       console.error(
         'Registration failed:',
         error.response?.data || error.message
       )
     }
   }

   return (
    <div className="page-wrap">
      <main className="auth-card">
        <div className="auth-brand">
          <div className="auth-logo">Z</div>
          <div>
            <div className="auth-title">Create your Zomato account</div>
            <div className="auth-subtle">Order from local restaurants and discover new favorites</div>
          </div>
        </div>

        <div className="switch-links" style={{marginTop:8}}>
          <Link to="/user/register" className="active">Register as user</Link>
          <Link to="/food-partner/register">Register as food partner</Link>
        </div>

        <div style={{marginTop:10}}>
          <form className="auth-form" onSubmit={handleSubmit} style={{maxWidth:520,margin:'0 auto',width:'100%'}}>
            <div className="form-row name-row">
              <div className="col">
                <label>First name</label>
                <input name="firstName" type="text" required />
              </div>
              <div className="col">
                <label>Last name</label>
                <input name="lastName" type="text" required />
              </div>
            </div>

            <div className="form-row">
              <label>Email</label>
              <input name="email" type="email" required />
            </div>

            <div className="form-row">
              <label>Password</label>
              <input name="password" type="password" required />
            </div>

            <div className="form-actions">
              <button className="btn primary" type="submit">Create account</button>
            </div>
          </form>

          <div className="sep" />
          <div className="alt" style={{textAlign:'center', marginTop:10}}>
            Already have an account? <Link to="/user/login">Sign in</Link>
          </div>

        </div>
      </main>
    </div>
   )
 }
 
 export default UserRegister