# Challenge 3: CSS Animations Showcase

## Challenge Overview
Create a comprehensive showcase of CSS animations and transitions. This challenge will test your understanding of CSS animations, keyframes, transforms, and creative animation techniques.

## Learning Objectives
- Master CSS animations and keyframes
- Understand CSS transforms and transitions
- Create engaging micro-interactions
- Apply performance optimization techniques
- Build a portfolio-worthy animation showcase

## Challenge Requirements

### 1. Animation Categories
Create animations in the following categories:

#### Loading Animations
- **Spinner**: Rotating loading spinner
- **Dots**: Bouncing dots animation
- **Progress Bar**: Animated progress bar
- **Skeleton**: Skeleton loading animation
- **Pulse**: Pulsing animation

#### Hover Effects
- **Button Hover**: Interactive button animations
- **Card Hover**: Card lift and shadow effects
- **Image Hover**: Image zoom and overlay effects
- **Link Hover**: Underline and color transitions
- **Icon Hover**: Icon rotation and scale effects

#### Page Transitions
- **Fade In**: Smooth fade-in animations
- **Slide In**: Slide-in from different directions
- **Scale In**: Scale-in animations
- **Rotate In**: Rotate-in animations
- **Bounce In**: Bounce-in animations

#### Micro-interactions
- **Toggle Switch**: Animated toggle switch
- **Checkbox**: Custom checkbox animation
- **Radio Button**: Custom radio button animation
- **Tooltip**: Animated tooltip
- **Notification**: Slide-in notification

#### Advanced Animations
- **Morphing**: Shape morphing animation
- **Particle System**: CSS-only particle effects
- **Text Effects**: Typing, glitch, or wave effects
- **3D Transforms**: 3D rotation and perspective
- **Parallax**: CSS-only parallax effects

### 2. Technical Requirements

#### CSS Animation Properties
```css
/* Basic animation properties */
animation-name: slideIn;
animation-duration: 1s;
animation-timing-function: ease-in-out;
animation-delay: 0s;
animation-iteration-count: 1;
animation-direction: normal;
animation-fill-mode: both;
animation-play-state: running;

/* Shorthand */
animation: slideIn 1s ease-in-out 0s 1 normal both;
```

#### Keyframe Animations
```css
@keyframes slideIn {
    0% {
        transform: translateX(-100%);
        opacity: 0;
    }
    100% {
        transform: translateX(0);
        opacity: 1;
    }
}
```

#### CSS Transforms
```css
/* 2D Transforms */
transform: translate(10px, 20px);
transform: scale(1.2);
transform: rotate(45deg);
transform: skew(10deg, 5deg);

/* 3D Transforms */
transform: translate3d(10px, 20px, 30px);
transform: rotateX(45deg);
transform: rotateY(45deg);
transform: rotateZ(45deg);
transform: perspective(1000px);
```

### 3. Performance Requirements

#### GPU Acceleration
```css
/* Use transform and opacity for smooth animations */
.animated-element {
    transform: translateZ(0); /* Force GPU acceleration */
    will-change: transform; /* Hint to browser */
}

/* Avoid animating layout properties */
.avoid {
    /* Don't animate these */
    width: 100px;
    height: 100px;
    margin: 10px;
    padding: 10px;
}

/* Animate these instead */
.prefer {
    transform: scale(1.2);
    opacity: 0.8;
}
```

#### Reduced Motion Support
```css
@media (prefers-reduced-motion: reduce) {
    * {
        animation-duration: 0.01ms !important;
        animation-iteration-count: 1 !important;
        transition-duration: 0.01ms !important;
    }
}
```

## Implementation Examples

### 1. Loading Spinner
```css
.spinner {
    width: 40px;
    height: 40px;
    border: 4px solid #f3f3f3;
    border-top: 4px solid #3498db;
    border-radius: 50%;
    animation: spin 1s linear infinite;
}

@keyframes spin {
    0% { transform: rotate(0deg); }
    100% { transform: rotate(360deg); }
}
```

### 2. Bouncing Dots
```css
.dots {
    display: flex;
    gap: 4px;
}

.dot {
    width: 12px;
    height: 12px;
    background: #3498db;
    border-radius: 50%;
    animation: bounce 1.4s ease-in-out infinite both;
}

.dot:nth-child(1) { animation-delay: -0.32s; }
.dot:nth-child(2) { animation-delay: -0.16s; }
.dot:nth-child(3) { animation-delay: 0s; }

@keyframes bounce {
    0%, 80%, 100% {
        transform: scale(0);
    }
    40% {
        transform: scale(1);
    }
}
```

### 3. Button Hover Effect
```css
.button {
    background: #3498db;
    color: white;
    border: none;
    padding: 12px 24px;
    border-radius: 6px;
    cursor: pointer;
    transition: all 0.3s ease;
    position: relative;
    overflow: hidden;
}

.button::before {
    content: '';
    position: absolute;
    top: 0;
    left: -100%;
    width: 100%;
    height: 100%;
    background: linear-gradient(90deg, transparent, rgba(255,255,255,0.2), transparent);
    transition: left 0.5s;
}

.button:hover::before {
    left: 100%;
}

.button:hover {
    background: #2980b9;
    transform: translateY(-2px);
    box-shadow: 0 5px 15px rgba(0,0,0,0.2);
}
```

