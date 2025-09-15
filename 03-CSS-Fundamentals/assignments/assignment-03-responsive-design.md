# Assignment 3: Responsive Design

## Overview
This assignment focuses on creating responsive web designs that work seamlessly across different devices and screen sizes. You will build a complete responsive website using mobile-first design principles, media queries, and flexible layouts.

## Learning Objectives
- Implement mobile-first responsive design
- Master media queries and breakpoints
- Create flexible layouts using CSS Grid and Flexbox
- Understand responsive typography and images
- Apply responsive design best practices

## Assignment Requirements

### Part 1: HTML Structure (20 points)
Create an HTML file with the following structure:

```html
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Responsive Design Assignment</title>
    <link rel="stylesheet" href="styles.css">
</head>
<body>
    <div class="container">
        <header class="site-header">
            <div class="header-content">
                <div class="logo">
                    <h1>ResponsiveSite</h1>
                </div>
                <nav class="main-navigation">
                    <button class="mobile-menu-toggle" aria-label="Toggle menu">
                        <span></span>
                        <span></span>
                        <span></span>
                    </button>
                    <ul class="nav-menu">
                        <li><a href="#home" class="nav-link">Home</a></li>
                        <li><a href="#about" class="nav-link">About</a></li>
                        <li><a href="#services" class="nav-link">Services</a></li>
                        <li><a href="#portfolio" class="nav-link">Portfolio</a></li>
                        <li><a href="#contact" class="nav-link">Contact</a></li>
                    </ul>
                </nav>
            </div>
        </header>
        
        <main class="main-content">
            <section class="hero-section">
                <div class="hero-content">
                    <h2 class="hero-title">Welcome to Our Responsive Website</h2>
                    <p class="hero-description">Experience seamless design across all devices with our mobile-first approach.</p>
                    <div class="hero-buttons">
                        <button class="btn btn-primary">Get Started</button>
                        <button class="btn btn-secondary">Learn More</button>
                    </div>
                </div>
                <div class="hero-image">
                    <div class="image-placeholder">Hero Image</div>
                </div>
            </section>
            
            <section class="features-section">
                <div class="section-header">
                    <h2 class="section-title">Our Features</h2>
                    <p class="section-description">Discover what makes our website stand out</p>
                </div>
                <div class="features-grid">
                    <article class="feature-card">
                        <div class="feature-icon">📱</div>
                        <h3 class="feature-title">Mobile First</h3>
                        <p class="feature-description">Designed with mobile devices in mind, ensuring optimal experience on all screen sizes.</p>
                    </article>
                    <article class="feature-card">
                        <div class="feature-icon">⚡</div>
                        <h3 class="feature-title">Fast Loading</h3>
                        <p class="feature-description">Optimized for speed with efficient code and responsive images.</p>
                    </article>
                    <article class="feature-card">
                        <div class="feature-icon">🎨</div>
                        <h3 class="feature-title">Modern Design</h3>
                        <p class="feature-description">Clean, contemporary design that adapts beautifully to any device.</p>
                    </article>
                    <article class="feature-card">
                        <div class="feature-icon">🔧</div>
                        <h3 class="feature-title">Easy to Use</h3>
                        <p class="feature-description">Intuitive interface that works seamlessly across all platforms.</p>
                    </article>
                </div>
            </section>
            
            <section class="content-section">
                <div class="content-grid">
                    <div class="content-main">
                        <h2 class="content-title">About Our Approach</h2>
                        <p class="content-text">We believe in creating websites that provide an excellent user experience regardless of the device being used. Our responsive design approach ensures that your content looks great and functions perfectly on smartphones, tablets, and desktop computers.</p>
                        <p class="content-text">Using modern CSS techniques like Flexbox and Grid, we create layouts that adapt fluidly to different screen sizes. This means no more horizontal scrolling or tiny text on mobile devices.</p>
                        <div class="content-stats">
                            <div class="stat-item">
                                <div class="stat-number">100%</div>
                                <div class="stat-label">Responsive</div>
                            </div>
                            <div class="stat-item">
                                <div class="stat-number">50+</div>
                                <div class="stat-label">Projects</div>
                            </div>
                            <div class="stat-item">
                                <div class="stat-number">24/7</div>
                                <div class="stat-label">Support</div>
                            </div>
                        </div>
                    </div>
                    <aside class="content-sidebar">
                        <div class="sidebar-widget">
                            <h3 class="widget-title">Latest News</h3>
                            <div class="news-item">
                                <h4 class="news-title">New Responsive Framework</h4>
                                <p class="news-excerpt">We've released a new framework that makes responsive design even easier.</p>
                            </div>
                            <div class="news-item">
                                <h4 class="news-title">Mobile Optimization Tips</h4>
                                <p class="news-excerpt">Learn the best practices for optimizing your website for mobile devices.</p>
                            </div>
                        </div>
                        <div class="sidebar-widget">
                            <h3 class="widget-title">Quick Links</h3>
                            <ul class="quick-links">
                                <li><a href="#tutorials">Tutorials</a></li>
                                <li><a href="#resources">Resources</a></li>
                                <li><a href="#community">Community</a></li>
                                <li><a href="#support">Support</a></li>
                            </ul>
                        </div>
                    </aside>
                </div>
            </section>
        </main>
        
        <footer class="site-footer">
            <div class="footer-content">
                <div class="footer-section">
                    <h3 class="footer-title">ResponsiveSite</h3>
                    <p class="footer-description">Creating beautiful, responsive websites that work on every device.</p>
                </div>
                <div class="footer-section">
                    <h4 class="footer-subtitle">Quick Links</h4>
                    <ul class="footer-links">
                        <li><a href="#home">Home</a></li>
                        <li><a href="#about">About</a></li>
                        <li><a href="#services">Services</a></li>
                        <li><a href="#contact">Contact</a></li>
                    </ul>
                </div>
                <div class="footer-section">
                    <h4 class="footer-subtitle">Contact Info</h4>
                    <p class="contact-info">Email: info@responsivesite.com</p>
                    <p class="contact-info">Phone: (555) 123-4567</p>
                </div>
            </div>
            <div class="footer-bottom">
                <p>&copy; 2024 ResponsiveSite. All rights reserved.</p>
            </div>
        </footer>
    </div>
</body>
</html>
```

