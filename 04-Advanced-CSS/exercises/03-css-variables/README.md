# Exercise 3: CSS Custom Properties (Variables)

## Learning Objectives
- Understand the power and flexibility of CSS custom properties
- Learn to create maintainable and themeable CSS
- Practice using CSS variables for responsive design
- Explore JavaScript integration with CSS variables

## Prerequisites
- Completion of Exercises 1 and 2
- Understanding of CSS fundamentals
- Basic JavaScript knowledge (for Part 4)

## Exercise Overview
This exercise will teach you how to use CSS custom properties effectively. You'll create a themeable website that can switch between different color schemes and adapt to different screen sizes using CSS variables.

## Part 1: Basic CSS Variables (20 minutes)

### Task
Set up a basic CSS variable system for colors and spacing.

### Requirements
1. Define CSS variables for primary colors, spacing, and typography
2. Create a simple layout using these variables
3. Demonstrate how changing variables affects the entire design
4. Use fallback values for better browser support

### Starter Code
```css
:root {
  /* Define your variables here */
  --primary-color: #3498db;
  --secondary-color: #2ecc71;
  --spacing-unit: 16px;
  --font-size-base: 16px;
}

/* Use variables in your styles */
.button {
  background-color: var(--primary-color);
  padding: var(--spacing-unit);
  font-size: var(--font-size-base);
}
```

### Hints
- Use semantic names for your variables
- Group related variables together
- Always provide fallback values
- Use `calc()` for mathematical operations

## Part 2: Component Variants (25 minutes)

### Task
Create button and card components that use CSS variables for different variants.

### Requirements
1. Create a base button component using CSS variables
2. Create variants (primary, secondary, success, danger, large, small)
3. Create a card component with themeable colors
4. Show how easy it is to create new variants by changing variables

### Component Structure
```css
.btn {
  --btn-bg: var(--primary-color);
  --btn-color: white;
  --btn-padding: var(--spacing-sm) var(--spacing-md);
  --btn-radius: var(--border-radius);
  
  background: var(--btn-bg);
  color: var(--btn-color);
  padding: var(--btn-padding);
  border-radius: var(--btn-radius);
}

.btn--secondary {
  --btn-bg: var(--secondary-color);
}
```

### Hints
- Use component-scoped variables
- Override variables for different variants
- Use CSS custom properties for all customizable aspects

## Part 3: Responsive Variables (20 minutes)

### Task
Create responsive design using CSS variables that change at different breakpoints.

### Requirements
1. Define different variable values for mobile, tablet, and desktop
2. Use these variables in your layout
3. Create a grid that adapts using responsive variables
4. Show how typography scales with screen size

### Responsive Structure
```css
:root {
  --spacing-unit: 12px;
  --font-size-base: 14px;
}

@media (min-width: 768px) {
  :root {
    --spacing-unit: 16px;
    --font-size-base: 16px;
  }
}

@media (min-width: 1024px) {
  :root {
    --spacing-unit: 20px;
    --font-size-base: 18px;
  }
}
```

### Hints
- Redefine variables in media queries
- Use consistent variable names across breakpoints
- Consider using `clamp()` for fluid typography

## Part 4: Dynamic Theming with JavaScript (30 minutes)

### Task
Create a theme switcher that changes CSS variables dynamically.

### Requirements
1. Create multiple theme definitions (light, dark, high-contrast)
2. Add theme switcher buttons
3. Use JavaScript to change CSS variables
4. Persist theme choice in localStorage
5. Add smooth transitions between themes

### JavaScript Structure
```javascript
const themes = {
  light: {
    '--bg-primary': '#ffffff',
    '--text-primary': '#333333'
  },
  dark: {
    '--bg-primary': '#1a1a1a',
    '--text-primary': '#ffffff'
  }
};

function setTheme(themeName) {
  const theme = themes[themeName];
  const root = document.documentElement;
  
  Object.entries(theme).forEach(([property, value]) => {
    root.style.setProperty(property, value);
  });
}
```

