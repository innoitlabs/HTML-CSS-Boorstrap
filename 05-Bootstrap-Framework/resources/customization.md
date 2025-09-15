# Bootstrap Customization

## Overview

Bootstrap is highly customizable. You can modify its appearance, behavior, and functionality to match your project's needs. This guide covers various methods of customizing Bootstrap.

## Customization Methods

### 1. CSS Custom Properties (CSS Variables)
Bootstrap 5 uses CSS custom properties for easy customization.

```css
:root {
  --bs-primary: #0d6efd;
  --bs-secondary: #6c757d;
  --bs-success: #198754;
  --bs-danger: #dc3545;
  --bs-warning: #ffc107;
  --bs-info: #0dcaf0;
  --bs-light: #f8f9fa;
  --bs-dark: #212529;
}
```

### 2. Sass Variables
For more advanced customization, use Sass variables.

```scss
// Custom variables
$primary: #007bff;
$secondary: #6c757d;
$success: #28a745;
$danger: #dc3545;
$warning: #ffc107;
$info: #17a2b8;
$light: #f8f9fa;
$dark: #343a40;

// Import Bootstrap
@import "bootstrap";
```

### 3. CSS Override
Override Bootstrap styles with your own CSS.

```css
/* Override button styles */
.btn-primary {
  background-color: #your-color;
  border-color: #your-color;
}

.btn-primary:hover {
  background-color: #your-hover-color;
  border-color: #your-hover-color;
}
```

## Color Customization

### Theme Colors
```scss
// Custom theme colors
$theme-colors: (
  "primary": #007bff,
  "secondary": #6c757d,
  "success": #28a745,
  "info": #17a2b8,
  "warning": #ffc107,
  "danger": #dc3545,
  "light": #f8f9fa,
  "dark": #343a40,
  "custom": #your-color
);
```

### Grayscale Colors
```scss
$white: #fff;
$gray-100: #f8f9fa;
$gray-200: #e9ecef;
$gray-300: #dee2e6;
$gray-400: #ced4da;
$gray-500: #adb5bd;
$gray-600: #6c757d;
$gray-700: #495057;
$gray-800: #343a40;
$gray-900: #212529;
$black: #000;
```

## Typography Customization

### Font Family
```scss
$font-family-sans-serif: "Helvetica Neue", Arial, sans-serif;
$font-family-serif: Georgia, "Times New Roman", serif;
$font-family-monospace: "Courier New", monospace;
```

### Font Sizes
```scss
$font-size-base: 1rem;
$font-size-lg: $font-size-base * 1.25;
$font-size-sm: $font-size-base * .875;
$font-size-xs: $font-size-base * .75;
```

### Font Weights
```scss
$font-weight-lighter: lighter;
$font-weight-light: 300;
$font-weight-normal: 400;
$font-weight-medium: 500;
$font-weight-semibold: 600;
$font-weight-bold: 700;
$font-weight-bolder: bolder;
```

## Spacing Customization

### Spacer Scale
```scss
$spacer: 1rem;
$spacers: (
  0: 0,
  1: $spacer * .25,
  2: $spacer * .5,
  3: $spacer,
  4: $spacer * 1.5,
  5: $spacer * 3,
  6: $spacer * 4,
  7: $spacer * 5,
  8: $spacer * 6
);
```

## Grid System Customization

### Breakpoints
```scss
$grid-breakpoints: (
  xs: 0,
  sm: 576px,
  md: 768px,
  lg: 992px,
  xl: 1200px,
  xxl: 1400px
);
```

### Container Max Widths
```scss
$container-max-widths: (
  sm: 540px,
  md: 720px,
  lg: 960px,
  xl: 1140px,
  xxl: 1320px
);
```

### Grid Columns
```scss
$grid-columns: 12;
$grid-gutter-width: 1.5rem;
```

## Component Customization

### Buttons
```scss
$btn-padding-y: .375rem;
$btn-padding-x: .75rem;
$btn-font-size: $font-size-base;
$btn-line-height: 1.5;
$btn-border-width: 1px;
$btn-border-radius: .375rem;
$btn-box-shadow: inset 0 1px 0 rgba($white, .15), 0 1px 1px rgba($black, .075);
```

### Cards
```scss
$card-spacer-y: $spacer;
$card-spacer-x: $spacer;
$card-border-width: 1px;
$card-border-radius: $border-radius;
$card-border-color: rgba($black, .125);
$card-inner-border-radius: subtract($card-border-radius, $card-border-width);
$card-cap-bg: rgba($black, .03);
$card-cap-color: null;
$card-height: null;
$card-color: null;
$card-bg: $white;
```