### Part 2: CSS Styling (80 points)

Create a `styles.css` file with the following requirements:

#### 1. Mobile-First Base Styles (15 points)
- Start with mobile styles (320px+)
- Set up CSS custom properties (variables) for colors, fonts, and spacing
- Create a proper CSS reset
- Set up typography scale using rem units
- Use flexible units (rem, em, %, vw, vh) instead of fixed pixels

#### 2. Responsive Navigation (15 points)
- Create a mobile hamburger menu
- Style the navigation for mobile (stacked or hidden)
- Add tablet navigation (horizontal)
- Add desktop navigation (horizontal with hover effects)
- Implement smooth transitions

#### 3. Responsive Hero Section (15 points)
- Stack hero content vertically on mobile
- Use flexbox for layout
- Make hero image responsive
- Adjust typography for different screen sizes
- Center content appropriately

#### 4. Responsive Grid Layouts (20 points)
- Features grid: 1 column on mobile, 2 on tablet, 4 on desktop
- Content grid: Single column on mobile, sidebar on desktop
- Use CSS Grid or Flexbox appropriately
- Ensure proper spacing and alignment

#### 5. Responsive Typography (10 points)
- Use clamp() for responsive font sizes
- Adjust line heights for different screen sizes
- Ensure readability on all devices
- Use appropriate font weights

#### 6. Responsive Images and Media (5 points)
- Make images responsive with max-width: 100%
- Use appropriate image sizing
- Consider aspect ratios

## Responsive Breakpoints

