import React from 'react'
import './Card.css'

export const Card = ({
  children,
  title,
  subtitle,
  footer,
  variant = 'default',
  className = '',
  ...props
}) => {
  return (
    <article
      className={`ds-card ds-card--${variant} ${className}`}
      {...props}
    >
      {(title || subtitle) && (
        <header className="ds-card-header">
          {title && <h3 className="ds-card-title">{title}</h3>}
          {subtitle && <p className="ds-card-subtitle">{subtitle}</p>}
        </header>
      )}
      <div className="ds-card-body">
        {children}
      </div>
      {footer && (
        <footer className="ds-card-footer">
          {footer}
        </footer>
      )}
    </article>
  )
}
