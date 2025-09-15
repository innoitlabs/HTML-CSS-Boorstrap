# CSS Properties Reference

## Box Model Properties

### Width and Height
```css
width: 100px;           /* Fixed width */
width: 50%;             /* Percentage width */
width: auto;            /* Automatic width */
width: max-content;     /* Content-based width */
width: min-content;     /* Minimum content width */
width: fit-content;     /* Fit content width */

height: 100px;          /* Fixed height */
height: 50vh;           /* Viewport height */
height: auto;           /* Automatic height */
height: max-content;    /* Content-based height */
```

### Margin
```css
margin: 10px;           /* All sides */
margin: 10px 20px;      /* Top/bottom, left/right */
margin: 10px 20px 30px; /* Top, left/right, bottom */
margin: 10px 20px 30px 40px; /* Top, right, bottom, left */

margin-top: 10px;
margin-right: 20px;
margin-bottom: 30px;
margin-left: 40px;
```

### Padding
```css
padding: 10px;          /* All sides */
padding: 10px 20px;     /* Top/bottom, left/right */
padding: 10px 20px 30px; /* Top, left/right, bottom */
padding: 10px 20px 30px 40px; /* Top, right, bottom, left */

padding-top: 10px;
padding-right: 20px;
padding-bottom: 30px;
padding-left: 40px;
```

### Border
```css
border: 1px solid #ccc; /* Width, style, color */
border-width: 1px;
border-style: solid;
border-color: #ccc;

border-top: 2px dashed red;
border-right: 1px dotted blue;
border-bottom: 3px double green;
border-left: 1px solid black;

border-radius: 5px;     /* All corners */
border-radius: 5px 10px; /* Top-left/bottom-right, top-right/bottom-left */
border-radius: 5px 10px 15px 20px; /* Top-left, top-right, bottom-right, bottom-left */
```

### Box Sizing
```css
box-sizing: content-box; /* Default - width/height = content only */
box-sizing: border-box;  /* width/height includes padding and border */
```

## Display Properties

### Display Types
```css
display: block;         /* Block-level element */
display: inline;        /* Inline element */
display: inline-block;  /* Inline with block properties */
display: flex;          /* Flexbox container */
display: grid;          /* CSS Grid container */
display: none;          /* Hidden element */
display: table;         /* Table display */
display: list-item;     /* List item display */
```

### Flexbox Properties
```css
/* Container Properties */
display: flex;
flex-direction: row;    /* row, row-reverse, column, column-reverse */
flex-wrap: nowrap;      /* nowrap, wrap, wrap-reverse */
justify-content: flex-start; /* flex-start, flex-end, center, space-between, space-around, space-evenly */
align-items: stretch;   /* stretch, flex-start, flex-end, center, baseline */
align-content: stretch; /* stretch, flex-start, flex-end, center, space-between, space-around */

/* Item Properties */
flex-grow: 0;           /* How much item should grow */
flex-shrink: 1;         /* How much item should shrink */
flex-basis: auto;       /* Initial size before free space */
flex: 1;                /* Shorthand: grow shrink basis */
align-self: auto;       /* Override align-items for specific item */
```

### Grid Properties
```css
/* Container Properties */
display: grid;
grid-template-columns: 1fr 2fr 1fr; /* Column sizes */
grid-template-rows: auto 1fr auto;  /* Row sizes */
grid-template-areas: 
  "header header header"
  "sidebar main aside"
  "footer footer footer";
gap: 20px;              /* Gap between grid items */
justify-items: stretch; /* How items align horizontally */
align-items: stretch;   /* How items align vertically */

/* Item Properties */
grid-column: 1 / 3;     /* Start / end column */
grid-row: 1 / 2;        /* Start / end row */
grid-area: header;      /* Named grid area */
justify-self: center;   /* Override justify-items */
align-self: center;     /* Override align-items */
```

## Typography Properties

### Font Properties
```css
font-family: Arial, sans-serif; /* Font stack */
font-size: 16px;        /* Font size */
font-weight: normal;    /* normal, bold, 100-900 */
font-style: normal;     /* normal, italic, oblique */
font-variant: normal;   /* normal, small-caps */
line-height: 1.5;       /* Line height */
font: 16px/1.5 Arial;   /* Shorthand */
```

### Text Properties
```css
color: #333;            /* Text color */
text-align: left;       /* left, right, center, justify */
text-decoration: none;  /* none, underline, overline, line-through */
text-transform: none;   /* none, uppercase, lowercase, capitalize */
text-indent: 20px;      /* First line indent */
letter-spacing: 1px;    /* Space between letters */
word-spacing: 2px;      /* Space between words */
white-space: normal;    /* normal, nowrap, pre, pre-wrap, pre-line */
```

## Background Properties

### Background
```css
background-color: #fff; /* Background color */
background-image: url('image.jpg'); /* Background image */
background-repeat: no-repeat; /* repeat, no-repeat, repeat-x, repeat-y */
background-position: center; /* top, bottom, left, right, center, or coordinates */
background-size: cover; /* cover, contain, auto, or dimensions */
background-attachment: scroll; /* scroll, fixed, local */
background: #fff url('image.jpg') no-repeat center/cover; /* Shorthand */
```

## Position Properties

