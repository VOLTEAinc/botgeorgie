import React from 'react'
import { Link, useLocation } from 'react-router-dom'

export const Header: React.FC = () => {
  const location = useLocation()

  return (
    <header style={{
      borderBottom: '1px solid var(--border-color)',
      backgroundColor: 'var(--bg-card)',
      position: 'sticky',
      top: 0,
      zIndex: 100,
      backdropFilter: 'blur(8px)'
    }}>
      <div className="container">
        <nav className="flex-between" style={{ padding: 'var(--spacing-md) 0' }}>
          <Link 
            to="/" 
            style={{ 
              fontSize: 'var(--font-size-xl)', 
              fontWeight: 600,
              color: 'var(--color-primary)',
              textDecoration: 'none'
            }}
          >
            🚀 Blofin Autopilot
          </Link>
          
          <div className="flex" style={{ gap: 'var(--spacing-lg)' }}>
            <Link
              to="/"
              style={{
                color: location.pathname === '/' ? 'var(--color-primary)' : 'var(--text-secondary)',
                fontWeight: location.pathname === '/' ? 500 : 400,
                textDecoration: 'none',
                padding: 'var(--spacing-xs) var(--spacing-sm)',
                borderRadius: 'var(--border-radius)'
              }}
            >
              Inicio
            </Link>
            <Link
              to="/dashboard"
              style={{
                color: location.pathname === '/dashboard' ? 'var(--color-primary)' : 'var(--text-secondary)',
                fontWeight: location.pathname === '/dashboard' ? 500 : 400,
                textDecoration: 'none',
                padding: 'var(--spacing-xs) var(--spacing-sm)',
                borderRadius: 'var(--border-radius)'
              }}
            >
              Dashboard
            </Link>
          </div>
        </nav>
      </div>
    </header>
  )
}
