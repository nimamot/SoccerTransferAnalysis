import React from 'react'
import { Link } from 'react-router-dom'
import '../styles/Dashboard.css'

const teamMembers = [
  {
    name: 'Nima',
    path: 'Nima',
    views: [
      { name: 'View 1', path: 'view1' },
      { name: 'View 2', path: 'view2' }
    ],
    color: '#6366f1',
    gradient: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)'
  },
  {
    name: 'Daffa',
    path: 'Daffa',
    views: [
      { name: 'View 1', path: 'view1' },
      { name: 'View 2', path: 'view2' }
    ],
    color: '#10b981',
    gradient: 'linear-gradient(135deg, #10b981 0%, #059669 100%)'
  },
  {
    name: 'Naufal',
    path: 'Naulfa',
    views: [
      { name: 'View 1', path: 'view1' },
      { name: 'View 2', path: 'view2' }
    ],
    color: '#f59e0b',
    gradient: 'linear-gradient(135deg, #f59e0b 0%, #d97706 100%)'
  }
]

function Dashboard() {
  return (
    <div className="dashboard">
      <header className="dashboard-header">
        <div className="header-content">
          <h1 className="dashboard-title">
            <span className="title-icon">📊</span>
            DSCI320 Dashboard
          </h1>
          <p className="dashboard-subtitle">
            Front-end Development & Visualization Design Showcase
          </p>
        </div>
      </header>

      <main className="dashboard-main">
        <div className="dashboard-intro">
          <h2>Welcome to Our Dashboard</h2>
          <p>
            Explore interactive visualizations built with modern web technologies.
            Each team member has created unique views showcasing data visualization expertise.
          </p>
        </div>

        <div className="team-grid">
          {teamMembers.map((member) => (
            <div key={member.path} className="team-card">
              <div 
                className="team-card-header"
                style={{ background: member.gradient }}
              >
                <div className="team-avatar">
                  {member.name.charAt(0)}
                </div>
                <h3 className="team-name">{member.name}</h3>
              </div>
              
              <div className="team-card-body">
                <p className="team-description">
                  Explore {member.name}'s data visualizations
                </p>
                <div className="views-list">
                  {member.views.map((view) => (
                    <Link
                      key={view.path}
                      to={`/${member.path}/${view.path}`}
                      className="view-link"
                      style={{ '--hover-color': member.color }}
                    >
                      <span className="view-icon">📈</span>
                      <span className="view-name">{view.name}</span>
                      <span className="view-arrow">→</span>
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="tech-stack">
          <h3>Built With</h3>
          <div className="tech-badges">
            <span className="tech-badge">React</span>
            <span className="tech-badge">Vega-Lite</span>
            <span className="tech-badge">JavaScript</span>
            <span className="tech-badge">Vite</span>
            <span className="tech-badge">Modern CSS</span>
          </div>
        </div>
      </main>

      <footer className="dashboard-footer">
        <p>Deployed on Vercel • Built with ❤️ for data visualization</p>
      </footer>
    </div>
  )
}

export default Dashboard

