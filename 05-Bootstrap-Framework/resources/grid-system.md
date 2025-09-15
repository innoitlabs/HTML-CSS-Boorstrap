# Bootstrap Grid System

## Overview

The Bootstrap grid system is a powerful, mobile-first flexbox grid that allows you to build responsive layouts with up to 12 columns across the page. It's built with flexbox and is fully responsive.

## Key Concepts

### Container
Containers are the most basic layout element in Bootstrap and are required when using the grid system.

```html
<!-- Fixed width container -->
<div class="container">
  <!-- Content here -->
</div>

<!-- Full width container -->
<div class="container-fluid">
  <!-- Content here -->
</div>
```

### Row
Rows are horizontal groups of columns that ensure your columns are lined up properly.

```html
<div class="container">
  <div class="row">
    <!-- Columns go here -->
  </div>
</div>
```

### Columns
Columns are the building blocks of the grid system. Bootstrap uses a 12-column system.

```html
<div class="container">
  <div class="row">
    <div class="col">Column 1</div>
    <div class="col">Column 2</div>
    <div class="col">Column 3</div>
  </div>
</div>
```

## Breakpoints

Bootstrap includes six default breakpoints:

| Breakpoint | Class infix | Dimensions |
|------------|-------------|------------|
| Extra small | *none* | <576px |
| Small | `sm` | ≥576px |
| Medium | `md` | ≥768px |
| Large | `lg` | ≥992px |
| Extra large | `xl` | ≥1200px |
| Extra extra large | `xxl` | ≥1400px |

## Column Classes

### Equal Width Columns
```html
<div class="row">
  <div class="col">1 of 2</div>
  <div class="col">2 of 2</div>
</div>

<div class="row">
  <div class="col">1 of 3</div>
  <div class="col">1 of 3</div>
  <div class="col">1 of 3</div>
</div>
```

### Specific Column Widths
```html
<div class="row">
  <div class="col-8">8 columns wide</div>
  <div class="col-4">4 columns wide</div>
</div>
```

### Responsive Columns
```html
<div class="row">
  <div class="col-sm-6 col-md-4 col-lg-3">
    <!-- 6 columns on small screens -->
    <!-- 4 columns on medium screens -->
    <!-- 3 columns on large screens -->
  </div>
</div>
```

## Grid Examples

### Basic Layout
```html
<div class="container">
  <div class="row">
    <div class="col-12 col-md-8">
      <h2>Main Content</h2>
      <p>This is the main content area.</p>
    </div>
    <div class="col-12 col-md-4">
      <h3>Sidebar</h3>
      <p>This is the sidebar content.</p>
    </div>
  </div>
</div>
```

### Three Column Layout
```html
<div class="container">
  <div class="row">
    <div class="col-12 col-md-4">
      <h3>Column 1</h3>
      <p>Content for column 1</p>
    </div>
    <div class="col-12 col-md-4">
      <h3>Column 2</h3>
      <p>Content for column 2</p>
    </div>
    <div class="col-12 col-md-4">
      <h3>Column 3</h3>
      <p>Content for column 3</p>
    </div>
  </div>
</div>
```

### Nested Grid
```html
<div class="container">
  <div class="row">
    <div class="col-8">
      <div class="row">
        <div class="col-6">Nested column 1</div>
        <div class="col-6">Nested column 2</div>
      </div>
    </div>
    <div class="col-4">Sidebar</div>
  </div>
</div>
```

## Column Alignment

### Vertical Alignment
```html
<div class="row align-items-start">
  <div class="col">Top aligned</div>
</div>

<div class="row align-items-center">
  <div class="col">Center aligned</div>
</div>

<div class="row align-items-end">
  <div class="col">Bottom aligned</div>
</div>
```

### Horizontal Alignment
```html
<div class="row justify-content-start">
  <div class="col-4">Start</div>
</div>

<div class="row justify-content-center">
  <div class="col-4">Center</div>
</div>

<div class="row justify-content-end">
  <div class="col-4">End</div>
</div>
```

## Column Wrapping

When more than 12 columns are placed within a single row, each group of extra columns will wrap to a new line.

```html
<div class="row">
  <div class="col-9">9 columns</div>
  <div class="col-4">4 columns (wraps to new line)</div>
  <div class="col-6">6 columns (wraps to new line)</div>
</div>
```

## Gutters

Gutters are the padding between columns. Bootstrap includes predefined gutter classes.

```html
<!-- Default gutters -->
<div class="row g-0">
  <div class="col">No gutters</div>
</div>

<div class="row g-1">
  <div class="col">Small gutters</div>
</div>

<div class="row g-3">
  <div class="col">Large gutters</div>
</div>
```

## Best Practices

1. **Always use containers**: Wrap your grid in a container
2. **Use rows**: Always place columns inside rows
3. **Mobile-first**: Design for mobile first, then enhance for larger screens
4. **Semantic HTML**: Use appropriate HTML elements with Bootstrap classes
5. **Test responsiveness**: Always test your layouts on different screen sizes

## Common Patterns

### Header, Main, Footer
```html
<div class="container">
  <div class="row">
    <div class="col-12">
      <header>Header content</header>
    </div>
  </div>
  <div class="row">
    <div class="col-12 col-md-8">
      <main>Main content</main>
    </div>
    <div class="col-12 col-md-4">
      <aside>Sidebar</aside>
    </div>
  </div>
  <div class="row">
    <div class="col-12">
      <footer>Footer content</footer>
    </div>
  </div>
</div>
```

### Card Grid
```html
<div class="container">
  <div class="row">
    <div class="col-12 col-sm-6 col-md-4 col-lg-3">
      <div class="card">Card 1</div>
    </div>
    <div class="col-12 col-sm-6 col-md-4 col-lg-3">
      <div class="card">Card 2</div>
    </div>
    <div class="col-12 col-sm-6 col-md-4 col-lg-3">
      <div class="card">Card 3</div>
    </div>
    <div class="col-12 col-sm-6 col-md-4 col-lg-3">
      <div class="card">Card 4</div>
    </div>
  </div>
</div>
```
