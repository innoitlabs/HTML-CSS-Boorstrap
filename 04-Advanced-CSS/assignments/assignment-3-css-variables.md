# Assignment 3: CSS Custom Properties & Theming System

## Overview
Design and implement a comprehensive theming system using CSS custom properties. Create a multi-theme website that demonstrates advanced CSS variable techniques, dynamic theming, and maintainable CSS architecture.

## Learning Objectives
- Master CSS custom properties (variables) for theming
- Create maintainable and scalable CSS architecture
- Implement dynamic theme switching with JavaScript
- Understand CSS variable scope and inheritance
- Build responsive design systems with variables

## Assignment Requirements

### Part 1: Design System Foundation (30 points)
Create a comprehensive design system using CSS custom properties:

**Color System:**
- Primary, secondary, and accent color palettes
- Semantic colors (success, warning, error, info)
- Neutral colors (grays, whites, blacks)
- Background and surface colors
- Text colors with proper contrast ratios

**Typography System:**
- Font family variables
- Font size scale with mathematical relationships
- Line height and letter spacing variables
- Font weight system

**Spacing System:**
- Consistent spacing scale (4px, 8px, 16px, 24px, 32px, etc.)
- Component-specific spacing variables
- Responsive spacing that scales with screen size

**Component Tokens:**
- Border radius system
- Box shadow system
- Transition and animation variables
- Z-index scale

### Part 2: Theme Implementation (25 points)
Implement multiple themes using CSS custom properties:

**Light Theme (Default):**
- Clean, bright color palette
- High contrast text
- Subtle shadows and borders
- Professional appearance

**Dark Theme:**
- Dark background colors
- Light text colors
- Adjusted contrast ratios
- Modern, sleek appearance

**High Contrast Theme:**
- Maximum contrast ratios
- Bold, distinct colors
- Accessibility-focused design
- Clear visual hierarchy

**Custom Theme:**
- Create your own unique theme
- Demonstrate creative use of variables
- Maintain accessibility standards
- Show personality and brand identity

### Part 3: Dynamic Theming (25 points)
Implement JavaScript-powered theme switching:

**Theme Switcher Interface:**
- Theme selection buttons or dropdown
- Visual preview of each theme
- Smooth transitions between themes
- Persistent theme selection (localStorage)

**Advanced Features:**
- Real-time theme customization
- Color picker integration
- Typography scale adjustment
- Spacing scale modification
- Export/import theme configurations

**Theme Management:**
- Theme validation and error handling
- Fallback themes for unsupported browsers
- Theme inheritance and overrides
- Performance optimization

### Part 4: Responsive Variables (20 points)
Create responsive design using CSS custom properties:

**Breakpoint Variables:**
- Define breakpoint values as variables
- Use variables in media queries
- Create consistent breakpoint system

**Responsive Typography:**
- Fluid typography using clamp() and variables
- Responsive font size scaling
- Adaptive line heights

**Responsive Spacing:**
- Spacing that adapts to screen size
- Component spacing that scales
- Layout spacing variables

**Responsive Components:**
- Components that adapt using variables
- Responsive grid systems
- Adaptive component sizing

## Technical Requirements

### HTML Structure
```html
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>CSS Variables Theming System</title>
    <link rel="stylesheet" href="styles.css">
</head>
<body>
    <div class="app">
        <header class="header">...</header>
        <main class="main">...</main>
        <aside class="theme-controls">...</aside>
    </div>
    <script src="script.js"></script>
</body>
</html>
```

