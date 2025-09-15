# Project 2: Dashboard Application

## Project Overview
Build a comprehensive dashboard application that demonstrates advanced CSS techniques in a real-world business context. This project focuses on creating a professional, data-rich interface using CSS Grid, Flexbox, CSS Custom Properties, and modern responsive design.

## Learning Objectives
- Create complex, data-driven layouts using advanced CSS
- Implement professional dashboard design patterns
- Master CSS Grid for complex layouts
- Use Flexbox for component-level layouts
- Build a scalable CSS architecture for large applications
- Implement responsive design for various screen sizes

## Project Requirements

### Part 1: Dashboard Layout & Structure (40 points)

**Main Dashboard Components:**
1. **Header** - Logo, search, notifications, user profile
2. **Sidebar Navigation** - Collapsible navigation with icons
3. **Main Content Area** - Dynamic content based on navigation
4. **Widget Grid** - Responsive grid of data widgets
5. **Footer** - Additional links and information

**Required Views:**
- **Overview Dashboard** - Key metrics and charts
- **Analytics Page** - Detailed analytics and reports
- **User Management** - User list and management interface
- **Settings Page** - Application settings and preferences
- **Profile Page** - User profile management

### Part 2: Advanced CSS Implementation (35 points)

**CSS Grid Usage:**
- Complex dashboard grid layouts
- Responsive grid systems
- Grid areas for semantic layout
- Advanced grid features (subgrid, overlapping)

**Flexbox Implementation:**
- Component-level layouts
- Navigation and button groups
- Data table layouts
- Form layouts and controls

**CSS Custom Properties:**
- Comprehensive design system
- Theme switching (light/dark mode)
- Responsive variables
- Component theming

### Part 3: Responsive Design & Performance (25 points)

**Responsive Features:**
- Mobile-first approach
- Tablet and desktop optimizations
- Touch-friendly interfaces
- Adaptive layouts

**Performance Considerations:**
- Efficient CSS organization
- Optimized animations
- Minimal reflows and repaints
- Clean, maintainable code

## Technical Specifications

### HTML Structure
```html
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Dashboard - Application Name</title>
    <link rel="stylesheet" href="css/main.css">
</head>
<body>
    <div class="app">
        <header class="header">
            <div class="header__left">...</div>
            <div class="header__center">...</div>
            <div class="header__right">...</div>
        </header>
        
        <div class="main-layout">
            <aside class="sidebar">...</aside>
            <main class="main-content">...</main>
        </div>
        
        <footer class="footer">...</footer>
    </div>
    
    <script src="js/main.js"></script>
</body>
</html>
```

### CSS Architecture
```css
/* 1. CSS Custom Properties */
:root {
  /* Design System */
  --color-primary: #2563eb;
  --color-secondary: #64748b;
  --color-success: #10b981;
  --color-warning: #f59e0b;
  --color-error: #ef4444;
  
  /* Layout */
  --sidebar-width: 280px;
  --header-height: 64px;
  --footer-height: 48px;
  
  /* Spacing */
  --spacing-unit: 8px;
  --spacing-xs: calc(var(--spacing-unit) * 0.5);
  --spacing-sm: var(--spacing-unit);
  --spacing-md: calc(var(--spacing-unit) * 2);
  --spacing-lg: calc(var(--spacing-unit) * 3);
  --spacing-xl: calc(var(--spacing-unit) * 4);
  
  /* Typography */
  --font-family-base: 'Inter', sans-serif;
  --font-size-base: 14px;
  --font-size-sm: 12px;
  --font-size-lg: 16px;
  --font-size-xl: 18px;
  
  /* Components */
  --border-radius: 6px;
  --border-radius-lg: 12px;
  --box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
  --box-shadow-lg: 0 4px 6px rgba(0, 0, 0, 0.1);
}

/* 2. Base Layout */
.app {
  display: grid;
  grid-template-areas:
    "header header"
    "sidebar main"
    "footer footer";
  grid-template-columns: var(--sidebar-width) 1fr;
  grid-template-rows: var(--header-height) 1fr var(--footer-height);
  min-height: 100vh;
}

.header {
  grid-area: header;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 var(--spacing-lg);
  background: var(--color-white);
  border-bottom: 1px solid var(--color-border);
}

.sidebar {
  grid-area: sidebar;
  background: var(--color-gray-50);
  border-right: 1px solid var(--color-border);
}

.main-content {
  grid-area: main;
  padding: var(--spacing-lg);
  background: var(--color-gray-25);
  overflow-y: auto;
}

.footer {
  grid-area: footer;
  display: flex;
  align-items: center;
  justify-content: center;
  background: var(--color-white);
  border-top: 1px solid var(--color-border);
}
```

### File Structure
```
dashboard-application/
├── index.html
├── css/
│   ├── main.css
│   ├── components/
│   │   ├── header.css
│   │   ├── sidebar.css
│   │   ├── widgets.css
│   │   ├── tables.css
│   │   ├── forms.css
│   │   └── charts.css
│   ├── pages/
│   │   ├── dashboard.css
│   │   ├── analytics.css
│   │   ├── users.css
│   │   ├── settings.css
│   │   └── profile.css
│   ├── utilities/
│   │   ├── variables.css
│   │   ├── typography.css
│   │   ├── spacing.css
│   │   └── themes.css
│   └── responsive/
│       ├── mobile.css
│       ├── tablet.css
│       └── desktop.css
├── js/
│   ├── main.js
│   ├── navigation.js
│   ├── widgets.js
│   └── theme.js
├── images/
│   ├── icons/
│   ├── avatars/
│   └── charts/
└── README.md
```

