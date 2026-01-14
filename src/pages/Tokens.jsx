import React from 'react'
import { colors, typography, spacing, shadows, borderRadius } from '../tokens'
import { Card } from '../components'
import './Tokens.css'

const ColorSwatch = ({ name, value }) => (
  <div className="ds-color-swatch">
    <div className="ds-color-swatch-preview" style={{ backgroundColor: value }} />
    <div className="ds-color-swatch-info">
      <div className="ds-color-swatch-name">{name}</div>
      <div className="ds-color-swatch-value">{value}</div>
    </div>
  </div>
)

export const Tokens = () => {
  return (
    <div className="ds-tokens">
      <header className="ds-page-header">
        <h1 className="ds-page-title">Design Tokens</h1>
        <p className="ds-page-description">
          Design tokens are the visual design atoms of the design system—specifically, 
          they are named entities that store visual design attributes.
        </p>
      </header>

      <section className="ds-section">
        <h2 className="ds-section-title">Colors</h2>
        <p className="ds-section-description">
          Our color system is built on a foundation of primary, neutral, and semantic colors.
        </p>

        <div className="ds-token-group">
          <h3 className="ds-token-group-title">Primary Palette</h3>
          <div className="ds-color-grid">
            {Object.entries(colors.primary).map(([key, value]) => (
              <ColorSwatch key={key} name={`primary.${key}`} value={value} />
            ))}
          </div>
        </div>

        <div className="ds-token-group">
          <h3 className="ds-token-group-title">Neutral Palette</h3>
          <div className="ds-color-grid">
            {Object.entries(colors.neutral).map(([key, value]) => (
              <ColorSwatch key={key} name={`neutral.${key}`} value={value} />
            ))}
          </div>
        </div>

        <div className="ds-token-group">
          <h3 className="ds-token-group-title">Semantic Colors</h3>
          <div className="ds-color-grid">
            {Object.entries(colors.success).map(([key, value]) => (
              <ColorSwatch key={key} name={`success.${key}`} value={value} />
            ))}
          </div>
          <div className="ds-color-grid">
            {Object.entries(colors.warning).map(([key, value]) => (
              <ColorSwatch key={key} name={`warning.${key}`} value={value} />
            ))}
          </div>
          <div className="ds-color-grid">
            {Object.entries(colors.error).map(([key, value]) => (
              <ColorSwatch key={key} name={`error.${key}`} value={value} />
            ))}
          </div>
        </div>
      </section>

      <section className="ds-section">
        <h2 className="ds-section-title">Typography</h2>
        <Card>
          <div className="ds-typography-demo">
            <div className="ds-typography-item">
              <div className="ds-typography-label">Font Family (Sans)</div>
              <div style={{ fontFamily: typography.fontFamily.sans }}>
                The quick brown fox jumps over the lazy dog
              </div>
            </div>
            <div className="ds-typography-item">
              <div className="ds-typography-label">Font Family (Mono)</div>
              <div style={{ fontFamily: typography.fontFamily.mono }}>
                const token = 'value';
              </div>
            </div>
            {Object.entries(typography.fontSize).map(([key, value]) => (
              <div key={key} className="ds-typography-item">
                <div className="ds-typography-label">Font Size ({key})</div>
                <div style={{ fontSize: value }}>Sample text at {value}</div>
              </div>
            ))}
            {Object.entries(typography.fontWeight).map(([key, value]) => (
              <div key={key} className="ds-typography-item">
                <div className="ds-typography-label">Font Weight ({key})</div>
                <div style={{ fontWeight: value }}>Sample text with {key} weight</div>
              </div>
            ))}
          </div>
        </Card>
      </section>

      <section className="ds-section">
        <h2 className="ds-section-title">Spacing</h2>
        <Card>
          <div className="ds-spacing-demo">
            {Object.entries(spacing).map(([key, value]) => (
              <div key={key} className="ds-spacing-item">
                <div className="ds-spacing-label">{key}</div>
                <div className="ds-spacing-value">{value}</div>
                <div className="ds-spacing-visual" style={{ width: value, height: value, backgroundColor: '#0ea5e9' }} />
              </div>
            ))}
          </div>
        </Card>
      </section>

      <section className="ds-section">
        <h2 className="ds-section-title">Shadows</h2>
        <Card>
          <div className="ds-shadow-demo">
            {Object.entries(shadows).map(([key, value]) => (
              <div key={key} className="ds-shadow-item">
                <div className="ds-shadow-label">{key}</div>
                <div className="ds-shadow-preview" style={{ boxShadow: value }}>
                  Preview
                </div>
              </div>
            ))}
          </div>
        </Card>
      </section>

      <section className="ds-section">
        <h2 className="ds-section-title">Border Radius</h2>
        <Card>
          <div className="ds-radius-demo">
            {Object.entries(borderRadius).map(([key, value]) => (
              <div key={key} className="ds-radius-item">
                <div className="ds-radius-label">{key}</div>
                <div className="ds-radius-value">{value}</div>
                <div 
                  className="ds-radius-preview" 
                  style={{ borderRadius: value, backgroundColor: '#0ea5e9' }}
                />
              </div>
            ))}
          </div>
        </Card>
      </section>
    </div>
  )
}