### 4. Card Hover Animation
```css
.card {
    background: white;
    border-radius: 12px;
    padding: 2rem;
    box-shadow: 0 2px 10px rgba(0,0,0,0.1);
    transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
    cursor: pointer;
}

.card:hover {
    transform: translateY(-8px) scale(1.02);
    box-shadow: 0 20px 40px rgba(0,0,0,0.15);
}

.card::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background: linear-gradient(45deg, #667eea, #764ba2);
    opacity: 0;
    transition: opacity 0.3s ease;
    border-radius: 12px;
    z-index: -1;
}

.card:hover::before {
    opacity: 0.1;
}
```

### 5. Text Typing Animation
```css
.typing-text {
    overflow: hidden;
    border-right: 2px solid #3498db;
    white-space: nowrap;
    animation: typing 3s steps(40, end), blink-caret 0.75s step-end infinite;
}

@keyframes typing {
    from { width: 0; }
    to { width: 100%; }
}

@keyframes blink-caret {
    from, to { border-color: transparent; }
    50% { border-color: #3498db; }
}
```

### 6. 3D Flip Card
```css
.flip-card {
    background-color: transparent;
    width: 300px;
    height: 200px;
    perspective: 1000px;
}

.flip-card-inner {
    position: relative;
    width: 100%;
    height: 100%;
    text-align: center;
    transition: transform 0.6s;
    transform-style: preserve-3d;
}

.flip-card:hover .flip-card-inner {
    transform: rotateY(180deg);
}

.flip-card-front, .flip-card-back {
    position: absolute;
    width: 100%;
    height: 100%;
    backface-visibility: hidden;
    border-radius: 12px;
    display: flex;
    align-items: center;
    justify-content: center;
}

.flip-card-back {
    background: linear-gradient(45deg, #667eea, #764ba2);
    color: white;
    transform: rotateY(180deg);
}
```

## Project Structure

### HTML Structure
```html
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>CSS Animations Showcase</title>
    <link rel="stylesheet" href="styles.css">
</head>
<body>
    <header class="showcase-header">
        <h1>CSS Animations Showcase</h1>
        <p>Exploring the power of CSS animations and transitions</p>
    </header>
    
    <main class="showcase-main">
        <section class="animation-section">
            <h2>Loading Animations</h2>
            <div class="animation-grid">
                <div class="animation-item">
                    <h3>Spinner</h3>
                    <div class="spinner"></div>
                </div>
                <div class="animation-item">
                    <h3>Bouncing Dots</h3>
                    <div class="dots">
                        <div class="dot"></div>
                        <div class="dot"></div>
                        <div class="dot"></div>
                    </div>
                </div>
                <!-- Add more loading animations -->
            </div>
        </section>
        
        <section class="animation-section">
            <h2>Hover Effects</h2>
            <div class="animation-grid">
                <div class="animation-item">
                    <h3>Button Hover</h3>
                    <button class="animated-button">Hover Me</button>
                </div>
                <div class="animation-item">
                    <h3>Card Hover</h3>
                    <div class="animated-card">
                        <h4>Card Title</h4>
                        <p>Hover over this card to see the animation.</p>
                    </div>
                </div>
                <!-- Add more hover effects -->
            </div>
        </section>
        
        <!-- Add more animation sections -->
    </main>
</body>
</html>
```

## Submission Requirements

### 1. Files Structure
```
css-animations-showcase/
├── index.html
├── css/
│   ├── styles.css
│   ├── animations.css
│   ├── components.css
│   └── responsive.css
├── js/
│   └── main.js (optional)
└── README.md
```

### 2. Documentation
- **README.md**: Project overview, animation categories, and usage
- **Code Comments**: Document each animation and its purpose
- **Performance Notes**: Explain optimization techniques used

### 3. Live Demo
- Deployed website with working animations
- Cross-browser testing completed
- Performance testing completed

## Grading Criteria

### Animation Quality (40 points)
- Smooth and engaging animations
- Creative and innovative effects
- Proper use of CSS animation properties
- Performance optimization

### Technical Implementation (30 points)
- Clean, organized, and maintainable code
- Proper use of keyframes and transitions
- GPU acceleration techniques
- Reduced motion support

### Design & User Experience (20 points)
- Professional and polished appearance
- Consistent styling and theming
- Accessibility considerations
- Responsive design

### Documentation & Code Quality (10 points)
- Clear documentation and comments
- Well-organized file structure
- Cross-browser compatibility
- Performance optimization

**Total: 100 points**

## Bonus Features (10 points each)
- **Interactive Controls**: Play/pause animations
- **Animation Timeline**: Visual timeline of animations
- **Custom Easing**: Custom cubic-bezier functions
- **3D Animations**: Advanced 3D transforms
- **Particle Effects**: CSS-only particle systems
- **Performance Metrics**: Animation performance monitoring

## Resources

### CSS Animation Techniques
- [CSS Animations](https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_Animations)
- [CSS Transitions](https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_Transitions)
- [CSS Transforms](https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_Transforms)
- [CSS Keyframes](https://developer.mozilla.org/en-US/docs/Web/CSS/@keyframes)

### Inspiration
- [CSS Animation Examples](https://codepen.io/collection/css-animations)
- [Animation Inspiration](https://dribbble.com/search/animation)
- [CSS Animation Libraries](https://animate.style/)

## Due Date
Submit your challenge by [Due Date] via [Submission Method].

## Questions?
If you have any questions about this challenge, please contact [Instructor Name] at [Email] or during office hours.
