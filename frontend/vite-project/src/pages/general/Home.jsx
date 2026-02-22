import React, { useEffect, useState } from 'react'
import axios from 'axios'
import '../../styles/reels.css'
import ReelFeed from '../../components/ReelFeed'
import BottomNav from '../../components/BottomNav'
import CommentModal from '../../components/CommentModal'
import { useNavigate } from 'react-router-dom'

const Home = () => {
  const [videos, setVideos] = useState([])
  const [likedItems, setLikedItems] = useState([])
  const [savedItems, setSavedItems] = useState([])
  const [authRequired, setAuthRequired] = useState(false)
  const [commentModalItem, setCommentModalItem] = useState(null)
  const navigate = useNavigate()

  useEffect(() => {
    axios
      .get("http://localhost:3000/api/food", {
        withCredentials: true
      })
      .then(response => {
        console.log("Food API Response:", response.data)

        if (Array.isArray(response.data)) {
          setVideos(response.data)
        } else if (Array.isArray(response.data.foodItems)) {
          setVideos(response.data.foodItems)
        } else {
          setVideos([])
        }

        setAuthRequired(false)
      })
      .catch(error => {
        if (error.response?.status === 401) {
          setAuthRequired(true)
        } else {
          console.error("Error fetching videos:", error)
        }
      })
  }, [])

  async function likeVideo(item) {
    try {
      const response = await axios.post(
        "http://localhost:3000/api/food/like",
        { foodId: item._id },
        { withCredentials: true }
      )

      const itemId = item._id || item.id

      if (response.data.liked) {
        setLikedItems(prev => [...prev, itemId])
        setVideos(prev =>
          prev.map(v =>
            v._id === item._id
              ? { ...v, likeCount: (v.likeCount || 0) + 1 }
              : v
          )
        )
      } else {
        setLikedItems(prev => prev.filter(id => id !== itemId))
        setVideos(prev =>
          prev.map(v =>
            v._id === item._id
              ? { ...v, likeCount: Math.max((v.likeCount || 1) - 1, 0) }
              : v
          )
        )
      }
    } catch (err) {
      console.error("Like error:", err)
    }
  }

  async function saveVideo(item) {
    try {
      const response = await axios.post(
        "http://localhost:3000/api/food/save",
        { foodId: item._id },
        { withCredentials: true }
      )

      const itemId = item._id || item.id

      if (response.data.saved) {
        setSavedItems(prev => [...prev, itemId])
        setVideos(prev =>
          prev.map(v =>
            v._id === item._id
              ? { ...v, saveCount: (v.saveCount || 0) + 1 }
              : v
          )
        )
      } else {
        setSavedItems(prev => prev.filter(id => id !== itemId))
        setVideos(prev =>
          prev.map(v =>
            v._id === item._id
              ? { ...v, saveCount: Math.max((v.saveCount || 1) - 1, 0) }
              : v
          )
        )
      }
    } catch (err) {
      console.error("Save error:", err)
    }
  }

  function handleComment(item) {
    setCommentModalItem(item)
  }

  const closeCommentModal = () => {
    setCommentModalItem(null)
  }

  const resolvePartnerId = (item) => {
    if (!item) return null
    if (typeof item.foodPartner === 'string') return item.foodPartner
    if (item.foodPartner && typeof item.foodPartner === 'object') return item.foodPartner._id || item.foodPartner.id || null
    if (typeof item.partnerId === 'string') return item.partnerId
    if (item.partnerId && typeof item.partnerId === 'object') return item.partnerId._id || item.partnerId.id || null
    if (item.foodPartnerId) return item.foodPartnerId
    return null
  }

  const handleVisit = (item) => {
    const partnerId = resolvePartnerId(item)
    console.log('handleVisit, resolved partnerId:', partnerId, 'item:', item)
    if (partnerId) {
      navigate(`/food-partner/${partnerId}`)
      return
    }

    if (item.storeUrl) {
      window.open(item.storeUrl, '_blank')
      return
    }

    if (item._id) navigate(`/food/${item._id}`)
  }

  if (authRequired) {
    return (
      <div className="app-layout">
        <div style={{height:'calc(100vh - 60px)',display:'flex',flexDirection:'column',alignItems:'center',justifyContent:'center'}}>
          <h2 style={{color: 'var(--text)'}}>Please login to view videos</h2>
          <button className="visit-btn" style={{marginTop: 16}} onClick={() => navigate('/user/login')}>
            User Login
          </button>
        </div>
        <BottomNav />
      </div>
    )
  }

  return (
    <div className="app-layout">
      <ReelFeed
        items={videos}
        onLike={likeVideo}
        onSave={saveVideo}
        onVisit={handleVisit}
        onComment={handleComment}
        likedItems={likedItems}
        savedItems={savedItems}
        emptyMessage="No videos available."
      />
      <BottomNav />
      
      {/* Comment Modal */}
      {commentModalItem && (
        <CommentModal 
          foodId={commentModalItem._id} 
          onClose={closeCommentModal} 
        />
      )}
    </div>
  )
}

export default Home