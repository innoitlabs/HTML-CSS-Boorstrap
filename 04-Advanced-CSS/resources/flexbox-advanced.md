# Advanced Flexbox Techniques

## Table of Contents
1. [Flexbox Fundamentals Review](#flexbox-fundamentals-review)
2. [Advanced Flex Properties](#advanced-flex-properties)
3. [Flexbox Patterns](#flexbox-patterns)
4. [Responsive Flexbox](#responsive-flexbox)
5. [Flexbox vs Grid](#flexbox-vs-grid)
6. [Common Use Cases](#common-use-cases)
7. [Troubleshooting](#troubleshooting)

## Flexbox Fundamentals Review

### Container Properties
```css
.flex-container {
  display: flex; /* or inline-flex */
  flex-direction: row | row-reverse | column | column-reverse;
  flex-wrap: nowrap | wrap | wrap-reverse;
  justify-content: flex-start | flex-end | center | space-between | space-around | space-evenly;
  align-items: stretch | flex-start | flex-end | center | baseline;
  align-content: stretch | flex-start | flex-end | center | space-between | space-around;
  gap: 20px; /* Modern browsers */
}
```

### Item Properties
```css
.flex-item {
  flex-grow: 0; /* How much to grow */
  flex-shrink: 1; /* How much to shrink */
  flex-basis: auto; /* Initial size */
  flex: 1; /* Shorthand: grow shrink basis */
  align-self: auto | flex-start | flex-end | center | baseline | stretch;
  order: 0; /* Visual order */
}
```

## Advanced Flex Properties

### flex-basis Deep Dive
```css
/* Percentage-based */
.item { flex-basis: 33.333%; }

/* Fixed size */
.item { flex-basis: 200px; }

/* Content-based */
.item { flex-basis: max-content; }
.item { flex-basis: min-content; }
.item { flex-basis: fit-content(200px); }

/* Auto (default) */
.item { flex-basis: auto; }
```

### flex-grow and flex-shrink
```css
/* Equal growth */
.items { flex: 1; } /* Same as flex: 1 1 0% */

/* Proportional growth */
.item-1 { flex: 2; } /* Grows twice as much */
.item-2 { flex: 1; }

/* No shrinking */
.item { flex: 1 0 auto; }

/* No growing */
.item { flex: 0 1 auto; }
```

### Advanced align-self
```css
.item {
  align-self: stretch; /* Default */
  align-self: flex-start;
  align-self: flex-end;
  align-self: center;
  align-self: baseline; /* Aligns to text baseline */
  align-self: first-baseline;
  align-self: last-baseline;
}
```

## Flexbox Patterns

### Navigation Bar
```css
.navbar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 1rem;
}

.nav-links {
  display: flex;
  gap: 2rem;
  list-style: none;
}

.nav-links li {
  flex: 0 0 auto;
}
```

### Card Layout
```css
.card {
  display: flex;
  flex-direction: column;
  height: 100%;
}

.card-content {
  flex: 1; /* Takes remaining space */
}

.card-footer {
  margin-top: auto; /* Pushes to bottom */
}
```

### Sticky Footer
```css
.page {
  display: flex;
  flex-direction: column;
  min-height: 100vh;
}

.main-content {
  flex: 1; /* Takes remaining space */
}
```

### Equal Height Columns
```css
.columns {
  display: flex;
  gap: 2rem;
}

.column {
  flex: 1; /* Equal width */
  display: flex;
  flex-direction: column;
}

.column-content {
  flex: 1; /* Equal height */
}
```

### Centering Content
```css
.center-container {
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 100vh;
}

/* Perfect centering */
.centered {
  display: flex;
  justify-content: center;
  align-items: center;
}
```

## Responsive Flexbox

### Mobile-First Approach
```css
/* Mobile: Stack vertically */
.container {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

/* Tablet: Side by side */
@media (min-width: 768px) {
  .container {
    flex-direction: row;
  }
  
  .sidebar {
    flex: 0 0 250px;
  }
  
  .main {
    flex: 1;
  }
}

/* Desktop: More complex layout */
@media (min-width: 1024px) {
  .container {
    gap: 2rem;
  }
  
  .sidebar {
    flex: 0 0 300px;
  }
}
```

### Responsive Grid with Flexbox
```css
.flex-grid {
  display: flex;
  flex-wrap: wrap;
  gap: 1rem;
}

.flex-item {
  flex: 1 1 300px; /* Grow, shrink, basis */
  min-width: 0; /* Prevents overflow */
}

/* Responsive breakpoints */
@media (min-width: 768px) {
  .flex-item {
    flex: 1 1 250px;
  }
}

@media (min-width: 1024px) {
  .flex-item {
    flex: 1 1 200px;
  }
}
```

## Flexbox vs Grid

### When to Use Flexbox
- **One-dimensional layouts** (row OR column)
- **Component-level layouts**
- **Content-driven layouts**
- **Dynamic content sizing**
- **Alignment and distribution**

### When to Use Grid
- **Two-dimensional layouts** (rows AND columns)
- **Page-level layouts**
- **Complex positioning**
- **Overlapping elements**
- **Precise control over placement**

### Combining Both
```css
.page {
  display: grid;
  grid-template-areas:
    "header header"
    "sidebar main"
    "footer footer";
  grid-template-columns: 250px 1fr;
  grid-template-rows: auto 1fr auto;
  min-height: 100vh;
}

.header {
  grid-area: header;
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.sidebar {
  grid-area: sidebar;
  display: flex;
  flex-direction: column;
}

.main {
  grid-area: main;
  display: flex;
  flex-wrap: wrap;
  gap: 1rem;
}
```

## Common Use Cases

### Form Layout
```css
.form-group {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

.form-row {
  display: flex;
  gap: 1rem;
  align-items: flex-end;
}

.form-row .form-group {
  flex: 1;
}

.form-row .button {
  flex: 0 0 auto;
}
```

### Media Object
```css
.media {
  display: flex;
  gap: 1rem;
}

.media-figure {
  flex: 0 0 auto;
}

.media-body {
  flex: 1;
  min-width: 0; /* Prevents overflow */
}
```

### Button Groups
```css
.button-group {
  display: flex;
  gap: 0;
}

.button-group .button {
  flex: 1;
  border-radius: 0;
  border-right: 1px solid #ccc;
}

.button-group .button:first-child {
  border-radius: 4px 0 0 4px;
}

.button-group .button:last-child {
  border-radius: 0 4px 4px 0;
  border-right: none;
}
```

### Pricing Cards
```css
.pricing-grid {
  display: flex;
  gap: 2rem;
  align-items: stretch;
}

.pricing-card {
  flex: 1;
  display: flex;
  flex-direction: column;
  text-align: center;
}

.pricing-header {
  flex: 0 0 auto;
}

.pricing-features {
  flex: 1;
  list-style: none;
  padding: 0;
}

.pricing-footer {
  flex: 0 0 auto;
  margin-top: auto;
}
```

## Troubleshooting

### Common Issues

#### Items Not Shrinking
```css
/* Problem: Items overflow container */
.container {
  display: flex;
  width: 300px;
}

.item {
  flex: 1;
  min-width: 200px; /* Prevents shrinking */
}

/* Solution: Remove min-width or use min-width: 0 */
.item {
  flex: 1;
  min-width: 0;
}
```

#### Unequal Heights
```css
/* Problem: Items have different heights */
.container {
  display: flex;
  align-items: stretch; /* Default, but ensure it's set */
}

.item {
  flex: 1;
  display: flex;
  flex-direction: column;
}
```

#### Gap Not Working
```css
/* Problem: gap property not supported */
.container {
  display: flex;
  gap: 20px; /* Modern browsers only */
}

/* Solution: Use margins */
.item {
  margin-right: 20px;
}

.item:last-child {
  margin-right: 0;
}
```

#### Text Overflow
```css
/* Problem: Text overflows flex item */
.item {
  flex: 1;
  min-width: 0; /* Allows shrinking */
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
```

### Debugging Tips

1. **Use browser dev tools**: Inspect flex properties
2. **Add borders**: Visualize container and item boundaries
3. **Check flex-basis**: Ensure proper initial sizing
4. **Verify flex-direction**: Check if it's row or column
5. **Test with different content**: Ensure layout works with various content sizes

### Performance Considerations

1. **Avoid deep nesting**: Keep flexbox nesting shallow
2. **Use transform for animations**: Better performance than changing flex properties
3. **Minimize reflows**: Avoid changing flex properties during animations
4. **Use will-change**: For elements that will animate

```css
.animated-item {
  will-change: transform;
  transition: transform 0.3s ease;
}

.animated-item:hover {
  transform: scale(1.05);
}
```

## Best Practices

1. **Start simple**: Begin with basic flex properties
2. **Use semantic HTML**: Structure content logically
3. **Test responsiveness**: Check all screen sizes
4. **Combine with Grid**: Use both layout systems appropriately
5. **Consider accessibility**: Ensure proper tab order and screen reader support
6. **Optimize for performance**: Avoid unnecessary complexity
