import React, { useState, useEffect } from 'react'
import { useParams } from 'react-router-dom'
import '../styles/ViewPage.css'

function ViewPage() {
  const { team, view } = useParams()
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    setLoading(true)
    const timer = setTimeout(() => setLoading(false), 500)
    return () => clearTimeout(timer)
  }, [team, view])

  const viewPath = `/${team}/${view}.html`

  return (
    <div className="view-page">
      <div className={`view-content ${loading ? 'loading' : ''}`}>
        {loading && (
          <div className="loading-overlay">
            <div className="loading-spinner"></div>
            <p>Loading visualization...</p>
          </div>
        )}
        <iframe 
          src={viewPath}
          className="visualization-iframe"
          title={`${team} - ${view}`}
          onLoad={() => setLoading(false)}
          onError={() => setLoading(false)}
          allowFullScreen
        />
      </div>
    </div>
  )
}

export default ViewPage

