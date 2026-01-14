import React from 'react'
import './Badge.css'

export const Badge = ({
  children,
  variant = 'default',
  size = 'md',
  className = '',
  ...props
}) => {
  return (
    <span
      className={`ds-badge ds-badge--${variant} ds-badge--${size} ${className}`}
      {...props}
    >
      {children}
    </span>
  )
}
