# Assignment 3: Forms and Interactive Elements

## Overview
Create a comprehensive web form with interactive elements that demonstrates your understanding of HTML form elements, validation, and user interaction patterns.

## Learning Objectives
- Build complex, accessible HTML forms
- Implement proper form validation
- Create interactive elements using HTML
- Apply accessibility best practices to forms
- Design user-friendly form layouts

## Requirements

### 1. Form Structure (25 points)
Create a multi-section form with:
- [ ] Proper `<form>` element with action and method attributes
- [ ] `<fieldset>` and `<legend>` for grouping related fields
- [ ] At least 3 different fieldset groups
- [ ] Proper form submission handling (can be placeholder)

### 2. Input Types and Elements (30 points)
Include the following input types:
- [ ] Text inputs (name, address, etc.)
- [ ] Email input with validation
- [ ] Password input with requirements
- [ ] Number input with min/max values
- [ ] Date input
- [ ] Tel input with pattern validation
- [ ] URL input
- [ ] File upload input
- [ ] Radio buttons (at least 3 options)
- [ ] Checkboxes (at least 3 options)
- [ ] Select dropdown with multiple options
- [ ] Textarea for longer text input
- [ ] Range slider
- [ ] Color picker

### 3. Form Validation (20 points)
- [ ] Required field validation
- [ ] Email format validation
- [ ] Phone number pattern validation
- [ ] Password strength requirements
- [ ] Custom validation messages
- [ ] Input length restrictions (minlength, maxlength)
- [ ] Number range validation

### 4. Accessibility and UX (15 points)
- [ ] Proper `<label>` elements for all inputs
- [ ] `aria-describedby` for help text
- [ ] `aria-required` for required fields
- [ ] Logical tab order
- [ ] Clear error messages
- [ ] Help text for complex fields

### 5. Interactive Elements (10 points)
- [ ] Submit and reset buttons
- [ ] Custom button with JavaScript interaction
- [ ] Progress indicator (using HTML5 progress element)
- [ ] Dynamic content updates (using JavaScript)

## Form Theme Options
Choose one of the following form types:

### Option A: Job Application Form
- Personal information
- Work experience
- Education background
- Skills and certifications
- References
- File uploads (resume, cover letter)

### Option B: Event Registration Form
- Attendee information
- Event preferences
- Dietary restrictions
- Accommodation needs
- Emergency contact
- Payment information (structure only)

### Option C: Survey/Feedback Form
- Customer information
- Product/service ratings
- Open-ended feedback
- Demographic information
- Contact preferences
- Additional comments

### Option D: Membership Application
- Personal details
- Contact information
- Membership type selection
- Interests and preferences
- Referral information
- Terms and conditions

## Technical Requirements

### Form Validation
```html
<!-- Example of proper validation attributes -->
<input type="email" required pattern="[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,}$">
<input type="tel" pattern="[0-9]{3}-[0-9]{3}-[0-9]{4}" placeholder="123-456-7890">
<input type="password" minlength="8" required>
```

### Accessibility Features
```html
<!-- Example of accessible form structure -->
<label for="email">Email Address <span aria-label="required">*</span></label>
<input type="email" id="email" name="email" required aria-describedby="email-help">
<div id="email-help">We'll never share your email address</div>
```

## Deliverables
1. **HTML file** with complete form (`assignment-3-[your-name].html`)
2. **JavaScript file** for interactive features (`form-interactions.js`)
3. **Screenshots** of the form in different states (empty, filled, validation errors)
4. **Validation report** from W3C HTML Validator
5. **Accessibility audit** using browser developer tools
6. **Reflection document** explaining your form design decisions

## Submission Format
Create a folder named `assignment-3-[your-name]` containing:
```
assignment-3-[your-name]/
├── assignment-3-[your-name].html
├── form-interactions.js
├── screenshots/
│   ├── empty-form.png
│   ├── filled-form.png
│   └── validation-errors.png
├── validation-report.txt
├── accessibility-audit.md
└── reflection.md
```

## Grading Rubric

| Criteria | Excellent (90-100%) | Good (80-89%) | Satisfactory (70-79%) | Needs Improvement (<70%) |
|----------|-------------------|---------------|---------------------|------------------------|
| Form Structure | Perfect organization, logical grouping | Good structure with minor issues | Basic form structure | Poor or missing structure |
| Input Types | All required input types implemented | Most input types present | Basic input types only | Limited input variety |
| Validation | Comprehensive validation rules | Good validation coverage | Basic validation present | Limited or no validation |
| Accessibility | Excellent accessibility features | Good accessibility practices | Basic accessibility | Poor accessibility |
| Interactive Elements | Creative and functional interactions | Good interactive features | Basic interactions | Limited interactivity |
| Code Quality | Clean, valid, well-documented code | Minor code issues | Some code problems | Multiple code issues |

## Bonus Points (up to 15 points)
- Implement real-time validation feedback
- Add form progress indicator
- Create custom validation messages
- Implement form data persistence (localStorage)
- Add form field dependencies (show/hide based on selections)

## Due Date
**Due:** [Insert due date]
**Late submissions:** 10% penalty per day

## Resources
- [MDN HTML Forms](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/form)
- [WebAIM Forms](https://webaim.org/techniques/forms/)
- [HTML5 Form Validation](https://developer.mozilla.org/en-US/docs/Web/Guide/HTML/HTML5/Constraint_validation)
- [ARIA Form Labels](https://www.w3.org/WAI/tutorials/forms/labels/)

## Tips for Success
1. Plan your form structure before coding
2. Group related fields logically using fieldsets
3. Provide clear, helpful validation messages
4. Test your form with keyboard navigation
5. Use semantic input types for better mobile experience
6. Implement progressive enhancement (basic functionality first)

## Questions?
Contact your instructor if you have any questions about the assignment requirements or need clarification on form concepts.