### Hints
- Store theme definitions in JavaScript objects
- Use `setProperty()` to update CSS variables
- Add CSS transitions for smooth theme changes
- Use `localStorage` to remember user preference

## Part 5: Advanced Variable Techniques (25 minutes)

### Task
Explore advanced techniques with CSS custom properties.

### Requirements
1. Create a typography scale using mathematical operations
2. Use CSS variables for complex values (gradients, shadows)
3. Create a spacing system that scales proportionally
4. Demonstrate variable inheritance and scope

### Advanced Examples
```css
:root {
  --base-size: 16px;
  --scale: 1.25;
  --spacing-base: 8px;
}

.heading-1 {
  font-size: calc(var(--base-size) * var(--scale) * var(--scale) * var(--scale));
}

.spacing-xs {
  margin: calc(var(--spacing-base) * 0.5);
}

.spacing-lg {
  margin: calc(var(--spacing-base) * 3);
}
```

### Hints
- Use `calc()` for mathematical operations
- Create proportional scaling systems
- Use variables for complex CSS values
- Understand variable scope and inheritance

## Part 6: Performance and Best Practices (15 minutes)

### Task
Optimize your CSS variables implementation and follow best practices.

### Requirements
1. Organize variables logically
2. Use meaningful names
3. Document your variable system
4. Test performance with many variables
5. Provide fallbacks for older browsers

### Organization Example
```css
:root {
  /* === COLORS === */
  --color-primary: #3498db;
  --color-secondary: #2ecc71;
  
  /* === TYPOGRAPHY === */
  --font-family-base: 'Arial', sans-serif;
  --font-size-base: 16px;
  
  /* === SPACING === */
  --spacing-xs: 4px;
  --spacing-sm: 8px;
  --spacing-md: 16px;
  --spacing-lg: 24px;
}
```

### Hints
- Group variables by category
- Use consistent naming conventions
- Add comments to explain variable purposes
- Test in different browsers

## Evaluation Criteria

### Excellent (90-100%)
- All parts completed correctly
- Clean, organized variable system
- Effective use of JavaScript integration
- Proper responsive implementation
- No syntax errors

### Good (80-89%)
- Most parts completed correctly
- Well-organized variables
- Good JavaScript integration
- Mostly responsive
- Minor syntax errors

### Satisfactory (70-79%)
- Basic requirements met
- Some organization issues
- Limited JavaScript integration
- Some responsive issues
- Some syntax errors

### Needs Improvement (Below 70%)
- Missing key requirements
- Poor variable organization
- No JavaScript integration
- Not responsive
- Multiple syntax errors

## Bonus Challenges

### Challenge 1: CSS-in-JS Integration
Create a system that generates CSS variables from JavaScript objects.

### Challenge 2: Animation with Variables
Create smooth animations by animating CSS custom properties.

### Challenge 3: Component Library
Build a reusable component library using CSS variables for theming.

## Common Patterns

### Theme Definition
```css
:root {
  --theme-primary: #3498db;
  --theme-secondary: #2ecc71;
  --theme-background: #ffffff;
  --theme-text: #333333;
}
```

### Component Theming
```css
.component {
  --component-bg: var(--theme-background);
  --component-color: var(--theme-text);
  --component-border: var(--theme-primary);
}
```

### Responsive Variables
```css
:root {
  --container-width: 100%;
  --container-padding: 1rem;
}

@media (min-width: 768px) {
  :root {
    --container-width: 750px;
    --container-padding: 2rem;
  }
}
```

## Resources
- [CSS Custom Properties Guide](../resources/css-custom-properties.md)
- [MDN CSS Custom Properties](https://developer.mozilla.org/en-US/docs/Web/CSS/--*)
- [CSS Variables Guide](https://css-tricks.com/a-complete-guide-to-custom-properties/)

## Submission
Submit your completed HTML, CSS, and JavaScript files. Include a brief explanation of your variable system and how you organized it.