## Detailed Requirements

### Header Component
**Layout:**
- Logo and branding on the left
- Search bar in the center
- Notifications and user profile on the right
- Responsive: collapses on mobile

**Features:**
- Search functionality
- Notification dropdown
- User profile dropdown
- Theme toggle button
- Mobile menu button

### Sidebar Navigation
**Layout:**
- Collapsible sidebar
- Icon-based navigation
- Active state indicators
- Responsive: hidden on mobile

**Navigation Items:**
- Dashboard
- Analytics
- Users
- Settings
- Profile
- Help & Support

### Main Content Area
**Dashboard Overview:**
- Key metrics widgets
- Chart widgets
- Recent activity feed
- Quick actions

**Widget Grid:**
```css
.widget-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: var(--spacing-lg);
  margin-bottom: var(--spacing-xl);
}

.widget {
  background: var(--color-white);
  border-radius: var(--border-radius-lg);
  box-shadow: var(--box-shadow);
  padding: var(--spacing-lg);
}

.widget--large {
  grid-column: span 2;
}

.widget--tall {
  grid-row: span 2;
}
```

### Widget Components
**Metric Widget:**
- Large number display
- Trend indicator
- Comparison text
- Icon or chart

**Chart Widget:**
- Responsive chart container
- Chart controls
- Data export options
- Interactive features

**Table Widget:**
- Sortable columns
- Pagination
- Search functionality
- Row actions

**Form Widget:**
- Input fields
- Validation states
- Submit buttons
- Error handling

### Responsive Design
**Mobile (320px - 767px):**
- Single column layout
- Hidden sidebar (hamburger menu)
- Stacked widgets
- Touch-friendly interface

**Tablet (768px - 1023px):**
- Two-column layout
- Collapsible sidebar
- 2-column widget grid
- Optimized for touch

**Desktop (1024px+):**
- Full dashboard layout
- Always visible sidebar
- 3+ column widget grid
- Hover effects

## Advanced Features

### CSS Grid Layouts
```css
/* Dashboard grid */
.dashboard-grid {
  display: grid;
  grid-template-areas:
    "metrics metrics metrics"
    "chart chart table"
    "activity activity activity";
  grid-template-columns: 1fr 1fr 1fr;
  grid-template-rows: auto 1fr auto;
  gap: var(--spacing-lg);
  height: calc(100vh - var(--header-height) - var(--footer-height) - var(--spacing-xl));
}

.metrics {
  grid-area: metrics;
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: var(--spacing-md);
}

.chart {
  grid-area: chart;
}

.table {
  grid-area: table;
}

.activity {
  grid-area: activity;
}
```

### Flexbox Components
```css
/* Header layout */
.header {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.header__left {
  display: flex;
  align-items: center;
  gap: var(--spacing-md);
}

.header__center {
  flex: 1;
  max-width: 400px;
  margin: 0 var(--spacing-lg);
}

.header__right {
  display: flex;
  align-items: center;
  gap: var(--spacing-md);
}

/* Navigation */
.nav {
  display: flex;
  flex-direction: column;
  gap: var(--spacing-xs);
}

.nav__item {
  display: flex;
  align-items: center;
  gap: var(--spacing-sm);
  padding: var(--spacing-sm) var(--spacing-md);
  border-radius: var(--border-radius);
  transition: background-color 0.2s ease;
}

.nav__item:hover {
  background: var(--color-gray-100);
}

.nav__item--active {
  background: var(--color-primary);
  color: var(--color-white);
}
```

### CSS Custom Properties
```css
/* Theme system */
:root {
  /* Light theme */
  --color-bg-primary: #ffffff;
  --color-bg-secondary: #f8fafc;
  --color-text-primary: #1e293b;
  --color-text-secondary: #64748b;
  --color-border: #e2e8f0;
}

[data-theme="dark"] {
  /* Dark theme */
  --color-bg-primary: #0f172a;
  --color-bg-secondary: #1e293b;
  --color-text-primary: #f1f5f9;
  --color-text-secondary: #94a3b8;
  --color-border: #334155;
}

/* Responsive variables */
@media (max-width: 768px) {
  :root {
    --sidebar-width: 0px;
    --spacing-unit: 6px;
    --font-size-base: 13px;
  }
}

@media (min-width: 1024px) {
  :root {
    --sidebar-width: 280px;
    --spacing-unit: 8px;
    --font-size-base: 14px;
  }
}
```

## Evaluation Rubric

### Excellent (90-100 points)
- **Layout & Structure (40/40):** Perfect implementation of all dashboard components
- **Advanced CSS (35/35):** Excellent use of Grid, Flexbox, and CSS Variables
- **Responsive Design (25/25):** Flawless responsive behavior and performance

**Criteria:**
- All requirements met and exceeded
- Professional, polished design
- Clean, maintainable code architecture
- Perfect responsive behavior
- Advanced CSS techniques used effectively
- No syntax errors or accessibility issues

### Good (80-89 points)
- **Layout & Structure (32-39/40):** Good implementation with minor issues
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
- **Layout & Structure (24-31/40):** Basic implementation with issues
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
- **Layout & Structure (Below 24/40):** Poor implementation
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

### Bonus 1: Advanced Interactions (10 points)
- Smooth page transitions
- Advanced animations
- Interactive charts
- Drag-and-drop functionality

### Bonus 2: Performance Optimization (10 points)
- CSS optimization
- Lazy loading
- Efficient animations
- Code splitting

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

**Example:** `Michael_Chen_Project_2_Dashboard_Application.zip`
