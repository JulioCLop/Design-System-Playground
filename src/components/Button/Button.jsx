import React from 'react'
import './Button.css'

export const Button = ({
  children,
  variant = 'primary',
  size = 'md',
  disabled = false,
  onClick,
  type = 'button',
  'aria-label': ariaLabel,
  className = '',
  ...props
}) => {
  const baseClasses = 'ds-button'
  const variantClass = `ds-button--${variant}`
  const sizeClass = `ds-button--${size}`
  const disabledClass = disabled ? 'ds-button--disabled' : ''
  
  const classes = [baseClasses, variantClass, sizeClass, disabledClass, className]
    .filter(Boolean)
    .join(' ')

  return (
    <button
      type={type}
      className={classes}
      onClick={onClick}
      disabled={disabled}
      aria-label={ariaLabel}
      aria-disabled={disabled}
      {...props}
    >
      {children}
    </button>
  )
}