### CSS Architecture
```css
/* 1. CSS Custom Properties */
:root {
  /* Color System */
  --color-primary-50: #eff6ff;
  --color-primary-500: #3b82f6;
  --color-primary-900: #1e3a8a;
  
  /* Typography */
  --font-size-base: 16px;
  --font-size-scale: 1.25;
  
  /* Spacing */
  --spacing-unit: 8px;
  --spacing-xs: calc(var(--spacing-unit) * 0.5);
  --spacing-sm: var(--spacing-unit);
  --spacing-md: calc(var(--spacing-unit) * 2);
  
  /* Components */
  --border-radius: 4px;
  --box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
}

/* 2. Theme Definitions */
[data-theme="light"] {
  --bg-primary: #ffffff;
  --text-primary: #1f2937;
}

[data-theme="dark"] {
  --bg-primary: #1f2937;
  --text-primary: #ffffff;
}

/* 3. Component Styles */
.component {
  background: var(--bg-primary);
  color: var(--text-primary);
  padding: var(--spacing-md);
  border-radius: var(--border-radius);
  box-shadow: var(--box-shadow);
}
```

### File Structure
```
assignment-3/
├── index.html
├── styles.css
├── script.js
├── themes/
│   ├── light.css
│   ├── dark.css
│   ├── high-contrast.css
│   └── custom.css
├── components/
│   ├── buttons.css
│   ├── cards.css
│   ├── forms.css
│   └── navigation.css
└── README.md
```

## Evaluation Rubric

### Excellent (90-100 points)
- **Design System (30/30):** Comprehensive, well-organized design system
- **Theme Implementation (25/25):** All themes implemented perfectly
- **Dynamic Theming (25/25):** Advanced JavaScript integration
- **Responsive Variables (20/20):** Excellent responsive implementation

**Criteria:**
- All requirements met and exceeded
- Clean, maintainable CSS architecture
- Professional theme implementations
- Advanced JavaScript features
- Perfect responsive behavior
- No syntax errors or accessibility issues

### Good (80-89 points)
- **Design System (24-29/30):** Good design system with minor issues
- **Theme Implementation (20-24/25):** Most themes implemented well
- **Dynamic Theming (20-24/25):** Good JavaScript integration
- **Responsive Variables (16-19/20):** Good responsive implementation

**Criteria:**
- Most requirements met
- Well-organized CSS
- Good theme implementations
- Solid JavaScript features
- Mostly responsive
- Minor syntax errors

### Satisfactory (70-79 points)
- **Design System (18-23/30):** Basic design system with issues
- **Theme Implementation (15-19/25):** Some themes implemented
- **Dynamic Theming (15-19/25):** Basic JavaScript integration
- **Responsive Variables (12-15/20):** Some responsive features

**Criteria:**
- Basic requirements met
- Some organization issues
- Basic theme implementations
- Limited JavaScript features
- Some responsive issues
- Some syntax errors

### Needs Improvement (Below 70 points)
- **Design System (Below 18/30):** Poor design system
- **Theme Implementation (Below 15/25):** Poor theme implementation
- **Dynamic Theming (Below 15/25):** No JavaScript integration
- **Responsive Variables (Below 12/20):** Not responsive

**Criteria:**
- Missing key requirements
- Poorly organized CSS
- Poor theme implementations
- No JavaScript features
- Not responsive
- Multiple syntax errors

## Component Specifications

### Button Component
```css
.btn {
  --btn-bg: var(--color-primary-500);
  --btn-color: var(--color-white);
  --btn-padding: var(--spacing-sm) var(--spacing-md);
  --btn-radius: var(--border-radius);
  --btn-shadow: var(--box-shadow);
  
  background: var(--btn-bg);
  color: var(--btn-color);
  padding: var(--btn-padding);
  border-radius: var(--btn-radius);
  box-shadow: var(--btn-shadow);
  border: none;
  cursor: pointer;
  transition: var(--transition);
}

.btn--secondary {
  --btn-bg: var(--color-secondary-500);
}

.btn--large {
  --btn-padding: var(--spacing-md) var(--spacing-lg);
}
```

