# Challenge 2: Responsive Image Gallery

## Challenge Overview
Create a sophisticated, responsive image gallery with advanced CSS techniques. This challenge will test your understanding of CSS Grid, Flexbox, responsive design, and modern CSS features.

## Learning Objectives
- Master CSS Grid for complex layouts
- Implement responsive image handling
- Create smooth animations and transitions
- Apply modern CSS techniques
- Build a production-ready component

## Challenge Requirements

### 1. Gallery Layout
Create a responsive image gallery with the following features:

**Layout Requirements:**
- **Masonry Layout**: Pinterest-style staggered grid
- **Responsive Grid**: Adapts to different screen sizes
- **Image Aspect Ratios**: Maintain proper aspect ratios
- **Lazy Loading**: Implement CSS-only lazy loading
- **Hover Effects**: Interactive hover states

**Screen Size Adaptations:**
- **Mobile (320px+)**: 1 column
- **Small Tablet (768px+)**: 2 columns
- **Large Tablet (1024px+)**: 3 columns
- **Desktop (1200px+)**: 4 columns
- **Large Desktop (1400px+)**: 5 columns

### 2. Image Handling
Implement sophisticated image handling:

**Image Requirements:**
- **Responsive Images**: Use `srcset` and `sizes` attributes
- **Aspect Ratio Preservation**: Maintain image proportions
- **Loading States**: Show loading placeholders
- **Error Handling**: Graceful fallbacks for broken images
- **Optimization**: Compressed images for web

### 3. Interactive Features
Add engaging interactive elements:

**Interactive Requirements:**
- **Lightbox**: Full-screen image viewing
- **Navigation**: Previous/next image navigation
- **Zoom**: Image zoom functionality
- **Share**: Social sharing buttons
- **Download**: Download image functionality

### 4. Advanced CSS Features
Use modern CSS techniques:

**CSS Requirements:**
- **CSS Grid**: Complex grid layouts
- **CSS Custom Properties**: Dynamic theming
- **CSS Animations**: Smooth transitions
- **CSS Filters**: Image effects
- **CSS Transforms**: 3D effects
- **CSS Masks**: Creative image effects

## Technical Implementation

### HTML Structure
```html
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Responsive Image Gallery</title>
    <link rel="stylesheet" href="styles.css">
</head>
<body>
    <div class="gallery-container">
        <header class="gallery-header">
            <h1>Responsive Image Gallery</h1>
            <div class="gallery-controls">
                <button class="filter-btn active" data-filter="all">All</button>
                <button class="filter-btn" data-filter="nature">Nature</button>
                <button class="filter-btn" data-filter="urban">Urban</button>
                <button class="filter-btn" data-filter="abstract">Abstract</button>
            </div>
        </header>
        
        <main class="gallery-main">
            <div class="gallery-grid">
                <div class="gallery-item" data-category="nature">
                    <div class="image-container">
                        <img src="images/nature-1-thumb.jpg" 
                             srcset="images/nature-1-thumb.jpg 300w, images/nature-1-medium.jpg 600w, images/nature-1-large.jpg 1200w"
                             sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, (max-width: 1200px) 33vw, 25vw"
                             alt="Nature Image 1"
                             loading="lazy">
                        <div class="image-overlay">
                            <h3>Nature Scene</h3>
                            <p>Beautiful landscape photography</p>
                            <button class="view-btn">View</button>
                        </div>
                    </div>
                </div>
                
                <div class="gallery-item" data-category="urban">
                    <div class="image-container">
                        <img src="images/urban-1-thumb.jpg" 
                             srcset="images/urban-1-thumb.jpg 300w, images/urban-1-medium.jpg 600w, images/urban-1-large.jpg 1200w"
                             sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, (max-width: 1200px) 33vw, 25vw"
                             alt="Urban Image 1"
                             loading="lazy">
                        <div class="image-overlay">
                            <h3>Urban Architecture</h3>
                            <p>Modern cityscape photography</p>
                            <button class="view-btn">View</button>
                        </div>
                    </div>
                </div>
                
                <!-- Add more gallery items -->
            </div>
        </main>
    </div>
    
    <!-- Lightbox -->
    <div class="lightbox" id="lightbox">
        <div class="lightbox-content">
            <button class="lightbox-close">&times;</button>
            <button class="lightbox-prev">&larr;</button>
            <button class="lightbox-next">&rarr;</button>
            <img class="lightbox-image" src="" alt="">
            <div class="lightbox-info">
                <h3 class="lightbox-title"></h3>
                <p class="lightbox-description"></p>
            </div>
        </div>
    </div>
</body>
</html>
```