### Position
```css
position: static;       /* Default positioning */
position: relative;     /* Relative to normal position */
position: absolute;     /* Absolute positioning */
position: fixed;        /* Fixed to viewport */
position: sticky;       /* Sticky positioning */

top: 10px;             /* Distance from top */
right: 20px;           /* Distance from right */
bottom: 30px;          /* Distance from bottom */
left: 40px;            /* Distance from left */

z-index: 1;            /* Stacking order */
```

## Layout Properties

### Float
```css
float: left;            /* Float left */
float: right;           /* Float right */
float: none;            /* No float */
clear: both;            /* Clear floats */
```

### Overflow
```css
overflow: visible;      /* Default - content visible */
overflow: hidden;       /* Hide overflow */
overflow: scroll;       /* Always show scrollbars */
overflow: auto;         /* Show scrollbars when needed */
overflow-x: hidden;     /* Horizontal overflow */
overflow-y: scroll;     /* Vertical overflow */
```

## Animation Properties

### Transition
```css
transition: all 0.3s ease; /* Property, duration, timing-function */
transition-property: all;   /* Which properties to animate */
transition-duration: 0.3s;  /* How long animation takes */
transition-timing-function: ease; /* Animation curve */
transition-delay: 0s;       /* Delay before animation starts */
```

### Animation
```css
animation: slideIn 1s ease-in-out; /* Name, duration, timing-function */
animation-name: slideIn;    /* Animation name */
animation-duration: 1s;     /* Animation duration */
animation-timing-function: ease; /* Animation curve */
animation-delay: 0s;        /* Delay before animation */
animation-iteration-count: 1; /* How many times to repeat */
animation-direction: normal; /* normal, reverse, alternate, alternate-reverse */
animation-fill-mode: none;  /* none, forwards, backwards, both */
animation-play-state: running; /* running, paused */
```

### Transform
```css
transform: translateX(10px); /* Move horizontally */
transform: translateY(10px); /* Move vertically */
transform: translate(10px, 20px); /* Move both directions */
transform: scale(1.2);       /* Scale element */
transform: rotate(45deg);    /* Rotate element */
transform: skew(10deg);      /* Skew element */
transform: matrix(1, 0, 0, 1, 10, 20); /* Matrix transformation */
```

## Responsive Design Properties

### Media Queries
```css
@media (max-width: 768px) {
  .container { width: 100%; }
}

@media (min-width: 769px) and (max-width: 1024px) {
  .container { width: 80%; }
}

@media (min-width: 1025px) {
  .container { width: 1200px; }
}
```

### Viewport Units
```css
width: 100vw;           /* 100% of viewport width */
height: 100vh;          /* 100% of viewport height */
font-size: 4vw;         /* 4% of viewport width */
margin: 2vh 0;          /* 2% of viewport height */
```

## Common Property Values

### Colors
```css
color: red;             /* Named color */
color: #ff0000;         /* Hex color */
color: rgb(255, 0, 0);  /* RGB color */
color: rgba(255, 0, 0, 0.5); /* RGBA with alpha */
color: hsl(0, 100%, 50%); /* HSL color */
color: hsla(0, 100%, 50%, 0.5); /* HSLA with alpha */
```

### Units
```css
/* Absolute Units */
width: 100px;           /* Pixels */
width: 2.5cm;           /* Centimeters */
width: 1in;             /* Inches */

/* Relative Units */
width: 50%;             /* Percentage */
width: 2em;             /* Relative to font size */
width: 2rem;            /* Relative to root font size */
width: 50vw;            /* Viewport width */
width: 50vh;            /* Viewport height */
```

### Timing Functions
```css
transition-timing-function: ease;        /* Slow start, fast middle, slow end */
transition-timing-function: ease-in;     /* Slow start */
transition-timing-function: ease-out;    /* Slow end */
transition-timing-function: ease-in-out; /* Slow start and end */
transition-timing-function: linear;      /* Constant speed */
transition-timing-function: cubic-bezier(0.25, 0.46, 0.45, 0.94); /* Custom curve */
```

## Browser Prefixes

### Vendor Prefixes
```css
-webkit-transform: rotate(45deg); /* WebKit browsers */
-moz-transform: rotate(45deg);    /* Firefox */
-ms-transform: rotate(45deg);     /* Internet Explorer */
-o-transform: rotate(45deg);      /* Opera */
transform: rotate(45deg);         /* Standard property */
```

## Best Practices

### 1. Use Shorthand Properties
```css
/* Instead of */
margin-top: 10px;
margin-right: 20px;
margin-bottom: 10px;
margin-left: 20px;

/* Use */
margin: 10px 20px;
```

### 2. Use CSS Custom Properties
```css
:root {
  --primary-color: #3498db;
  --secondary-color: #2c3e50;
  --font-size: 16px;
}

.button {
  background-color: var(--primary-color);
  font-size: var(--font-size);
}
```

### 3. Use Logical Properties
```css
/* Instead of */
margin-left: 10px;
padding-right: 20px;

/* Use */
margin-inline-start: 10px;
padding-inline-end: 20px;
```

### 4. Use Modern CSS Features
```css
/* Instead of */
width: 100%;
max-width: 1200px;

/* Use */
width: min(100%, 1200px);
```
