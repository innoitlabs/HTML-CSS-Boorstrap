# Exercise 2: Creating Your First HTML File

## Objective
Create your first HTML webpage from scratch and learn the basic structure of HTML documents.

## Duration
45-60 minutes

## Prerequisites
- Completed Exercise 1 (Browser Exploration)
- A text editor (VS Code recommended, but any text editor will work)
- A web browser

---

## Part 1: Setting Up Your Workspace (10 minutes)

### Step 1: Create a Project Folder
1. Create a new folder on your computer called `my-first-website`
2. This will be where you store all your web development files
3. Make sure you remember where you saved it!

### Step 2: Open Your Text Editor
1. Open VS Code (or your preferred text editor)
2. Go to `File > Open Folder` and select your `my-first-website` folder
3. You should see the folder name in the left sidebar

### Step 3: Create Your First HTML File
1. In VS Code, right-click in the empty space of the left sidebar
2. Select "New File"
3. Name the file `index.html`
4. Make sure it has the `.html` extension!

---

## Part 2: Writing Your First HTML Document (20 minutes)

### Step 1: Start with the Basic Structure
Type this code into your `index.html` file:

```html
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>My First Website</title>
</head>
<body>
    <h1>Welcome to My First Website!</h1>
    <p>This is my very first HTML page. I'm learning web development!</p>
</body>
</html>
```

### Step 2: Understanding the Structure
Let's break down what each part does:

- `<!DOCTYPE html>` - Tells the browser this is an HTML5 document
- `<html lang="en">` - The root element, with language set to English
- `<head>` - Contains metadata about the page (not visible to users)
- `<meta charset="UTF-8">` - Sets the character encoding
- `<meta name="viewport"...>` - Makes the page mobile-friendly
- `<title>` - The title that appears in the browser tab
- `<body>` - Contains all the visible content
- `<h1>` - A main heading (largest)
- `<p>` - A paragraph of text

### Step 3: Save Your File
1. Press `Ctrl+S` (Windows/Linux) or `Cmd+S` (Mac) to save
2. Make sure the file is saved as `index.html`

---

## Part 3: Viewing Your Website (5 minutes)

### Step 1: Open in Browser
1. Navigate to your `my-first-website` folder
2. Double-click on `index.html`
3. Your default browser should open and show your webpage!

### Step 2: Check the Browser Tab
1. Look at the browser tab - it should show "My First Website"
2. This comes from the `<title>` tag in your HTML

### Step 3: View Page Source
1. Right-click on your webpage
2. Select "View Page Source" or "View Source"
3. You should see the HTML code you wrote

---

## Part 4: Adding More Content (15 minutes)

### Step 1: Add More Headings
Add these lines after your first paragraph:

```html
<h2>About Me</h2>
<p>I'm learning web development and this is my first webpage!</p>

<h2>My Interests</h2>
<p>I'm interested in learning more about:</p>
```

### Step 2: Create a List
Add a list of your interests:

```html
<ul>
    <li>HTML</li>
    <li>CSS</li>
    <li>JavaScript</li>
    <li>Web design</li>
</ul>
```

### Step 3: Add a Link
Add a link to a website you like:

```html
<h2>Useful Resources</h2>
<p>Check out this great resource: <a href="https://developer.mozilla.org">MDN Web Docs</a></p>
```

### Step 4: Add an Image (Optional)
If you have an image file, you can add it:

```html
<h2>My Photo</h2>
<img src="your-image.jpg" alt="A photo of me" width="200">
```

**Note:** Make sure to put the image file in the same folder as your HTML file.

---

## Part 5: Testing and Validation (10 minutes)

### Step 1: Refresh Your Browser
1. Go back to your browser
2. Press `F5` or `Ctrl+R` to refresh the page
3. You should see all your new content!

### Step 2: Test Your Link
1. Click on the "MDN Web Docs" link
2. It should open in a new tab or the same tab
3. Go back to your webpage

