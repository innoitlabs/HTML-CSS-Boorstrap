# Assignment 1: CSS Selectors and Properties

## Overview
This assignment tests your understanding of CSS selectors, properties, and basic styling concepts. You will create a styled webpage using various CSS selectors and properties.

## Learning Objectives
- Master CSS selector types and specificity
- Apply CSS properties effectively
- Understand the cascade and inheritance
- Create well-structured, maintainable CSS

## Assignment Requirements

### Part 1: HTML Structure (20 points)
Create an HTML file with the following structure:

```html
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>CSS Selectors Assignment</title>
    <link rel="stylesheet" href="styles.css">
</head>
<body>
    <header class="main-header">
        <h1 id="site-title">My Portfolio</h1>
        <nav class="main-nav">
            <ul>
                <li><a href="#home" class="nav-link active">Home</a></li>
                <li><a href="#about" class="nav-link">About</a></li>
                <li><a href="#portfolio" class="nav-link">Portfolio</a></li>
                <li><a href="#contact" class="nav-link">Contact</a></li>
            </ul>
        </nav>
    </header>
    
    <main class="main-content">
        <section class="hero-section">
            <h2 class="section-title">Welcome to My Portfolio</h2>
            <p class="hero-text">I'm a passionate web developer creating amazing digital experiences.</p>
            <button class="cta-button">View My Work</button>
        </section>
        
        <section class="about-section">
            <h2 class="section-title">About Me</h2>
            <div class="about-content">
                <p class="about-text">I specialize in creating responsive, user-friendly websites using modern web technologies.</p>
                <div class="skills-list">
                    <span class="skill-item featured">HTML</span>
                    <span class="skill-item">CSS</span>
                    <span class="skill-item">JavaScript</span>
                    <span class="skill-item">React</span>
                </div>
            </div>
        </section>
        
        <section class="portfolio-section">
            <h2 class="section-title">My Work</h2>
            <div class="portfolio-grid">
                <article class="portfolio-item">
                    <h3>Project 1</h3>
                    <p>Description of my first project.</p>
                </article>
                <article class="portfolio-item featured">
                    <h3>Featured Project</h3>
                    <p>This is my best work so far.</p>
                </article>
                <article class="portfolio-item">
                    <h3>Project 3</h3>
                    <p>Another great project I've completed.</p>
                </article>
            </div>
        </section>
    </main>
    
    <footer class="main-footer">
        <p>&copy; 2024 My Portfolio. All rights reserved.</p>
    </footer>
</body>
</html>
```

### Part 2: CSS Styling (80 points)

Create a `styles.css` file with the following requirements:

#### 1. CSS Reset and Base Styles (10 points)
- Reset margins and padding for all elements
- Set box-sizing to border-box for all elements
- Set a base font family and line height

#### 2. Header Styling (15 points)
- Style the main header with a dark background (#2c3e50)
- Make the site title white and centered
- Style the navigation as a horizontal list
- Make navigation links white with hover effects
- The active link should have a different background color

#### 3. Main Content Styling (20 points)
- Set a maximum width for the main content and center it
- Add appropriate padding and margins
- Style section titles with a consistent look
- Create a hero section with a call-to-action button

#### 4. Portfolio Grid (15 points)
- Create a responsive grid layout for portfolio items
- Use flexbox or CSS Grid
- Featured portfolio items should have special styling
- Add hover effects to portfolio items

#### 5. Skills Section (10 points)
- Style the skills list as inline elements
- Featured skills should have different styling
- Add background colors and padding to skill items

#### 6. Footer Styling (5 points)
- Style the footer with a dark background
- Center the text and add appropriate padding

#### 7. Advanced Selectors (5 points)
- Use at least 3 different types of selectors (element, class, ID, descendant, pseudo-class)
- Demonstrate understanding of specificity

## Specific CSS Requirements

### Required Selectors
You must use each of these selector types at least once:
- Element selector (e.g., `h1`, `p`)
- Class selector (e.g., `.main-header`)
- ID selector (e.g., `#site-title`)
- Descendant selector (e.g., `.main-nav a`)
- Child selector (e.g., `.main-nav > ul`)
- Pseudo-class selector (e.g., `:hover`, `:active`)
- Attribute selector (e.g., `[class*="featured"]`)

### Required Properties
You must use each of these property categories:
- Typography (font-family, font-size, font-weight, color, text-align)
- Layout (display, width, height, margin, padding, max-width)
- Background (background-color, background-image)
- Border (border, border-radius)
- Positioning (position, top, left, right, bottom)
- Flexbox (display: flex, justify-content, align-items, flex-direction)

## Submission Requirements

1. **Files to submit:**
   - `index.html` - Your HTML file
   - `styles.css` - Your CSS file

2. **File naming:**
   - Use the exact filenames specified above
   - Ensure all files are in the same directory

3. **Code quality:**
   - Use proper indentation and formatting
   - Add comments to explain complex CSS rules
   - Follow CSS best practices

## Grading Rubric

| Criteria | Points | Description |
|----------|--------|-------------|
| HTML Structure | 20 | Correct HTML structure and semantic elements |
| CSS Reset & Base | 10 | Proper CSS reset and base styles |
| Header Styling | 15 | Well-styled header and navigation |
| Main Content | 20 | Properly styled main content and sections |
| Portfolio Grid | 15 | Responsive grid layout with hover effects |
| Skills Section | 10 | Styled skills list with featured items |
| Footer Styling | 5 | Properly styled footer |
| Advanced Selectors | 5 | Use of various selector types |
| Code Quality | 10 | Clean, well-commented, properly formatted code |
| **Total** | **110** | |

## Bonus Points (10 points)
- Add CSS animations or transitions
- Implement a responsive design
- Use CSS custom properties (variables)
- Add print styles

## Due Date
Submit your assignment by [Due Date] via [Submission Method].

## Resources
- [CSS Selectors Reference](https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_Selectors)
- [CSS Properties Reference](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference)
- [Flexbox Guide](https://css-tricks.com/snippets/css/a-guide-to-flexbox/)

## Questions?
If you have any questions about this assignment, please contact [Instructor Name] at [Email] or during office hours.
