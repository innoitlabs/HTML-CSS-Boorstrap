# HTML Accessibility Guide

## Overview
Accessibility in web development ensures that websites and applications are usable by people with disabilities. This guide covers HTML accessibility best practices and techniques.

## Why Accessibility Matters

### Legal Requirements
- **ADA Compliance:** Americans with Disabilities Act
- **Section 508:** Federal accessibility standards
- **WCAG 2.1:** Web Content Accessibility Guidelines
- **International Standards:** Various country-specific requirements

### Business Benefits
- **Larger Audience:** 15% of the world population has disabilities
- **Better SEO:** Accessible sites rank higher in search engines
- **Improved UX:** Better user experience for all users
- **Legal Protection:** Reduces risk of accessibility lawsuits

## Semantic HTML Elements

### Document Structure
```html
<!-- Use semantic elements for better accessibility -->
<header role="banner">
    <h1>Site Title</h1>
    <nav role="navigation" aria-label="Main navigation">
        <ul>
            <li><a href="#home">Home</a></li>
            <li><a href="#about">About</a></li>
        </ul>
    </nav>
</header>

<main role="main">
    <section aria-labelledby="section-heading">
        <h2 id="section-heading">Section Title</h2>
        <p>Section content...</p>
    </section>
</main>

<aside role="complementary" aria-labelledby="sidebar-heading">
    <h2 id="sidebar-heading">Sidebar Content</h2>
</aside>

<footer role="contentinfo">
    <p>&copy; 2024 Company Name</p>
</footer>
```

### Content Elements
```html
<!-- Use proper heading hierarchy -->
<h1>Main Page Title</h1>
    <h2>Section Title</h2>
        <h3>Subsection Title</h3>
        <h3>Another Subsection</h3>
    <h2>Another Section</h2>

<!-- Use semantic text elements -->
<p>This is <strong>important</strong> information.</p>
<p>This is <em>emphasized</em> text.</p>
<p>This is <mark>highlighted</mark> content.</p>
```

## Images and Media

### Alt Text Best Practices
```html
<!-- Informative images need descriptive alt text -->
<img src="chart.jpg" alt="Sales chart showing 25% growth from Q1 to Q2">

<!-- Decorative images should have empty alt text -->
<img src="decoration.jpg" alt="" role="presentation">

<!-- Complex images need detailed descriptions -->
<img src="infographic.jpg" alt="Infographic showing web development process: 
1. Planning and research, 2. Design and wireframing, 3. Development, 
4. Testing and deployment">

<!-- Images with text should include the text in alt -->
<img src="logo.jpg" alt="Company Name - Building Better Websites">
```

### Media Accessibility
```html
<!-- Video with captions -->
<video controls>
    <source src="video.mp4" type="video/mp4">
    <track kind="captions" src="captions.vtt" srclang="en" label="English">
    <p>Your browser doesn't support video. <a href="video.mp4">Download the video</a></p>
</video>

<!-- Audio with transcript -->
<audio controls>
    <source src="audio.mp3" type="audio/mpeg">
    <p>Your browser doesn't support audio. <a href="transcript.txt">Read the transcript</a></p>
</audio>
```

## Forms and Inputs

### Accessible Form Structure
```html
<form>
    <fieldset>
        <legend>Contact Information</legend>
        
        <div>
            <label for="name">Full Name <span aria-label="required">*</span></label>
            <input type="text" id="name" name="name" required 
                   aria-describedby="name-help">
            <div id="name-help">Enter your first and last name</div>
        </div>
        
        <div>
            <label for="email">Email Address <span aria-label="required">*</span></label>
            <input type="email" id="email" name="email" required 
                   aria-describedby="email-help">
            <div id="email-help">We'll never share your email</div>
        </div>
        
        <div>
            <label for="phone">Phone Number</label>
            <input type="tel" id="phone" name="phone" 
                   pattern="[0-9]{3}-[0-9]{3}-[0-9]{4}"
                   aria-describedby="phone-format">
            <div id="phone-format">Format: 123-456-7890</div>
        </div>
    </fieldset>
</form>
```

