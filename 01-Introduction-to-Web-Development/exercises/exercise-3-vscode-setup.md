# Exercise 3: VS Code Setup and Essential Extensions

## Objective
Set up Visual Studio Code as your development environment and install essential extensions for web development.

## Duration
30-45 minutes

## Prerequisites
- A computer with internet access
- Administrator privileges (for installing software)
- Basic computer skills

---

## Part 1: Installing VS Code (10 minutes)

### Step 1: Download VS Code
1. Go to [https://code.visualstudio.com/](https://code.visualstudio.com/)
2. Click the "Download for [Your Operating System]" button
3. The download should start automatically

### Step 2: Install VS Code
1. **Windows:**
   - Run the downloaded `.exe` file
   - Follow the installation wizard
   - Accept the license agreement
   - Choose installation location (default is fine)
   - Select additional tasks (check "Add to PATH" if available)

2. **Mac:**
   - Open the downloaded `.dmg` file
   - Drag VS Code to your Applications folder
   - Launch VS Code from Applications

3. **Linux:**
   - Extract the downloaded `.tar.gz` file
   - Run the installation script
   - Or use your package manager: `sudo apt install code` (Ubuntu/Debian)

### Step 3: Launch VS Code
1. Open VS Code
2. You should see the welcome screen
3. Take a moment to explore the interface

---

## Part 2: VS Code Interface Overview (10 minutes)

### Step 1: Explore the Main Areas
VS Code has several main areas:

1. **Activity Bar** (left side) - Icons for different panels
2. **Side Bar** - File explorer, search, source control, etc.
3. **Editor** - Main area where you write code
4. **Panel** (bottom) - Terminal, problems, output, etc.
5. **Status Bar** (bottom) - Shows file info, errors, etc.

### Step 2: Open a Folder
1. Click `File > Open Folder`
2. Navigate to your `my-first-website` folder (from Exercise 2)
3. Click "Select Folder"
4. You should see your `index.html` file in the sidebar

### Step 3: Open Your HTML File
1. Click on `index.html` in the sidebar
2. The file should open in the editor
3. You should see your HTML code

---

## Part 3: Installing Essential Extensions (15 minutes)

### Step 1: Open Extensions Panel
1. Click the Extensions icon in the Activity Bar (looks like four squares)
2. Or press `Ctrl+Shift+X` (Windows/Linux) or `Cmd+Shift+X` (Mac)

### Step 2: Install Live Server
1. In the search box, type "Live Server"
2. Find "Live Server" by Ritwick Dey
3. Click "Install"
4. Wait for installation to complete

**What Live Server does:** Automatically refreshes your browser when you save changes to your HTML/CSS files.

### Step 3: Install Prettier
1. Search for "Prettier - Code formatter"
2. Find the extension by Prettier
3. Click "Install"

**What Prettier does:** Automatically formats your code to make it look clean and consistent.

### Step 4: Install HTML CSS Support
1. Search for "HTML CSS Support"
2. Find the extension by ecmel
3. Click "Install"

**What HTML CSS Support does:** Provides IntelliSense for CSS class and ID names in HTML files.

### Step 5: Install Auto Rename Tag
1. Search for "Auto Rename Tag"
2. Find the extension by Jun Han
3. Click "Install"

**What Auto Rename Tag does:** Automatically renames paired HTML tags when you change one.

### Step 6: Install Bracket Pair Colorizer (Optional)
1. Search for "Bracket Pair Colorizer 2"
2. Find the extension by CoenraadS
3. Click "Install"

**What Bracket Pair Colorizer does:** Colors matching brackets to make code easier to read.

---

## Part 4: Configuring VS Code Settings (10 minutes)

### Step 1: Open Settings
1. Click `File > Preferences > Settings` (Windows/Linux)
2. Or `Code > Preferences > Settings` (Mac)
3. Or press `Ctrl+,` (Windows/Linux) or `Cmd+,` (Mac)

### Step 2: Configure Format on Save
1. In the search box, type "format on save"
2. Check the box for "Editor: Format On Save"
3. This will automatically format your code when you save

### Step 3: Configure Tab Size
1. Search for "tab size"
2. Set "Editor: Tab Size" to 2 (recommended for web development)
3. Check "Editor: Insert Spaces" to use spaces instead of tabs

### Step 4: Configure Word Wrap
1. Search for "word wrap"
2. Set "Editor: Word Wrap" to "on"
3. This prevents long lines from going off the screen

### Step 5: Configure File Associations
1. Search for "files associations"
2. Click "Add Item"
3. Key: `*.html`, Value: `html`
4. This ensures HTML files are properly recognized

---

## Part 5: Testing Your Setup (10 minutes)

### Step 1: Test Live Server
1. Right-click on your `index.html` file in the sidebar
2. Select "Open with Live Server"
3. Your browser should open automatically
4. Make a small change to your HTML file (add a new paragraph)
5. Save the file (`Ctrl+S` or `Cmd+S`)
6. The browser should automatically refresh and show your changes!

### Step 2: Test Prettier
1. In your HTML file, make the formatting messy (remove indentation, add extra spaces)
2. Press `Ctrl+Shift+P` (Windows/Linux) or `Cmd+Shift+P` (Mac)
3. Type "Format Document" and press Enter
4. Your code should be automatically formatted nicely!

### Step 3: Test Auto Rename Tag
1. Find an HTML tag like `<h1>` in your file
2. Change it to `<h2>`
3. Notice how the closing tag automatically changes to `</h2>`

### Step 4: Test HTML CSS Support
1. Add a `<style>` section to your HTML file:
```html
<style>
.my-class {
    color: red;
}
</style>
```
2. In your HTML, start typing `class="my-"`
3. You should see IntelliSense suggesting "my-class"

---

## Part 6: Creating a Workspace (5 minutes)

### Step 1: Save Workspace
1. Click `File > Save Workspace As`
2. Name it "Web Development Workspace"
3. Save it in your `my-first-website` folder

### Step 2: Configure Workspace Settings
1. Create a `.vscode` folder in your project directory
2. Create a `settings.json` file inside `.vscode` folder
3. Add this content:

```json
{
    "editor.tabSize": 2,
    "editor.insertSpaces": true,
    "editor.formatOnSave": true,
    "files.associations": {
        "*.html": "html"
    },
    "emmet.includeLanguages": {
        "html": "html"
    }
}
```

### Step 3: Test Workspace
1. Close VS Code
2. Reopen it
3. Open your workspace file
4. Your settings should be preserved

---

## Your VS Code Setup Checklist

After completing this exercise, you should have:

- ✅ VS Code installed and running
- ✅ Live Server extension installed and working
- ✅ Prettier extension installed and configured
- ✅ HTML CSS Support extension installed
- ✅ Auto Rename Tag extension installed
- ✅ Bracket Pair Colorizer extension installed (optional)
- ✅ Format on save enabled
- ✅ Tab size set to 2 spaces
- ✅ Word wrap enabled
- ✅ Workspace saved and configured

---

## Reflection Questions

After completing this exercise, answer these questions:

1. **Which VS Code extension do you think will be most helpful?**
   - Explain why you chose that extension.

2. **What was the most challenging part of setting up VS Code?**
   - Write about any difficulties you encountered.

3. **How do you think VS Code will help you learn web development?**
   - List 3 ways VS Code makes coding easier.

4. **What other extensions would you like to explore?**
   - Research and list 2-3 other extensions that might be useful.

---

## Troubleshooting

### Common Issues:

**VS Code won't install:**
- Make sure you have administrator privileges
- Check if your antivirus is blocking the installation
- Try downloading from the official website again

**Extensions won't install:**
- Check your internet connection
- Try restarting VS Code
- Make sure you're signed in to VS Code (if required)

**Live Server won't work:**
- Make sure you right-clicked on an HTML file
- Check if your browser is blocking pop-ups
- Try opening the URL manually in your browser

**Prettier won't format:**
- Make sure the file is saved
- Check if Prettier is set as the default formatter
- Try using the Command Palette to format manually

**Settings won't save:**
- Make sure you have write permissions to the settings file
- Try restarting VS Code
- Check if the settings file is corrupted

---

## Extension Activities

If you finish early, try these additional activities:

1. **Explore More Extensions:**
   - Search for "Git" extensions
   - Look for "JavaScript" extensions
   - Find "CSS" extensions
   - Install and test one new extension

2. **Customize Your Theme:**
   - Go to Extensions and search for "theme"
   - Install a theme you like
   - Change your color scheme

3. **Set Up Keyboard Shortcuts:**
   - Go to `File > Preferences > Keyboard Shortcuts`
   - Customize shortcuts for common actions
   - Practice using keyboard shortcuts

4. **Explore VS Code Features:**
   - Try the integrated terminal (`Ctrl+`` `)
   - Use the search and replace feature (`Ctrl+H`)
   - Explore the Command Palette (`Ctrl+Shift+P`)

---

## Next Steps

After completing this exercise, you should be able to:
- ✅ Install and configure VS Code
- ✅ Install and use essential web development extensions
- ✅ Set up a proper development workspace
- ✅ Use Live Server for automatic browser refresh
- ✅ Format code with Prettier
- ✅ Use IntelliSense and auto-completion features
- ✅ Configure VS Code settings for web development

**Ready for the next exercise?** Move on to Exercise 4: File Organization and Best Practices!
