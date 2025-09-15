# Project 1: Personal Introduction Page

## Project Overview
**Duration:** 2-3 hours  
**Points:** 100 points  
**Due Date:** End of Week 1

## Learning Objectives
- Create a complete HTML webpage from scratch
- Apply proper HTML document structure
- Use a variety of HTML elements
- Practice file organization and naming conventions
- Demonstrate understanding of web development basics

---

## Project Requirements

### Technical Requirements

#### HTML Structure
- ✅ Valid HTML5 document structure
- ✅ Proper DOCTYPE declaration
- ✅ html element with lang attribute
- ✅ head section with required meta tags
- ✅ body section with content

#### Required Elements
- ✅ Page title (appears in browser tab)
- ✅ Meta description for SEO
- ✅ Viewport meta tag for mobile responsiveness
- ✅ At least 3 different heading levels (h1, h2, h3)
- ✅ Multiple paragraphs with meaningful content
- ✅ At least 2 different types of lists (ordered and unordered)
- ✅ At least 3 external links
- ✅ At least 1 image (can be placeholder)
- ✅ Proper use of semantic HTML elements

#### Content Requirements
- ✅ Personal introduction and background
- ✅ Information about your interests and hobbies
- ✅ Your goals for learning web development
- ✅ Links to useful web development resources
- ✅ Contact information or social media links

---

## Project Structure

### File Organization
Create the following folder structure:

```
project-1-personal-introduction/
├── index.html
├── images/
│   └── profile.jpg (or placeholder)
├── css/
│   └── styles.css (for future use)
├── js/
│   └── script.js (for future use)
└── README.md
```

### File Naming Conventions
- Use lowercase letters
- Use hyphens for spaces
- Use descriptive names
- Include proper file extensions

---

## Content Guidelines

### About Me Section
Include the following information:
- Your name and a brief introduction
- Where you're from or where you live
- Your current occupation or student status
- What brought you to web development

### Interests and Hobbies
Create a list of your interests:
- Hobbies and activities you enjoy
- Skills you already have
- Things you're curious about
- Personal interests outside of coding

### Learning Goals
Write about your web development journey:
- Why you want to learn web development
- What you hope to achieve
- Specific technologies you want to learn
- Your long-term career goals

### Resources Section
Include links to helpful resources:
- Online learning platforms
- Documentation websites
- Coding communities
- Tools and resources you use

---

## HTML Elements to Include

### Required Elements
- `<html>`, `<head>`, `<body>`
- `<title>`, `<meta>`
- `<h1>`, `<h2>`, `<h3>`
- `<p>`
- `<ul>`, `<ol>`, `<li>`
- `<a>`
- `<img>`

### Optional Elements (Bonus Points)
- `<nav>`
- `<main>`
- `<section>`
- `<article>`
- `<aside>`
- `<footer>`
- `<strong>`, `<em>`
- `<blockquote>`
- `<hr>`

---

## Step-by-Step Instructions

### Step 1: Set Up Your Project
1. Create a new folder called `project-1-personal-introduction`
2. Create subfolders: `images`, `css`, `js`
3. Open VS Code and open your project folder
4. Create a new file called `index.html`

### Step 2: Create Basic HTML Structure
Start with this basic structure:

```html
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <meta name="description" content="Personal introduction page for [Your Name]">
    <title>Welcome to [Your Name]'s Page</title>
</head>
<body>
    <!-- Your content goes here -->
</body>
</html>
```

### Step 3: Add Your Content
Add the following sections:

1. **Header Section**
   - Main heading with your name
   - Brief tagline or introduction

2. **About Me Section**
   - Subheading: "About Me"
   - Paragraph with your background
   - List of your interests

3. **Learning Goals Section**
   - Subheading: "My Learning Journey"
   - Paragraph about your goals
   - List of technologies you want to learn

4. **Resources Section**
   - Subheading: "Useful Resources"
   - Links to helpful websites
   - Brief description of each resource

