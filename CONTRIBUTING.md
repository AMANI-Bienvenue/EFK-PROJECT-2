# Contributing to EFK Learning

Thank you for your interest in contributing to EFK Learning! This document provides guidelines and instructions for contributing.

## Code of Conduct

- Be respectful and inclusive
- Provide constructive feedback
- Focus on the code, not the person
- Help others learn and grow
- Report inappropriate behavior

## Getting Started

### 1. Fork & Clone
```bash
git clone https://github.com/YOUR-USERNAME/efk-learning.git
cd EFK PROJECT 2
```

### 2. Create a Branch
```bash
git checkout -b feature/your-feature-name
```

### 3. Make Changes
- Follow the existing code style
- Write clear, descriptive commit messages
- Test your changes thoroughly

### 4. Submit a Pull Request
- Describe your changes clearly
- Reference any related issues
- Include screenshots if applicable

## Development Guidelines

### Code Style

#### JavaScript
```javascript
// Use camelCase for variables and functions
const userPreferences = {};
function saveUserData() { }

// Use const by default, let for loops
const data = { };
let count = 0;

// Use arrow functions where appropriate
const handleClick = () => { };

// Add meaningful comments
// Calculate user's total XP across all courses
const totalXP = courses.reduce((sum, course) => sum + course.xp, 0);
```

#### CSS
```css
/* Use BEM naming convention */
.card { }
.card__title { }
.card__title--highlighted { }
.card_state-active { }

/* Group related properties */
.element {
  /* Position */
  position: relative;
  top: 0;
  left: 0;
  
  /* Display */
  display: flex;
  align-items: center;
  
  /* Box model */
  margin: 0;
  padding: 0;
  border: 0;
  width: 100%;
  height: auto;
  
  /* Appearance */
  background: var(--light);
  color: var(--text);
  border-radius: 12px;
  
  /* Animation */
  transition: all 0.3s ease;
}
```

#### HTML
```html
<!-- Use semantic HTML -->
<main role="main">
  <section>
    <h1>Page Title</h1>
    <p>Description</p>
  </section>
</main>

<!-- Always include alt text and ARIA labels -->
<button aria-label="Toggle dark mode">🌙</button>
<img src="image.png" alt="Descriptive alt text">

<!-- Use meaningful IDs and classes -->
<div id="mainContent" class="container container--large">
</div>
```

### Accessibility Standards

All contributions must meet WCAG 2.1 AA standards:

1. **Keyboard Navigation**
   - All interactive elements accessible via keyboard
   - Logical tab order
   - Visible focus indicators

2. **Color Contrast**
   - Minimum 4.5:1 for regular text
   - Minimum 3:1 for large text
   - Test with contrast checking tools

3. **ARIA Labels**
   - Semantic HTML first
   - aria-label for icon buttons
   - aria-live for dynamic content

4. **Form Validation**
   - Clear error messages
   - Helpful hints and labels
   - Error color + icon (not color alone)

### Performance Standards

- CSS Bundle: < 50KB
- JavaScript Bundle: < 100KB
- Page Load Time: < 2 seconds
- No blocking scripts in head
- Lazy load images where applicable

### Testing Checklist

Before submitting a PR, ensure:

- [ ] Code works in Chrome/Firefox/Safari/Edge
- [ ] Responsive design works on mobile (375px), tablet (768px), desktop (1920px)
- [ ] Dark mode works correctly
- [ ] Form validation functions properly
- [ ] No console errors or warnings
- [ ] All links work correctly
- [ ] Accessibility features work (keyboard nav, ARIA labels)
- [ ] Page loads without errors

## Issue Reporting

### Bug Report Template
```markdown
## Description
Clear description of the bug

## Steps to Reproduce
1. Go to page X
2. Click on Y
3. See error Z

## Expected Behavior
What should happen

## Actual Behavior
What actually happens

## Environment
- Browser: Chrome 90
- Device: MacBook Pro
- OS: macOS Big Sur

## Screenshots
[Include screenshots if applicable]
```

### Feature Request Template
```markdown
## Description
Clear description of the feature

## Use Case
Why is this feature needed?

## Proposed Solution
How should it work?

## Alternative Solutions
Other possible approaches

## Additional Context
Any other relevant information
```

## Areas for Contribution

### High Priority
- [ ] Add more languages (Spanish, German, Mandarin)
- [ ] Implement spaced repetition algorithm
- [ ] Create user profile page
- [ ] Add leaderboard functionality
- [ ] Implement achievement badges

### Medium Priority
- [ ] Improve quiz difficulty levels
- [ ] Add sound/pronunciation guides
- [ ] Create mobile app wrapper
- [ ] Add user statistics dashboard
- [ ] Implement custom learning paths

### Low Priority
- [ ] UI/UX improvements
- [ ] Additional animations
- [ ] New game types
- [ ] Gamification enhancements
- [ ] Theme customization

## Documentation Guidelines

### Code Comments
```javascript
// Good: Explains WHY
// Check if user is returning (last login within 7 days)
if (daysSinceLogin < 7) {
  showWelcomeBackMessage();
}

// Bad: Explains WHAT (obvious from code)
// Increment counter
counter++;
```

### Commit Messages
```
Good:
  Add dark mode toggle to dashboard
  Fix form validation on email field
  Improve mobile responsiveness for quiz page
  
Bad:
  Update files
  Fixed bug
  Changes
```

### README & Docs
- Keep documentation updated
- Include code examples
- Add clear section headings
- Use consistent formatting
- Include table of contents for long docs

## Review Process

1. **Automated Checks**
   - Code style validation
   - Link validation
   - Accessibility check

2. **Manual Review**
   - Code quality assessment
   - Functionality testing
   - UX review

3. **Feedback**
   - Constructive suggestions
   - Request for changes if needed
   - Approval and merge

## Licensing

By contributing, you agree that your contributions will be licensed under the MIT License.

## Questions?

- Open an issue with the `question` label
- Check existing issues and discussions
- Contact the maintainers directly

Thank you for contributing to EFK Learning! 🦉
