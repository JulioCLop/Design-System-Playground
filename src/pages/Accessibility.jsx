import React from 'react'
import { Card } from '../components'
import './Accessibility.css'

export const Accessibility = () => {
  return (
    <div className="ds-accessibility">
      <header className="ds-page-header">
        <h1 className="ds-page-title">Accessibility</h1>
        <p className="ds-page-description">
          Our design system is built with accessibility as a core principle. Every component 
          follows WCAG 2.1 AA standards and includes proper ARIA attributes, keyboard navigation, 
          and screen reader support.
        </p>
      </header>

      <section className="ds-section">
        <h2 className="ds-section-title">WCAG 2.1 AA Compliance</h2>
        <p className="ds-section-description">
          All components in this design system meet or exceed WCAG 2.1 Level AA standards.
        </p>
        <div className="ds-grid ds-grid--2">
          <Card
            title="Color Contrast"
            subtitle="WCAG 2.1 AA compliant"
          >
            <p>
              All text meets the minimum contrast ratio of 4.5:1 for normal text and 3:1 for large text. 
              Interactive elements have a contrast ratio of at least 3:1.
            </p>
            <ul className="ds-checklist">
              <li>✓ Normal text: 4.5:1 contrast ratio</li>
              <li>✓ Large text: 3:1 contrast ratio</li>
              <li>✓ Interactive elements: 3:1 contrast ratio</li>
            </ul>
          </Card>
          <Card
            title="Keyboard Navigation"
            subtitle="Fully keyboard accessible"
          >
            <p>
              All interactive elements can be accessed and operated using only a keyboard. 
              Focus indicators are clearly visible.
            </p>
            <ul className="ds-checklist">
              <li>✓ Tab navigation support</li>
              <li>✓ Visible focus indicators</li>
              <li>✓ Logical tab order</li>
              <li>✓ Keyboard shortcuts where appropriate</li>
            </ul>
          </Card>
          <Card
            title="Screen Reader Support"
            subtitle="ARIA attributes included"
          >
            <p>
              All components include proper ARIA attributes, labels, and descriptions 
              for screen reader users.
            </p>
            <ul className="ds-checklist">
              <li>✓ Semantic HTML elements</li>
              <li>✓ ARIA labels and descriptions</li>
              <li>✓ Role attributes</li>
              <li>✓ Live regions for dynamic content</li>
            </ul>
          </Card>
          <Card
            title="Form Accessibility"
            subtitle="Labels and error handling"
          >
            <p>
              All form inputs have associated labels, error messages are properly announced, 
              and required fields are clearly indicated.
            </p>
            <ul className="ds-checklist">
              <li>✓ Label associations</li>
              <li>✓ Error announcements</li>
              <li>✓ Required field indicators</li>
              <li>✓ Helper text support</li>
            </ul>
          </Card>
        </div>
      </section>

      <section className="ds-section">
        <h2 className="ds-section-title">ARIA Patterns</h2>
        <p className="ds-section-description">
          Our components implement standard ARIA patterns to ensure compatibility with 
          assistive technologies.
        </p>
        <Card>
          <div className="ds-aria-patterns">
            <div className="ds-aria-pattern">
              <h3 className="ds-aria-pattern-title">Buttons</h3>
              <div className="ds-code-block">
                <code>{`<button
  aria-label="Close dialog"
  aria-disabled={disabled}
>
  Close
</button>`}</code>
              </div>
            </div>
            <div className="ds-aria-pattern">
              <h3 className="ds-aria-pattern-title">Form Inputs</h3>
              <div className="ds-code-block">
                <code>{`<input
  id="email"
  type="email"
  aria-invalid={error ? 'true' : 'false'}
  aria-describedby="email-error email-helper"
  aria-required={required}
/>`}</code>
              </div>
            </div>
            <div className="ds-aria-pattern">
              <h3 className="ds-aria-pattern-title">Error Messages</h3>
              <div className="ds-code-block">
                <code>{`<div
  id="email-error"
  role="alert"
  aria-live="polite"
>
  {error}
</div>`}</code>
              </div>
            </div>
          </div>
        </Card>
      </section>

      <section className="ds-section">
        <h2 className="ds-section-title">Best Practices</h2>
        <p className="ds-section-description">
          Guidelines for using our components in an accessible way.
        </p>
        <Card>
          <div className="ds-best-practices">
            <div className="ds-practice-item">
              <h3 className="ds-practice-title">1. Always Provide Labels</h3>
              <p>
                Every form input should have an associated label. Use the <code>label</code> prop 
                on Input components, or provide an <code>aria-label</code> for icon-only buttons.
              </p>
            </div>
            <div className="ds-practice-item">
              <h3 className="ds-practice-title">2. Use Semantic HTML</h3>
              <p>
                Our components use semantic HTML elements (button, input, article, etc.) 
                to provide meaning to assistive technologies.
              </p>
            </div>
            <div className="ds-practice-item">
              <h3 className="ds-practice-title">3. Provide Error Feedback</h3>
              <p>
                Always provide clear error messages that are announced to screen readers. 
                Use the <code>error</code> prop on Input components.
              </p>
            </div>
            <div className="ds-practice-item">
              <h3 className="ds-practice-title">4. Test with Screen Readers</h3>
              <p>
                Test your implementations with screen readers like NVDA, JAWS, or VoiceOver 
                to ensure a good experience for all users.
              </p>
            </div>
            <div className="ds-practice-item">
              <h3 className="ds-practice-title">5. Maintain Focus Management</h3>
              <p>
                When opening modals or dialogs, manage focus appropriately. Return focus 
                to the triggering element when closing.
              </p>
            </div>
            <div className="ds-practice-item">
              <h3 className="ds-practice-title">6. Use Sufficient Color Contrast</h3>
              <p>
                Our color tokens are designed to meet contrast requirements, but always verify 
                when creating custom combinations.
              </p>
            </div>
          </div>
        </Card>
      </section>

      <section className="ds-section">
        <h2 className="ds-section-title">Testing Resources</h2>
        <p className="ds-section-description">
          Tools and resources for testing accessibility.
        </p>
        <div className="ds-grid ds-grid--2">
          <Card
            title="Screen Readers"
            subtitle="Test with assistive technologies"
          >
            <ul className="ds-resource-list">
              <li><strong>NVDA</strong> - Free screen reader for Windows</li>
              <li><strong>JAWS</strong> - Popular Windows screen reader</li>
              <li><strong>VoiceOver</strong> - Built-in macOS/iOS screen reader</li>
              <li><strong>TalkBack</strong> - Android screen reader</li>
            </ul>
          </Card>
          <Card
            title="Testing Tools"
            subtitle="Automated accessibility testing"
          >
            <ul className="ds-resource-list">
              <li><strong>axe DevTools</strong> - Browser extension</li>
              <li><strong>WAVE</strong> - Web accessibility evaluation tool</li>
              <li><strong>Lighthouse</strong> - Built into Chrome DevTools</li>
              <li><strong>Pa11y</strong> - Command-line testing tool</li>
            </ul>
          </Card>
        </div>
      </section>
    </div>
  )
}
