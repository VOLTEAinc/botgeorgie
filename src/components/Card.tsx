import React from 'react'

interface CardProps {
  children: React.ReactNode
  title?: string
  className?: string
  onClick?: () => void
}

export const Card: React.FC<CardProps> = ({
  children,
  title,
  className = '',
  onClick
}) => {
  const classes = ['card', className].filter(Boolean).join(' ')
  
  const CardComponent = onClick ? 'button' : 'div'
  
  return (
    <CardComponent
      className={classes}
      onClick={onClick}
      style={onClick ? { cursor: 'pointer', width: '100%', textAlign: 'left' } : undefined}
    >
      {title && <h3 style={{ marginBottom: 'var(--spacing-md)' }}>{title}</h3>}
      {children}
    </CardComponent>
  )
}
