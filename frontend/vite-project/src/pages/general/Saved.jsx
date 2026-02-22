import React, { useEffect, useState } from 'react'
import axios from 'axios'
import { useNavigate } from 'react-router-dom'
import '../../styles/reels.css'
import BottomNav from '../../components/BottomNav'

const Saved = () => {
  const [savedItems, setSavedItems] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const navigate = useNavigate()

  useEffect(() => {
    fetchSavedItems()
  }, [])

  const fetchSavedItems = async () => {
    setLoading(true)
    setError(null)
    try {
      const response = await axios.get('http://localhost:3000/api/food/saved', {
        withCredentials: true
      })

      if (Array.isArray(response.data)) {
        setSavedItems(response.data)
      } else if (Array.isArray(response.data.savedItems)) {
        setSavedItems(response.data.savedItems)
      } else if (Array.isArray(response.data.items)) {
        setSavedItems(response.data.items)
      } else {
        setSavedItems([])
      }
    } catch (err) {
      console.error('Error fetching saved items:', err)
      if (err.response?.status === 401) {
        setError('Please login to view saved items')
      } else {
        setError('Failed to load saved items')
      }
    } finally {
      setLoading(false)
    }
  }

  const handleItemClick = (item) => {
    // Navigate to food detail or partner profile
    if (item.foodPartner) {
      const partnerId = typeof item.foodPartner === 'string' 
        ? item.foodPartner 
        : item.foodPartner._id || item.foodPartner.id
      if (partnerId) {
        navigate(`/food-partner/${partnerId}`)
        return
      }
    }
    // Fallback: could open in a modal or navigate to food detail
  }

  if (loading) {
    return (
      <div className="app-layout">
        <div className="saved-page">
          <div className="saved-header">
            <h1 className="saved-title">Saved</h1>
          </div>
          <div className="empty-state">Loading...</div>
        </div>
        <BottomNav />
      </div>
    )
  }

  if (error) {
    return (
      <div className="app-layout">
        <div className="saved-page">
          <div className="saved-header">
            <h1 className="saved-title">Saved</h1>
          </div>
          <div className="empty-state">
            <div>{error}</div>
            {error.includes('login') && (
              <button 
                className="visit-btn" 
                style={{marginTop: 16}}
                onClick={() => navigate('/user/login')}
              >
                Login
              </button>
            )}
          </div>
        </div>
        <BottomNav />
      </div>
    )
  }

  return (
    <div className="app-layout">
      <div className="saved-page">
        <div className="saved-header">
          <h1 className="saved-title">Saved</h1>
        </div>

        {savedItems.length === 0 ? (
          <div className="empty-state">
            <div>No saved items yet</div>
            <p style={{color: 'var(--muted)', marginTop: 8, fontSize: 14}}>
              Tap the bookmark icon on videos to save them here
            </p>
          </div>
        ) : (
          <div className="saved-grid">
            {savedItems.map((item) => (
              <div 
                key={item._id || item.id} 
                className="saved-item"
                onClick={() => handleItemClick(item)}
              >
                {(item.videoUrl || item.video) ? (
                  <video 
                    src={item.videoUrl || item.video} 
                    muted 
                    playsInline 
                  />
                ) : (item.imageUrl || item.image) ? (
                  <img src={item.imageUrl || item.image} alt={item.name || 'Food'} />
                ) : (
                  <div className="video-placeholder" style={{fontSize: '1rem'}}>
                    {item.name || 'Video'}
                  </div>
                )}
                <div className="saved-item-overlay">
                  <div className="saved-item-name">{item.name || item.description || 'Saved item'}</div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
      <BottomNav />
    </div>
  )
}

export default Saved
