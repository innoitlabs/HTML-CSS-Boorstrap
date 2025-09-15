# Assignment 2: Box Model and Layout

## Overview
This assignment focuses on understanding the CSS box model, spacing, and layout techniques. You will create a responsive card-based layout that demonstrates mastery of margins, padding, borders, and positioning.

## Learning Objectives
- Master the CSS box model (content, padding, border, margin)
- Understand box-sizing property and its impact
- Create responsive layouts using flexbox
- Apply proper spacing and alignment techniques
- Implement hover effects and transitions

## Assignment Requirements

### Part 1: HTML Structure (20 points)
Create an HTML file with the following structure:

```html
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Box Model & Layout Assignment</title>
    <link rel="stylesheet" href="styles.css">
</head>
<body>
    <div class="container">
        <header class="page-header">
            <h1 class="main-title">Product Showcase</h1>
            <p class="subtitle">Discover our amazing collection of products</p>
        </header>
        
        <nav class="category-nav">
            <button class="category-btn active">All Products</button>
            <button class="category-btn">Electronics</button>
            <button class="category-btn">Clothing</button>
            <button class="category-btn">Books</button>
        </nav>
        
        <main class="products-section">
            <div class="products-grid">
                <article class="product-card">
                    <div class="product-image">
                        <span class="image-placeholder">Product Image</span>
                    </div>
                    <div class="product-info">
                        <h3 class="product-title">Wireless Headphones</h3>
                        <p class="product-description">High-quality wireless headphones with noise cancellation.</p>
                        <div class="product-price">$199.99</div>
                        <button class="add-to-cart-btn">Add to Cart</button>
                    </div>
                </article>
                
                <article class="product-card featured">
                    <div class="product-badge">Featured</div>
                    <div class="product-image">
                        <span class="image-placeholder">Product Image</span>
                    </div>
                    <div class="product-info">
                        <h3 class="product-title">Smart Watch</h3>
                        <p class="product-description">Advanced smartwatch with health monitoring features.</p>
                        <div class="product-price">$299.99</div>
                        <button class="add-to-cart-btn">Add to Cart</button>
                    </div>
                </article>
                
                <article class="product-card">
                    <div class="product-image">
                        <span class="image-placeholder">Product Image</span>
                    </div>
                    <div class="product-info">
                        <h3 class="product-title">Laptop Backpack</h3>
                        <p class="product-description">Durable backpack designed for laptops and tech gear.</p>
                        <div class="product-price">$79.99</div>
                        <button class="add-to-cart-btn">Add to Cart</button>
                    </div>
                </article>
                
                <article class="product-card">
                    <div class="product-image">
                        <span class="image-placeholder">Product Image</span>
                    </div>
                    <div class="product-info">
                        <h3 class="product-title">Coffee Maker</h3>
                        <p class="product-description">Programmable coffee maker with multiple brewing options.</p>
                        <div class="product-price">$149.99</div>
                        <button class="add-to-cart-btn">Add to Cart</button>
                    </div>
                </article>
                
                <article class="product-card">
                    <div class="product-image">
                        <span class="image-placeholder">Product Image</span>
                    </div>
                    <div class="product-info">
                        <h3 class="product-title">Fitness Tracker</h3>
                        <p class="product-description">Track your fitness goals with this advanced activity monitor.</p>
                        <div class="product-price">$129.99</div>
                        <button class="add-to-cart-btn">Add to Cart</button>
                    </div>
                </article>
                
                <article class="product-card">
                    <div class="product-image">
                        <span class="image-placeholder">Product Image</span>
                    </div>
                    <div class="product-info">
                        <h3 class="product-title">Bluetooth Speaker</h3>
                        <p class="product-description">Portable speaker with excellent sound quality and long battery life.</p>
                        <div class="product-price">$89.99</div>
                        <button class="add-to-cart-btn">Add to Cart</button>
                    </div>
                </article>
            </div>
        </main>
        
        <aside class="sidebar">
            <div class="sidebar-section">
                <h3 class="sidebar-title">Filter by Price</h3>
                <div class="price-filter">
                    <label class="filter-option">
                        <input type="checkbox" checked> Under $100
                    </label>
                    <label class="filter-option">
                        <input type="checkbox" checked> $100 - $200
                    </label>
                    <label class="filter-option">
                        <input type="checkbox"> Over $200
                    </label>
                </div>
            </div>
            
            <div class="sidebar-section">
                <h3 class="sidebar-title">Popular Tags</h3>
                <div class="tags-container">
                    <span class="tag">Electronics</span>
                    <span class="tag">Gadgets</span>
                    <span class="tag">Accessories</span>
                    <span class="tag">Home</span>
                </div>
            </div>
        </aside>
        
        <footer class="page-footer">
            <div class="footer-content">
                <p>&copy; 2024 Product Showcase. All rights reserved.</p>
                <div class="footer-links">
                    <a href="#privacy">Privacy Policy</a>
                    <a href="#terms">Terms of Service</a>
                    <a href="#contact">Contact Us</a>
                </div>
            </div>
        </footer>
    </div>
</body>
</html>
```