### CSS Implementation Requirements

#### 1. CSS Grid Layout
```css
.gallery-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
    gap: 2rem;
    padding: 2rem;
}

/* Responsive grid columns */
@media (min-width: 768px) {
    .gallery-grid {
        grid-template-columns: repeat(2, 1fr);
    }
}

@media (min-width: 1024px) {
    .gallery-grid {
        grid-template-columns: repeat(3, 1fr);
    }
}

@media (min-width: 1200px) {
    .gallery-grid {
        grid-template-columns: repeat(4, 1fr);
    }
}

@media (min-width: 1400px) {
    .gallery-grid {
        grid-template-columns: repeat(5, 1fr);
    }
}
```

#### 2. Image Styling
```css
.gallery-item {
    position: relative;
    overflow: hidden;
    border-radius: 12px;
    box-shadow: 0 4px 20px rgba(0, 0, 0, 0.1);
    transition: transform 0.3s ease, box-shadow 0.3s ease;
}

.gallery-item:hover {
    transform: translateY(-8px);
    box-shadow: 0 8px 30px rgba(0, 0, 0, 0.15);
}

.image-container {
    position: relative;
    width: 100%;
    aspect-ratio: 4/3;
    overflow: hidden;
}

.image-container img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    transition: transform 0.3s ease;
}

.gallery-item:hover .image-container img {
    transform: scale(1.05);
}
```

#### 3. Overlay Effects
```css
.image-overlay {
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background: linear-gradient(45deg, rgba(0,0,0,0.7), rgba(0,0,0,0.3));
    color: white;
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    opacity: 0;
    transition: opacity 0.3s ease;
}

.gallery-item:hover .image-overlay {
    opacity: 1;
}

.image-overlay h3 {
    font-size: 1.5rem;
    margin-bottom: 0.5rem;
    text-align: center;
}

.image-overlay p {
    font-size: 1rem;
    margin-bottom: 1rem;
    text-align: center;
}

.view-btn {
    background: #007bff;
    color: white;
    border: none;
    padding: 0.75rem 1.5rem;
    border-radius: 25px;
    cursor: pointer;
    transition: background 0.3s ease;
}

.view-btn:hover {
    background: #0056b3;
}
```

#### 4. Lightbox Styling
```css
.lightbox {
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background: rgba(0, 0, 0, 0.9);
    display: flex;
    justify-content: center;
    align-items: center;
    z-index: 1000;
    opacity: 0;
    visibility: hidden;
    transition: opacity 0.3s ease, visibility 0.3s ease;
}

.lightbox.active {
    opacity: 1;
    visibility: visible;
}

.lightbox-content {
    position: relative;
    max-width: 90%;
    max-height: 90%;
    display: flex;
    flex-direction: column;
    align-items: center;
}

.lightbox-image {
    max-width: 100%;
    max-height: 80vh;
    object-fit: contain;
    border-radius: 8px;
}

.lightbox-close {
    position: absolute;
    top: -40px;
    right: 0;
    background: none;
    border: none;
    color: white;
    font-size: 2rem;
    cursor: pointer;
}

.lightbox-prev,
.lightbox-next {
    position: absolute;
    top: 50%;
    transform: translateY(-50%);
    background: rgba(255, 255, 255, 0.2);
    border: none;
    color: white;
    font-size: 1.5rem;
    padding: 1rem;
    cursor: pointer;
    border-radius: 50%;
}

.lightbox-prev {
    left: -60px;
}

.lightbox-next {
    right: -60px;
}
```

## Advanced Features

