# Exercise 2: Advanced Flexbox Patterns

## Learning Objectives
- Master common flexbox patterns used in real-world applications
- Understand when to use flexbox vs grid
- Practice creating responsive layouts with flexbox
- Learn to combine flexbox with other CSS features

## Prerequisites
- Completion of Exercise 1 (Grid Basics)
- Understanding of flexbox fundamentals
- Basic knowledge of CSS selectors and properties

## Exercise Overview
This exercise focuses on practical flexbox patterns that you'll encounter in real projects. You'll build common UI components and layouts using flexbox.

## Part 1: Navigation Bar (20 minutes)

### Task
Create a responsive navigation bar using flexbox.

### Requirements
1. Logo on the left, navigation links in the center, action buttons on the right
2. Navigation links should be evenly spaced
3. On mobile, stack items vertically and center them
4. Add hover effects for interactive elements

### Layout Structure
```
[Logo]     [Link1] [Link2] [Link3]     [Button1] [Button2]
```

### Starter Code
```html
<nav class="navbar">
    <div class="logo">YourLogo</div>
    <ul class="nav-links">
        <li><a href="#">Home</a></li>
        <li><a href="#">About</a></li>
        <li><a href="#">Services</a></li>
        <li><a href="#">Contact</a></li>
    </ul>
    <div class="nav-actions">
        <button class="btn btn-primary">Sign In</button>
        <button class="btn btn-secondary">Sign Up</button>
    </div>
</nav>
```

### Hints
- Use `justify-content: space-between` for main layout
- Use `flex: 1` and `justify-content: center` for centered navigation
- Use media queries to change flex-direction on mobile

## Part 2: Card Layout (25 minutes)

### Task
Create a card layout with equal height cards.

### Requirements
1. Create 3-4 cards with different content lengths
2. All cards should have equal height
3. Card content should be properly distributed (header, content, footer)
4. Cards should be responsive (stack on mobile, side-by-side on desktop)

### Card Structure
```
┌─────────────────┐
│     Header      │
├─────────────────┤
│                 │
│     Content     │
│   (flexible)    │
│                 │
├─────────────────┤
│     Footer      │
└─────────────────┘
```

### Hints
- Use `display: flex` and `flex-direction: column` on cards
- Use `flex: 1` on content area to fill available space
- Use `margin-top: auto` on footer to push it to bottom

## Part 3: Media Object Pattern (20 minutes)

### Task
Create a media object pattern for displaying user comments or profiles.

### Requirements
1. Avatar/image on the left, content on the right
2. Content should wrap around the avatar
3. Avatar should be fixed size and aligned to top
4. Create multiple media objects with different content lengths

### Layout Structure
```
┌─────┐ Content title
│     │ Content text that can be
│ A   │ multiple lines and should
│ V   │ wrap properly around the
│ A   │ avatar image.
│ T   │
│ A   │
│ R   │
└─────┘
```

### Hints
- Use `display: flex` on container
- Use `flex: 0 0 auto` on avatar to prevent shrinking
- Use `flex: 1` and `min-width: 0` on content area

## Part 4: Form Layout (25 minutes)

### Task
Create a responsive form layout using flexbox.

### Requirements
1. Full-width fields for name and message
2. Side-by-side fields for email and phone
3. Form actions (buttons) aligned to the right
4. Responsive: stack all fields on mobile

### Form Structure
```
Full Name:     [________________]
Email:         [________] Phone: [________]
Message:       [________________]
               [Cancel] [Submit]
```

### Hints
- Use `flex-direction: column` for main form
- Use `display: flex` for side-by-side fields
- Use `justify-content: flex-end` for button alignment

## Part 5: Button Groups (15 minutes)

### Task
Create button groups with connected buttons.

### Requirements
1. Create two button groups: one with 3 buttons, one with 4 buttons
2. Buttons should be connected (no gaps between them)
3. First button should have rounded left corners
4. Last button should have rounded right corners
5. Middle buttons should have no border radius

### Hints
- Use `display: flex` on button group
- Remove borders between buttons
- Use `:first-child` and `:last-child` selectors for border radius

## Part 6: Centering Techniques (15 minutes)

### Task
Demonstrate different centering techniques using flexbox.

### Requirements
1. Create a container that centers content both horizontally and vertically
2. Add a centered box with some content
3. Make it responsive (different centering on mobile vs desktop)
4. Add some visual styling to make it clear

### Hints
- Use `justify-content: center` and `align-items: center`
- Use `min-height: 100vh` for full viewport height
- Consider using `flex-direction: column` for mobile

## Evaluation Criteria

### Excellent (90-100%)
- All patterns implemented correctly
- Responsive design works perfectly
- Code is clean and well-organized
- Proper use of flexbox properties
- No syntax errors

### Good (80-89%)
- Most patterns implemented correctly
- Responsive design works with minor issues
- Code is mostly clean
- Good use of flexbox properties
- Minor syntax errors

### Satisfactory (70-79%)
- Basic patterns implemented
- Some responsive issues
- Code has some organization problems
- Adequate use of flexbox
- Some syntax errors

### Needs Improvement (Below 70%)
- Missing key patterns
- Responsive design doesn't work
- Poorly organized code
- Incorrect flexbox usage
- Multiple syntax errors

## Bonus Challenges

### Challenge 1: Holy Grail Layout
Create a holy grail layout (header, nav, main, aside, footer) using only flexbox.

### Challenge 2: Masonry Layout
Create a masonry-style layout where items have different heights but align properly.

### Challenge 3: Flexbox + Grid
Combine flexbox and grid in a single layout to demonstrate when to use each.

## Common Flexbox Patterns Reference

### Navigation Bar
```css
.navbar {
    display: flex;
    justify-content: space-between;
    align-items: center;
}
```

### Equal Height Cards
```css
.card {
    display: flex;
    flex-direction: column;
}
.card-content {
    flex: 1;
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
    min-width: 0;
}
```

### Centering
```css
.center {
    display: flex;
    justify-content: center;
    align-items: center;
}
```

## Resources
- [Advanced Flexbox Guide](../resources/flexbox-advanced.md)
- [Flexbox Froggy](https://flexboxfroggy.com/)
- [MDN Flexbox](https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_Flexible_Box_Layout)

## Submission
Submit your completed HTML and CSS files. Include a brief explanation of each pattern and how you implemented it.
