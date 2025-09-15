# Challenge 1: CSS-Only Interactive Components

## Challenge Overview
Create interactive UI components using only CSS (no JavaScript). This challenge will test your understanding of advanced CSS selectors, pseudo-classes, and creative CSS techniques.

## Learning Objectives
- Master advanced CSS selectors and pseudo-classes
- Create interactive components without JavaScript
- Understand CSS state management
- Apply creative CSS techniques
- Build reusable CSS components

## Challenge Requirements

### 1. CSS-Only Tabs Component
Create a tabbed interface that switches content using only CSS.

**Requirements:**
- Use radio buttons for tab selection
- Smooth transitions between tabs
- Accessible keyboard navigation
- Responsive design
- Custom styling for active/inactive states

**HTML Structure:**
```html
<div class="tabs">
  <input type="radio" id="tab1" name="tabs" checked>
  <label for="tab1">Tab 1</label>
  
  <input type="radio" id="tab2" name="tabs">
  <label for="tab2">Tab 2</label>
  
  <input type="radio" id="tab3" name="tabs">
  <label for="tab3">Tab 3</label>
  
  <div class="tab-content">
    <div class="content" id="content1">
      <h3>Content for Tab 1</h3>
      <p>This is the content for the first tab.</p>
    </div>
    
    <div class="content" id="content2">
      <h3>Content for Tab 2</h3>
      <p>This is the content for the second tab.</p>
    </div>
    
    <div class="content" id="content3">
      <h3>Content for Tab 3</h3>
      <p>This is the content for the third tab.</p>
    </div>
  </div>
</div>
```

### 2. CSS-Only Accordion
Create an accordion component that expands and collapses sections.

**Requirements:**
- Use checkbox inputs for accordion state
- Smooth expand/collapse animations
- Custom styling for headers and content
- Responsive design
- Accessible keyboard navigation

**HTML Structure:**
```html
<div class="accordion">
  <div class="accordion-item">
    <input type="checkbox" id="accordion1" class="accordion-toggle">
    <label for="accordion1" class="accordion-header">
      <span>Section 1</span>
      <span class="accordion-icon">+</span>
    </label>
    <div class="accordion-content">
      <p>This is the content for section 1. It can contain any HTML content.</p>
    </div>
  </div>
  
  <div class="accordion-item">
    <input type="checkbox" id="accordion2" class="accordion-toggle">
    <label for="accordion2" class="accordion-header">
      <span>Section 2</span>
      <span class="accordion-icon">+</span>
    </label>
    <div class="accordion-content">
      <p>This is the content for section 2. It can contain any HTML content.</p>
    </div>
  </div>
</div>
```

### 3. CSS-Only Modal
Create a modal dialog that opens and closes using only CSS.

**Requirements:**
- Use checkbox input for modal state
- Overlay background with blur effect
- Centered modal content
- Close button functionality
- Smooth animations
- Responsive design

**HTML Structure:**
```html
<input type="checkbox" id="modal-toggle" class="modal-toggle">
<label for="modal-toggle" class="modal-overlay"></label>

<div class="modal">
  <div class="modal-content">
    <h2>Modal Title</h2>
    <p>This is a CSS-only modal. It can contain any content you want.</p>
    <label for="modal-toggle" class="modal-close">×</label>
  </div>
</div>

<label for="modal-toggle" class="modal-trigger">Open Modal</label>
```

### 4. CSS-Only Dropdown Menu
Create a dropdown menu that shows/hides on hover or focus.

**Requirements:**
- Hover and focus states
- Smooth animations
- Nested submenus (optional)
- Responsive design
- Accessible keyboard navigation

**HTML Structure:**
```html
<nav class="dropdown-nav">
  <ul class="nav-list">
    <li class="nav-item">
      <a href="#" class="nav-link">Home</a>
    </li>
    <li class="nav-item dropdown">
      <a href="#" class="nav-link">Services</a>
      <ul class="dropdown-menu">
        <li><a href="#" class="dropdown-link">Web Design</a></li>
        <li><a href="#" class="dropdown-link">Development</a></li>
        <li><a href="#" class="dropdown-link">Consulting</a></li>
      </ul>
    </li>
    <li class="nav-item">
      <a href="#" class="nav-link">About</a>
    </li>
    <li class="nav-item">
      <a href="#" class="nav-link">Contact</a>
    </li>
  </ul>
</nav>
```

### 5. CSS-Only Image Gallery
Create an image gallery with lightbox functionality.

**Requirements:**
- Thumbnail grid layout
- Lightbox overlay with full-size images
- Navigation between images
- Close functionality
- Smooth transitions
- Responsive design