### Step 3: Validate Your HTML
1. Go to [https://validator.w3.org/](https://validator.w3.org/)
2. Click "Validate by Direct Input"
3. Copy and paste your HTML code
4. Click "Check"
5. You should see "Document checking completed. No errors or warnings to show."

---

## Part 6: Experimentation (10 minutes)

### Step 1: Try Different HTML Elements
Experiment with these HTML elements:

```html
<h3>This is a smaller heading</h3>
<h4>This is an even smaller heading</h4>
<h5>This is a very small heading</h5>
<h6>This is the smallest heading</h6>

<p>This paragraph has <strong>bold text</strong> and <em>italic text</em>.</p>

<ol>
    <li>First item</li>
    <li>Second item</li>
    <li>Third item</li>
</ol>
```

### Step 2: Add Comments
Add comments to your HTML (these won't show on the webpage):

```html
<!-- This is a comment that won't appear on the webpage -->
<h2>About Me</h2>
<!-- Comments are useful for explaining your code -->
```

### Step 3: Try Different Attributes
Experiment with different attributes:

```html
<a href="https://www.google.com" target="_blank">Google (opens in new tab)</a>
<img src="your-image.jpg" alt="Description of image" width="300" height="200">
```

---

## Your Complete HTML File

Here's what your final `index.html` file should look like:

```html
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>My First Website</title>
</head>
<body>
    <h1>Welcome to My First Website!</h1>
    <p>This is my very first HTML page. I'm learning web development!</p>
    
    <h2>About Me</h2>
    <p>I'm learning web development and this is my first webpage!</p>
    
    <h2>My Interests</h2>
    <p>I'm interested in learning more about:</p>
    <ul>
        <li>HTML</li>
        <li>CSS</li>
        <li>JavaScript</li>
        <li>Web design</li>
    </ul>
    
    <h2>Useful Resources</h2>
    <p>Check out this great resource: <a href="https://developer.mozilla.org">MDN Web Docs</a></p>
    
    <!-- This is a comment -->
    <h3>This is a smaller heading</h3>
    <p>This paragraph has <strong>bold text</strong> and <em>italic text</em>.</p>
    
    <h3>My Favorite Websites</h3>
    <ol>
        <li><a href="https://www.google.com" target="_blank">Google</a></li>
        <li><a href="https://www.github.com" target="_blank">GitHub</a></li>
        <li><a href="https://www.stackoverflow.com" target="_blank">Stack Overflow</a></li>
    </ol>
</body>
</html>
```

---

## Reflection Questions

After completing this exercise, answer these questions:

1. **What was the most challenging part of creating your first HTML file?**
   - Write 2-3 sentences about what you found difficult.

2. **What HTML elements did you use in your webpage?**
   - List all the different HTML tags you included.

3. **How do you think HTML is different from regular text?**
   - Explain what makes HTML special compared to a Word document.

4. **What would you like to learn next about web development?**
   - Write about what interests you most for the next lesson.

---

## Troubleshooting

### Common Issues:

**File won't open in browser:**
- Make sure the file is saved as `.html` (not `.txt`)
- Check that the file is in the right location
- Try right-clicking the file and selecting "Open with" your browser

**Changes don't appear:**
- Make sure you saved the file after making changes
- Refresh the browser page (F5 or Ctrl+R)
- Check for typos in your HTML

**HTML validation errors:**
- Make sure all tags are properly closed
- Check for missing quotes around attribute values
- Ensure proper nesting of elements

**Images don't show:**
- Make sure the image file is in the same folder as your HTML file
- Check the filename spelling (case-sensitive!)
- Use the correct file extension (.jpg, .png, .gif)

---

## Extension Activities

If you finish early, try these additional activities:

1. **Create Multiple Pages:**
   - Create a second HTML file called `about.html`
   - Add links between your pages
   - Practice navigation between pages

2. **Experiment with More HTML Elements:**
   - Try `<table>`, `<form>`, `<div>`, `<span>`
   - Look up new HTML elements online
   - Add them to your webpage

3. **Style Your Page:**
   - Try adding some basic styling using the `style` attribute
   - Example: `<h1 style="color: blue;">Welcome!</h1>`
   - Experiment with different colors and sizes

---

## Next Steps

After completing this exercise, you should be able to:
- ✅ Create a basic HTML document structure
- ✅ Use common HTML elements (headings, paragraphs, lists, links)
- ✅ Save and open HTML files in a browser
- ✅ Validate HTML code
- ✅ Add comments to HTML code
- ✅ Understand the difference between HTML and regular text

**Ready for the next exercise?** Move on to Exercise 3: VS Code Setup and Extensions!
