# VS Code Setup Guide for Web Development

## Table of Contents
1. [Installation](#installation)
2. [Essential Extensions](#essential-extensions)
3. [Configuration](#configuration)
4. [Workspace Setup](#workspace-setup)
5. [Keyboard Shortcuts](#keyboard-shortcuts)
6. [Troubleshooting](#troubleshooting)

---

## Installation

### Download VS Code
1. Go to [https://code.visualstudio.com/](https://code.visualstudio.com/)
2. Click "Download for [Your Operating System]"
3. The download should start automatically

### Install VS Code

#### Windows
1. Run the downloaded `.exe` file
2. Follow the installation wizard
3. Accept the license agreement
4. Choose installation location (default is fine)
5. Select additional tasks:
   - ✅ Add to PATH
   - ✅ Add "Open with Code" action to Windows Explorer
   - ✅ Add "Open with Code" action to Windows Explorer context menu
   - ✅ Register Code as an editor for supported file types
   - ✅ Add to PATH (available after restart)

#### macOS
1. Open the downloaded `.dmg` file
2. Drag VS Code to your Applications folder
3. Launch VS Code from Applications
4. (Optional) Add to Dock for easy access

#### Linux
1. Extract the downloaded `.tar.gz` file
2. Run the installation script
3. Or use your package manager:
   ```bash
   # Ubuntu/Debian
   sudo apt install code
   
   # Fedora/RHEL
   sudo dnf install code
   
   # Arch Linux
   sudo pacman -S code
   ```

### Verify Installation
1. Open VS Code
2. You should see the welcome screen
3. Check the version: Help > About

---

## Essential Extensions

### Core Web Development Extensions

#### 1. Live Server
- **Purpose:** Automatically refreshes browser when you save files
- **Installation:** Search "Live Server" by Ritwick Dey
- **Usage:** Right-click HTML file → "Open with Live Server"

#### 2. Prettier - Code formatter
- **Purpose:** Automatically formats your code
- **Installation:** Search "Prettier - Code formatter" by Prettier
- **Usage:** Formats code on save (when configured)

#### 3. HTML CSS Support
- **Purpose:** IntelliSense for CSS class and ID names in HTML
- **Installation:** Search "HTML CSS Support" by ecmel
- **Usage:** Automatic suggestions when typing class names

#### 4. Auto Rename Tag
- **Purpose:** Automatically renames paired HTML tags
- **Installation:** Search "Auto Rename Tag" by Jun Han
- **Usage:** Change opening tag, closing tag updates automatically

#### 5. Bracket Pair Colorizer 2
- **Purpose:** Colors matching brackets for easier reading
- **Installation:** Search "Bracket Pair Colorizer 2" by CoenraadS
- **Usage:** Automatic bracket coloring

### Additional Useful Extensions

#### 6. GitLens
- **Purpose:** Enhanced Git capabilities
- **Installation:** Search "GitLens" by Eric Amodio
- **Features:** Blame annotations, commit history, file history

#### 7. Path Intellisense
- **Purpose:** Autocompletes filenames
- **Installation:** Search "Path Intellisense" by Christian Kohler
- **Usage:** Type file paths and get suggestions

#### 8. Emmet
- **Purpose:** HTML and CSS shortcuts
- **Installation:** Built into VS Code
- **Usage:** Type shortcuts like `div.container>h1+p` and press Tab

#### 9. Color Highlight
- **Purpose:** Highlights color codes in CSS
- **Installation:** Search "Color Highlight" by Sergii Naumov
- **Usage:** Shows color previews next to color codes

#### 10. Indent Rainbow
- **Purpose:** Colors indentation levels
- **Installation:** Search "Indent Rainbow" by oderwat
- **Usage:** Makes indentation levels more visible

---

## Configuration

### Basic Settings

#### Open Settings
- **Windows/Linux:** `Ctrl + ,`
- **macOS:** `Cmd + ,`
- Or: File > Preferences > Settings

#### Essential Settings

```json
{
  "editor.tabSize": 2,
  "editor.insertSpaces": true,
  "editor.formatOnSave": true,
  "editor.wordWrap": "on",
  "editor.minimap.enabled": true,
  "editor.lineNumbers": "on",
  "editor.rulers": [80, 120],
  "files.autoSave": "afterDelay",
  "files.autoSaveDelay": 1000,
  "emmet.includeLanguages": {
    "html": "html"
  },
  "html.format.indentInnerHtml": true,
  "css.validate": true,
  "html.validate.scripts": true,
  "html.validate.styles": true
}
```

### File Associations

Add these file associations to ensure proper syntax highlighting:

```json
{
  "files.associations": {
    "*.html": "html",
    "*.css": "css",
    "*.js": "javascript",
    "*.json": "json",
    "*.md": "markdown"
  }
}
```

### Theme and Appearance

#### Popular Themes
- **Dark Theme:** Dark+ (default dark)
- **Light Theme:** Light+ (default light)
- **Popular Alternatives:**
  - One Dark Pro
  - Material Theme
  - Dracula
  - Monokai

#### Font Settings
```json
{
  "editor.fontFamily": "Consolas, 'Courier New', monospace",
  "editor.fontSize": 14,
  "editor.lineHeight": 1.5,
  "editor.fontWeight": "normal"
}
```

---

## Workspace Setup

### Create a Workspace

1. **Open a folder:**
   - File > Open Folder
   - Select your project folder

2. **Save workspace:**
   - File > Save Workspace As
   - Name it "Web Development Workspace"
   - Save in your project folder

### Workspace Settings

Create a `.vscode` folder in your project with these files:

#### settings.json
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

#### launch.json (for debugging)
```json
{
  "version": "0.2.0",
  "configurations": [
    {
      "name": "Launch Chrome",
      "type": "chrome",
      "request": "launch",
      "url": "http://localhost:5500",
      "webRoot": "${workspaceFolder}"
    }
  ]
}
```

#### tasks.json (for automation)
```json
{
  "version": "2.0.0",
  "tasks": [
    {
      "label": "Start Live Server",
      "type": "shell",
      "command": "code --new-window",
      "group": "build"
    }
  ]
}
```

---

## Keyboard Shortcuts

### Essential Shortcuts

#### File Operations
- **New File:** `Ctrl + N` (Windows/Linux) or `Cmd + N` (Mac)
- **Open File:** `Ctrl + O` (Windows/Linux) or `Cmd + O` (Mac)
- **Save File:** `Ctrl + S` (Windows/Linux) or `Cmd + S` (Mac)
- **Save All:** `Ctrl + K, S` (Windows/Linux) or `Cmd + K, S` (Mac)
- **Close File:** `Ctrl + W` (Windows/Linux) or `Cmd + W` (Mac)

#### Editing
- **Copy:** `Ctrl + C` (Windows/Linux) or `Cmd + C` (Mac)
- **Paste:** `Ctrl + V` (Windows/Linux) or `Cmd + V` (Mac)
- **Cut:** `Ctrl + X` (Windows/Linux) or `Cmd + X` (Mac)
- **Undo:** `Ctrl + Z` (Windows/Linux) or `Cmd + Z` (Mac)
- **Redo:** `Ctrl + Y` (Windows/Linux) or `Cmd + Y` (Mac)

#### Navigation
- **Go to Line:** `Ctrl + G` (Windows/Linux) or `Cmd + G` (Mac)
- **Find:** `Ctrl + F` (Windows/Linux) or `Cmd + F` (Mac)
- **Replace:** `Ctrl + H` (Windows/Linux) or `Cmd + H` (Mac)
- **Go to Symbol:** `Ctrl + Shift + O` (Windows/Linux) or `Cmd + Shift + O` (Mac)

#### Panels
- **Toggle Sidebar:** `Ctrl + B` (Windows/Linux) or `Cmd + B` (Mac)
- **Toggle Terminal:** `Ctrl + `` ` (Windows/Linux) or `Cmd + `` ` (Mac)
- **Toggle Problems:** `Ctrl + Shift + M` (Windows/Linux) or `Cmd + Shift + M` (Mac)
- **Toggle Output:** `Ctrl + Shift + U` (Windows/Linux) or `Cmd + Shift + U` (Mac)

#### Command Palette
- **Open Command Palette:** `Ctrl + Shift + P` (Windows/Linux) or `Cmd + Shift + P` (Mac)
- **Quick Open:** `Ctrl + P` (Windows/Linux) or `Cmd + P` (Mac)

### Web Development Specific

#### HTML/CSS
- **Format Document:** `Shift + Alt + F` (Windows/Linux) or `Shift + Option + F` (Mac)
- **Emmet Expand:** `Tab` (after typing Emmet abbreviation)
- **Go to Matching Bracket:** `Ctrl + Shift + \` (Windows/Linux) or `Cmd + Shift + \` (Mac)

#### Extensions
- **Live Server:** Right-click HTML file → "Open with Live Server"
- **Prettier:** `Shift + Alt + F` (Windows/Linux) or `Shift + Option + F` (Mac)

---

## Troubleshooting

### Common Issues

#### VS Code Won't Start
- **Problem:** VS Code doesn't launch
- **Solutions:**
  - Restart your computer
  - Check if antivirus is blocking VS Code
  - Try running as administrator (Windows)
  - Reinstall VS Code

#### Extensions Won't Install
- **Problem:** Extensions fail to install
- **Solutions:**
  - Check internet connection
  - Restart VS Code
  - Clear extension cache
  - Try installing one extension at a time

#### Live Server Won't Work
- **Problem:** Live Server doesn't start or refresh
- **Solutions:**
  - Make sure you right-clicked on an HTML file
  - Check if port 5500 is available
  - Try a different port
  - Restart VS Code

#### Prettier Won't Format
- **Problem:** Code doesn't format automatically
- **Solutions:**
  - Check if Prettier is set as default formatter
  - Enable "Format on Save" in settings
  - Try manual formatting with `Shift + Alt + F`
  - Check for syntax errors in your code

#### IntelliSense Not Working
- **Problem:** No code suggestions or autocomplete
- **Solutions:**
  - Check if the file has the correct extension
  - Restart VS Code
  - Check if the language mode is correct
  - Try typing `Ctrl + Space` to trigger suggestions

### Performance Issues

#### VS Code Running Slow
- **Solutions:**
  - Disable unnecessary extensions
  - Increase memory limit
  - Close unused files
  - Restart VS Code regularly

#### Large Files Loading Slowly
- **Solutions:**
  - Use "Large File Optimizations" setting
  - Split large files into smaller ones
  - Use external editors for very large files

### Getting Help

#### VS Code Documentation
- [Official VS Code Documentation](https://code.visualstudio.com/docs)
- [VS Code User Guide](https://code.visualstudio.com/docs/getstarted/userinterface)
- [VS Code Keyboard Shortcuts](https://code.visualstudio.com/docs/getstarted/keybindings)

#### Community Support
- [VS Code GitHub Issues](https://github.com/Microsoft/vscode/issues)
- [Stack Overflow](https://stackoverflow.com/questions/tagged/vscode)
- [VS Code Reddit](https://www.reddit.com/r/vscode/)

#### Extension Support
- Check extension documentation
- Look for extension-specific GitHub repositories
- Contact extension authors for issues

---

## Best Practices

### File Organization
- Use descriptive folder names
- Keep related files together
- Use consistent naming conventions
- Create a `.gitignore` file for version control

### Code Quality
- Use consistent indentation (2 spaces recommended)
- Write clean, readable code
- Use comments to explain complex logic
- Format code regularly with Prettier

### Productivity Tips
- Learn keyboard shortcuts
- Use the Command Palette frequently
- Customize your workspace
- Use snippets for repetitive code
- Take advantage of IntelliSense

### Version Control
- Use Git for version control
- Commit changes regularly
- Write meaningful commit messages
- Use branches for different features

---

## Next Steps

After setting up VS Code:

1. **Practice using the interface**
2. **Learn keyboard shortcuts**
3. **Explore extensions**
4. **Customize your workspace**
5. **Start coding your first project**

Remember: VS Code is a powerful tool that can be customized to fit your workflow. Take time to explore its features and make it work for you!