You must implement the following breakpoints:

```css
/* Mobile First - Base styles (320px+) */
/* No media query needed for mobile styles */

/* Small tablets (768px+) */
@media (min-width: 768px) {
    /* Tablet styles */
}

/* Large tablets and small desktops (1024px+) */
@media (min-width: 1024px) {
    /* Desktop styles */
}

/* Large desktops (1200px+) */
@media (min-width: 1200px) {
    /* Large desktop styles */
}
```

## Required Responsive Features

### 1. Flexible Layouts
- Use CSS Grid for complex layouts
- Use Flexbox for component layouts
- Implement proper spacing that scales with screen size

### 2. Responsive Navigation
- Mobile: Hamburger menu or stacked navigation
- Tablet: Horizontal navigation
- Desktop: Full horizontal navigation with hover effects

### 3. Responsive Typography
- Use clamp() for font sizes: `font-size: clamp(1rem, 2.5vw, 2rem);`
- Adjust line heights for readability
- Use appropriate font weights

### 4. Responsive Images
- Use `max-width: 100%` and `height: auto`
- Consider using `object-fit` for better control
- Implement proper aspect ratios

### 5. Touch-Friendly Design
- Ensure buttons and links are at least 44px touch target
- Add appropriate spacing between interactive elements
- Consider thumb-friendly navigation

## Advanced Requirements

### CSS Custom Properties
Use CSS variables for consistent theming:
```css
:root {
    --primary-color: #3498db;
    --secondary-color: #2c3e50;
    --text-color: #333;
    --background-color: #fff;
    --spacing-unit: 1rem;
    --border-radius: 8px;
}
```

### Accessibility Considerations
- Ensure proper contrast ratios
- Use semantic HTML elements
- Add proper ARIA labels
- Test with keyboard navigation

## Submission Requirements

1. **Files to submit:**
   - `index.html` - Your HTML file
   - `styles.css` - Your CSS file

2. **Testing requirements:**
   - Test on multiple screen sizes (320px, 768px, 1024px, 1200px+)
   - Test on actual devices if possible
   - Ensure no horizontal scrolling on mobile

3. **Code quality:**
   - Use proper indentation and formatting
   - Add comments explaining responsive decisions
   - Follow mobile-first approach
   - Use semantic class names

## Grading Rubric

| Criteria | Points | Description |
|----------|--------|-------------|
| HTML Structure | 20 | Semantic HTML with proper structure |
| Mobile-First Base | 15 | Proper mobile-first approach and base styles |
| Responsive Navigation | 15 | Working responsive navigation system |
| Hero Section | 15 | Responsive hero section with proper layout |
| Grid Layouts | 20 | Responsive grid layouts for features and content |
| Typography | 10 | Responsive typography with appropriate scaling |
| Images & Media | 5 | Responsive images and media elements |
| Code Quality | 10 | Clean, well-commented, properly formatted code |
| **Total** | **110** | |

## Bonus Points (15 points)
- Implement a working mobile menu with JavaScript
- Add CSS animations and transitions
- Use CSS Grid for complex layouts
- Implement dark mode support
- Add print styles
- Use advanced CSS features (container queries, aspect-ratio)

## Due Date
Submit your assignment by [Due Date] via [Submission Method].

## Resources
- [Responsive Design Basics](https://developer.mozilla.org/en-US/docs/Learn/CSS/CSS_layout/Responsive_Design)
- [CSS Grid Guide](https://css-tricks.com/snippets/css/complete-guide-grid/)
- [Flexbox Guide](https://css-tricks.com/snippets/css/a-guide-to-flexbox/)
- [CSS Custom Properties](https://developer.mozilla.org/en-US/docs/Web/CSS/Using_CSS_custom_properties)
- [Mobile-First Design](https://bradfrost.com/blog/web/mobile-first-responsive-web-design/)

## Questions?
If you have any questions about this assignment, please contact [Instructor Name] at [Email] or during office hours.
