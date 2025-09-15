# Project 1: Responsive Portfolio Website

## Project Overview
Create a professional, responsive portfolio website that showcases your skills in advanced CSS techniques. This project integrates CSS Grid, Flexbox, CSS Custom Properties, and modern responsive design principles.

## Learning Objectives
- Integrate multiple advanced CSS techniques in a real-world project
- Create a professional, responsive website
- Implement modern web design patterns
- Demonstrate mastery of CSS Grid, Flexbox, and CSS Variables
- Build a maintainable and scalable CSS architecture

## Project Requirements

### Part 1: Website Structure & Layout (40 points)

**Required Pages:**
1. **Home Page** - Hero section, featured work, about preview
2. **About Page** - Personal story, skills, experience
3. **Portfolio Page** - Project showcase with filtering
4. **Contact Page** - Contact form and information
5. **Blog Page** - Article listings and individual posts

**Layout Requirements:**
- Use CSS Grid for main page layouts
- Implement responsive navigation
- Create consistent header and footer
- Use Flexbox for component layouts
- Ensure proper semantic HTML structure

### Part 2: Advanced CSS Implementation (35 points)

**CSS Grid Usage:**
- Complex grid layouts for different page types
- Responsive grid systems
- Grid areas for semantic layout
- Advanced grid features (named lines, spanning)

**Flexbox Implementation:**
- Component-level layouts
- Navigation and button groups
- Card layouts and media objects
- Responsive flexbox patterns

**CSS Custom Properties:**
- Comprehensive design system
- Theme switching capability
- Responsive variables
- Component theming

### Part 3: Responsive Design (25 points)

**Breakpoints:**
- Mobile: 320px - 767px
- Tablet: 768px - 1023px
- Desktop: 1024px - 1439px
- Large Desktop: 1440px+

**Responsive Features:**
- Fluid typography
- Responsive images
- Adaptive layouts
- Touch-friendly interfaces
- Performance optimization

## Technical Specifications

### HTML Structure
```html
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Your Name - Portfolio</title>
    <link rel="stylesheet" href="css/main.css">
</head>
<body>
    <header class="header">
        <nav class="navigation">...</nav>
    </header>
    
    <main class="main">
        <section class="hero">...</section>
        <section class="featured-work">...</section>
        <section class="about-preview">...</section>
    </main>
    
    <footer class="footer">...</footer>
    
    <script src="js/main.js"></script>
</body>
</html>
```

### CSS Architecture
```css
/* 1. CSS Custom Properties */
:root {
  /* Design System Variables */
  --color-primary: #2c3e50;
  --color-secondary: #3498db;
  --spacing-unit: 8px;
  --font-size-base: 16px;
  /* ... more variables */
}

/* 2. Base Styles */
* { box-sizing: border-box; }
body { font-family: var(--font-family-base); }

/* 3. Layout Components */
.header { display: grid; }
.main { display: grid; }
.footer { display: flex; }

/* 4. Page-specific Styles */
.home { /* Home page styles */ }
.about { /* About page styles */ }
.portfolio { /* Portfolio page styles */ }

/* 5. Responsive Design */
@media (max-width: 768px) {
  /* Mobile styles */
}
```

### File Structure
```
portfolio-website/
├── index.html
├── about.html
├── portfolio.html
├── contact.html
├── blog.html
├── css/
│   ├── main.css
│   ├── components/
│   │   ├── navigation.css
│   │   ├── cards.css
│   │   ├── forms.css
│   │   └── buttons.css
│   ├── pages/
│   │   ├── home.css
│   │   ├── about.css
│   │   ├── portfolio.css
│   │   ├── contact.css
│   │   └── blog.css
│   └── utilities/
│       ├── variables.css
│       ├── typography.css
│       └── spacing.css
├── js/
│   ├── main.js
│   ├── navigation.js
│   └── portfolio.js
├── images/
│   ├── hero/
│   ├── portfolio/
│   └── about/
└── README.md
```

## Detailed Requirements

### Home Page
**Hero Section:**
- Full-height hero with background image
- Centered content using Flexbox
- Responsive typography
- Call-to-action buttons

**Featured Work:**
- Grid layout showcasing 3-4 projects
- Hover effects and transitions
- Responsive grid (1-3 columns based on screen size)
- Project preview cards

**About Preview:**
- Brief personal introduction
- Key skills highlight
- Link to full about page

### About Page
**Personal Story:**
- Two-column layout (text + image)
- Responsive: stacks on mobile
- Typography hierarchy

**Skills Section:**
- Skill categories with progress bars
- Grid layout for skill groups
- Interactive hover effects

**Experience Timeline:**
- Vertical timeline layout
- Responsive design
- Visual indicators for each experience

### Portfolio Page
**Project Grid:**
- Responsive grid layout
- Project filtering system
- Modal/lightbox for project details
- Image optimization

**Project Cards:**
- Consistent card design
- Hover effects
- Project information
- Links to live demos

### Contact Page
**Contact Form:**
- Responsive form layout
- Form validation
- Accessible form design
- Success/error states

**Contact Information:**
- Contact details
- Social media links
- Location information
- Interactive elements

### Blog Page
**Article List:**
- Grid layout for articles
- Article preview cards
- Pagination or infinite scroll
- Search functionality

**Individual Posts:**
- Typography-focused design
- Reading progress indicator
- Social sharing buttons
- Related articles

## Advanced Features

### CSS Grid Layouts
```css
/* Home page grid */
.home-layout {
  display: grid;
  grid-template-areas:
    "hero hero"
    "featured about"
    "footer footer";
  grid-template-columns: 2fr 1fr;
  grid-template-rows: 100vh auto auto;
  gap: 2rem;
}

/* Portfolio grid */
.portfolio-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 2rem;
}

/* Responsive grid */
@media (max-width: 768px) {
  .home-layout {
    grid-template-areas:
      "hero"
      "featured"
      "about"
      "footer";
    grid-template-columns: 1fr;
  }
}
```