### Form Validation and Error Handling
```html
<!-- Form with error handling -->
<form>
    <div>
        <label for="username">Username</label>
        <input type="text" id="username" name="username" required 
               aria-describedby="username-error" aria-invalid="false">
        <div id="username-error" role="alert" aria-live="polite">
            <!-- Error messages will appear here -->
        </div>
    </div>
</form>
```

## Tables

### Accessible Table Structure
```html
<table>
    <caption>Monthly Sales Report</caption>
    <thead>
        <tr>
            <th scope="col">Month</th>
            <th scope="col">Sales</th>
            <th scope="col">Growth</th>
        </tr>
    </thead>
    <tbody>
        <tr>
            <th scope="row">January</th>
            <td>$10,000</td>
            <td>+5%</td>
        </tr>
        <tr>
            <th scope="row">February</th>
            <td>$12,000</td>
            <td>+20%</td>
        </tr>
    </tbody>
    <tfoot>
        <tr>
            <th scope="row">Total</th>
            <td>$22,000</td>
            <td>+12.5%</td>
        </tr>
    </tfoot>
</table>
```

### Complex Tables
```html
<!-- Table with rowspan and colspan -->
<table>
    <caption>Course Schedule</caption>
    <thead>
        <tr>
            <th scope="col">Time</th>
            <th scope="col">Monday</th>
            <th scope="col">Tuesday</th>
            <th scope="col">Wednesday</th>
        </tr>
    </thead>
    <tbody>
        <tr>
            <th scope="row">9:00 AM</th>
            <td rowspan="2">HTML/CSS</td>
            <td>JavaScript</td>
            <td rowspan="2">HTML/CSS</td>
        </tr>
        <tr>
            <th scope="row">10:00 AM</th>
            <td>Break</td>
        </tr>
    </tbody>
</table>
```

## ARIA (Accessible Rich Internet Applications)

### ARIA Labels and Descriptions
```html
<!-- ARIA labels for better accessibility -->
<button aria-label="Close dialog">×</button>
<input type="text" aria-label="Search products" placeholder="Search...">
<div role="button" tabindex="0" aria-label="Click to expand">Expand</div>

<!-- ARIA descriptions -->
<input type="password" aria-describedby="password-help">
<div id="password-help">Password must be at least 8 characters long</div>
```

### ARIA Live Regions
```html
<!-- Live regions for dynamic content -->
<div role="status" aria-live="polite" id="status-message">
    <!-- Status messages will appear here -->
</div>

<div role="alert" aria-live="assertive" id="error-message">
    <!-- Error messages will appear here -->
</div>
```

### ARIA States and Properties
```html
<!-- Interactive elements with ARIA states -->
<button aria-expanded="false" aria-controls="menu" id="menu-button">
    Menu
</button>
<div id="menu" aria-labelledby="menu-button" hidden>
    <ul>
        <li><a href="#home">Home</a></li>
        <li><a href="#about">About</a></li>
    </ul>
</div>

<!-- Form elements with ARIA properties -->
<input type="text" aria-required="true" aria-invalid="false">
<select aria-required="true">
    <option value="">Select an option</option>
    <option value="option1">Option 1</option>
</select>
```

## Navigation and Links

### Skip Navigation
```html
<!-- Skip navigation for keyboard users -->
<a href="#main-content" class="skip-link">Skip to main content</a>

<style>
.skip-link {
    position: absolute;
    top: -40px;
    left: 6px;
    background: #000;
    color: #fff;
    padding: 8px;
    text-decoration: none;
    z-index: 1000;
}

.skip-link:focus {
    top: 6px;
}
</style>
```

### Accessible Navigation
```html
<nav role="navigation" aria-label="Main navigation">
    <ul>
        <li><a href="#home" aria-current="page">Home</a></li>
        <li><a href="#about">About</a></li>
        <li><a href="#services">Services</a></li>
        <li><a href="#contact">Contact</a></li>
    </ul>
</nav>
```

