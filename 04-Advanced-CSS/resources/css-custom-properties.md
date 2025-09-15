# CSS Custom Properties (CSS Variables) - Complete Guide

## Table of Contents
1. [Introduction to CSS Custom Properties](#introduction-to-css-custom-properties)
2. [Basic Syntax and Usage](#basic-syntax-and-usage)
3. [Scope and Inheritance](#scope-and-inheritance)
4. [Advanced Techniques](#advanced-techniques)
5. [JavaScript Integration](#javascript-integration)
6. [Performance Considerations](#performance-considerations)
7. [Browser Support](#browser-support)
8. [Best Practices](#best-practices)

## Introduction to CSS Custom Properties

CSS Custom Properties (also known as CSS Variables) allow you to store values that can be reused throughout your stylesheet. They provide a way to create dynamic, maintainable, and themeable CSS.

### Benefits
- **Maintainability**: Change values in one place
- **Dynamic theming**: Easy theme switching
- **JavaScript integration**: Can be modified with JavaScript
- **Cascading**: Inherit and override like other CSS properties
- **Fallbacks**: Provide default values

## Basic Syntax and Usage

### Defining Custom Properties
```css
:root {
  --primary-color: #3498db;
  --secondary-color: #2ecc71;
  --font-size-base: 16px;
  --spacing-unit: 8px;
  --border-radius: 4px;
}
```

### Using Custom Properties
```css
.button {
  background-color: var(--primary-color);
  font-size: var(--font-size-base);
  padding: var(--spacing-unit) calc(var(--spacing-unit) * 2);
  border-radius: var(--border-radius);
}
```

### Fallback Values
```css
.element {
  color: var(--text-color, #333); /* Fallback to #333 if --text-color not defined */
  margin: var(--spacing, 10px 20px); /* Fallback to 10px 20px */
}
```

## Scope and Inheritance

### Global Scope
```css
:root {
  --global-color: blue;
}

/* Available everywhere */
.element {
  color: var(--global-color);
}
```

### Element Scope
```css
.card {
  --card-bg: white;
  --card-shadow: 0 2px 4px rgba(0,0,0,0.1);
  background: var(--card-bg);
  box-shadow: var(--card-shadow);
}

/* --card-bg and --card-shadow only available in .card and its children */
```

### Component Scope
```css
.modal {
  --modal-z-index: 1000;
  --modal-bg: rgba(0,0,0,0.5);
  z-index: var(--modal-z-index);
  background: var(--modal-bg);
}

.modal__content {
  /* Inherits --modal-z-index and --modal-bg */
  background: white;
}
```

### Overriding Variables
```css
:root {
  --theme-color: blue;
}

.dark-theme {
  --theme-color: darkblue; /* Overrides the root value */
}

.special-element {
  --theme-color: red; /* Overrides for this element only */
}
```

## Advanced Techniques

### Dynamic Theming
```css
:root {
  --bg-primary: #ffffff;
  --text-primary: #333333;
  --accent-color: #007bff;
}

[data-theme="dark"] {
  --bg-primary: #1a1a1a;
  --text-primary: #ffffff;
  --accent-color: #0d6efd;
}

[data-theme="high-contrast"] {
  --bg-primary: #000000;
  --text-primary: #ffffff;
  --accent-color: #ffff00;
}

body {
  background-color: var(--bg-primary);
  color: var(--text-primary);
}

.button {
  background-color: var(--accent-color);
}
```

### Responsive Design with Variables
```css
:root {
  --container-padding: 1rem;
  --font-size-base: 16px;
  --grid-gap: 1rem;
}

@media (min-width: 768px) {
  :root {
    --container-padding: 2rem;
    --font-size-base: 18px;
    --grid-gap: 2rem;
  }
}

@media (min-width: 1024px) {
  :root {
    --container-padding: 3rem;
    --font-size-base: 20px;
    --grid-gap: 3rem;
  }
}

.container {
  padding: var(--container-padding);
  font-size: var(--font-size-base);
}

.grid {
  gap: var(--grid-gap);
}
```

### Mathematical Operations
```css
:root {
  --base-size: 16px;
  --scale-factor: 1.25;
}

/* Using calc() for calculations */
.heading-1 {
  font-size: calc(var(--base-size) * var(--scale-factor) * var(--scale-factor) * var(--scale-factor));
}

.heading-2 {
  font-size: calc(var(--base-size) * var(--scale-factor) * var(--scale-factor));
}

.heading-3 {
  font-size: calc(var(--base-size) * var(--scale-factor));
}
```

### Complex Values
```css
:root {
  --gradient-primary: linear-gradient(45deg, #667eea 0%, #764ba2 100%);
  --shadow-elevation-1: 0 1px 3px rgba(0,0,0,0.12), 0 1px 2px rgba(0,0,0,0.24);
  --shadow-elevation-2: 0 3px 6px rgba(0,0,0,0.16), 0 3px 6px rgba(0,0,0,0.23);
  --transition-smooth: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
}

.card {
  background: var(--gradient-primary);
  box-shadow: var(--shadow-elevation-1);
  transition: var(--transition-smooth);
}

.card:hover {
  box-shadow: var(--shadow-elevation-2);
}
```

### Component Variants
```css
.button {
  --button-padding: 0.75rem 1.5rem;
  --button-bg: #007bff;
  --button-color: white;
  --button-border: none;
  --button-radius: 0.375rem;
  
  padding: var(--button-padding);
  background: var(--button-bg);
  color: var(--button-color);
  border: var(--button-border);
  border-radius: var(--button-radius);
}

.button--secondary {
  --button-bg: #6c757d;
}

.button--success {
  --button-bg: #28a745;
}

.button--large {
  --button-padding: 1rem 2rem;
  --button-radius: 0.5rem;
}

.button--small {
  --button-padding: 0.5rem 1rem;
  --button-radius: 0.25rem;
}
```

## JavaScript Integration

### Reading Custom Properties
```javascript
// Get computed value
const rootStyles = getComputedStyle(document.documentElement);
const primaryColor = rootStyles.getPropertyValue('--primary-color').trim();

// Get property from specific element
const element = document.querySelector('.card');
const cardBg = getComputedStyle(element).getPropertyValue('--card-bg').trim();
```

### Setting Custom Properties
```javascript
// Set on root element
document.documentElement.style.setProperty('--primary-color', '#ff6b6b');

// Set on specific element
const element = document.querySelector('.card');
element.style.setProperty('--card-bg', '#f8f9fa');

// Set with fallback
element.style.setProperty('--new-variable', 'value', 'important');
```

### Dynamic Theme Switching
```javascript
class ThemeManager {
  constructor() {
    this.themes = {
      light: {
        '--bg-primary': '#ffffff',
        '--text-primary': '#333333',
        '--accent-color': '#007bff'
      },
      dark: {
        '--bg-primary': '#1a1a1a',
        '--text-primary': '#ffffff',
        '--accent-color': '#0d6efd'
      }
    };
  }

  setTheme(themeName) {
    const theme = this.themes[themeName];
    if (!theme) return;

    const root = document.documentElement;
    Object.entries(theme).forEach(([property, value]) => {
      root.style.setProperty(property, value);
    });
  }
}

// Usage
const themeManager = new ThemeManager();
themeManager.setTheme('dark');
```

### Animation with Custom Properties
```javascript
// Animate custom property
function animateProperty(element, property, from, to, duration) {
  const start = performance.now();
  
  function update(currentTime) {
    const elapsed = currentTime - start;
    const progress = Math.min(elapsed / duration, 1);
    
    // Easing function
    const easeInOut = progress < 0.5 
      ? 2 * progress * progress 
      : 1 - Math.pow(-2 * progress + 2, 2) / 2;
    
    const current = from + (to - from) * easeInOut;
    element.style.setProperty(property, current);
    
    if (progress < 1) {
      requestAnimationFrame(update);
    }
  }
  
  requestAnimationFrame(update);
}

// Usage
const element = document.querySelector('.animated');
animateProperty(element, '--rotation', 0, 360, 1000);
```

## Performance Considerations

### When to Use Custom Properties
✅ **Good for:**
- Theme values (colors, fonts, spacing)
- Values that change dynamically
- Values used in multiple places
- Values that need JavaScript control

❌ **Avoid for:**
- Values used only once
- Performance-critical animations
- Very large numbers of variables

### Optimization Tips
```css
/* Good: Group related variables */
:root {
  /* Colors */
  --color-primary: #007bff;
  --color-secondary: #6c757d;
  --color-success: #28a745;
  
  /* Spacing */
  --spacing-xs: 0.25rem;
  --spacing-sm: 0.5rem;
  --spacing-md: 1rem;
  --spacing-lg: 1.5rem;
  --spacing-xl: 3rem;
}

/* Avoid: Too many granular variables */
:root {
  --margin-top-1: 1px;
  --margin-top-2: 2px;
  --margin-top-3: 3px;
  /* ... hundreds more */
}
```

### CSS-in-JS Integration
```javascript
// React example
const Button = styled.button`
  background-color: ${props => props.theme.colors.primary};
  padding: ${props => props.theme.spacing.md};
  border-radius: ${props => props.theme.borderRadius};
`;

// Or with CSS custom properties
const Button = styled.button`
  background-color: var(--color-primary);
  padding: var(--spacing-md);
  border-radius: var(--border-radius);
`;
```

## Browser Support

### Support Status
- **Chrome**: 49+
- **Firefox**: 31+
- **Safari**: 9.1+
- **Edge**: 15+

### Fallback Strategy
```css
/* Fallback for older browsers */
.button {
  background-color: #007bff; /* Fallback */
  background-color: var(--primary-color, #007bff);
  padding: 1rem; /* Fallback */
  padding: var(--button-padding, 1rem);
}

/* Feature detection */
@supports (--css: variables) {
  .modern-feature {
    /* Use custom properties */
    color: var(--text-color);
  }
}

@supports not (--css: variables) {
  .modern-feature {
    /* Fallback styles */
    color: #333;
  }
}
```

## Best Practices

### Naming Conventions
```css
/* Use semantic names */
:root {
  --color-primary: #007bff;
  --color-text-heading: #212529;
  --spacing-section: 4rem;
  --font-family-heading: 'Roboto', sans-serif;
}

/* Avoid generic names */
:root {
  --blue: #007bff;
  --big: 4rem;
  --font: 'Roboto', sans-serif;
}
```

### Organization
```css
/* Group by category */
:root {
  /* === COLORS === */
  --color-primary: #007bff;
  --color-secondary: #6c757d;
  --color-success: #28a745;
  --color-danger: #dc3545;
  
  /* === TYPOGRAPHY === */
  --font-family-base: 'Inter', sans-serif;
  --font-family-heading: 'Poppins', sans-serif;
  --font-size-base: 1rem;
  --line-height-base: 1.5;
  
  /* === SPACING === */
  --spacing-xs: 0.25rem;
  --spacing-sm: 0.5rem;
  --spacing-md: 1rem;
  --spacing-lg: 1.5rem;
  --spacing-xl: 3rem;
  
  /* === LAYOUT === */
  --container-max-width: 1200px;
  --border-radius: 0.375rem;
  --box-shadow: 0 0.125rem 0.25rem rgba(0, 0, 0, 0.075);
}
```

### Documentation
```css
/**
 * CSS Custom Properties
 * 
 * Color System:
 * --color-primary: Main brand color
 * --color-secondary: Secondary brand color
 * 
 * Typography:
 * --font-size-base: Base font size (16px)
 * --line-height-base: Base line height (1.5)
 * 
 * Spacing Scale:
 * --spacing-xs: 4px
 * --spacing-sm: 8px
 * --spacing-md: 16px
 * --spacing-lg: 24px
 * --spacing-xl: 48px
 */

:root {
  --color-primary: #007bff;
  --color-secondary: #6c757d;
  --font-size-base: 1rem;
  --line-height-base: 1.5;
  --spacing-xs: 0.25rem;
  --spacing-sm: 0.5rem;
  --spacing-md: 1rem;
  --spacing-lg: 1.5rem;
  --spacing-xl: 3rem;
}
```

### Testing and Validation
```javascript
// Validate custom properties exist
function validateCustomProperties() {
  const requiredProperties = [
    '--color-primary',
    '--color-secondary',
    '--font-size-base',
    '--spacing-md'
  ];
  
  const rootStyles = getComputedStyle(document.documentElement);
  
  requiredProperties.forEach(prop => {
    const value = rootStyles.getPropertyValue(prop);
    if (!value) {
      console.warn(`Missing custom property: ${prop}`);
    }
  });
}

// Run validation
validateCustomProperties();
```

## Common Patterns

### Design System
```css
/* tokens.css - Design tokens */
:root {
  /* Colors */
  --color-primary-50: #eff6ff;
  --color-primary-100: #dbeafe;
  --color-primary-500: #3b82f6;
  --color-primary-900: #1e3a8a;
  
  /* Typography */
  --font-size-xs: 0.75rem;
  --font-size-sm: 0.875rem;
  --font-size-base: 1rem;
  --font-size-lg: 1.125rem;
  --font-size-xl: 1.25rem;
  
  /* Spacing */
  --space-1: 0.25rem;
  --space-2: 0.5rem;
  --space-3: 0.75rem;
  --space-4: 1rem;
  --space-5: 1.25rem;
}

/* components.css - Component styles */
.button {
  --button-bg: var(--color-primary-500);
  --button-color: white;
  --button-padding: var(--space-3) var(--space-4);
  
  background: var(--button-bg);
  color: var(--button-color);
  padding: var(--button-padding);
}
```

### Theme Switching
```css
/* Light theme (default) */
:root {
  --bg-primary: #ffffff;
  --bg-secondary: #f8f9fa;
  --text-primary: #212529;
  --text-secondary: #6c757d;
  --border-color: #dee2e6;
}

/* Dark theme */
[data-theme="dark"] {
  --bg-primary: #1a1a1a;
  --bg-secondary: #2d2d2d;
  --text-primary: #ffffff;
  --text-secondary: #adb5bd;
  --border-color: #495057;
}

/* High contrast theme */
[data-theme="high-contrast"] {
  --bg-primary: #000000;
  --bg-secondary: #000000;
  --text-primary: #ffffff;
  --text-secondary: #ffffff;
  --border-color: #ffffff;
}
```

This comprehensive guide covers all aspects of CSS Custom Properties, from basic usage to advanced techniques and best practices. Use these patterns to create maintainable, themeable, and dynamic CSS.
