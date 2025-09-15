# CSS Selectors Cheat Sheet

## Basic Selectors

### Element Selector
```css
h1 { color: blue; }
p { font-size: 16px; }
div { margin: 10px; }
```

### Class Selector
```css
.highlight { background-color: yellow; }
.button { padding: 10px; }
.card { border: 1px solid #ccc; }
```

### ID Selector
```css
#header { background-color: #333; }
#main-content { width: 100%; }
#footer { margin-top: 50px; }
```

### Universal Selector
```css
* { margin: 0; padding: 0; }
* { box-sizing: border-box; }
```

## Attribute Selectors

### Exact Match
```css
[type="text"] { border: 1px solid #ccc; }
[class="button"] { background-color: blue; }
```

### Contains
```css
[class*="btn"] { padding: 10px; }
[href*="example"] { color: red; }
```

### Starts With
```css
[class^="col-"] { float: left; }
[href^="https"] { color: green; }
```

### Ends With
```css
[class$="-primary"] { background-color: blue; }
[src$=".jpg"] { border: 1px solid #ccc; }
```

### Contains Word
```css
[class~="active"] { font-weight: bold; }
[title~="important"] { color: red; }
```

## Combinators

### Descendant Selector (space)
```css
div p { color: blue; }
.nav a { text-decoration: none; }
```

### Child Selector (>)
```css
ul > li { list-style: none; }
.container > .item { margin: 10px; }
```

### Adjacent Sibling Selector (+)
```css
h1 + p { margin-top: 0; }
.button + .button { margin-left: 10px; }
```

### General Sibling Selector (~)
```css
h1 ~ p { color: gray; }
.active ~ .item { opacity: 0.5; }
```

## Pseudo-classes

### Link States
```css
a:link { color: blue; }
a:visited { color: purple; }
a:hover { color: red; }
a:active { color: orange; }
```

### Form States
```css
input:focus { border-color: blue; }
input:disabled { opacity: 0.5; }
input:checked { background-color: green; }
```

### Position-based
```css
p:first-child { font-weight: bold; }
p:last-child { margin-bottom: 0; }
p:nth-child(2) { color: red; }
p:nth-child(odd) { background-color: #f0f0f0; }
p:nth-child(even) { background-color: #fff; }
```

### Other Pseudo-classes
```css
:not(.hidden) { display: block; }
:empty { display: none; }
:target { background-color: yellow; }
```

## Pseudo-elements

### Before and After
```css
p::before { content: "→ "; }
p::after { content: " ←"; }
```

### First Line and Letter
```css
p::first-line { font-weight: bold; }
p::first-letter { font-size: 2em; }
```

### Selection
```css
::selection { background-color: yellow; }
::-moz-selection { background-color: yellow; }
```

## Specificity Rules

### Specificity Calculation
1. **Inline styles**: 1000 points
2. **IDs**: 100 points each
3. **Classes, attributes, pseudo-classes**: 10 points each
4. **Elements, pseudo-elements**: 1 point each

### Examples
```css
/* Specificity: 1 */
p { color: black; }

/* Specificity: 10 */
.highlight { color: yellow; }

/* Specificity: 100 */
#header { color: blue; }

/* Specificity: 111 */
#header p.highlight { color: red; }

/* Specificity: 1000 */
<p style="color: green;"> /* Inline style wins */
```

## Common Selector Patterns

### Navigation
```css
.nav li { display: inline-block; }
.nav a { text-decoration: none; }
.nav a:hover { text-decoration: underline; }
```

### Forms
```css
input[type="text"] { width: 100%; }
input:focus { outline: 2px solid blue; }
.error { color: red; }
```

### Cards
```css
.card { border: 1px solid #ccc; }
.card:hover { box-shadow: 0 2px 5px rgba(0,0,0,0.1); }
.card .title { font-weight: bold; }
```

### Lists
```css
ul li:first-child { border-top: 1px solid #ccc; }
ul li:last-child { border-bottom: 1px solid #ccc; }
ul li:nth-child(odd) { background-color: #f9f9f9; }
```

## Best Practices

### 1. Use Semantic Selectors
```css
/* Good */
.primary-button { background-color: blue; }
.error-message { color: red; }

/* Avoid */
.red-text { color: red; }
.big-button { font-size: 18px; }
```

### 2. Keep Specificity Low
```css
/* Good */
.button { padding: 10px; }
.button.primary { background-color: blue; }

/* Avoid */
div.container .button.primary { background-color: blue; }
```

### 3. Use Descendant Selectors Wisely
```css
/* Good */
.nav a { color: white; }

/* Avoid */
div.container nav ul li a { color: white; }
```

### 4. Group Related Selectors
```css
h1, h2, h3 {
    font-family: Arial, sans-serif;
    margin-bottom: 1rem;
}
```

## Browser Support

### Modern Selectors
- `:not()` - IE9+
- `:nth-child()` - IE9+
- `:nth-of-type()` - IE9+
- `::before` and `::after` - IE8+

### Attribute Selectors
- `[attr]` - All browsers
- `[attr="value"]` - All browsers
- `[attr^="value"]` - IE7+
- `[attr$="value"]` - IE7+
- `[attr*="value"]` - IE7+

## Quick Reference

| Selector | Example | Description |
|----------|---------|-------------|
| Element | `p` | Selects all `<p>` elements |
| Class | `.class` | Selects elements with class "class" |
| ID | `#id` | Selects element with id "id" |
| Universal | `*` | Selects all elements |
| Descendant | `div p` | Selects `<p>` inside `<div>` |
| Child | `div > p` | Selects `<p>` direct child of `<div>` |
| Adjacent | `h1 + p` | Selects `<p>` immediately after `<h1>` |
| General Sibling | `h1 ~ p` | Selects all `<p>` after `<h1>` |
| Attribute | `[type="text"]` | Selects elements with type="text" |
| Pseudo-class | `:hover` | Selects elements on hover |
| Pseudo-element | `::before` | Selects before pseudo-element |

## Common Mistakes to Avoid

1. **Over-qualifying selectors**
   ```css
   /* Avoid */
   div.container .button.primary { }
   
   /* Better */
   .button.primary { }
   ```

2. **Using IDs for styling**
   ```css
   /* Avoid */
   #header { }
   
   /* Better */
   .header { }
   ```

3. **Too specific selectors**
   ```css
   /* Avoid */
   body div.container ul li a { }
   
   /* Better */
   .nav-link { }
   ```

4. **Not using semantic selectors**
   ```css
   /* Avoid */
   .red { color: red; }
   
   /* Better */
   .error { color: red; }
   ```
