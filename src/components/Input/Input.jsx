import React from 'react'
import './Input.css'

export const Input = ({
  label,
  id,
  type = 'text',
  value,
  onChange,
  placeholder,
  disabled = false,
  required = false,
  error,
  helperText,
  'aria-describedby': ariaDescribedBy,
  className = '',
  ...props
}) => {
  const inputId = id || `input-${Math.random().toString(36).substr(2, 9)}`
  const errorId = error ? `${inputId}-error` : undefined
  const helperId = helperText ? `${inputId}-helper` : undefined
  const describedBy = [errorId, helperId, ariaDescribedBy].filter(Boolean).join(' ') || undefined

  return (
    <div className={`ds-input-wrapper ${className}`}>
      {label && (
        <label htmlFor={inputId} className="ds-input-label">
          {label}
          {required && <span className="ds-input-required" aria-label="required">*</span>}
        </label>
      )}
      <input
        id={inputId}
        type={type}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        disabled={disabled}
        required={required}
        aria-invalid={error ? 'true' : 'false'}
        aria-describedby={describedBy}
        aria-required={required}
        className={`ds-input ${error ? 'ds-input--error' : ''} ${disabled ? 'ds-input--disabled' : ''}`}
        {...props}
      />
      {error && (
        <div id={errorId} className="ds-input-error" role="alert">
          {error}
        </div>
      )}
      {helperText && !error && (
        <div id={helperId} className="ds-input-helper">
          {helperText}
        </div>
      )}
    </div>
  )
}
