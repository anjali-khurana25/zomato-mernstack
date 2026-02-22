import React, { useState } from 'react'
import './CreateFood.css'
import axios from 'axios'

const CreateFood = () => {
  const [name, setName] = useState('')
  const [description, setDescription] = useState('')
  const [videoFile, setVideoFile] = useState(null)
  const [videoPreview, setVideoPreview] = useState(null)
  const [loading, setLoading] = useState(false)
  const [message, setMessage] = useState({ type: '', text: '' })

  const handleVideoChange = (e) => {
    const file = e.target.files[0]
    if (file) {
      setVideoFile(file)
      setVideoPreview(URL.createObjectURL(file))
    }
  }

  const handleRemoveVideo = () => {
    setVideoFile(null)
    if (videoPreview) {
      URL.revokeObjectURL(videoPreview)
      setVideoPreview(null)
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setMessage({ type: '', text: '' })

    if (!name.trim()) {
      setMessage({ type: 'error', text: 'Please enter a food name' })
      return
    }

    if (!videoFile) {
      setMessage({ type: 'error', text: 'Please upload a video' })
      return
    }

    setLoading(true)

    try {
      const formData = new FormData()
      formData.append('name', name)
      formData.append('description', description)
      formData.append('video', videoFile)

      const response = await axios.post('http://localhost:3000/api/food', formData, {
        withCredentials: true,
        headers: {
          'Content-Type': 'multipart/form-data'
        }
      })

      setMessage({ type: 'success', text: 'Food created successfully!' })
      // Reset form
      setName('')
      setDescription('')
      handleRemoveVideo()
    } catch (error) {
      console.error('Error creating food:', error)
      setMessage({ 
        type: 'error', 
        text: error.response?.data?.message || 'Failed to create food. Please try again.' 
      })
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="create-food-page">
      <div className="create-food-card">
        {/* Header */}
        <div className="create-food-header">
          <h1 className="create-food-title">Create Food</h1>
          <p className="create-food-subtitle">Share your delicious creation with the world</p>
        </div>

        {/* Form */}
        <form className="create-food-form" onSubmit={handleSubmit}>
          {/* Video Upload */}
          <div className="form-group">
            <label className="form-label">Video</label>
            <div className="video-upload">
              <div className={`video-dropzone ${videoPreview ? 'has-video' : ''}`}>
                {videoPreview ? (
                  <div className="video-preview-container">
                    <video 
                      src={videoPreview} 
                      className="video-preview" 
                      muted 
                      loop 
                      autoPlay 
                      playsInline 
                    />
                    <button 
                      type="button" 
                      className="video-remove-btn" 
                      onClick={handleRemoveVideo}
                    >
                      ✕
                    </button>
                  </div>
                ) : (
                  <>
                    <div className="video-dropzone-icon">🎬</div>
                    <div className="video-dropzone-text">Tap to upload video</div>
                    <div className="video-dropzone-hint">MP4, MOV up to 50MB</div>
                    <input
                      type="file"
                      accept="video/*"
                      className="video-input"
                      onChange={handleVideoChange}
                    />
                  </>
                )}
              </div>
            </div>
          </div>

          {/* Name Input */}
          <div className="form-group">
            <label className="form-label">Name</label>
            <input
              type="text"
              className="form-input"
              placeholder="Enter food name"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </div>

          {/* Description Input */}
          <div className="form-group">
            <label className="form-label">Description</label>
            <textarea
              className="form-textarea"
              placeholder="Describe your food..."
              value={description}
              onChange={(e) => setDescription(e.target.value)}
            />
          </div>

          {/* Message */}
          {message.text && (
            <div className={`form-message ${message.type}`}>
              {message.text}
            </div>
          )}

          {/* Submit Button */}
          <button 
            type="submit" 
            className={`submit-btn ${loading ? 'loading' : ''}`}
            disabled={loading}
          >
            {loading ? 'Creating...' : 'Create Food'}
          </button>
        </form>
      </div>
    </div>
  )
}

export default CreateFood