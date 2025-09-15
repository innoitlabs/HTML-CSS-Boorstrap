# HTML Fundamentals Cheat Sheet

## Document Structure

### Basic HTML5 Document
```html
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <meta name="description" content="Page description">
    <title>Page Title</title>
</head>
<body>
    <!-- Content goes here -->
</body>
</html>
```

### Essential Meta Tags
```html
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<meta name="description" content="Page description for SEO">
<meta name="keywords" content="keyword1, keyword2, keyword3">
<meta name="author" content="Author Name">
<meta name="robots" content="index, follow">
```

## Semantic HTML5 Elements

### Document Structure
```html
<header>    <!-- Site header, page header -->
<nav>       <!-- Navigation links -->
<main>      <!-- Main content area -->
<section>   <!-- Thematic grouping of content -->
<article>   <!-- Self-contained content -->
<aside>     <!-- Sidebar content -->
<footer>    <!-- Site footer, page footer -->
```

### Text Content
```html
<h1> to <h6>    <!-- Headings (h1 most important) -->
<p>              <!-- Paragraphs -->
<blockquote>     <!-- Block quotations -->
<cite>           <!-- Citation or reference -->
<q>              <!-- Inline quotations -->
<abbr>           <!-- Abbreviations -->
<time>           <!-- Date/time information -->
<address>        <!-- Contact information -->
```

### Lists
```html
<ul>             <!-- Unordered list -->
<ol>             <!-- Ordered list -->
<li>             <!-- List item -->
<dl>             <!-- Description list -->
<dt>             <!-- Description term -->
<dd>             <!-- Description definition -->
```

## Text Formatting

### Inline Elements
```html
<strong>         <!-- Strong importance (bold) -->
<em>             <!-- Emphasis (italic) -->
<mark>           <!-- Highlighted text -->
<small>          <!-- Small text -->
<del>            <!-- Deleted text -->
<ins>            <!-- Inserted text -->
<sub>            <!-- Subscript -->
<sup>            <!-- Superscript -->
<code>           <!-- Inline code -->
<kbd>            <!-- Keyboard input -->
<samp>           <!-- Sample output -->
<var>            <!-- Variable -->
```

### Block Elements
```html
<div>            <!-- Generic container -->
<span>           <!-- Generic inline container -->
<pre>            <!-- Preformatted text -->
<hr>             <!-- Horizontal rule -->
<br>             <!-- Line break -->
```

## Links and Media

### Links
```html
<a href="url">Link Text</a>
<a href="mailto:email@example.com">Email Link</a>
<a href="tel:+1234567890">Phone Link</a>
<a href="#section-id">Internal Link</a>
<a href="url" target="_blank">External Link</a>
<a href="url" rel="noopener">Secure External Link</a>
```

### Images
```html
<img src="image.jpg" alt="Description" width="300" height="200">
<img src="image.jpg" alt="" role="presentation">  <!-- Decorative image -->
<figure>
    <img src="image.jpg" alt="Description">
    <figcaption>Image caption</figcaption>
</figure>
```

### Media
```html
<video controls>
    <source src="video.mp4" type="video/mp4">
    <source src="video.webm" type="video/webm">
    Your browser doesn't support video.
</video>

<audio controls>
    <source src="audio.mp3" type="audio/mpeg">
    <source src="audio.ogg" type="audio/ogg">
    Your browser doesn't support audio.
</audio>
```

## Tables

### Basic Table Structure
```html
<table>
    <caption>Table Caption</caption>
    <thead>
        <tr>
            <th scope="col">Header 1</th>
            <th scope="col">Header 2</th>
        </tr>
    </thead>
    <tbody>
        <tr>
            <th scope="row">Row Header</th>
            <td>Data 1</td>
            <td>Data 2</td>
        </tr>
    </tbody>
    <tfoot>
        <tr>
            <td colspan="2">Footer content</td>
        </tr>
    </tfoot>
</table>
```

### Table Attributes
```html
<th scope="col">    <!-- Column header -->
<th scope="row">    <!-- Row header -->
<td colspan="2">    <!-- Span 2 columns -->
<td rowspan="2">    <!-- Span 2 rows -->
```

## Forms

### Form Structure
```html
<form action="/submit" method="POST" novalidate>
    <fieldset>
        <legend>Form Section</legend>
        <!-- Form fields go here -->
    </fieldset>
</form>
```