### Card Component
```css
.card {
  --card-bg: var(--bg-surface);
  --card-border: var(--border-color);
  --card-radius: var(--border-radius-lg);
  --card-shadow: var(--box-shadow);
  --card-padding: var(--spacing-lg);
  
  background: var(--card-bg);
  border: 1px solid var(--card-border);
  border-radius: var(--card-radius);
  box-shadow: var(--card-shadow);
  padding: var(--card-padding);
}
```

### Typography Scale
```css
.text-xs {
  font-size: calc(var(--font-size-base) / var(--font-size-scale) / var(--font-size-scale));
}

.text-sm {
  font-size: calc(var(--font-size-base) / var(--font-size-scale));
}

.text-base {
  font-size: var(--font-size-base);
}

.text-lg {
  font-size: calc(var(--font-size-base) * var(--font-size-scale));
}

.text-xl {
  font-size: calc(var(--font-size-base) * var(--font-size-scale) * var(--font-size-scale));
}
```

## JavaScript Requirements

### Theme Manager Class
```javascript
class ThemeManager {
  constructor() {
    this.themes = {
      light: { /* theme properties */ },
      dark: { /* theme properties */ },
      'high-contrast': { /* theme properties */ }
    };
    this.currentTheme = 'light';
  }
  
  setTheme(themeName) {
    // Implementation
  }
  
  getCurrentTheme() {
    // Implementation
  }
  
  addCustomTheme(name, properties) {
    // Implementation
  }
}
```

### Dynamic Customization
```javascript
function updateColorProperty(property, value) {
  document.documentElement.style.setProperty(property, value);
}

function updateSpacingScale(scale) {
  document.documentElement.style.setProperty('--spacing-unit', `${scale}px`);
}
```

## Submission Requirements

### Files to Submit
1. `index.html` - Complete HTML structure
2. `styles.css` - Main stylesheet with design system
3. `script.js` - JavaScript for theme management
4. `themes/` - Individual theme files
5. `components/` - Component-specific stylesheets
6. `README.md` - Comprehensive documentation

### README.md Content
Your README should include:
- Design system overview
- Theme documentation
- Component usage examples
- JavaScript API documentation
- Browser compatibility
- Performance considerations

### Code Quality Standards
- Semantic HTML5 structure
- Well-organized CSS architecture
- Clean, documented JavaScript
- Consistent naming conventions
- Validated code

## Bonus Opportunities

### Bonus 1: Advanced Theming (5 points)
- CSS-in-JS integration
- Theme validation system
- Theme inheritance and composition
- Advanced color manipulation

### Bonus 2: Performance Optimization (5 points)
- CSS variable performance optimization
- Lazy loading of themes
- Efficient theme switching
- Memory management

### Bonus 3: Accessibility (5 points)
- WCAG compliance
- High contrast mode
- Screen reader support
- Keyboard navigation

## Resources

### Documentation
- [CSS Custom Properties Guide](../resources/css-custom-properties.md)
- [MDN CSS Custom Properties](https://developer.mozilla.org/en-US/docs/Web/CSS/--*)
- [CSS Variables Guide](https://css-tricks.com/a-complete-guide-to-custom-properties/)

### Tools
- [CSS Custom Properties Playground](https://codepen.io/collection/DYpWjd/)
- [Color Contrast Checker](https://webaim.org/resources/contrastchecker/)
- [CSS Variable Inspector](https://developer.chrome.com/docs/devtools/css/reference/#variables)

## Timeline
- **Week 1:** Complete Part 1 (Design System Foundation)
- **Week 2:** Complete Part 2 (Theme Implementation)
- **Week 3:** Complete Part 3 (Dynamic Theming)
- **Week 4:** Complete Part 4 (Responsive Variables) and submit

## Getting Help
- Review the CSS Custom Properties guide
- Check the examples in the examples folder
- Use browser dev tools to inspect variables
- Ask questions during office hours

## Submission
Submit your assignment through the course platform by the due date. Include all files in a zip archive with your name and assignment number.

**Example:** `Alex_Johnson_Assignment_3_CSS_Variables.zip`