**HTML Structure:**
```html
<div class="gallery">
  <div class="gallery-grid">
    <label for="lightbox1" class="gallery-item">
      <img src="image1-thumb.jpg" alt="Image 1">
    </label>
    <label for="lightbox2" class="gallery-item">
      <img src="image2-thumb.jpg" alt="Image 2">
    </label>
    <label for="lightbox3" class="gallery-item">
      <img src="image3-thumb.jpg" alt="Image 3">
    </label>
  </div>
</div>

<input type="radio" id="lightbox1" name="lightbox" class="lightbox-toggle">
<input type="radio" id="lightbox2" name="lightbox" class="lightbox-toggle">
<input type="radio" id="lightbox3" name="lightbox" class="lightbox-toggle">
<input type="radio" id="lightbox-close" name="lightbox" class="lightbox-toggle">

<div class="lightbox">
  <label for="lightbox-close" class="lightbox-overlay"></label>
  <div class="lightbox-content">
    <label for="lightbox-close" class="lightbox-close">×</label>
    <img src="image1-full.jpg" alt="Image 1" class="lightbox-image">
    <img src="image2-full.jpg" alt="Image 2" class="lightbox-image">
    <img src="image3-full.jpg" alt="Image 3" class="lightbox-image">
  </div>
</div>
```

## Technical Requirements

### CSS Techniques to Use
- **Advanced Selectors**: Use complex selectors for state management
- **Pseudo-classes**: `:checked`, `:hover`, `:focus`, `:target`
- **Pseudo-elements**: `::before`, `::after` for decorative elements
- **CSS Transitions**: Smooth animations and state changes
- **CSS Transforms**: For animations and positioning
- **CSS Grid/Flexbox**: For layout and positioning
- **CSS Custom Properties**: For theming and consistency

### Accessibility Requirements
- **Keyboard Navigation**: Ensure all components work with keyboard
- **Screen Reader Support**: Use proper labels and ARIA attributes
- **Focus Management**: Clear focus indicators
- **Semantic HTML**: Use appropriate HTML elements

### Responsive Design
- **Mobile-First**: Start with mobile design
- **Touch-Friendly**: Ensure touch targets are at least 44px
- **Flexible Layouts**: Use responsive units and flexible layouts
- **Breakpoints**: Implement appropriate breakpoints

## Submission Requirements

### 1. Files Structure
```
css-only-components/
├── index.html
├── css/
│   ├── components.css
│   ├── responsive.css
│   └── animations.css
├── images/
│   └── (gallery images)
└── README.md
```

### 2. Documentation
- **README.md**: Explain each component and how it works
- **Code Comments**: Document complex CSS techniques
- **Usage Examples**: Show how to implement each component

### 3. Live Demo
- Deployed website with working components
- Cross-browser testing completed
- Mobile device testing completed

## Grading Criteria

### Component Functionality (40 points)
- All components work without JavaScript
- Smooth animations and transitions
- Proper state management
- Interactive elements respond correctly

### CSS Implementation (30 points)
- Advanced CSS techniques used effectively
- Clean, organized, and maintainable code
- Proper use of selectors and pseudo-classes
- Creative and innovative solutions

### Design & User Experience (20 points)
- Professional and polished appearance
- Consistent styling across components
- Responsive design implementation
- Accessibility considerations

### Documentation & Code Quality (10 points)
- Clear documentation and comments
- Well-organized file structure
- Cross-browser compatibility
- Performance optimization

**Total: 100 points**

## Bonus Features (10 points each)
- **Nested Components**: Create nested dropdowns or accordions
- **Advanced Animations**: Complex CSS animations and effects
- **Theme Switching**: CSS-only dark/light mode toggle
- **Custom Styling**: Highly customized and unique designs
- **Performance**: Optimized CSS with minimal redundancy

## Resources

### CSS Techniques
- [CSS Selectors Reference](https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_Selectors)
- [CSS Pseudo-classes](https://developer.mozilla.org/en-US/docs/Web/CSS/Pseudo-classes)
- [CSS Transitions](https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_Transitions)
- [CSS Transforms](https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_Transforms)

### Inspiration
- [CSS-Only Components](https://codepen.io/collection/css-only)
- [CSS Tricks](https://css-tricks.com/)
- [A List Apart](https://alistapart.com/)

## Due Date
Submit your challenge by [Due Date] via [Submission Method].

## Questions?
If you have any questions about this challenge, please contact [Instructor Name] at [Email] or during office hours.
