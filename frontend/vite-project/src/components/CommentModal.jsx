import React, { useState, useEffect } from 'react'
import axios from 'axios'
import '../styles/reels.css'

const CommentModal = ({ foodId, onClose }) => {
  const [comments, setComments] = useState([])
  const [newComment, setNewComment] = useState('')
  const [loading, setLoading] = useState(true)
  const [submitting, setSubmitting] = useState(false)

  useEffect(() => {
    fetchComments()
  }, [foodId])

  const fetchComments = async () => {
    try {
      const response = await axios.get(`http://localhost:3000/api/food/comments/${foodId}`)
      setComments(response.data.comments || [])
    } catch (error) {
      console.error('Error fetching comments:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!newComment.trim() || submitting) return

    setSubmitting(true)
    try {
      const response = await axios.post(
        'http://localhost:3000/api/food/comment',
        { foodId, text: newComment },
        { withCredentials: true }
      )
      
      if (response.data.comment) {
        setComments(prev => [response.data.comment, ...prev])
        setNewComment('')
      }
    } catch (error) {
      console.error('Error adding comment:', error)
      alert(error.response?.data?.message || 'Failed to add comment')
    } finally {
      setSubmitting(false)
    }
  }

  const formatTime = (dateString) => {
    const date = new Date(dateString)
    const now = new Date()
    const diffMs = now - date
    const diffMins = Math.floor(diffMs / 60000)
    const diffHours = Math.floor(diffMins / 60)
    const diffDays = Math.floor(diffHours / 24)

    if (diffMins < 1) return 'just now'
    if (diffMins < 60) return `${diffMins}m ago`
    if (diffHours < 24) return `${diffHours}h ago`
    if (diffDays < 7) return `${diffDays}d ago`
    return date.toLocaleDateString()
  }

  const handleOverlayClick = (e) => {
    if (e.target === e.currentTarget) {
      onClose()
    }
  }

  return (
    <div className="comment-modal-overlay" onClick={handleOverlayClick}>
      <div className="comment-modal">
        <div className="comment-modal-header">
          <span className="comment-modal-title">Comments</span>
          <button className="comment-modal-close" onClick={onClose}>×</button>
        </div>

        <div className="comment-list">
          {loading ? (
            <div className="no-comments">Loading...</div>
          ) : comments.length === 0 ? (
            <div className="no-comments">No comments yet. Be the first!</div>
          ) : (
            comments.map((comment) => (
              <div key={comment._id} className="comment-item">
                <div className="comment-avatar">
                  {comment.userId?.name?.charAt(0)?.toUpperCase() || 'U'}
                </div>
                <div className="comment-content">
                  <div className="comment-author">
                    {comment.userId?.name || 'User'}
                  </div>
                  <div className="comment-text">{comment.text}</div>
                  <div className="comment-time">{formatTime(comment.createdAt)}</div>
                </div>
              </div>
            ))
          )}
        </div>

        <form className="comment-input-container" onSubmit={handleSubmit}>
          <input
            type="text"
            className="comment-input"
            placeholder="Add a comment..."
            value={newComment}
            onChange={(e) => setNewComment(e.target.value)}
            maxLength={500}
          />
          <button 
            type="submit" 
            className="comment-submit"
            disabled={!newComment.trim() || submitting}
          >
            {submitting ? '...' : 'Post'}
          </button>
        </form>
      </div>
    </div>
  )
}

export default CommentModal
