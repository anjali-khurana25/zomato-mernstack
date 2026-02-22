import React from 'react'
import '../styles/vars.css'
import '../App.css'
import axios from 'axios'
import { useNavigate } from 'react-router-dom'

const UserLogin = () => {

  const navigate = useNavigate(); // ✅ important

  const handleSubmit = async (e) => {
    e.preventDefault();

    const email = e.target.email.value;
    const password = e.target.password.value;

    try {
      const response = await axios.post(
        'http://localhost:3000/api/user/login',
        { email, password },
        { withCredentials: true }
      );

      console.log('Login successful:', response.data);

      navigate("/"); // ✅ redirect after login

    } catch (error) {
      console.error(
        "Login failed:",
        error.response?.data || error.message
      );
    }
  };

  return (
    <div className="page-wrap">
      <main className="auth-card">
        <div className="auth-brand">
          <div>
            <div className="auth-title">Welcome back</div>
            <div className="auth-subtle">
              Sign in to continue ordering
            </div>
          </div>
        </div>

        {/* ✅ IMPORTANT: use handleSubmit */}
        <form className="auth-form" onSubmit={handleSubmit}>

          <div className="form-row">
            <label>Email</label>
            <input name="email" type="email" required />
          </div>

          <div className="form-row">
            <label>Password</label>
            <input name="password" type="password" required />
          </div>

          <div className="form-actions">
            <button className="btn primary" type="submit">
              Sign in
            </button>
            <button className="btn" type="button" onClick={() => navigate('/user/register')} style={{marginLeft:8}}>
              Create account
            </button>
          </div>

        </form>
      </main>
    </div>
  )
}

export default UserLogin