### Flexbox Components
```css
/* Navigation */
.navigation {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

/* Card layout */
.card {
  display: flex;
  flex-direction: column;
  height: 100%;
}

.card__content {
  flex: 1;
}

.card__footer {
  margin-top: auto;
}
```

### CSS Custom Properties
```css
:root {
  /* Color System */
  --color-primary: #2c3e50;
  --color-secondary: #3498db;
  --color-accent: #e74c3c;
  
  /* Typography */
  --font-family-base: 'Inter', sans-serif;
  --font-size-base: 16px;
  --font-size-scale: 1.25;
  
  /* Spacing */
  --spacing-unit: 8px;
  --spacing-xs: calc(var(--spacing-unit) * 0.5);
  --spacing-sm: var(--spacing-unit);
  --spacing-md: calc(var(--spacing-unit) * 2);
  --spacing-lg: calc(var(--spacing-unit) * 3);
  --spacing-xl: calc(var(--spacing-unit) * 4);
  
  /* Layout */
  --container-max-width: 1200px;
  --border-radius: 4px;
  --box-shadow: 0 2px 4px rgba(0,0,0,0.1);
}

/* Responsive variables */
@media (min-width: 768px) {
  :root {
    --spacing-unit: 12px;
    --font-size-base: 18px;
  }
}

@media (min-width: 1024px) {
  :root {
    --spacing-unit: 16px;
    --font-size-base: 20px;
  }
}
```

## Evaluation Rubric

### Excellent (90-100 points)
- **Structure & Layout (40/40):** Perfect implementation of all required pages and layouts
- **Advanced CSS (35/35):** Excellent use of Grid, Flexbox, and CSS Variables
- **Responsive Design (25/25):** Flawless responsive behavior across all devices

**Criteria:**
- All requirements met and exceeded
- Professional, polished design
- Clean, maintainable code
- Perfect responsive behavior
- Advanced CSS techniques used effectively
- No syntax errors or accessibility issues

### Good (80-89 points)
- **Structure & Layout (32-39/40):** Good implementation with minor issues
- **Advanced CSS (28-34/35):** Good use of advanced techniques
- **Responsive Design (20-24/25):** Mostly responsive with some problems

**Criteria:**
- Most requirements met
- Good design quality
- Well-organized code
- Mostly responsive
- Good use of advanced techniques
- Minor syntax errors

### Satisfactory (70-79 points)
- **Structure & Layout (24-31/40):** Basic implementation with issues
- **Advanced CSS (21-27/35):** Some advanced techniques implemented
- **Responsive Design (15-19/25):** Some responsive features but problems exist

**Criteria:**
- Basic requirements met
- Adequate design quality
- Some organization issues
- Some responsive problems
- Limited use of advanced techniques
- Some syntax errors

### Needs Improvement (Below 70 points)
- **Structure & Layout (Below 24/40):** Poor implementation
- **Advanced CSS (Below 21/35):** No advanced techniques implemented
- **Responsive Design (Below 15/25):** Not responsive or major issues

**Criteria:**
- Missing key requirements
- Poor design quality
- Poorly organized code
- Not responsive
- No advanced techniques
- Multiple syntax errors

## Bonus Opportunities

### Bonus 1: Performance Optimization (10 points)
- Image optimization and lazy loading
- CSS optimization and minification
- Critical CSS implementation
- Performance monitoring

### Bonus 2: Advanced Interactions (10 points)
- Smooth page transitions
- Advanced animations
- Interactive elements
- Micro-interactions

### Bonus 3: Accessibility (10 points)
- WCAG 2.1 AA compliance
- Screen reader support
- Keyboard navigation
- High contrast mode

## Submission Requirements

### Files to Submit
1. Complete HTML files for all pages
2. CSS files with organized architecture
3. JavaScript files for interactions
4. Image assets (optimized)
5. Comprehensive README.md
6. Live demo URL (if hosted)

### README.md Content
- Project overview and goals
- Technologies used
- Features implemented
- Responsive breakpoints
- Browser compatibility
- Performance considerations
- Future improvements

### Code Quality Standards
- Semantic HTML5 structure
- Well-organized CSS architecture
- Clean, documented code
- Consistent naming conventions
- Validated HTML and CSS
- Performance optimized

## Timeline
- **Week 1:** Project planning and HTML structure
- **Week 2:** CSS Grid layouts and basic styling
- **Week 3:** Flexbox components and responsive design
- **Week 4:** CSS Variables, advanced features, and polish
- **Week 5:** Testing, optimization, and submission

## Resources

### Documentation
- [CSS Grid Guide](../resources/css-grid-guide.md)
- [Advanced Flexbox Guide](../resources/flexbox-advanced.md)
- [CSS Custom Properties Guide](../resources/css-custom-properties.md)

### Examples
- [Grid Layout Examples](../examples/01-grid-layout/)
- [Flexbox Examples](../examples/02-flexbox-advanced/)
- [CSS Variables Examples](../examples/03-css-variables/)

### Tools
- [CSS Grid Generator](https://cssgrid-generator.netlify.app/)
- [Flexbox Playground](https://codepen.io/enxaneta/full/adLPwv/)
- [CSS Custom Properties Playground](https://codepen.io/collection/DYpWjd/)

## Getting Help
- Review all resource guides
- Check example implementations
- Use browser dev tools for debugging
- Ask questions during office hours
- Test on multiple devices and browsers

## Submission
Submit your project through the course platform by the due date. Include all files in a zip archive with your name and project number.

**Example:** `Sarah_Wilson_Project_1_Responsive_Portfolio.zip`
