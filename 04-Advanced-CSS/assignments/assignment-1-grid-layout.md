# Assignment 1: CSS Grid Layout System

## Overview
Create a comprehensive website layout using CSS Grid that demonstrates mastery of grid concepts, responsive design, and modern layout techniques.

## Learning Objectives
- Master CSS Grid layout system
- Create responsive, complex layouts
- Understand grid areas and named lines
- Implement modern web design patterns

## Assignment Requirements

### Part 1: Basic Grid Setup (25 points)
Create a portfolio website layout with the following structure:

```
┌─────────────────────────────────────┐
│              Header                 │
├─────────────┬───────────────────────┤
│             │                       │
│  Navigation │      Main Content     │
│             │                       │
│             │                       │
├─────────────┼───────────────────────┤
│   Sidebar   │      Article Grid     │
│             │   ┌─────┬─────┬─────┐ │
│             │   │ A1  │ A2  │ A3  │ │
│             │   ├─────┼─────┼─────┤ │
│             │   │ A4  │ A5  │ A6  │ │
│             │   └─────┴─────┴─────┘ │
├─────────────┴───────────────────────┤
│              Footer                 │
└─────────────────────────────────────┘
```

**Requirements:**
- Use `grid-template-areas` for layout definition
- Implement proper semantic HTML structure
- Add navigation with 5-7 links
- Create 6 article placeholders in the main content area
- Include a sidebar with additional content

### Part 2: Responsive Design (25 points)
Make the layout responsive with the following breakpoints:

**Desktop (1024px+):**
- Full grid layout as shown above
- 3-column article grid

**Tablet (768px - 1023px):**
- Navigation moves to top
- Sidebar moves below main content
- 2-column article grid

**Mobile (max-width: 767px):**
- Single column layout
- Stack all sections vertically
- 1-column article grid

**Requirements:**
- Use CSS Grid for all breakpoints
- No layout jumps or horizontal scrolling
- Maintain readability at all sizes
- Test on actual devices or browser dev tools

### Part 3: Advanced Grid Features (25 points)
Implement advanced grid features:

**Named Grid Lines:**
- Define custom named lines for your grid
- Use named lines in grid item positioning
- Demonstrate line-based positioning

**Grid Item Properties:**
- Make one article span 2 columns
- Create a featured article that spans 2 rows
- Use `justify-self` and `align-self` for item alignment
- Implement `order` property for visual reordering

**Grid Gaps and Alignment:**
- Use `gap` property for consistent spacing
- Implement `justify-content` and `align-content`
- Add `place-items` for item alignment

### Part 4: Styling and Polish (25 points)
Add professional styling and interactive elements:

**Visual Design:**
- Create a cohesive color scheme using CSS custom properties
- Add typography hierarchy with proper font sizes
- Implement hover effects and transitions
- Add subtle shadows and borders

**Interactive Elements:**
- Add hover effects to navigation items
- Create interactive article cards
- Implement smooth transitions
- Add focus states for accessibility

**Content:**
- Include realistic placeholder content
- Add images or image placeholders
- Create meaningful navigation labels
- Write descriptive alt text for images

## Technical Requirements

### HTML Structure
```html
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Portfolio - CSS Grid Layout</title>
    <link rel="stylesheet" href="styles.css">
</head>
<body>
    <div class="container">
        <header class="header">...</header>
        <nav class="navigation">...</nav>
        <main class="main-content">...</main>
        <aside class="sidebar">...</aside>
        <footer class="footer">...</footer>
    </div>
</body>
</html>
```

### CSS Requirements
- Use CSS Grid for layout (no floats or absolute positioning)
- Implement CSS custom properties for theming
- Use modern CSS features (no vendor prefixes needed)
- Follow BEM methodology for class naming
- Include comments explaining complex grid code

### File Structure
```
assignment-1/
├── index.html
├── styles.css
├── images/
│   ├── logo.png
│   └── placeholders/
└── README.md
```

## Evaluation Rubric

