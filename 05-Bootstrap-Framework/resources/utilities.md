# Bootstrap Utilities

## Overview

Bootstrap includes dozens of utility classes for common CSS properties and values. These utilities help you quickly style elements without writing custom CSS.

## Spacing Utilities

Bootstrap includes a wide range of shorthand responsive margin and padding utility classes.

### Margin and Padding Classes
- `m` - margin
- `p` - padding
- `t` - top
- `b` - bottom
- `s` - start (left in LTR)
- `e` - end (right in LTR)
- `x` - horizontal (left and right)
- `y` - vertical (top and bottom)

### Spacing Scale
- `0` - 0
- `1` - 0.25rem
- `2` - 0.5rem
- `3` - 1rem
- `4` - 1.5rem
- `5` - 3rem
- `auto` - auto

### Examples
```html
<!-- Margin -->
<div class="m-0">No margin</div>
<div class="m-1">Small margin</div>
<div class="m-2">Medium margin</div>
<div class="m-3">Large margin</div>
<div class="m-4">Extra large margin</div>
<div class="m-5">Extra extra large margin</div>

<!-- Padding -->
<div class="p-0">No padding</div>
<div class="p-1">Small padding</div>
<div class="p-2">Medium padding</div>
<div class="p-3">Large padding</div>
<div class="p-4">Extra large padding</div>
<div class="p-5">Extra extra large padding</div>

<!-- Directional spacing -->
<div class="mt-3">Margin top</div>
<div class="mb-3">Margin bottom</div>
<div class="ms-3">Margin start</div>
<div class="me-3">Margin end</div>
<div class="mx-3">Margin horizontal</div>
<div class="my-3">Margin vertical</div>

<!-- Responsive spacing -->
<div class="m-1 m-md-3 m-lg-5">Responsive margin</div>
```

## Text Utilities

### Text Alignment
```html
<p class="text-start">Start aligned text</p>
<p class="text-center">Center aligned text</p>
<p class="text-end">End aligned text</p>

<!-- Responsive text alignment -->
<p class="text-start text-md-center text-lg-end">Responsive text alignment</p>
```

### Text Wrapping and Overflow
```html
<div class="text-wrap">This text will wrap normally</div>
<div class="text-nowrap">This text will not wrap</div>
<div class="text-truncate">This text will be truncated with ellipsis</div>
```

### Text Transform
```html
<p class="text-lowercase">Lowercased text</p>
<p class="text-uppercase">Uppercased text</p>
<p class="text-capitalize">Capitalized text</p>
```

### Font Weight and Italics
```html
<p class="fw-bold">Bold text</p>
<p class="fw-bolder">Bolder weight text</p>
<p class="fw-semibold">Semibold weight text</p>
<p class="fw-normal">Normal weight text</p>
<p class="fw-light">Light weight text</p>
<p class="fw-lighter">Lighter weight text</p>
<p class="fst-italic">Italic text</p>
<p class="fst-normal">Normal font style</p>
```

### Font Size
```html
<p class="fs-1">Font size 1</p>
<p class="fs-2">Font size 2</p>
<p class="fs-3">Font size 3</p>
<p class="fs-4">Font size 4</p>
<p class="fs-5">Font size 5</p>
<p class="fs-6">Font size 6</p>
```

## Color Utilities

### Text Colors
```html
<p class="text-primary">Primary text</p>
<p class="text-secondary">Secondary text</p>
<p class="text-success">Success text</p>
<p class="text-danger">Danger text</p>
<p class="text-warning">Warning text</p>
<p class="text-info">Info text</p>
<p class="text-light">Light text</p>
<p class="text-dark">Dark text</p>
<p class="text-muted">Muted text</p>
<p class="text-white">White text</p>
```

### Background Colors
```html
<div class="bg-primary">Primary background</div>
<div class="bg-secondary">Secondary background</div>
<div class="bg-success">Success background</div>
<div class="bg-danger">Danger background</div>
<div class="bg-warning">Warning background</div>
<div class="bg-info">Info background</div>
<div class="bg-light">Light background</div>
<div class="bg-dark">Dark background</div>
<div class="bg-white">White background</div>
<div class="bg-transparent">Transparent background</div>
```

## Display Utilities

### Display Classes
```html
<div class="d-none">Hidden</div>
<div class="d-inline">Inline</div>
<div class="d-inline-block">Inline block</div>
<div class="d-block">Block</div>
<div class="d-grid">Grid</div>
<div class="d-table">Table</div>
<div class="d-table-row">Table row</div>
<div class="d-table-cell">Table cell</div>
<div class="d-flex">Flex</div>
<div class="d-inline-flex">Inline flex</div>
```

