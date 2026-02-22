import React from 'react'
import { useNavigate, useLocation } from 'react-router-dom'
import '../styles/reels.css'

// SVG Icons
const HomeIcon = () => (
  <svg className="nav-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
    <polyline points="9 22 9 12 15 12 15 22" />
  </svg>
)

const BookmarkIcon = () => (
  <svg className="nav-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z" />
  </svg>
)

const PlusIcon = () => (
  <svg className="nav-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <line x1="12" y1="5" x2="12" y2="19" />
    <line x1="5" y1="12" x2="19" y2="12" />
  </svg>
)

const UserIcon = () => (
  <svg className="nav-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
    <circle cx="12" cy="7" r="4" />
  </svg>
)

const BottomNav = () => {
  const navigate = useNavigate()
  const location = useLocation()

  const isActive = (path) => location.pathname === path

  return (
    <nav className="bottom-nav">
      <button 
        className={`nav-item ${isActive('/') ? 'active' : ''}`}
        onClick={() => navigate('/')}
      >
        <HomeIcon />
        <span className="nav-label">home</span>
      </button>

      <button 
        className={`nav-item ${isActive('/saved') ? 'active' : ''}`}
        onClick={() => navigate('/saved')}
      >
        <BookmarkIcon />
        <span className="nav-label">saved</span>
      </button>

      <button 
        className={`nav-item ${isActive('/create-food') ? 'active' : ''}`}
        onClick={() => navigate('/create-food')}
      >
        <PlusIcon />
        <span className="nav-label">create</span>
      </button>

      <button 
        className={`nav-item ${isActive('/profile') ? 'active' : ''}`}
        onClick={() => navigate('/profile')}
      >
        <UserIcon />
        <span className="nav-label">profile</span>
      </button>
    </nav>
  )
}

export default BottomNav