### Excellent (90-100 points)
- **Grid Implementation (25/25):** Perfect grid layout with all required areas
- **Responsive Design (25/25):** Flawless responsive behavior across all breakpoints
- **Advanced Features (25/25):** All advanced features implemented correctly
- **Styling & Polish (25/25):** Professional design with excellent attention to detail

**Criteria:**
- All requirements met and exceeded
- Code is clean, well-organized, and commented
- Responsive design works perfectly on all devices
- Advanced grid features used creatively
- Professional visual design
- No syntax errors or accessibility issues

### Good (80-89 points)
- **Grid Implementation (20-24/25):** Good grid layout with minor issues
- **Responsive Design (20-24/25):** Mostly responsive with some problems
- **Advanced Features (20-24/25):** Most advanced features implemented
- **Styling & Polish (20-24/25):** Good design with some areas for improvement

**Criteria:**
- Most requirements met
- Code is mostly clean and organized
- Responsive design works with minor issues
- Some advanced features implemented
- Good visual design
- Minor syntax errors

### Satisfactory (70-79 points)
- **Grid Implementation (15-19/25):** Basic grid layout with several issues
- **Responsive Design (15-19/25):** Some responsive behavior but problems exist
- **Advanced Features (15-19/25):** Few advanced features implemented
- **Styling & Polish (15-19/25):** Basic styling with room for improvement

**Criteria:**
- Basic requirements met
- Code has organization issues
- Responsive design has problems
- Limited use of advanced features
- Basic visual design
- Some syntax errors

### Needs Improvement (Below 70 points)
- **Grid Implementation (Below 15/25):** Poor grid implementation
- **Responsive Design (Below 15/25):** Not responsive or major issues
- **Advanced Features (Below 15/25):** No advanced features implemented
- **Styling & Polish (Below 15/25):** Poor styling and design

**Criteria:**
- Missing key requirements
- Poorly organized code
- Not responsive
- No advanced features
- Poor visual design
- Multiple syntax errors

## Submission Requirements

### Files to Submit
1. `index.html` - Complete HTML structure
2. `styles.css` - All CSS styles
3. `README.md` - Project documentation
4. Any image files used

### README.md Content
Your README should include:
- Project description and goals
- Technologies used
- Features implemented
- Responsive breakpoints
- Browser compatibility
- Challenges encountered
- Future improvements

### Code Quality
- Use semantic HTML5 elements
- Follow CSS best practices
- Include meaningful comments
- Use consistent formatting
- Validate HTML and CSS

## Bonus Opportunities

### Bonus 1: Animation (5 points)
Add CSS animations to grid items:
- Staggered loading animations
- Hover animations for cards
- Smooth transitions between breakpoints

### Bonus 2: Advanced Grid (5 points)
Implement advanced grid features:
- Subgrid (if supported)
- Grid with overlapping items
- Complex nested grids

### Bonus 3: Accessibility (5 points)
Enhance accessibility:
- Proper ARIA labels
- Keyboard navigation
- Screen reader support
- High contrast mode

## Resources

### Documentation
- [CSS Grid Guide](../resources/css-grid-guide.md)
- [MDN CSS Grid](https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_Grid_Layout)
- [Grid by Example](https://gridbyexample.com/)

### Tools
- [CSS Grid Generator](https://cssgrid-generator.netlify.app/)
- [Browser DevTools](https://developer.chrome.com/docs/devtools/)
- [Responsive Design Testing](https://responsivedesignchecker.com/)

## Timeline
- **Week 1:** Complete Part 1 (Basic Grid Setup)
- **Week 2:** Complete Part 2 (Responsive Design)
- **Week 3:** Complete Part 3 (Advanced Features)
- **Week 4:** Complete Part 4 (Styling & Polish) and submit

## Getting Help
- Review the CSS Grid guide in the resources folder
- Check the examples in the examples folder
- Ask questions during office hours
- Use browser dev tools to debug layout issues

## Submission
Submit your assignment through the course platform by the due date. Include all files in a zip archive with your name and assignment number in the filename.

**Example:** `John_Doe_Assignment_1_Grid_Layout.zip`