5. **Contact Section**
   - Subheading: "Get in Touch"
   - Contact information or social media links

### Step 4: Add Images
1. Find or create a profile image
2. Save it in the `images` folder
3. Add the image to your HTML using the `<img>` tag
4. Include proper alt text for accessibility

### Step 5: Test and Validate
1. Open your HTML file in a browser
2. Check that all links work
3. Verify that images display correctly
4. Use the W3C HTML validator to check for errors

---

## Example HTML Structure

Here's an example of how your HTML might look:

```html
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <meta name="description" content="Personal introduction page for John Doe">
    <title>Welcome to John Doe's Page</title>
</head>
<body>
    <header>
        <h1>John Doe</h1>
        <p>Aspiring Web Developer</p>
    </header>

    <main>
        <section>
            <h2>About Me</h2>
            <p>Hello! I'm John, a passionate learner who's excited to dive into the world of web development.</p>
            
            <h3>My Interests</h3>
            <ul>
                <li>Photography</li>
                <li>Hiking</li>
                <li>Reading</li>
                <li>Technology</li>
            </ul>
        </section>

        <section>
            <h2>My Learning Journey</h2>
            <p>I'm currently learning web development because I want to create beautiful, functional websites.</p>
            
            <h3>Technologies I Want to Learn</h3>
            <ol>
                <li>HTML</li>
                <li>CSS</li>
                <li>JavaScript</li>
                <li>Bootstrap</li>
            </ol>
        </section>

        <section>
            <h2>Useful Resources</h2>
            <p>Here are some resources I find helpful:</p>
            <ul>
                <li><a href="https://developer.mozilla.org" target="_blank">MDN Web Docs</a> - Comprehensive web development reference</li>
                <li><a href="https://www.freecodecamp.org" target="_blank">freeCodeCamp</a> - Free coding bootcamp</li>
                <li><a href="https://www.w3schools.com" target="_blank">W3Schools</a> - Web development tutorials</li>
            </ul>
        </section>

        <section>
            <h2>Get in Touch</h2>
            <p>You can find me on:</p>
            <ul>
                <li><a href="https://github.com/yourusername" target="_blank">GitHub</a></li>
                <li><a href="https://linkedin.com/in/yourusername" target="_blank">LinkedIn</a></li>
                <li><a href="mailto:your.email@example.com">Email</a></li>
            </ul>
        </section>
    </main>

    <footer>
        <p>&copy; 2024 John Doe. All rights reserved.</p>
    </footer>
</body>
</html>
```

---

## Grading Rubric

### HTML Structure (30 points)
- **Perfect Structure (30 points):** All required elements present and properly nested
- **Good Structure (25 points):** Most elements present with minor issues
- **Basic Structure (20 points):** Basic structure with some missing elements
- **Poor Structure (10 points):** Structure present but with significant issues
- **No Structure (0 points):** No proper HTML structure

### Content Quality (25 points)
- **Excellent Content (25 points):** All required content present, well-written, and engaging
- **Good Content (20 points):** Most content present and well-written
- **Basic Content (15 points):** Basic content present with some issues
- **Poor Content (10 points):** Content present but poorly written
- **No Content (0 points):** No meaningful content

### HTML Elements Usage (20 points)
- **Excellent Usage (20 points):** All required elements used correctly with bonus elements
- **Good Usage (16 points):** All required elements used correctly
- **Basic Usage (12 points):** Most required elements used correctly
- **Poor Usage (8 points):** Some elements used correctly
- **No Usage (0 points):** No proper element usage

### Links and Images (15 points)
- **Perfect Links/Images (15 points):** All links work, images display, proper alt text
- **Good Links/Images (12 points):** Most links work, images display
- **Basic Links/Images (9 points):** Some links work, basic image usage
- **Poor Links/Images (6 points):** Few links work, poor image usage
- **No Links/Images (0 points):** No working links or images

