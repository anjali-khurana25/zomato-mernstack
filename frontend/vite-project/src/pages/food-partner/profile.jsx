import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import './profile.css'
import axios from 'axios'

const FoodPartnerProfile = () => {
  const { id } = useParams()
  const [partner, setPartner] = useState(null)
  const [videos, setVideos] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  const loadData = () => {
    if (!id) return
    setLoading(true)
    setError(null)

    // fetch partner details and partner videos in parallel
    // try partner request without credentials first (public endpoint)
    const p1 = axios.get(`http://localhost:3000/api/food-partner/${id}`).catch(e => ({ error: true, detail: e }))
    const p2 = axios.get(`http://localhost:3000/api/food?partnerId=${id}`, { withCredentials: true }).catch(e => ({ error: true, detail: e }))

    Promise.all([p1, p2]).then(([r1, r2]) => {
      console.log('profile fetch results', { r1, r2 })

      if (r1?.error) {
        // try again with credentials if public call failed (some servers require cookies)
        console.warn('Partner fetch without credentials failed, retrying with credentials')
        return axios.get(`http://localhost:3000/api/food-partner/${id}`, { withCredentials: true })
          .then(r1b => {
            // handle videos response (r2 may be object or error)
            if (r2?.error) setVideos([])
            else if (Array.isArray(r2.data)) setVideos(r2.data)
            else if (Array.isArray(r2.data.foodItems)) setVideos(r2.data.foodItems)
            else setVideos(r2.data.items || [])

            setPartner(r1b.data?.foodPartner || r1b.data || null)
            setError(null)
          })
          .catch(errb => {
            console.error('Partner fetch retry failed', errb)
            setError(errb.response?.data?.message || errb.message || 'Failed to load partner')
            setVideos([])
          })
      }

      // r1 succeeded
      if (!r1?.error) {
        setPartner(r1.data?.foodPartner || r1.data || null)
      }

      if (r2?.error) {
        setVideos([])
      } else {
        if (Array.isArray(r2.data)) setVideos(r2.data)
        else if (Array.isArray(r2.data.foodItems)) setVideos(r2.data.foodItems)
        else setVideos(r2.data.items || [])
      }
    }).catch(err => {
      console.error('Unexpected error loading profile', err)
      setError(err.response?.data?.message || err.message || 'Something went wrong')
    }).finally(() => setLoading(false))
  }

  useEffect(() => {
    loadData()
  }, [id])

  if (!id) return <div className="profile-page">No partner specified</div>
  if (loading) return <div className="profile-page">Loading...</div>
  if (error) return (
    <div className="profile-page">
      <div style={{color:'red'}}>{error}</div>
      <button onClick={loadData} className="btn" style={{marginTop:12}}>Retry</button>
    </div>
  )

  return (
    <div className="profile-page">
      {/* Header block */}
      <div className="profile-header">
        <div className="profile-meta">
          <div className="profile-avatar">
            <img 
              src={partner?.avatarUrl || 'https://images.unsplash.com/photo-1577219491135-ce391730fb2c?w=400&auto=format&fit=crop&q=60'} 
              alt={partner?.name || 'Partner'} 
            />
          </div>
          <div className="profile-info">
            <div className="profile-pill profile-business">{partner?.name || 'Partner'}</div>
            <div className="profile-pill profile-address">{partner?.address || 'Address'}</div>
          </div>
        </div>

        <div className="profile-stats">
          <div className="profile-stat">
            <span className="profile-stat-label">total meals</span>
            <span className="profile-stat-value">{partner?.totalMeals ?? 43}</span>
          </div>
          <div className="profile-stat">
            <span className="profile-stat-label">customer served</span>
            <span className="profile-stat-value">{partner?.customers ?? '15K'}</span>
          </div>
        </div>
      </div>

      {/* Separator */}
      <hr className="profile-sep" />

      {/* Video grid */}
      <div className="profile-grid">
        {videos.length === 0 ? (
          <div className="profile-grid-item">
            <div className="profile-grid-video">No videos</div>
          </div>
        ) : videos.map((v, idx) => (
          <div key={v._id || v.id || idx} className="profile-grid-item">
            {(v.videoUrl || v.video || v.imageUrl || v.image) ? (
              (v.videoUrl || v.video) ? (
                <video src={v.videoUrl || v.video} muted loop playsInline />
              ) : (
                <img src={v.imageUrl || v.image} alt={v.name || 'Food'} />
              )
            ) : (
              <div className="profile-grid-video">Video</div>
            )}
          </div>
        ))}
      </div>
    </div>
  )
}

export default FoodPartnerProfile