### Breadcrumb Navigation
```html
<nav aria-label="Breadcrumb">
    <ol>
        <li><a href="/">Home</a></li>
        <li><a href="/products">Products</a></li>
        <li><a href="/products/electronics">Electronics</a></li>
        <li aria-current="page">Smartphones</li>
    </ol>
</nav>
```

## Interactive Elements

### Accessible Buttons
```html
<!-- Buttons with proper labels -->
<button type="submit">Submit Form</button>
<button type="button" aria-label="Close dialog">×</button>
<button type="button" aria-expanded="false" aria-controls="menu">
    Toggle Menu
</button>
```

### Accessible Forms
```html
<!-- Form with proper grouping -->
<form>
    <fieldset>
        <legend>Personal Information</legend>
        
        <div>
            <label for="first-name">First Name</label>
            <input type="text" id="first-name" name="firstName" required>
        </div>
        
        <div>
            <label for="last-name">Last Name</label>
            <input type="text" id="last-name" name="lastName" required>
        </div>
    </fieldset>
    
    <fieldset>
        <legend>Contact Preferences</legend>
        
        <div>
            <input type="radio" id="email-pref" name="contact" value="email">
            <label for="email-pref">Email</label>
        </div>
        
        <div>
            <input type="radio" id="phone-pref" name="contact" value="phone">
            <label for="phone-pref">Phone</label>
        </div>
    </fieldset>
</form>
```

## Testing and Validation

### Accessibility Testing Tools
- **WAVE:** Web Accessibility Evaluation Tool
- **axe DevTools:** Browser extension for accessibility testing
- **Lighthouse:** Built-in Chrome accessibility audit
- **Screen Readers:** NVDA, JAWS, VoiceOver
- **Keyboard Navigation:** Tab through all interactive elements

### Manual Testing Checklist
- [ ] All images have appropriate alt text
- [ ] All forms have proper labels
- [ ] Heading hierarchy is logical
- [ ] All interactive elements are keyboard accessible
- [ ] Color contrast meets WCAG standards
- [ ] Focus indicators are visible
- [ ] Page works without CSS
- [ ] Content is readable at 200% zoom

### Common Accessibility Issues
1. **Missing alt text** for images
2. **Poor heading hierarchy** (skipping levels)
3. **Unlabeled form elements**
4. **Insufficient color contrast**
5. **Missing focus indicators**
6. **Non-semantic HTML** (divs for everything)
7. **Missing skip navigation**
8. **Inaccessible tables**

## WCAG 2.1 Guidelines

### Perceivable
- Provide text alternatives for images
- Provide captions for videos
- Use sufficient color contrast
- Make content adaptable

### Operable
- Make all functionality keyboard accessible
- Provide enough time for users to read content
- Avoid content that causes seizures
- Provide ways to help users navigate

### Understandable
- Make text readable and understandable
- Make content appear and operate predictably
- Help users avoid and correct mistakes

### Robust
- Maximize compatibility with assistive technologies
- Use valid, semantic HTML
- Follow web standards

## Resources

### Documentation
- [WCAG 2.1 Guidelines](https://www.w3.org/WAI/WCAG21/quickref/)
- [MDN Accessibility](https://developer.mozilla.org/en-US/docs/Web/Accessibility)
- [WebAIM Resources](https://webaim.org/)

### Testing Tools
- [WAVE Web Accessibility Evaluator](https://wave.webaim.org/)
- [axe DevTools](https://www.deque.com/axe/devtools/)
- [Lighthouse Accessibility Audit](https://developers.google.com/web/tools/lighthouse)

### Screen Readers
- [NVDA (Free)](https://www.nvaccess.org/)
- [JAWS (Commercial)](https://www.freedomscientific.com/products/software/jaws/)
- [VoiceOver (Mac)](https://www.apple.com/accessibility/vision/)

Remember: Accessibility is not just about compliance—it's about creating inclusive experiences for all users. Start with semantic HTML, and accessibility will follow naturally!