### Code Quality (10 points)
- **Excellent Code (10 points):** Clean, well-formatted, properly commented
- **Good Code (8 points):** Clean and well-formatted
- **Basic Code (6 points):** Basic formatting with some issues
- **Poor Code (4 points):** Poor formatting and structure
- **No Code Quality (0 points):** No attention to code quality

### Bonus Points
- **Semantic HTML:** Use of semantic elements (+5 points)
- **Accessibility:** Proper alt text, heading hierarchy (+5 points)
- **Creativity:** Original design and content (+5 points)
- **Extra Features:** Additional HTML elements or features (+5 points)

---

## Submission Requirements

### File Organization
Submit your project in a folder named `project-1-personal-introduction-[your-name]` containing:

```
project-1-personal-introduction-[your-name]/
├── index.html
├── images/
│   └── profile.jpg (or your image file)
├── css/
│   └── styles.css (empty file for future use)
├── js/
│   └── script.js (empty file for future use)
├── README.md
└── screenshots/
    ├── browser-view.png
    ├── page-source.png
    └── validation-results.png
```

### README.md File
Create a README.md file with:

1. **Project Information:**
   - Project name and description
   - Your name and date
   - Technologies used

2. **Project Summary:**
   - Brief description of what you created
   - Key features and content
   - What you learned

3. **File Structure:**
   - Description of each file and folder
   - Purpose of each component

4. **How to View:**
   - Instructions for opening the webpage
   - Browser requirements
   - Any special setup needed

5. **Future Improvements:**
   - What you'd like to add next
   - How you plan to enhance the page
   - Learning goals for the next module

### Screenshots
Include screenshots of:
- Your webpage in a browser
- The page source (right-click → View Source)
- HTML validation results (from W3C validator)

---

## Helpful Resources

### HTML Reference
- [HTML5 Element Reference - MDN](https://developer.mozilla.org/en-US/docs/Web/HTML/Element)
- [HTML Tutorial - W3Schools](https://www.w3schools.com/html/)
- [HTML Validation - W3C](https://validator.w3.org/)

### Content Ideas
- [Personal Branding Tips](https://www.forbes.com/sites/ashleystahl/2018/01/15/5-personal-branding-tips-for-your-career/)
- [Web Development Learning Path](https://developer.mozilla.org/en-US/docs/Learn)
- [Coding Communities](https://www.freecodecamp.org/news/best-coding-communities-to-join-in-2020/)

### Image Resources
- [Unsplash](https://unsplash.com/) - Free stock photos
- [Pexels](https://www.pexels.com/) - Free stock photos
- [Placeholder.com](https://placeholder.com/) - Placeholder images

---

## Common Issues and Solutions

### HTML Validation Errors
- **Problem:** W3C validator shows errors
- **Solution:** Check for unclosed tags, missing quotes, improper nesting

### Images Not Displaying
- **Problem:** Images don't show on the webpage
- **Solution:** Check file path, ensure image is in correct folder, verify file extension

### Links Not Working
- **Problem:** Links don't open or go to wrong places
- **Solution:** Check URL spelling, ensure proper href attribute, test links

### Page Looks Broken
- **Problem:** Webpage doesn't display correctly
- **Solution:** Check HTML structure, validate code, test in different browsers

---

## Getting Help

If you encounter issues:

1. **Check the troubleshooting section** above
2. **Use the W3C HTML validator** to find errors
3. **Ask in the course forum** with specific questions
4. **Attend office hours** for one-on-one help
5. **Ask classmates** for peer support

---

## Submission Instructions

1. **Complete all requirements** listed above
2. **Test your webpage** in multiple browsers
3. **Validate your HTML** using W3C validator
4. **Take required screenshots**
5. **Write your README.md file**
6. **Zip your project folder**
7. **Submit through the course platform**

**Remember: This is your first project, so focus on learning and having fun! Don't worry about perfection - the goal is to understand HTML and create something you're proud of.**
