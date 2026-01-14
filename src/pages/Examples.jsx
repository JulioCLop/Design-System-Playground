import React, { useState } from 'react'
import { Button, Input, Card, Badge } from '../components'
import './Examples.css'

export const Examples = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  })
  const [errors, setErrors] = useState({})
  const [submitted, setSubmitted] = useState(false)

  const handleChange = (field) => (e) => {
    setFormData({ ...formData, [field]: e.target.value })
    if (errors[field]) {
      setErrors({ ...errors, [field]: '' })
    }
  }

  const validate = () => {
    const newErrors = {}
    if (!formData.name.trim()) {
      newErrors.name = 'Name is required'
    }
    if (!formData.email.trim()) {
      newErrors.email = 'Email is required'
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Email is invalid'
    }
    if (!formData.message.trim()) {
      newErrors.message = 'Message is required'
    }
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (validate()) {
      setSubmitted(true)
      setTimeout(() => {
        setSubmitted(false)
        setFormData({ name: '', email: '', message: '' })
      }, 3000)
    }
  }

  return (
    <div className="ds-examples">
      <header className="ds-page-header">
        <h1 className="ds-page-title">Usage Examples</h1>
        <p className="ds-page-description">
          Real-world examples showing how to combine components and tokens to build 
          complete user interfaces.
        </p>
      </header>

      <section className="ds-section">
        <h2 className="ds-section-title">Contact Form</h2>
        <p className="ds-section-description">
          A complete form example with validation, error handling, and accessibility features.
        </p>
        <Card title="Contact Us" subtitle="Fill out the form below to get in touch">
          {submitted ? (
            <div className="ds-form-success" role="alert">
              <Badge variant="success" size="lg">✓</Badge>
              <p>Thank you! Your message has been sent successfully.</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="ds-form">
              <Input
                label="Full Name"
                value={formData.name}
                onChange={handleChange('name')}
                placeholder="John Doe"
                required
                error={errors.name}
              />
              <Input
                label="Email Address"
                type="email"
                value={formData.email}
                onChange={handleChange('email')}
                placeholder="you@example.com"
                required
                error={errors.email}
              />
              <Input
                label="Message"
                value={formData.message}
                onChange={handleChange('message')}
                placeholder="Your message here..."
                required
                error={errors.message}
                helperText="Please provide as much detail as possible"
              />
              <div className="ds-form-actions">
                <Button type="submit" variant="primary">
                  Send Message
                </Button>
                <Button type="button" variant="tertiary" onClick={() => {
                  setFormData({ name: '', email: '', message: '' })
                  setErrors({})
                }}>
                  Clear
                </Button>
              </div>
            </form>
          )}
        </Card>
      </section>

      <section className="ds-section">
        <h2 className="ds-section-title">Dashboard Card</h2>
        <p className="ds-section-description">
          A dashboard-style card with metrics and actions.
        </p>
        <div className="ds-grid ds-grid--3">
          <Card
            title="Total Users"
            subtitle="Active users this month"
            footer={
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <Badge variant="success">+12%</Badge>
                <Button variant="tertiary" size="sm">View Details</Button>
              </div>
            }
          >
            <div className="ds-metric">
              <span className="ds-metric-value">1,234</span>
              <span className="ds-metric-change">↑ 12% from last month</span>
            </div>
          </Card>
          <Card
            title="Revenue"
            subtitle="Total revenue this month"
            footer={
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <Badge variant="primary">+8%</Badge>
                <Button variant="tertiary" size="sm">View Details</Button>
              </div>
            }
          >
            <div className="ds-metric">
              <span className="ds-metric-value">$45,678</span>
              <span className="ds-metric-change">↑ 8% from last month</span>
            </div>
          </Card>
          <Card
            title="Orders"
            subtitle="Total orders this month"
            footer={
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <Badge variant="warning">-3%</Badge>
                <Button variant="tertiary" size="sm">View Details</Button>
              </div>
            }
          >
            <div className="ds-metric">
              <span className="ds-metric-value">567</span>
              <span className="ds-metric-change">↓ 3% from last month</span>
            </div>
          </Card>
        </div>
      </section>

      <section className="ds-section">
        <h2 className="ds-section-title">Action Buttons</h2>
        <p className="ds-section-description">
          Common button patterns for different actions and contexts.
        </p>
        <Card>
          <div className="ds-example-group">
            <div className="ds-example-item">
              <h3 className="ds-example-label">Primary Action</h3>
              <div className="ds-example-content">
                <Button variant="primary">Save Changes</Button>
                <Button variant="secondary">Cancel</Button>
              </div>
            </div>
            <div className="ds-example-item">
              <h3 className="ds-example-label">Destructive Action</h3>
              <div className="ds-example-content">
                <Button variant="danger">Delete Account</Button>
                <Button variant="tertiary">Cancel</Button>
              </div>
            </div>
            <div className="ds-example-item">
              <h3 className="ds-example-label">Icon with Text</h3>
              <div className="ds-example-content">
                <Button variant="primary">
                  <span style={{ marginRight: '0.5rem' }}>📥</span>
                  Download
                </Button>
                <Button variant="secondary">
                  <span style={{ marginRight: '0.5rem' }}>📤</span>
                  Upload
                </Button>
              </div>
            </div>
          </div>
        </Card>
      </section>
    </div>
  )
}
