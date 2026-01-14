import React from 'react'
import { Link } from 'react-router-dom'
import { Card } from '../components'
import './Home.css'

export const Home = () => {
  return (
    <div className="ds-home">
      <header className="ds-page-header">
        <h1 className="ds-page-title">Design System Playground</h1>
        <p className="ds-page-description">
          A comprehensive design system with accessibility-first components, design tokens, 
          documentation, and usage examples—built like a real product team would.
        </p>
      </header>

      <section className="ds-section">
        <div className="ds-grid ds-grid--3">
          <Card
            title="Design Tokens"
            subtitle="Colors, typography, spacing, and more"
          >
            <p>
              Explore our comprehensive token system that provides consistency 
              across all components and applications.
            </p>
            <Link to="/tokens" className="ds-card-link">
              View Tokens →
            </Link>
          </Card>

          <Card
            title="Components"
            subtitle="Accessible, reusable UI components"
          >
            <p>
              Browse our library of accessibility-first components with full 
              ARIA support and keyboard navigation.
            </p>
            <Link to="/components" className="ds-card-link">
              View Components →
            </Link>
          </Card>

          <Card
            title="Usage Examples"
            subtitle="Real-world implementation patterns"
          >
            <p>
              See how to combine components and tokens to build complete 
              user interfaces and experiences.
            </p>
            <Link to="/examples" className="ds-card-link">
              View Examples →
            </Link>
          </Card>
        </div>
      </section>

      <section className="ds-section">
        <h2 className="ds-section-title">Accessibility First</h2>
        <p className="ds-section-description">
          Every component in this design system is built with accessibility as a core principle. 
          We follow WCAG 2.1 AA standards and ensure proper ARIA attributes, keyboard navigation, 
          and screen reader support.
        </p>
        <Link to="/accessibility" className="ds-button-link">
          Learn More About Accessibility →
        </Link>
      </section>

      <section className="ds-section">
        <h2 className="ds-section-title">Key Features</h2>
        <ul className="ds-feature-list">
          <li>
            <strong>Design Tokens:</strong> Centralized design decisions for colors, typography, spacing, and more
          </li>
          <li>
            <strong>Accessible Components:</strong> WCAG 2.1 AA compliant with full keyboard and screen reader support
          </li>
          <li>
            <strong>Comprehensive Documentation:</strong> Usage guidelines, props, and examples for every component
          </li>
          <li>
            <strong>Real-World Examples:</strong> Practical patterns and implementations you can use in production
          </li>
          <li>
            <strong>Modern Stack:</strong> Built with React, following industry best practices
          </li>
        </ul>
      </section>
    </div>
  )
}