### Input Types
```html
<input type="text" name="name" required>
<input type="email" name="email" required>
<input type="password" name="password" minlength="8">
<input type="tel" name="phone" pattern="[0-9]{3}-[0-9]{3}-[0-9]{4}">
<input type="url" name="website">
<input type="number" name="age" min="18" max="100">
<input type="date" name="birthdate">
<input type="time" name="time">
<input type="datetime-local" name="datetime">
<input type="color" name="color">
<input type="range" name="range" min="0" max="100">
<input type="file" name="file" accept=".pdf,.doc">
<input type="checkbox" name="agree" required>
<input type="radio" name="gender" value="male">
<input type="hidden" name="token" value="abc123">
```

### Form Elements
```html
<label for="input-id">Label Text</label>
<textarea name="message" rows="4" cols="50"></textarea>
<select name="country">
    <option value="">Select a country</option>
    <option value="us">United States</option>
    <optgroup label="Europe">
        <option value="uk">United Kingdom</option>
    </optgroup>
</select>
<button type="submit">Submit</button>
<button type="reset">Reset</button>
<button type="button">Custom Action</button>
```

### Form Validation
```html
<input type="email" required pattern="[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,}$">
<input type="password" minlength="8" maxlength="20" required>
<input type="text" minlength="2" maxlength="50" required>
<input type="number" min="0" max="100" step="1">
```

## Interactive Elements

### Details and Summary
```html
<details>
    <summary>Click to expand</summary>
    <p>Hidden content that can be toggled.</p>
</details>
```

### Progress and Meter
```html
<progress value="65" max="100">65%</progress>
<meter value="6" min="0" max="10">6 out of 10</meter>
```

## Accessibility Features

### ARIA Labels
```html
<button aria-label="Close dialog">×</button>
<input type="text" aria-describedby="help-text">
<div id="help-text">This field is required</div>
```

### Skip Navigation
```html
<a href="#main-content" class="skip-link">Skip to main content</a>
```

### Landmarks
```html
<main role="main">
<nav role="navigation" aria-label="Main navigation">
<aside role="complementary">
<footer role="contentinfo">
```

## Common Attributes

### Global Attributes
```html
id="unique-id"           <!-- Unique identifier -->
class="class-name"        <!-- CSS class -->
title="Tooltip text"      <!-- Tooltip on hover -->
lang="en"                <!-- Language -->
dir="ltr"                <!-- Text direction -->
hidden                   <!-- Hide element -->
tabindex="0"             <!-- Tab order -->
```

### Event Attributes
```html
onclick="function()"      <!-- Click event -->
onload="function()"       <!-- Page load event -->
onsubmit="function()"     <!-- Form submit event -->
onchange="function()"     <!-- Input change event -->
```

## Best Practices

### DO's
- Use semantic HTML elements
- Include alt text for images
- Use proper heading hierarchy
- Validate your HTML
- Use meaningful class and id names
- Include meta descriptions
- Use proper form labels

### DON'Ts
- Don't use `<div>` for everything
- Don't skip heading levels
- Don't use images for text
- Don't forget to close tags
- Don't use deprecated elements
- Don't ignore accessibility
- Don't use inline styles (use CSS instead)

## Validation Checklist

### Before Submission
- [ ] HTML validates without errors
- [ ] All images have alt text
- [ ] All forms have proper labels
- [ ] Heading hierarchy is logical
- [ ] All links work correctly
- [ ] Page has proper meta tags
- [ ] Content is accessible
- [ ] Code is properly formatted

## Quick Reference

### Common HTML Entities
```html
&nbsp;    <!-- Non-breaking space -->
&lt;        <!-- Less than < -->
&gt;        <!-- Greater than > -->
&amp;      <!-- Ampersand & -->
&quot;     <!-- Quote " -->
&apos;     <!-- Apostrophe ' -->
&copy;     <!-- Copyright © -->
&reg;      <!-- Registered ® -->
&trade;    <!-- Trademark ™ -->
```

### Common Input Patterns
```html
pattern="[0-9]{3}-[0-9]{3}-[0-9]{4}"     <!-- Phone: 123-456-7890 -->
pattern="[0-9]{5}(-[0-9]{4})?"           <!-- ZIP: 12345 or 12345-6789 -->
pattern="[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}"  <!-- Email -->
```

This cheat sheet covers the essential HTML elements and attributes you'll need for HTML fundamentals. Keep it handy as a quick reference while coding!
