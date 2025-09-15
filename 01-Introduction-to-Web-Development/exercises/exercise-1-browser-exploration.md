# Exercise 1: Browser Exploration and Developer Tools

## Objective
Learn to use browser developer tools to inspect and understand how websites are built.

## Duration
30-45 minutes

## Prerequisites
- A modern web browser (Chrome, Firefox, Safari, or Edge)
- Basic computer skills

---

## Part 1: Opening Developer Tools (10 minutes)

### Step 1: Open Developer Tools
Choose one of these methods:
- **Method 1:** Press `F12` on your keyboard
- **Method 2:** Press `Ctrl+Shift+I` (Windows/Linux) or `Cmd+Option+I` (Mac)
- **Method 3:** Right-click on any webpage and select "Inspect" or "Inspect Element"

### Step 2: Explore the Interface
Look at the different tabs at the top of the developer tools panel:
- **Elements** (or Inspector)
- **Console**
- **Sources** (or Debugger)
- **Network**
- **Performance**
- **Application** (or Storage)

### Step 3: Practice Opening and Closing
- Open developer tools
- Close them (click the X or press F12 again)
- Open them again
- Try resizing the developer tools panel

---

## Part 2: Elements Panel Exploration (15 minutes)

### Step 1: Inspect a Simple Website
1. Go to [http://example.com](http://example.com)
2. Open developer tools
3. Click on the **Elements** tab
4. Look at the HTML structure in the left panel

### Step 2: Hover and Highlight
1. In the Elements panel, hover over different HTML elements
2. Notice how the corresponding parts of the webpage are highlighted
3. Try hovering over:
   - `<html>`
   - `<head>`
   - `<body>`
   - `<h1>`
   - `<p>`

### Step 3: Expand and Collapse
1. Look for small arrows (▶) next to HTML elements
2. Click the arrows to expand and collapse elements
3. Practice expanding the `<head>` section
4. Practice expanding the `<body>` section

### Step 4: Right-Click Inspection
1. Right-click on the heading "Example Domain"
2. Select "Inspect" or "Inspect Element"
3. Notice how the developer tools automatically highlight that element

---

## Part 3: Real-Time Editing (10 minutes)

### Step 1: Edit Text Content
1. In the Elements panel, find the `<h1>` element
2. Double-click on the text "Example Domain"
3. Change it to "My First Website"
4. Press Enter to confirm the change
5. Notice how the webpage updates immediately!

### Step 2: Edit HTML Structure
1. Find a `<p>` element in the Elements panel
2. Right-click on it and select "Edit as HTML"
3. Try adding some new text or changing the content
4. Press `Ctrl+Enter` (or `Cmd+Enter` on Mac) to save

### Step 3: Add New Elements
1. Right-click on the `<body>` element
2. Select "Edit as HTML"
3. Add a new line: `<h2>This is a new heading!</h2>`
4. Save the changes and see the result

---

## Part 4: CSS Styling (10 minutes)

### Step 1: View CSS Styles
1. In the Elements panel, click on the `<h1>` element
2. Look at the right panel - this shows the CSS styles
3. You should see styles like:
   - `font-family`
   - `font-size`
   - `color`
   - `margin`

### Step 2: Modify CSS Properties
1. In the CSS panel, find the `color` property
2. Click on the color value (might be something like `#000000`)
3. Change it to `red` or `blue`
4. Press Enter and see the text color change!

### Step 3: Add New CSS Properties
1. In the CSS panel, look for a section that says "element.style"
2. Click in that area
3. Add a new property: `background-color: yellow;`
4. Press Enter and see the background change

---

## Part 5: Console Panel (5 minutes)

### Step 1: Open Console
1. Click on the **Console** tab in developer tools
2. You should see a prompt that looks like `>`

### Step 2: Run Simple Commands
Try typing these commands and pressing Enter:
```javascript
console.log("Hello, World!")
2 + 2
document.title
window.location.href
```

### Step 3: View Console Messages
1. Refresh the webpage
2. Look for any messages in the console
3. These might be errors, warnings, or information messages

---

## Part 6: Network Panel (5 minutes)

### Step 1: Open Network Panel
1. Click on the **Network** tab
2. Refresh the webpage
3. You should see a list of files being loaded

### Step 2: Analyze Network Requests
1. Look at the different types of files:
   - HTML documents
   - CSS files
   - Images
   - JavaScript files
2. Notice the loading times and file sizes

---

## Reflection Questions

After completing this exercise, answer these questions:

1. **What did you find most interesting about the developer tools?**
   - Write 2-3 sentences about what surprised you.

2. **What is the difference between the Elements panel and the Console panel?**
   - Explain when you would use each one.

3. **How do you think developer tools help web developers?**
   - List 3 ways developers might use these tools.

4. **What questions do you have about what you observed?**
   - Write down any questions for further discussion.

---

## Troubleshooting

### Common Issues:

**Developer tools won't open:**
- Try a different keyboard shortcut
- Make sure you're clicking on the webpage first
- Try refreshing the page and trying again

**Can't see the Elements panel:**
- Make sure you clicked on the "Elements" tab
- Try resizing the developer tools window
- Check if the panel is collapsed (look for a small arrow)

**Changes don't appear:**
- Make sure you pressed Enter after making changes
- Try refreshing the page to see the original version
- Check if you're in the right element

**Console commands don't work:**
- Make sure you're in the Console tab
- Check for typos in your commands
- Some commands might not work on all websites

---

## Extension Activities

If you finish early, try these additional activities:

1. **Explore a Complex Website:**
   - Go to a website you use regularly (like Google, Facebook, or your school's website)
   - Use developer tools to explore its structure
   - Try to identify different sections of the page

2. **Compare Different Websites:**
   - Open developer tools on 3 different websites
   - Compare their HTML structure
   - Notice similarities and differences

3. **Experiment with Styling:**
   - Try changing colors, fonts, and sizes on different websites
   - See how different CSS properties affect the appearance
   - Don't worry about breaking anything - just refresh to restore the original

---

## Next Steps

After completing this exercise, you should be able to:
- ✅ Open and navigate browser developer tools
- ✅ Inspect HTML elements on web pages
- ✅ Make simple real-time edits to web pages
- ✅ View and modify CSS styles
- ✅ Use the Console panel for basic commands
- ✅ Understand how websites load resources

**Ready for the next exercise?** Move on to Exercise 2: Creating Your First HTML File!
