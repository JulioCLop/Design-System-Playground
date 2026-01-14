# Design System Playground

A comprehensive design system built with React, featuring accessibility-first components, design tokens, documentation, and usage examples—built like a real product team would.

## Features

- 🎨 **Design Tokens**: Centralized design decisions for colors, typography, spacing, shadows, and border radius
- ♿ **Accessibility First**: WCAG 2.1 AA compliant components with full ARIA support
- 📦 **Reusable Components**: Button, Input, Card, Badge, and more
- 📚 **Comprehensive Documentation**: Usage guidelines, props, and examples
- 🎯 **Real-World Examples**: Practical patterns and implementations
- ⚡ **Modern Stack**: Built with React and Vite

## Getting Started

### Prerequisites

- Node.js 16+ and npm/yarn

### Installation

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm run dev
```

3. Open your browser to `http://localhost:3000`

### Build for Production

```bash
npm run build
```

## Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── Button/
│   ├── Input/
│   ├── Card/
│   └── Badge/
├── tokens/             # Design tokens
│   ├── colors.js
│   ├── typography.js
│   ├── spacing.js
│   ├── shadows.js
│   └── borderRadius.js
├── pages/              # Application pages
│   ├── Home.jsx
│   ├── Tokens.jsx
│   ├── Components.jsx
│   ├── Examples.jsx
│   └── Accessibility.jsx
└── App.jsx             # Main application component
```

## Components

### Button
Accessible button component with multiple variants and sizes.

```jsx
<Button variant="primary" size="md" onClick={handleClick}>
  Click me
</Button>
```

### Input
Form input with labels, error states, and helper text.

```jsx
<Input
  label="Email Address"
  type="email"
  placeholder="you@example.com"
  helperText="We'll never share your email"
/>
```

### Card
Flexible container for displaying content.

```jsx
<Card
  title="Card Title"
  subtitle="Card subtitle"
  variant="default"
>
  Card content
</Card>
```

### Badge
Small visual indicator for status, categories, or counts.

```jsx
<Badge variant="primary" size="md">
  New
</Badge>
```

## Design Tokens

All design tokens are centralized in the `src/tokens/` directory:

- **Colors**: Primary, neutral, and semantic color palettes
- **Typography**: Font families, sizes, weights, line heights
- **Spacing**: Consistent spacing scale
- **Shadows**: Elevation and depth
- **Border Radius**: Rounded corner values

## Accessibility

This design system is built with accessibility as a core principle:

- ✅ WCAG 2.1 AA compliant
- ✅ Full keyboard navigation support
- ✅ Screen reader compatible with ARIA attributes
- ✅ Proper focus management
- ✅ Color contrast ratios meet standards
- ✅ Semantic HTML throughout

## License

MIT
# Design-System-Playground
