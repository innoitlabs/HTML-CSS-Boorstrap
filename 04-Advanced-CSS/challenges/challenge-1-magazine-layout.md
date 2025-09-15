# Challenge 1: Magazine-Style Layout

## Challenge Overview
Create a sophisticated magazine-style layout that pushes the boundaries of CSS Grid and Flexbox. This challenge requires advanced understanding of layout systems, typography, and responsive design.

## Difficulty Level: Advanced
**Prerequisites:** Completion of all exercises and assignments, strong understanding of CSS Grid, Flexbox, and CSS Custom Properties.

## Challenge Requirements

### Part 1: Complex Grid Layout (40 points)

**Layout Structure:**
Create a magazine layout with the following complex structure:

```
┌─────────────────────────────────────────────────────────┐
│                    Header                               │
├─────────────┬───────────────────────────────────────────┤
│             │                                           │
│   Featured  │              Main Article                 │
│   Article   │              (Large)                      │
│   (Tall)    │                                           │
│             │                                           │
├─────────────┼───────────────────────────────────────────┤
│   Sidebar   │  Article 1  │  Article 2  │  Article 3   │
│   Content   │             │             │              │
│             ├─────────────┼─────────────┼──────────────┤
│             │  Article 4  │  Article 5  │  Article 6   │
│             │             │             │              │
├─────────────┴─────────────┴─────────────┴──────────────┤
│                    Footer                               │
└─────────────────────────────────────────────────────────┘
```

**Advanced Grid Features Required:**
- Named grid lines and areas
- Grid items spanning multiple rows/columns
- Responsive grid that adapts to different screen sizes
- Use of `grid-auto-flow` and `grid-auto-rows`
- Implementation of `subgrid` (if supported)

### Part 2: Typography & Content (30 points)

**Typography System:**
- Create a sophisticated typography scale using CSS custom properties
- Implement responsive typography that scales with screen size
- Use `clamp()` for fluid typography
- Create different text styles for different content types

**Content Requirements:**
- Featured article with large headline and excerpt
- 6 smaller articles with headlines, excerpts, and metadata
- Sidebar with additional content (ads, related articles, etc.)
- Proper semantic HTML structure

### Part 3: Responsive Design (20 points)

**Breakpoints:**
- **Mobile (320px - 767px):** Single column, stacked layout
- **Tablet (768px - 1023px):** Two-column layout
- **Desktop (1024px - 1439px):** Three-column layout
- **Large Desktop (1440px+):** Full magazine layout

**Responsive Features:**
- Grid layout that adapts without media queries (using `auto-fit` and `minmax`)
- Typography that scales smoothly
- Images that adapt to different screen sizes
- Navigation that works on all devices

### Part 4: Advanced Styling (10 points)

**Visual Design:**
- Professional magazine aesthetic
- Consistent spacing and alignment
- Subtle shadows and borders
- Hover effects and transitions
- Color scheme using CSS custom properties

## Technical Specifications

### HTML Structure
```html
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Magazine Layout Challenge</title>
    <link rel="stylesheet" href="styles.css">
</head>
<body>
    <div class="magazine">
        <header class="magazine__header">
            <h1 class="magazine__title">Magazine Title</h1>
            <nav class="magazine__nav">...</nav>
        </header>
        
        <main class="magazine__content">
            <article class="featured-article">...</article>
            <article class="main-article">...</article>
            <aside class="sidebar">...</aside>
            <section class="articles-grid">...</section>
        </main>
        
        <footer class="magazine__footer">...</footer>
    </div>
</body>
</html>
```

### CSS Grid Implementation
```css
.magazine {
  display: grid;
  grid-template-areas:
    "header header header header"
    "featured main main main"
    "sidebar article1 article2 article3"
    "sidebar article4 article5 article6"
    "footer footer footer footer";
  grid-template-columns: 1fr 1fr 1fr 1fr;
  grid-template-rows: auto 1fr auto auto auto;
  gap: 2rem;
  min-height: 100vh;
}

.featured-article {
  grid-area: featured;
  grid-row: span 2;
}

.main-article {
  grid-area: main;
  grid-row: span 2;
}

.sidebar {
  grid-area: sidebar;
  grid-row: span 2;
}

.articles-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 1rem;
  grid-area: article1 / article1 / article6 / article6;
}
```

### Responsive Implementation
```css
/* Mobile-first approach */
.magazine {
  display: grid;
  grid-template-areas:
    "header"
    "featured"
    "main"
    "sidebar"
    "articles"
    "footer";
  grid-template-columns: 1fr;
  gap: 1rem;
}

/* Tablet */
@media (min-width: 768px) {
  .magazine {
    grid-template-areas:
      "header header"
      "featured main"
      "sidebar articles"
      "footer footer";
    grid-template-columns: 1fr 2fr;
  }
}

/* Desktop */
@media (min-width: 1024px) {
  .magazine {
    grid-template-areas:
      "header header header header"
      "featured main main main"
      "sidebar article1 article2 article3"
      "sidebar article4 article5 article6"
      "footer footer footer footer";
    grid-template-columns: 1fr 1fr 1fr 1fr;
  }
}
```

## Advanced Features