### Responsive Display
```html
<div class="d-none d-md-block">Hidden on small screens, block on medium+</div>
<div class="d-block d-md-none">Block on small screens, hidden on medium+</div>
```

## Flexbox Utilities

### Flex Direction
```html
<div class="d-flex flex-row">Flex row</div>
<div class="d-flex flex-row-reverse">Flex row reverse</div>
<div class="d-flex flex-column">Flex column</div>
<div class="d-flex flex-column-reverse">Flex column reverse</div>
```

### Justify Content
```html
<div class="d-flex justify-content-start">Start</div>
<div class="d-flex justify-content-end">End</div>
<div class="d-flex justify-content-center">Center</div>
<div class="d-flex justify-content-between">Between</div>
<div class="d-flex justify-content-around">Around</div>
<div class="d-flex justify-content-evenly">Evenly</div>
```

### Align Items
```html
<div class="d-flex align-items-start">Start</div>
<div class="d-flex align-items-end">End</div>
<div class="d-flex align-items-center">Center</div>
<div class="d-flex align-items-baseline">Baseline</div>
<div class="d-flex align-items-stretch">Stretch</div>
```

### Flex Fill
```html
<div class="d-flex">
  <div class="flex-fill">Flex item with flex-fill</div>
  <div class="flex-fill">Flex item with flex-fill</div>
  <div class="flex-fill">Flex item with flex-fill</div>
</div>
```

## Position Utilities

```html
<div class="position-static">Static positioning</div>
<div class="position-relative">Relative positioning</div>
<div class="position-absolute">Absolute positioning</div>
<div class="position-fixed">Fixed positioning</div>
<div class="position-sticky">Sticky positioning</div>
```

## Sizing Utilities

### Width
```html
<div class="w-25">Width 25%</div>
<div class="w-50">Width 50%</div>
<div class="w-75">Width 75%</div>
<div class="w-100">Width 100%</div>
<div class="w-auto">Width auto</div>
```

### Height
```html
<div class="h-25">Height 25%</div>
<div class="h-50">Height 50%</div>
<div class="h-75">Height 75%</div>
<div class="h-100">Height 100%</div>
<div class="h-auto">Height auto</div>
```

## Border Utilities

### Border
```html
<div class="border">Border</div>
<div class="border-top">Border top</div>
<div class="border-end">Border end</div>
<div class="border-bottom">Border bottom</div>
<div class="border-start">Border start</div>
```

### Border Colors
```html
<div class="border border-primary">Primary border</div>
<div class="border border-secondary">Secondary border</div>
<div class="border border-success">Success border</div>
<div class="border border-danger">Danger border</div>
<div class="border border-warning">Warning border</div>
<div class="border border-info">Info border</div>
<div class="border border-light">Light border</div>
<div class="border border-dark">Dark border</div>
<div class="border border-white">White border</div>
```

### Border Radius
```html
<div class="rounded">Rounded</div>
<div class="rounded-top">Rounded top</div>
<div class="rounded-end">Rounded end</div>
<div class="rounded-bottom">Rounded bottom</div>
<div class="rounded-start">Rounded start</div>
<div class="rounded-circle">Rounded circle</div>
<div class="rounded-pill">Rounded pill</div>
<div class="rounded-0">No rounding</div>
```

## Shadow Utilities

```html
<div class="shadow-none">No shadow</div>
<div class="shadow-sm">Small shadow</div>
<div class="shadow">Regular shadow</div>
<div class="shadow-lg">Large shadow</div>
```

## Opacity Utilities

```html
<div class="opacity-100">100% opacity</div>
<div class="opacity-75">75% opacity</div>
<div class="opacity-50">50% opacity</div>
<div class="opacity-25">25% opacity</div>
```

## Overflow Utilities

```html
<div class="overflow-auto">Auto overflow</div>
<div class="overflow-hidden">Hidden overflow</div>
<div class="overflow-visible">Visible overflow</div>
<div class="overflow-scroll">Scroll overflow</div>
```

## Best Practices

1. **Use utilities for quick styling**: Perfect for rapid prototyping
2. **Combine utilities**: Mix and match for complex layouts
3. **Responsive utilities**: Use responsive variants for different screen sizes
4. **Custom CSS when needed**: Use utilities for common patterns, custom CSS for unique designs
5. **Performance**: Utilities are compiled into the final CSS, so they don't add extra weight
