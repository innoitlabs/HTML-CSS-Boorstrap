# CSS Grid Layout - Complete Guide

## Table of Contents
1. [Introduction to CSS Grid](#introduction-to-css-grid)
2. [Grid Container Properties](#grid-container-properties)
3. [Grid Item Properties](#grid-item-properties)
4. [Grid Lines and Areas](#grid-lines-and-areas)
5. [Responsive Grid Design](#responsive-grid-design)
6. [Common Patterns](#common-patterns)
7. [Browser Support](#browser-support)

## Introduction to CSS Grid

CSS Grid is a two-dimensional layout system that allows you to create complex layouts with rows and columns. Unlike Flexbox (which is one-dimensional), Grid can handle both dimensions simultaneously.

### Basic Grid Setup

```css
.grid-container {
  display: grid;
  grid-template-columns: 200px 200px 200px;
  grid-template-rows: 100px 100px;
  gap: 20px;
}
```

### Grid vs Flexbox
- **Grid**: Two-dimensional (rows and columns)
- **Flexbox**: One-dimensional (row OR column)
- **Use Grid for**: Page layouts, complex 2D arrangements
- **Use Flexbox for**: Component layouts, 1D arrangements

## Grid Container Properties

### display
```css
.container {
  display: grid; /* Creates a block-level grid */
  display: inline-grid; /* Creates an inline-level grid */
}
```

### grid-template-columns
Defines the size and number of columns.

```css
/* Fixed sizes */
grid-template-columns: 200px 200px 200px;

/* Fractional units */
grid-template-columns: 1fr 2fr 1fr;

/* Mixed units */
grid-template-columns: 200px 1fr 100px;

/* Repeat function */
grid-template-columns: repeat(3, 1fr);
grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));

/* Named lines */
grid-template-columns: [start] 1fr [middle] 1fr [end];
```

### grid-template-rows
Defines the size and number of rows.

```css
grid-template-rows: 100px 200px 100px;
grid-template-rows: repeat(3, 1fr);
grid-template-rows: auto 1fr auto; /* Header, content, footer */
```

### gap (grid-gap)
Controls spacing between grid items.

```css
gap: 20px; /* Both row and column gap */
row-gap: 20px;
column-gap: 30px;
```

### grid-template-areas
Creates named grid areas for easier layout management.

```css
grid-template-areas:
  "header header header"
  "sidebar main main"
  "footer footer footer";
```

## Grid Item Properties

### grid-column
Controls which columns an item spans.

```css
.item {
  grid-column: 1 / 3; /* Start at line 1, end at line 3 */
  grid-column: 1 / span 2; /* Start at line 1, span 2 columns */
  grid-column: sidebar-start / sidebar-end; /* Named lines */
}
```

### grid-row
Controls which rows an item spans.

```css
.item {
  grid-row: 1 / 3;
  grid-row: 1 / span 2;
}
```

### grid-area
Shorthand for grid-row and grid-column, or assigns to named area.

```css
.item {
  grid-area: 1 / 1 / 3 / 3; /* row-start / col-start / row-end / col-end */
  grid-area: header; /* Named area */
}
```

### justify-self
Aligns item horizontally within its grid area.

```css
.item {
  justify-self: start | end | center | stretch;
}
```

### align-self
Aligns item vertically within its grid area.

```css
.item {
  align-self: start | end | center | stretch;
}
```

## Grid Lines and Areas

### Named Lines
```css
.container {
  grid-template-columns: [sidebar-start] 200px [sidebar-end main-start] 1fr [main-end];
}

.item {
  grid-column: sidebar-start / main-end;
}
```

### Named Areas
```css
.container {
  grid-template-areas:
    "header header header"
    "sidebar main main"
    "footer footer footer";
}

.header { grid-area: header; }
.sidebar { grid-area: sidebar; }
.main { grid-area: main; }
.footer { grid-area: footer; }
```

## Responsive Grid Design

### Auto-fit and Auto-fill
```css
/* Auto-fit: collapses empty tracks */
grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));

/* Auto-fill: keeps empty tracks */
grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
```

### Responsive Areas
```css
.container {
  grid-template-areas:
    "header"
    "main"
    "sidebar"
    "footer";
}

@media (min-width: 768px) {
  .container {
    grid-template-areas:
      "header header"
      "sidebar main"
      "footer footer";
  }
}
```

## Common Patterns

### Holy Grail Layout
```css
.holy-grail {
  display: grid;
  grid-template-areas:
    "header header header"
    "nav main aside"
    "footer footer footer";
  grid-template-columns: 200px 1fr 200px;
  grid-template-rows: auto 1fr auto;
  min-height: 100vh;
}
```

### Card Grid
```css
.card-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 2rem;
}
```

### Magazine Layout
```css
.magazine {
  display: grid;
  grid-template-columns: repeat(12, 1fr);
  grid-template-rows: repeat(8, 100px);
  gap: 1rem;
}

.featured {
  grid-column: 1 / 8;
  grid-row: 1 / 5;
}

.sidebar {
  grid-column: 8 / 13;
  grid-row: 1 / 9;
}
```

## Browser Support

CSS Grid is supported in all modern browsers:
- Chrome 57+
- Firefox 52+
- Safari 10.1+
- Edge 16+

### Fallback Strategy
```css
/* Fallback for older browsers */
.container {
  display: flex;
  flex-wrap: wrap;
}

.container > * {
  flex: 1 1 300px;
}

/* Grid for modern browsers */
@supports (display: grid) {
  .container {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  }
  
  .container > * {
    flex: none;
  }
}
```

## Best Practices

1. **Start with mobile**: Design for mobile first, then enhance for larger screens
2. **Use semantic HTML**: Structure your content logically
3. **Combine with Flexbox**: Use Grid for layout, Flexbox for components
4. **Name your areas**: Makes code more maintainable
5. **Use fr units**: More flexible than fixed units
6. **Test across browsers**: Always check browser compatibility

## Common Mistakes

1. **Overusing Grid**: Don't use Grid for simple one-dimensional layouts
2. **Ignoring accessibility**: Ensure proper tab order and screen reader support
3. **Not planning responsive**: Design for all screen sizes
4. **Complex nesting**: Avoid deeply nested grids when possible
5. **Forgetting fallbacks**: Always provide fallbacks for older browsers
