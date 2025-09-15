# Assignment 1: Bootstrap Grid System

## Overview
This assignment focuses on mastering Bootstrap's responsive grid system. You'll create a multi-page website layout that demonstrates your understanding of containers, rows, columns, and responsive design principles.

## Learning Objectives
- Understand Bootstrap's 12-column grid system
- Implement responsive layouts using breakpoint classes
- Create nested grids and complex layouts
- Apply proper container usage
- Master column offsetting and alignment

## Assignment Requirements

### Part 1: Basic Grid Layout (30 points)
Create a single HTML page with the following layout requirements:

1. **Header Section**
   - Full-width header with centered content
   - Company logo/name on the left
   - Navigation menu on the right
   - Responsive: navigation should stack on mobile

2. **Hero Section**
   - Full-width hero area with background color
   - Centered text content
   - Call-to-action button

3. **Main Content Area**
   - 3-column layout on desktop (4 columns each)
   - 2-column layout on tablet (6 columns each)
   - Single column on mobile (12 columns)
   - Each column should contain a card with image, title, and description

4. **Sidebar Layout**
   - Main content: 8 columns
   - Sidebar: 4 columns
   - Responsive: sidebar should stack below main content on mobile

### Part 2: Advanced Grid Features (40 points)
Implement the following advanced grid features:

1. **Nested Grid**
   - Create a section with a 2-column layout
   - Inside the first column, create a nested 3-column grid
   - Inside the second column, create a nested 2-column grid

2. **Column Offsetting**
   - Create a centered 6-column section using offset classes
   - Create a layout with gaps using offset classes

3. **Flexbox Integration**
   - Use Bootstrap's flexbox utilities to align content within columns
   - Create a row with vertically centered content
   - Create a row with horizontally distributed content

4. **Responsive Utilities**
   - Hide/show elements at different breakpoints
   - Change text alignment based on screen size
   - Adjust spacing responsively

### Part 3: Complex Layout (30 points)
Create a comprehensive layout that includes:

1. **Dashboard Layout**
   - Header with navigation
   - Sidebar navigation (collapsible on mobile)
   - Main content area with multiple sections
   - Footer with multiple columns

2. **Card Grid System**
   - Responsive card layout (4 cards per row on desktop, 2 on tablet, 1 on mobile)
   - Each card should have consistent spacing
   - Cards should maintain aspect ratio

3. **Form Layout**
   - Multi-column form layout
   - Responsive form fields
   - Proper spacing and alignment

## Technical Requirements

### HTML Structure
- Use semantic HTML5 elements
- Include proper Bootstrap CDN links
- Add viewport meta tag
- Use appropriate container classes

### CSS Requirements
- Minimal custom CSS (prefer Bootstrap utilities)
- Responsive design for all screen sizes
- Consistent spacing and typography
- Professional color scheme

### Responsive Breakpoints
- Test on all Bootstrap breakpoints:
  - Extra small: <576px
  - Small: ≥576px
  - Medium: ≥768px
  - Large: ≥992px
  - Extra large: ≥1200px
  - Extra extra large: ≥1400px

## Deliverables

### 1. HTML Files
- `index.html` - Main page with all required layouts
- `dashboard.html` - Dashboard layout page
- `forms.html` - Form layout page

### 2. Documentation
- `README.md` - Project documentation including:
  - Project description
  - Features implemented
  - Responsive behavior explanation
  - Browser compatibility notes

### 3. Screenshots
- Desktop layout (1200px+)
- Tablet layout (768px-1199px)
- Mobile layout (<768px)
- At least one intermediate breakpoint

## Evaluation Criteria

### Functionality (40%)
- Grid system works correctly across all breakpoints
- Responsive behavior is smooth and logical
- All required layouts are implemented
- No broken layouts or overflow issues

### Code Quality (30%)
- Clean, semantic HTML structure
- Proper use of Bootstrap classes
- Minimal custom CSS
- Well-commented code

### Design (20%)
- Professional appearance
- Consistent spacing and typography
- Good use of Bootstrap components
- Appropriate color scheme

### Responsiveness (10%)
- Works on all specified breakpoints
- Mobile-first approach
- Touch-friendly on mobile devices
- Proper scaling and readability

## Submission Guidelines

1. **File Organization**
   ```
   assignment-1/
   ├── index.html
   ├── dashboard.html
   ├── forms.html
   ├── README.md
   └── screenshots/
       ├── desktop.png
       ├── tablet.png
       └── mobile.png
   ```

2. **Code Standards**
   - Use consistent indentation (2 or 4 spaces)
   - Include comments for complex layouts
   - Validate HTML markup
   - Test in multiple browsers

3. **Testing Requirements**
   - Test in Chrome, Firefox, and Safari
   - Test on actual mobile devices if possible
   - Use browser developer tools for responsive testing

## Bonus Points (10 points)

### Advanced Features
- Implement custom Bootstrap theme colors
- Add smooth transitions and animations
- Create a sticky navigation
- Implement a masonry-style card layout
- Add print-friendly styles

### Performance
- Optimize for fast loading
- Use appropriate image sizes
- Minimize custom CSS
- Implement lazy loading for images

## Resources

### Bootstrap Documentation
- [Grid System](https://getbootstrap.com/docs/5.3/layout/grid/)
- [Containers](https://getbootstrap.com/docs/5.3/layout/containers/)
- [Utilities](https://getbootstrap.com/docs/5.3/utilities/)

### Tools
- [Bootstrap Grid Generator](https://www.layoutit.com/grid)
- [Responsive Design Testing](https://responsivedesignchecker.com/)
- [Browser Developer Tools](https://developer.chrome.com/docs/devtools/)

## Due Date
**Due: [Insert Due Date]**

## Grading Rubric

| Criteria | Excellent (90-100%) | Good (80-89%) | Satisfactory (70-79%) | Needs Improvement (<70%) |
|----------|-------------------|---------------|---------------------|------------------------|
| Grid Implementation | Perfect responsive behavior, all features working | Minor issues, mostly responsive | Some responsive issues | Major layout problems |
| Code Quality | Clean, well-commented, semantic | Good structure, some issues | Adequate code quality | Poor structure, many issues |
| Design | Professional, polished appearance | Good design, minor issues | Basic design, functional | Poor design, unprofessional |
| Responsiveness | Perfect across all breakpoints | Good responsive behavior | Some responsive issues | Major responsive problems |

## Questions?
If you have any questions about this assignment, please contact your instructor or post in the course discussion forum.
