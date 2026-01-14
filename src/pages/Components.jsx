import React, { useState } from 'react'
import { Button, Input, Card, Badge } from '../components'
import './Components.css'

export const Components = () => {
  const [inputValue, setInputValue] = useState('')
  const [inputError, setInputError] = useState('')

  const handleInputChange = (e) => {
    setInputValue(e.target.value)
    if (e.target.value.length < 3 && e.target.value.length > 0) {
      setInputError('Input must be at least 3 characters')
    } else {
      setInputError('')
    }
  }

  return (
    <div className="ds-components">
      <header className="ds-page-header">
        <h1 className="ds-page-title">Components</h1>
        <p className="ds-page-description">
          Accessible, reusable UI components built with ARIA attributes, keyboard navigation, 
          and screen reader support.
        </p>
      </header>

      <section className="ds-section">
        <h2 className="ds-section-title">Button</h2>
        <p className="ds-section-description">
          Buttons trigger actions. They communicate what action will occur when the user clicks or touches them.
        </p>
        <Card>
          <div className="ds-component-demo">
            <div className="ds-component-variants">
              <h3 className="ds-component-subtitle">Variants</h3>
              <div className="ds-component-showcase">
                <Button variant="primary">Primary</Button>
                <Button variant="secondary">Secondary</Button>
                <Button variant="tertiary">Tertiary</Button>
                <Button variant="danger">Danger</Button>
              </div>
            </div>
            <div className="ds-component-variants">
              <h3 className="ds-component-subtitle">Sizes</h3>
              <div className="ds-component-showcase">
                <Button size="sm">Small</Button>
                <Button size="md">Medium</Button>
                <Button size="lg">Large</Button>
              </div>
            </div>
            <div className="ds-component-variants">
              <h3 className="ds-component-subtitle">States</h3>
              <div className="ds-component-showcase">
                <Button>Enabled</Button>
                <Button disabled>Disabled</Button>
              </div>
            </div>
          </div>
        </Card>
        <div className="ds-code-block">
          <code>{`<Button variant="primary" size="md" onClick={handleClick}>
  Click me
</Button>`}</code>
        </div>
      </section>

      <section className="ds-section">
        <h2 className="ds-section-title">Input</h2>
        <p className="ds-section-description">
          Input fields allow users to enter and edit text. They include proper labels, 
          error states, and helper text for accessibility.
        </p>
        <Card>
          <div className="ds-component-demo">
            <Input
              label="Email Address"
              type="email"
              placeholder="you@example.com"
              helperText="We'll never share your email"
            />
            <Input
              label="Password"
              type="password"
              placeholder="Enter your password"
              required
            />
            <Input
              label="Username"
              value={inputValue}
              onChange={handleInputChange}
              placeholder="Choose a username"
              error={inputError}
              helperText="Must be at least 3 characters"
            />
            <Input
              label="Disabled Input"
              value="Cannot edit this"
              disabled
            />
          </div>
        </Card>
        <div className="ds-code-block">
          <code>{`<Input
  label="Email Address"
  type="email"
  placeholder="you@example.com"
  helperText="We'll never share your email"
/>`}</code>
        </div>
      </section>

      <section className="ds-section">
        <h2 className="ds-section-title">Card</h2>
        <p className="ds-section-description">
          Cards contain content and actions about a single topic. They provide a flexible 
          container for displaying information.
        </p>
        <div className="ds-grid ds-grid--3">
          <Card
            title="Default Card"
            subtitle="This is a default card variant"
          >
            <p>Card content goes here. This can include any type of content.</p>
          </Card>
          <Card
            title="Elevated Card"
            subtitle="This card has more elevation"
            variant="elevated"
          >
            <p>Elevated cards stand out more with increased shadow.</p>
          </Card>
          <Card
            title="Outlined Card"
            subtitle="This card has a stronger border"
            variant="outlined"
          >
            <p>Outlined cards use a thicker border instead of shadow.</p>
          </Card>
        </div>
        <div className="ds-code-block">
          <code>{`<Card
  title="Card Title"
  subtitle="Card subtitle"
  variant="default"
>
  Card content
</Card>`}</code>
        </div>
      </section>

      <section className="ds-section">
        <h2 className="ds-section-title">Badge</h2>
        <p className="ds-section-description">
          Badges are used to highlight status, categories, or counts. They are small 
          visual indicators that provide additional context.
        </p>
        <Card>
          <div className="ds-component-demo">
            <div className="ds-component-variants">
              <h3 className="ds-component-subtitle">Variants</h3>
              <div className="ds-component-showcase">
                <Badge variant="default">Default</Badge>
                <Badge variant="primary">Primary</Badge>
                <Badge variant="success">Success</Badge>
                <Badge variant="warning">Warning</Badge>
                <Badge variant="error">Error</Badge>
              </div>
            </div>
            <div className="ds-component-variants">
              <h3 className="ds-component-subtitle">Sizes</h3>
              <div className="ds-component-showcase">
                <Badge size="sm">Small</Badge>
                <Badge size="md">Medium</Badge>
                <Badge size="lg">Large</Badge>
              </div>
            </div>
          </div>
        </Card>
        <div className="ds-code-block">
          <code>{`<Badge variant="primary" size="md">
  New
</Badge>`}</code>
        </div>
      </section>
    </div>
  )
}