### Part 2: CSS Styling (80 points)

Create a `styles.css` file with the following requirements:

#### 1. CSS Reset and Base Styles (10 points)
- Reset margins and padding for all elements
- Set box-sizing to border-box for all elements
- Set a base font family, font size, and line height
- Set a background color for the body

#### 2. Container and Layout (15 points)
- Create a main container with maximum width and centering
- Use flexbox for the main layout (products section and sidebar)
- Ensure proper spacing between elements

#### 3. Header Styling (10 points)
- Style the page header with proper spacing
- Center align the title and subtitle
- Add appropriate typography styling

#### 4. Navigation Styling (10 points)
- Style the category navigation buttons
- Use flexbox for horizontal layout
- Add hover effects and active state styling
- Ensure proper spacing and alignment

#### 5. Product Cards (20 points)
- Create a responsive grid layout for product cards
- Style each product card with proper spacing (margin, padding, border)
- Add hover effects with smooth transitions
- Style the featured product card differently
- Add the product badge for featured items

#### 6. Sidebar Styling (10 points)
- Style the sidebar with proper spacing and background
- Style the filter options and tags
- Ensure proper alignment and spacing

#### 7. Footer Styling (5 points)
- Style the footer with proper spacing and alignment
- Use flexbox for footer content layout

## Specific Box Model Requirements

### Required Box Model Properties
You must demonstrate understanding of:
- **Margin**: Use different margin values (top, right, bottom, left)
- **Padding**: Apply padding to various elements
- **Border**: Add borders with different styles and colors
- **Box-sizing**: Use both content-box and border-box
- **Width/Height**: Set explicit dimensions where appropriate

### Required Layout Techniques
- **Flexbox**: Use flexbox for main layout and component layouts
- **Grid**: Use CSS Grid for the product cards layout
- **Positioning**: Use relative/absolute positioning for badges
- **Display**: Use various display values (block, inline-block, flex, grid)

### Required Hover Effects
- Product cards should have hover effects
- Buttons should have hover states
- Navigation items should have hover effects
- Use CSS transitions for smooth animations

## Responsive Design Requirements

Your layout should be responsive and work on:
- **Mobile** (320px - 767px): Single column layout
- **Tablet** (768px - 1023px): Two column layout
- **Desktop** (1024px+): Three column layout with sidebar

## Submission Requirements

1. **Files to submit:**
   - `index.html` - Your HTML file
   - `styles.css` - Your CSS file

2. **Code quality:**
   - Use proper indentation and formatting
   - Add comments explaining complex layouts
   - Follow CSS best practices
   - Use semantic class names

## Grading Rubric

| Criteria | Points | Description |
|----------|--------|-------------|
| HTML Structure | 20 | Correct HTML structure and semantic elements |
| CSS Reset & Base | 10 | Proper CSS reset and base styles |
| Container & Layout | 15 | Proper container and flexbox layout |
| Header Styling | 10 | Well-styled header with typography |
| Navigation | 10 | Styled navigation with hover effects |
| Product Cards | 20 | Responsive grid with proper box model |
| Sidebar | 10 | Well-styled sidebar with filters |
| Footer | 5 | Properly styled footer |
| Responsive Design | 10 | Works on mobile, tablet, and desktop |
| Code Quality | 10 | Clean, well-commented, properly formatted |
| **Total** | **120** | |

## Bonus Points (15 points)
- Add CSS animations for product cards
- Implement a sticky sidebar
- Add loading states for buttons
- Use CSS custom properties (variables)
- Add print styles

## Due Date
Submit your assignment by [Due Date] via [Submission Method].

## Resources
- [CSS Box Model](https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_Box_Model)
- [Flexbox Guide](https://css-tricks.com/snippets/css/a-guide-to-flexbox/)
- [CSS Grid Guide](https://css-tricks.com/snippets/css/complete-guide-grid/)
- [CSS Transitions](https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_Transitions)

## Questions?
If you have any questions about this assignment, please contact [Instructor Name] at [Email] or during office hours.