### 1. CSS-Only Filtering
```css
/* Hide all items by default */
.gallery-item {
    display: none;
}

/* Show items based on active filter */
.gallery-item[data-category="nature"],
.gallery-item[data-category="urban"],
.gallery-item[data-category="abstract"] {
    display: block;
}

/* Filter button states */
.filter-btn.active {
    background: #007bff;
    color: white;
}
```

### 2. CSS Animations
```css
@keyframes fadeIn {
    from {
        opacity: 0;
        transform: translateY(20px);
    }
    to {
        opacity: 1;
        transform: translateY(0);
    }
}

.gallery-item {
    animation: fadeIn 0.6s ease forwards;
}

.gallery-item:nth-child(1) { animation-delay: 0.1s; }
.gallery-item:nth-child(2) { animation-delay: 0.2s; }
.gallery-item:nth-child(3) { animation-delay: 0.3s; }
/* Continue for more items */
```

### 3. CSS Custom Properties
```css
:root {
    --gallery-gap: 2rem;
    --gallery-border-radius: 12px;
    --gallery-shadow: 0 4px 20px rgba(0, 0, 0, 0.1);
    --gallery-hover-shadow: 0 8px 30px rgba(0, 0, 0, 0.15);
    --gallery-transition: 0.3s ease;
}

.gallery-grid {
    gap: var(--gallery-gap);
}

.gallery-item {
    border-radius: var(--gallery-border-radius);
    box-shadow: var(--gallery-shadow);
    transition: transform var(--gallery-transition), box-shadow var(--gallery-transition);
}
```

## Submission Requirements

### 1. Files Structure
```
responsive-image-gallery/
├── index.html
├── css/
│   ├── styles.css
│   ├── components.css
│   ├── responsive.css
│   └── animations.css
├── images/
│   ├── nature/
│   ├── urban/
│   └── abstract/
├── js/
│   └── gallery.js (optional)
└── README.md
```

### 2. Documentation
- **README.md**: Project overview, features, and setup
- **Code Comments**: Document complex CSS techniques
- **Usage Examples**: Show how to implement the gallery

### 3. Live Demo
- Deployed website with working gallery
- Cross-browser testing completed
- Mobile device testing completed

## Grading Criteria

### Layout & Responsiveness (30 points)
- Proper CSS Grid implementation
- Responsive design across all breakpoints
- Image aspect ratio preservation
- Mobile-first approach

### Interactive Features (25 points)
- Working lightbox functionality
- Smooth hover effects and transitions
- Image filtering system
- Navigation controls

### CSS Implementation (25 points)
- Advanced CSS techniques used effectively
- Clean, organized, and maintainable code
- CSS custom properties implementation
- Performance optimization

### Design & User Experience (20 points)
- Professional and polished appearance
- Consistent styling and theming
- Accessibility considerations
- Loading states and error handling

**Total: 100 points**

## Bonus Features (10 points each)
- **Masonry Layout**: Pinterest-style staggered grid
- **Image Lazy Loading**: CSS-only lazy loading implementation
- **Advanced Animations**: Complex CSS animations and effects
- **Theme Switching**: Dark/light mode toggle
- **Image Effects**: CSS filters and transforms
- **Performance**: Optimized images and CSS

## Resources

### CSS Techniques
- [CSS Grid Layout](https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_Grid_Layout)
- [CSS Custom Properties](https://developer.mozilla.org/en-US/docs/Web/CSS/Using_CSS_custom_properties)
- [CSS Animations](https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_Animations)
- [Responsive Images](https://developer.mozilla.org/en-US/docs/Learn/HTML/Multimedia_and_embedding/Responsive_images)

### Inspiration
- [CSS Grid Gallery Examples](https://codepen.io/collection/css-grid-gallery)
- [Responsive Image Gallery](https://css-tricks.com/responsive-image-gallery/)
- [Modern CSS Techniques](https://moderncss.dev/)

## Due Date
Submit your challenge by [Due Date] via [Submission Method].

## Questions?
If you have any questions about this challenge, please contact [Instructor Name] at [Email] or during office hours.
