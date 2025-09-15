# Exercise 1: CSS Grid Basics

## Learning Objectives
- Understand the fundamental concepts of CSS Grid
- Practice creating basic grid layouts
- Learn to use grid properties effectively

## Prerequisites
- Basic HTML knowledge
- Basic CSS knowledge
- Understanding of CSS selectors and properties

## Exercise Overview
In this exercise, you'll create a simple grid layout for a photo gallery. You'll start with a basic grid and progressively add more advanced features.

## Part 1: Basic Grid Setup (15 minutes)

### Task
Create a 3x3 grid layout for displaying images.

### Requirements
1. Create an HTML file with 9 image placeholders
2. Use CSS Grid to arrange them in a 3x3 layout
3. Add a 20px gap between grid items
4. Each grid item should be 200px × 200px

### Starter Code
```html
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Grid Basics Exercise</title>
    <link rel="stylesheet" href="styles.css">
</head>
<body>
    <div class="gallery">
        <!-- Add 9 div elements with class "photo" -->
    </div>
</body>
</html>
```

### Hints
- Use `display: grid` on the container
- Use `grid-template-columns` and `grid-template-rows` to define the grid
- Use `gap` property for spacing
- Use `background-color` or `background-image` for visual placeholder

## Part 2: Responsive Grid (20 minutes)

### Task
Make the grid responsive so it adapts to different screen sizes.

### Requirements
1. On mobile (max-width: 768px): 1 column
2. On tablet (768px - 1024px): 2 columns
3. On desktop (1024px+): 3 columns
4. Use `auto-fit` and `minmax()` for automatic responsiveness

### Hints
- Use media queries for different breakpoints
- Consider using `repeat(auto-fit, minmax(200px, 1fr))` for automatic responsiveness
- Test your layout at different screen sizes

## Part 3: Grid Areas (25 minutes)

### Task
Create a website layout using named grid areas.

### Requirements
1. Create a layout with header, navigation, main content, sidebar, and footer
2. Use `grid-template-areas` to define the layout
3. Assign each section to its corresponding grid area
4. Make the layout responsive

### Layout Structure
```
Header    Header    Header
Nav       Main      Sidebar
Footer    Footer    Footer
```

### Hints
- Use `grid-template-areas` with string values
- Use `grid-area` property on child elements
- Consider how the layout should change on mobile devices

## Part 4: Advanced Grid Features (30 minutes)

### Task
Add advanced features to your grid layout.

### Requirements
1. Make one item span multiple columns and rows
2. Use `justify-content` and `align-content` to center the grid
3. Add hover effects that change grid item properties
4. Use CSS custom properties for grid values

### Hints
- Use `grid-column` and `grid-row` with span values
- Experiment with different alignment properties
- Use CSS transitions for smooth hover effects
- Define grid values as CSS custom properties

## Evaluation Criteria

### Excellent (90-100%)
- All requirements completed correctly
- Code is clean and well-organized
- Responsive design works perfectly
- Advanced features implemented creatively
- No syntax errors

### Good (80-89%)
- Most requirements completed
- Code is mostly clean
- Responsive design works with minor issues
- Some advanced features implemented
- Minor syntax errors

### Satisfactory (70-79%)
- Basic requirements completed
- Code has some organization issues
- Responsive design has some problems
- Few advanced features implemented
- Some syntax errors

### Needs Improvement (Below 70%)
- Missing key requirements
- Code is poorly organized
- Responsive design doesn't work
- No advanced features
- Multiple syntax errors

## Bonus Challenges

### Challenge 1: Dynamic Grid
Create a grid that changes the number of columns based on the number of items using JavaScript.

### Challenge 2: Grid Animation
Add CSS animations to grid items that trigger on hover or click.

### Challenge 3: Nested Grids
Create a grid layout where some grid items contain their own grids.

## Resources
- [CSS Grid Guide](../resources/css-grid-guide.md)
- [MDN CSS Grid](https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_Grid_Layout)
- [Grid by Example](https://gridbyexample.com/)

## Submission
Submit your completed HTML and CSS files. Include a brief explanation of your approach and any challenges you encountered.
