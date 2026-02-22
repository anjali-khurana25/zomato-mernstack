import React, { useEffect, useRef } from 'react'
import '../styles/reels.css'

// SVG Icons
const HeartIcon = ({ filled }) => (
  <svg className={`action-icon like ${filled ? 'filled' : ''}`} viewBox="0 0 24 24" fill={filled ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="2">
    <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
  </svg>
)

const BookmarkIcon = ({ filled }) => (
  <svg className={`action-icon save ${filled ? 'filled' : ''}`} viewBox="0 0 24 24" fill={filled ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="2">
    <path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z" />
  </svg>
)

const CommentIcon = () => (
  <svg className="action-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
  </svg>
)

const ReelFeed = ({ 
  items = [], 
  onLike = () => {}, 
  onSave = () => {}, 
  onVisit = () => {},
  onComment = () => {},
  likedItems = [],
  savedItems = [],
  emptyMessage = 'No videos' 
}) => {
  const containerRef = useRef(null)
  const videoRefs = useRef(new Map())

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const id = entry.target.getAttribute('data-id')
          const video = videoRefs.current.get(id)
          if (!video) return

          if (entry.isIntersecting) video.play().catch(() => {})
          else video.pause()
        })
      },
      { threshold: 0.75 }
    )

    const nodes = containerRef.current?.querySelectorAll('.feed-item') || []
    nodes.forEach((n) => observer.observe(n))

    return () => observer.disconnect()
  }, [items])

  const register = (id, el) => {
    if (!el) return
    videoRefs.current.set(id, el)
  }

  const isLiked = (item) => likedItems.includes(item._id || item.id)
  const isSaved = (item) => savedItems.includes(item._id || item.id)

  return (
    <div ref={containerRef} className="feed-container">
      {items.length === 0 ? (
        <div className="empty-state">{emptyMessage}</div>
      ) : (
        items.map(item => (
          <section key={item._id || item.id} className="feed-item" data-id={item._id || item.id}>
            {(item.videoUrl || item.src || item.video) ? (
              <video 
                ref={el => register(item._id || item.id, el)} 
                src={item.videoUrl || item.src || item.video} 
                className="feed-video" 
                muted 
                playsInline 
                loop 
              />
            ) : (
              <div className="video-placeholder">Video</div>
            )}

            {/* Right side action buttons */}
            <div className="feed-actions">
              <button 
                className={`action-btn ${isLiked(item) ? 'active' : ''}`} 
                onClick={() => onLike(item)}
              >
                <HeartIcon filled={isLiked(item)} />
                <span className="action-count">likes: {item.likeCount || 0}</span>
              </button>

              <button 
                className={`action-btn ${isSaved(item) ? 'active' : ''}`} 
                onClick={() => onSave(item)}
              >
                <BookmarkIcon filled={isSaved(item)} />
                <span className="action-count">Save: {item.saveCount || 0}</span>
              </button>

              <button className="action-btn" onClick={() => onComment(item)}>
                <CommentIcon />
                <span className="action-count">Comment:{item.commentCount || 0}</span>
              </button>
            </div>

            {/* Bottom overlay - visit button first, then description */}
            <div className="feed-overlay bottom">
              <button className="visit-btn" onClick={() => onVisit(item)}>
                visit store
              </button>
              <div className="description">{item.description || item.name || 'Delicious food'}</div>
            </div>
          </section>
        ))
      )}
    </div>
  )
}

export default ReelFeed
