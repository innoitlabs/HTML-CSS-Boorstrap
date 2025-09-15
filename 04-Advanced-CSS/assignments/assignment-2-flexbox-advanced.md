# Assignment 2: Advanced Flexbox Implementation

## Overview
Build a comprehensive web application interface using advanced Flexbox techniques. This assignment focuses on creating real-world UI components and layouts that demonstrate mastery of Flexbox properties and patterns.

## Learning Objectives
- Master advanced Flexbox properties and techniques
- Create complex, responsive layouts using Flexbox
- Understand when to use Flexbox vs Grid
- Implement modern UI patterns and components

## Assignment Requirements

### Part 1: Dashboard Layout (30 points)
Create a responsive dashboard interface with the following components:

**Layout Structure:**
```
┌─────────────────────────────────────────────────┐
│ Header: Logo | Search | Notifications | Profile │
├─────────────┬───────────────────────────────────┤
│             │                                   │
│ Sidebar     │        Main Dashboard Area        │
│ Navigation  │                                   │
│             │  ┌─────────┬─────────┬─────────┐  │
│             │  │ Widget  │ Widget  │ Widget  │  │
│             │  │   1     │   2     │   3     │  │
│             │  └─────────┴─────────┴─────────┘  │
│             │  ┌─────────┬─────────┬─────────┐  │
│             │  │ Widget  │ Widget  │ Widget  │  │
│             │  │   4     │   5     │   6     │  │
│             │  └─────────┴─────────┴─────────┘  │
└─────────────┴───────────────────────────────────┘
```

**Requirements:**
- Use Flexbox for the main layout structure
- Create a collapsible sidebar navigation
- Implement a responsive header with multiple elements
- Build a widget grid using Flexbox
- Ensure proper spacing and alignment

### Part 2: Component Library (25 points)
Create a reusable component library using Flexbox:

**Components to Build:**
1. **Navigation Bar** - Horizontal navigation with logo, links, and actions
2. **Card Component** - Flexible card with header, content, and footer
3. **Button Groups** - Connected button groups with different styles
4. **Form Layout** - Responsive form with proper field alignment
5. **Media Object** - User profile/comment component
6. **Modal Dialog** - Centered modal with header, content, and actions

**Requirements:**
- Each component should be fully responsive
- Use CSS custom properties for theming
- Implement hover and focus states
- Create multiple variants of each component
- Document component usage

### Part 3: Responsive Design (25 points)
Implement comprehensive responsive design:

**Breakpoints:**
- **Mobile (320px - 767px):** Single column, stacked layout
- **Tablet (768px - 1023px):** Two-column layout with sidebar
- **Desktop (1024px+):** Full dashboard layout

**Responsive Features:**
- Collapsible navigation on mobile
- Adaptive widget grid (1-3 columns based on screen size)
- Responsive typography and spacing
- Touch-friendly interface elements
- Optimized for different orientations

### Part 4: Advanced Flexbox Techniques (20 points)
Demonstrate mastery of advanced Flexbox concepts:

**Advanced Properties:**
- Use `flex-basis`, `flex-grow`, and `flex-shrink` effectively
- Implement `align-self` and `justify-self` for individual items
- Use `order` property for visual reordering
- Apply `flex-wrap` for wrapping layouts
- Use `align-content` for multi-line flex containers

**Complex Patterns:**
- Create a masonry-style layout using Flexbox
- Implement a sticky footer layout
- Build a responsive image gallery
- Create a flexible pricing table
- Implement a complex form with dynamic fields

## Technical Requirements

### HTML Structure
```html
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Flexbox Dashboard</title>
    <link rel="stylesheet" href="styles.css">
</head>
<body>
    <div class="app">
        <header class="header">...</header>
        <div class="main-layout">
            <aside class="sidebar">...</aside>
            <main class="dashboard">...</main>
        </div>
    </div>
</body>
</html>
```

### CSS Requirements
- Use Flexbox for all layout (no Grid, floats, or absolute positioning)
- Implement CSS custom properties for theming
- Use modern CSS features and best practices
- Follow BEM methodology for class naming
- Include comprehensive comments

### File Structure
```
assignment-2/
├── index.html
├── styles.css
├── components/
│   ├── navigation.css
│   ├── cards.css
│   ├── buttons.css
│   ├── forms.css
│   └── modals.css
├── images/
└── README.md
```

## Evaluation Rubric

### Excellent (90-100 points)
- **Dashboard Layout (30/30):** Perfect implementation with all features
- **Component Library (25/25):** All components built with excellent quality
- **Responsive Design (25/25):** Flawless responsive behavior
- **Advanced Techniques (20/20):** All advanced features implemented

**Criteria:**
- All requirements met and exceeded
- Code is clean, well-organized, and documented
- Responsive design works perfectly on all devices
- Advanced Flexbox techniques used creatively
- Professional component library
- No syntax errors or accessibility issues

