// CSS Custom Properties JavaScript Integration

document.addEventListener('DOMContentLoaded', function() {
    // Theme switching functionality
    const themeButtons = document.querySelectorAll('.theme-btn');
    const body = document.body;
    
    themeButtons.forEach(button => {
        button.addEventListener('click', function() {
            const theme = this.getAttribute('data-theme');
            
            // Remove existing theme classes
            body.removeAttribute('data-theme');
            
            // Add new theme class
            if (theme !== 'light') {
                body.setAttribute('data-theme', theme);
            }
            
            // Update active button
            themeButtons.forEach(btn => btn.classList.remove('active'));
            this.classList.add('active');
        });
    });
    
    // Set initial active theme
    themeButtons[0].classList.add('active');
    
    // Dynamic property controls
    const primaryHueSlider = document.getElementById('primary-hue');
    const primaryHueValue = document.getElementById('primary-hue-value');
    const spacingSlider = document.getElementById('spacing');
    const spacingValue = document.getElementById('spacing-value');
    const borderRadiusSlider = document.getElementById('border-radius');
    const borderRadiusValue = document.getElementById('border-radius-value');
    
    // Primary color hue control
    primaryHueSlider.addEventListener('input', function() {
        const hue = this.value;
        const color = `hsl(${hue}, 100%, 50%)`;
        
        // Update CSS custom property
        document.documentElement.style.setProperty('--color-primary', color);
        
        // Update display value
        primaryHueValue.textContent = `${hue}°`;
    });
    
    // Spacing control
    spacingSlider.addEventListener('input', function() {
        const spacing = this.value;
        
        // Update CSS custom property
        document.documentElement.style.setProperty('--spacing-unit', `${spacing}px`);
        
        // Update display value
        spacingValue.textContent = `${spacing}px`;
    });
    
    // Border radius control
    borderRadiusSlider.addEventListener('input', function() {
        const radius = this.value;
        
        // Update CSS custom property
        document.documentElement.style.setProperty('--border-radius', `${radius}px`);
        
        // Update display value
        borderRadiusValue.textContent = `${radius}px`;
    });
    
    // Advanced theme management
    class ThemeManager {
        constructor() {
            this.themes = {
                light: {
                    '--bg-primary': '#ffffff',
                    '--bg-secondary': '#f8f9fa',
                    '--text-primary': '#212529',
                    '--text-secondary': '#6c757d',
                    '--border-color': '#dee2e6',
                    '--color-primary': 'hsl(210, 100%, 50%)',
                    '--color-secondary': 'hsl(160, 100%, 50%)',
                    '--color-accent': 'hsl(30, 100%, 50%)'
                },
                dark: {
                    '--bg-primary': '#1a1a1a',
                    '--bg-secondary': '#2d2d2d',
                    '--text-primary': '#ffffff',
                    '--text-secondary': '#adb5bd',
                    '--border-color': '#495057',
                    '--color-primary': 'hsl(210, 100%, 60%)',
                    '--color-secondary': 'hsl(160, 100%, 60%)',
                    '--color-accent': 'hsl(30, 100%, 60%)'
                },
                'high-contrast': {
                    '--bg-primary': '#000000',
                    '--bg-secondary': '#000000',
                    '--text-primary': '#ffffff',
                    '--text-secondary': '#ffffff',
                    '--border-color': '#ffffff',
                    '--color-primary': '#00ffff',
                    '--color-secondary': '#ffff00',
                    '--color-accent': '#ff00ff'
                }
            };
            
            this.currentTheme = 'light';
        }
        
        setTheme(themeName) {
            const theme = this.themes[themeName];
            if (!theme) {
                console.warn(`Theme "${themeName}" not found`);
                return;
            }
            
            const root = document.documentElement;
            
            // Apply all theme properties
            Object.entries(theme).forEach(([property, value]) => {
                root.style.setProperty(property, value);
            });
            
            this.currentTheme = themeName;
            
            // Update UI
            this.updateThemeButtons(themeName);
        }
        
        updateThemeButtons(activeTheme) {
            themeButtons.forEach(btn => {
                btn.classList.remove('active');
                if (btn.getAttribute('data-theme') === activeTheme) {
                    btn.classList.add('active');
                }
            });
        }
        
        getCurrentTheme() {
            return this.currentTheme;
        }
        
        // Method to add custom theme
        addTheme(name, properties) {
            this.themes[name] = properties;
        }
        
        // Method to get all available themes
        getThemes() {
            return Object.keys(this.themes);
        }
    }
    
    // Initialize theme manager
    const themeManager = new ThemeManager();
    
    // Enhanced theme button functionality
    themeButtons.forEach(button => {
        button.addEventListener('click', function() {
            const theme = this.getAttribute('data-theme');
            themeManager.setTheme(theme);
        });
    });
    
    // CSS Custom Property utilities
    const CSSUtils = {
        // Get computed value of a custom property
        getProperty(property, element = document.documentElement) {
            return getComputedStyle(element).getPropertyValue(property).trim();
        },
        
        // Set a custom property
        setProperty(property, value, element = document.documentElement) {
            element.style.setProperty(property, value);
        },
        
        // Get all custom properties from an element
        getAllProperties(element = document.documentElement) {
            const styles = getComputedStyle(element);
            const properties = {};
            
            // This is a simplified approach - in practice, you'd need to
            // iterate through all CSS rules to find custom properties
            for (let i = 0; i < styles.length; i++) {
                const property = styles[i];
                if (property.startsWith('--')) {
                    properties[property] = styles.getPropertyValue(property);
                }
            }
            
            return properties;
        },
        
        // Animate a custom property
        animateProperty(property, from, to, duration = 1000, element = document.documentElement) {
            const start = performance.now();
            
            function update(currentTime) {
                const elapsed = currentTime - start;
                const progress = Math.min(elapsed / duration, 1);
                
                // Easing function (ease-in-out)
                const easeInOut = progress < 0.5 
                    ? 2 * progress * progress 
                    : 1 - Math.pow(-2 * progress + 2, 2) / 2;
                
                const current = from + (to - from) * easeInOut;
                element.style.setProperty(property, current);
                
                if (progress < 1) {
                    requestAnimationFrame(update);
                }
            }
            
            requestAnimationFrame(update);
        }
    };
    
    // Example: Animate color change
    function animateColorChange() {
        const currentHue = parseInt(primaryHueSlider.value);
        const newHue = (currentHue + 60) % 360;
        
        CSSUtils.animateProperty(
            '--color-primary',
            `hsl(${currentHue}, 100%, 50%)`,
            `hsl(${newHue}, 100%, 50%)`,
            1000
        );
        
        primaryHueSlider.value = newHue;
        primaryHueValue.textContent = `${newHue}°`;
    }
    
    // Add animation button (for demonstration)
    const animateButton = document.createElement('button');
    animateButton.textContent = 'Animate Color';
    animateButton.className = 'btn btn--accent';
    animateButton.style.marginTop = '1rem';
    animateButton.addEventListener('click', animateColorChange);
    
    const jsControls = document.querySelector('.js-controls');
    jsControls.appendChild(animateButton);
    
    // Performance monitoring for custom properties
    function monitorPerformance() {
        const start = performance.now();
        
        // Simulate heavy custom property usage
        for (let i = 0; i < 1000; i++) {
            document.documentElement.style.setProperty(`--temp-${i}`, `value-${i}`);
        }
        
        const end = performance.now();
        console.log(`Setting 1000 custom properties took ${end - start} milliseconds`);
        
        // Clean up
        for (let i = 0; i < 1000; i++) {
            document.documentElement.style.removeProperty(`--temp-${i}`);
        }
    }
    
    // Run performance test (uncomment to test)
    // monitorPerformance();
    
    // Export utilities to global scope for console testing
    window.CSSUtils = CSSUtils;
    window.themeManager = themeManager;
    
    console.log('CSS Custom Properties demo loaded!');
    console.log('Available utilities: CSSUtils, themeManager');
    console.log('Try: CSSUtils.getProperty("--color-primary")');
    console.log('Try: themeManager.setTheme("dark")');
});
