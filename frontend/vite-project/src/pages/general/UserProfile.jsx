import React, { useEffect, useState } from 'react'
import axios from 'axios'
import { useNavigate } from 'react-router-dom'
import '../../styles/reels.css'
import BottomNav from '../../components/BottomNav'

const UserProfile = () => {
  const [user, setUser] = useState(null)
  const [stats, setStats] = useState({ savedCount: 0, likedCount: 0 })
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const navigate = useNavigate()

  useEffect(() => {
    fetchProfile()
  }, [])

  const fetchProfile = async () => {
    setLoading(true)
    try {
      const response = await axios.get('http://localhost:3000/api/food/user/profile', {
        withCredentials: true
      })
      setUser(response.data.user)
      setStats(response.data.stats || { savedCount: 0, likedCount: 0 })
    } catch (err) {
      console.error('Error fetching profile:', err)
      if (err.response?.status === 401) {
        setError('Please login to view your profile')
      } else {
        setError('Failed to load profile')
      }
    } finally {
      setLoading(false)
    }
  }

  const handleLogout = async () => {
    try {
      await axios.post('http://localhost:3000/api/auth/logout', {}, { withCredentials: true })
      navigate('/user/login')
    } catch (err) {
      console.error('Logout error:', err)
      // Even if logout fails, redirect to login
      navigate('/user/login')
    }
  }

  if (loading) {
    return (
      <div className="app-layout">
        <div className="user-profile-page">
          <div className="user-profile-card">
            <div style={{ textAlign: 'center', padding: 24, color: 'var(--muted)' }}>
              Loading...
            </div>
          </div>
        </div>
        <BottomNav />
      </div>
    )
  }

  if (error) {
    return (
      <div className="app-layout">
        <div className="user-profile-page">
          <div className="user-profile-card">
            <div style={{ textAlign: 'center', padding: 24 }}>
              <div style={{ color: 'var(--muted)', marginBottom: 16 }}>{error}</div>
              {error.includes('login') && (
                <button className="visit-btn" onClick={() => navigate('/user/login')}>
                  Login
                </button>
              )}
            </div>
          </div>
        </div>
        <BottomNav />
      </div>
    )
  }

  return (
    <div className="app-layout">
      <div className="user-profile-page">
        <div className="user-profile-card">
          {/* Header */}
          <div className="user-profile-header">
            <div className="user-avatar">
              {user?.name?.charAt(0)?.toUpperCase() || 'U'}
            </div>
            <div className="user-info">
              <div className="user-name">{user?.name || 'User'}</div>
              <div className="user-email">{user?.email || ''}</div>
            </div>
          </div>

          {/* Stats */}
          <div className="user-stats">
            <div className="user-stat">
              <div className="user-stat-value">{stats.savedCount}</div>
              <div className="user-stat-label">Saved</div>
            </div>
            <div className="user-stat">
              <div className="user-stat-value">{stats.likedCount}</div>
              <div className="user-stat-label">Liked</div>
            </div>
          </div>

          {/* Actions */}
          <div className="user-actions">
            <button className="user-action-btn" onClick={() => navigate('/saved')}>
              <span>📑</span> My Saved Videos
            </button>
            <button className="user-action-btn logout" onClick={handleLogout}>
              <span>🚪</span> Logout
            </button>
          </div>
        </div>
      </div>
      <BottomNav />
    </div>
  )
}

export default UserProfile