### Good (80-89 points)
- **Dashboard Layout (24-29/30):** Good implementation with minor issues
- **Component Library (20-24/25):** Most components built well
- **Responsive Design (20-24/25):** Mostly responsive with some problems
- **Advanced Techniques (16-19/20):** Most advanced features implemented

**Criteria:**
- Most requirements met
- Code is mostly clean and organized
- Responsive design works with minor issues
- Good use of advanced techniques
- Solid component library
- Minor syntax errors

### Satisfactory (70-79 points)
- **Dashboard Layout (18-23/30):** Basic implementation with issues
- **Component Library (15-19/25):** Some components built adequately
- **Responsive Design (15-19/25):** Some responsive behavior but problems exist
- **Advanced Techniques (12-15/20):** Few advanced features implemented

**Criteria:**
- Basic requirements met
- Code has organization issues
- Responsive design has problems
- Limited use of advanced techniques
- Basic component library
- Some syntax errors

### Needs Improvement (Below 70 points)
- **Dashboard Layout (Below 18/30):** Poor implementation
- **Component Library (Below 15/25):** Poor component quality
- **Responsive Design (Below 15/25):** Not responsive or major issues
- **Advanced Techniques (Below 12/20):** No advanced features implemented

**Criteria:**
- Missing key requirements
- Poorly organized code
- Not responsive
- No advanced techniques
- Poor component library
- Multiple syntax errors

## Component Specifications

### Navigation Bar
```css
.navbar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 1rem 2rem;
}

.navbar__logo {
  flex: 0 0 auto;
}

.navbar__links {
  display: flex;
  gap: 2rem;
  flex: 1;
  justify-content: center;
}

.navbar__actions {
  display: flex;
  gap: 1rem;
  flex: 0 0 auto;
}
```

### Card Component
```css
.card {
  display: flex;
  flex-direction: column;
  background: white;
  border-radius: 8px;
  box-shadow: 0 2px 4px rgba(0,0,0,0.1);
  overflow: hidden;
}

.card__header {
  flex: 0 0 auto;
  padding: 1rem;
  background: #f8f9fa;
}

.card__content {
  flex: 1;
  padding: 1rem;
}

.card__footer {
  flex: 0 0 auto;
  padding: 1rem;
  background: #f8f9fa;
  margin-top: auto;
}
```

### Button Groups
```css
.button-group {
  display: flex;
  border-radius: 4px;
  overflow: hidden;
}

.button-group__item {
  flex: 1;
  border: none;
  border-right: 1px solid rgba(255,255,255,0.2);
}

.button-group__item:last-child {
  border-right: none;
}
```

## Submission Requirements

### Files to Submit
1. `index.html` - Complete HTML structure
2. `styles.css` - Main stylesheet
3. `components/` - Component-specific stylesheets
4. `README.md` - Comprehensive documentation
5. Any image files used

### README.md Content
Your README should include:
- Project overview and goals
- Component documentation
- Responsive breakpoints
- Browser compatibility
- Usage examples
- Challenges and solutions

### Code Quality Standards
- Semantic HTML5 structure
- CSS best practices and organization
- Comprehensive comments
- Consistent formatting
- Validated code

## Bonus Opportunities

### Bonus 1: Animation & Transitions (5 points)
Add smooth animations:
- Hover effects on components
- Smooth transitions between states
- Loading animations
- Micro-interactions

### Bonus 2: Accessibility (5 points)
Enhance accessibility:
- Keyboard navigation
- Screen reader support
- Focus management
- ARIA labels and roles

### Bonus 3: Performance (5 points)
Optimize performance:
- Efficient CSS organization
- Minimal reflows and repaints
- Optimized animations
- Clean, maintainable code

## Resources

### Documentation
- [Advanced Flexbox Guide](../resources/flexbox-advanced.md)
- [MDN Flexbox](https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_Flexible_Box_Layout)
- [Flexbox Froggy](https://flexboxfroggy.com/)

### Tools
- [Flexbox Playground](https://codepen.io/enxaneta/full/adLPwv/)
- [Browser DevTools](https://developer.chrome.com/docs/devtools/)
- [Responsive Design Testing](https://responsivedesignchecker.com/)

## Timeline
- **Week 1:** Complete Part 1 (Dashboard Layout)
- **Week 2:** Complete Part 2 (Component Library)
- **Week 3:** Complete Part 3 (Responsive Design)
- **Week 4:** Complete Part 4 (Advanced Techniques) and submit

## Getting Help
- Review the Advanced Flexbox guide
- Check the examples in the examples folder
- Use browser dev tools to debug layout issues
- Ask questions during office hours

## Submission
Submit your assignment through the course platform by the due date. Include all files in a zip archive with your name and assignment number.

**Example:** `Jane_Smith_Assignment_2_Flexbox_Advanced.zip`