### CSS Custom Properties
```css
:root {
  /* Typography Scale */
  --font-size-base: 16px;
  --font-size-scale: 1.25;
  --font-size-xs: calc(var(--font-size-base) / var(--font-size-scale) / var(--font-size-scale));
  --font-size-sm: calc(var(--font-size-base) / var(--font-size-scale));
  --font-size-lg: calc(var(--font-size-base) * var(--font-size-scale));
  --font-size-xl: calc(var(--font-size-base) * var(--font-size-scale) * var(--font-size-scale));
  --font-size-xxl: calc(var(--font-size-base) * var(--font-size-scale) * var(--font-size-scale) * var(--font-size-scale));
  
  /* Fluid Typography */
  --font-size-headline: clamp(2rem, 5vw, 4rem);
  --font-size-subhead: clamp(1.25rem, 3vw, 2rem);
  --font-size-body: clamp(1rem, 2.5vw, 1.125rem);
  
  /* Spacing Scale */
  --spacing-unit: 8px;
  --spacing-xs: calc(var(--spacing-unit) * 0.5);
  --spacing-sm: var(--spacing-unit);
  --spacing-md: calc(var(--spacing-unit) * 2);
  --spacing-lg: calc(var(--spacing-unit) * 3);
  --spacing-xl: calc(var(--spacing-unit) * 4);
  --spacing-xxl: calc(var(--spacing-unit) * 6);
  
  /* Layout */
  --container-max-width: 1200px;
  --border-radius: 4px;
  --box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
}
```

### Advanced Grid Features
```css
/* Named Grid Lines */
.magazine {
  grid-template-columns: [start] 1fr [sidebar-start] 250px [sidebar-end main-start] 1fr [main-end];
  grid-template-rows: [header-start] auto [header-end content-start] 1fr [content-end footer-start] auto [footer-end];
}

/* Grid Item Positioning */
.featured-article {
  grid-column: start / sidebar-start;
  grid-row: content-start / content-end;
}

.main-article {
  grid-column: main-start / main-end;
  grid-row: content-start / content-end;
}

/* Subgrid (if supported) */
.articles-grid {
  display: grid;
  grid-template-columns: subgrid;
  grid-template-rows: subgrid;
}
```

## Evaluation Criteria

### Excellent (90-100 points)
- **Complex Grid Layout (40/40):** Perfect implementation of all advanced grid features
- **Typography & Content (30/30):** Sophisticated typography system and content structure
- **Responsive Design (20/20):** Flawless responsive behavior across all devices
- **Advanced Styling (10/10):** Professional design with excellent attention to detail

**Criteria:**
- All requirements met and exceeded
- Advanced grid features implemented correctly
- Sophisticated typography system
- Perfect responsive behavior
- Professional visual design
- No syntax errors or accessibility issues

### Good (80-89 points)
- **Complex Grid Layout (32-39/40):** Good implementation with minor issues
- **Typography & Content (24-29/30):** Good typography system and content
- **Responsive Design (16-19/20):** Mostly responsive with some problems
- **Advanced Styling (8-9/10):** Good design with some areas for improvement

**Criteria:**
- Most requirements met
- Good use of advanced grid features
- Solid typography system
- Mostly responsive
- Good visual design
- Minor syntax errors

### Satisfactory (70-79 points)
- **Complex Grid Layout (24-31/40):** Basic implementation with issues
- **Typography & Content (18-23/30):** Basic typography and content
- **Responsive Design (12-15/20):** Some responsive features but problems exist
- **Advanced Styling (6-7/10):** Basic styling with room for improvement

**Criteria:**
- Basic requirements met
- Some advanced grid features implemented
- Basic typography system
- Some responsive issues
- Basic visual design
- Some syntax errors

### Needs Improvement (Below 70 points)
- **Complex Grid Layout (Below 24/40):** Poor grid implementation
- **Typography & Content (Below 18/30):** Poor typography and content
- **Responsive Design (Below 12/20):** Not responsive or major issues
- **Advanced Styling (Below 6/10):** Poor styling and design

**Criteria:**
- Missing key requirements
- No advanced grid features
- Poor typography system
- Not responsive
- Poor visual design
- Multiple syntax errors

## Bonus Challenges

### Bonus 1: Animation & Interactions (5 points)
- Smooth page transitions
- Hover effects on articles
- Loading animations
- Scroll-triggered animations

### Bonus 2: Advanced Grid Features (5 points)
- Implement `subgrid` where supported
- Use `grid-auto-flow` for dynamic layouts
- Create overlapping grid items
- Implement complex grid patterns

### Bonus 3: Performance & Accessibility (5 points)
- Optimize for performance
- Implement accessibility features
- Add keyboard navigation
- Ensure screen reader compatibility

## Submission Requirements

### Files to Submit
1. `index.html` - Complete HTML structure
2. `styles.css` - All CSS styles
3. `README.md` - Project documentation
4. Any image files used

### README.md Content
- Challenge description and goals
- Technologies and techniques used
- Advanced features implemented
- Responsive breakpoints
- Browser compatibility
- Challenges encountered
- Future improvements

### Code Quality Standards
- Semantic HTML5 structure
- Well-organized CSS
- Comprehensive comments
- Consistent formatting
- Validated code

## Timeline
- **Week 1:** Plan layout and create HTML structure
- **Week 2:** Implement CSS Grid layout
- **Week 3:** Add typography system and responsive design
- **Week 4:** Polish styling and submit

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
- [Grid by Example](https://gridbyexample.com/)
- [CSS Custom Properties Playground](https://codepen.io/collection/DYpWjd/)

## Getting Help
- Review all resource guides
- Check example implementations
- Use browser dev tools for debugging
- Ask questions during office hours
- Test on multiple devices and browsers

## Submission
Submit your challenge through the course platform by the due date. Include all files in a zip archive with your name and challenge number.

**Example:** `Emma_Davis_Challenge_1_Magazine_Layout.zip`