### Forms
```scss
$input-padding-y: $input-btn-padding-y;
$input-padding-x: $input-btn-padding-x;
$input-font-family: $input-btn-font-family;
$input-font-size: $input-btn-font-size;
$input-font-weight: $font-weight-base;
$input-line-height: $input-btn-line-height;
$input-color: $body-color;
$input-bg: $body-bg;
$input-disabled-bg: $gray-200;
$input-disabled-border-color: null;
$input-border-width: $input-btn-border-width;
$input-border-color: $gray-400;
$input-border-radius: $input-btn-border-radius;
```

## Building Custom Bootstrap

### 1. Install Bootstrap Source
```bash
npm install bootstrap
```

### 2. Create Custom SCSS File
```scss
// custom-bootstrap.scss
@import "bootstrap/scss/functions";
@import "bootstrap/scss/variables";

// Your custom variables
$primary: #your-color;
$secondary: #your-color;

@import "bootstrap/scss/bootstrap";
```

### 3. Compile with Sass
```bash
sass custom-bootstrap.scss custom-bootstrap.css
```

## CSS Custom Properties Approach

### 1. Include Bootstrap CSS
```html
<link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.0/dist/css/bootstrap.min.css" rel="stylesheet">
```

### 2. Override with CSS Variables
```css
:root {
  --bs-primary: #your-color;
  --bs-secondary: #your-color;
  --bs-success: #your-color;
  --bs-danger: #your-color;
  --bs-warning: #your-color;
  --bs-info: #your-color;
  --bs-light: #your-color;
  --bs-dark: #your-color;
}
```

## Component-Specific Customization

### Custom Button Styles
```css
.btn-custom {
  background-color: #your-color;
  border-color: #your-color;
  color: white;
}

.btn-custom:hover {
  background-color: #your-hover-color;
  border-color: #your-hover-color;
}
```

### Custom Card Styles
```css
.card-custom {
  border: none;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
  border-radius: 10px;
}

.card-custom .card-header {
  background-color: #your-color;
  color: white;
  border-radius: 10px 10px 0 0;
}
```

### Custom Form Styles
```css
.form-control-custom {
  border: 2px solid #your-color;
  border-radius: 5px;
  padding: 10px;
}

.form-control-custom:focus {
  border-color: #your-focus-color;
  box-shadow: 0 0 0 0.2rem rgba(your-color, 0.25);
}
```

## Best Practices

1. **Start with CSS Variables**: Easiest way to customize colors and basic properties
2. **Use Sass for Advanced Customization**: More control over the build process
3. **Create Custom Components**: Build reusable components that extend Bootstrap
4. **Maintain Consistency**: Keep your customizations consistent across the project
5. **Document Changes**: Keep track of what you've customized
6. **Test Responsiveness**: Ensure customizations work across all breakpoints
7. **Performance**: Only include the Bootstrap components you need

## Tools for Customization

### Bootstrap Build Tools
- **Bootstrap CLI**: Command-line tool for building custom Bootstrap
- **Bootstrap Icons**: Icon library that works well with Bootstrap
- **Bootstrap Themes**: Pre-built themes and templates

### Online Customizers
- **Bootstrap Build**: Online tool for customizing Bootstrap
- **Bootstrap Theme Generator**: Generate custom themes
- **Bootstrap Color Palette**: Choose color schemes

## Example: Complete Custom Theme

```scss
// custom-theme.scss
@import "bootstrap/scss/functions";
@import "bootstrap/scss/variables";

// Custom color palette
$primary: #2c3e50;
$secondary: #95a5a6;
$success: #27ae60;
$info: #3498db;
$warning: #f39c12;
$danger: #e74c3c;
$light: #ecf0f1;
$dark: #34495e;

// Custom typography
$font-family-sans-serif: "Open Sans", sans-serif;
$font-size-base: 1.1rem;
$line-height-base: 1.6;

// Custom spacing
$spacer: 1.2rem;

// Import Bootstrap
@import "bootstrap/scss/bootstrap";

// Custom styles
.custom-navbar {
  background: linear-gradient(135deg, $primary, $dark);
}

.custom-card {
  border: none;
  box-shadow: 0 5px 15px rgba(0, 0, 0, 0.1);
  transition: transform 0.3s ease;
}

.custom-card:hover {
  transform: translateY(-5px);
}
```
