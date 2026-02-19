# Testing Guide - EFK Learning

Comprehensive testing procedures to ensure EFK Learning is production-ready.

## Table of Contents
1. [Manual Testing](#manual-testing)
2. [Automated Testing](#automated-testing)
3. [Performance Testing](#performance-testing)
4. [Security Testing](#security-testing)
5. [Accessibility Testing](#accessibility-testing)
6. [Cross-Browser Testing](#cross-browser-testing)
7. [Mobile Testing](#mobile-testing)

---

## Manual Testing

### Homepage (index.html)

#### Page Load
- [ ] Page loads without errors
- [ ] All images load correctly
- [ ] CSS styles apply properly
- [ ] No console errors or warnings
- [ ] Page title displays correctly
- [ ] Meta tags are present

#### Dark Mode Toggle
- [ ] Toggle button is visible
- [ ] Clicking toggles dark/light mode
- [ ] Theme persists on page reload
- [ ] System preference detected (macOS/Windows)
- [ ] Colors are readable in both modes
- [ ] Animations work in both modes

#### Navigation
- [ ] All navigation links work
- [ ] Hover effects display correctly
- [ ] Links navigate to correct pages
- [ ] Login button is accessible
- [ ] Responsive menu on mobile

#### Hero Section
- [ ] Heading displays correctly
- [ ] Description text is readable
- [ ] CTA buttons are clickable
- [ ] Owl emoji animation works
- [ ] Responsive layout on mobile

#### Features Section
- [ ] All 6 feature cards display
- [ ] Cards are properly aligned
- [ ] Hover effects work
- [ ] Icons display correctly
- [ ] Text is readable
- [ ] Cards stack on mobile

#### Footer
- [ ] Copyright information displays
- [ ] Footer is at bottom of page
- [ ] Styled correctly
- [ ] Responsive on mobile

### Login Page (login.html)

#### Form Fields
- [ ] Name input field is visible
- [ ] Email input field is visible
- [ ] Placeholder text displays
- [ ] Input fields are focusable
- [ ] Labels are associated with inputs

#### Validation
- [ ] Empty name shows error
- [ ] Name < 2 characters shows error
- [ ] Name > 50 characters shows error
- [ ] Empty email shows error
- [ ] Invalid email format shows error
- [ ] Error messages are clear
- [ ] Success message displays on valid submission

#### Loading State
- [ ] Submit button shows loading state
- [ ] Button is disabled during submission
- [ ] Spinner animation displays
- [ ] Button re-enables after submission

#### Data Submission
- [ ] Form data saves to localStorage
- [ ] User redirected to dashboard
- [ ] Welcome message includes user's name
- [ ] User data persists on page reload

### Dashboard (dashboard.html)

#### Page Load
- [ ] Redirects to login if not authenticated
- [ ] Welcome message displays
- [ ] User stats (streak, XP) display
- [ ] All 3 language cards load

#### Language Cards
- [ ] Each language card displays correctly
- [ ] Progress bars update based on data
- [ ] Completion text shows correct count
- [ ] Start buttons are clickable
- [ ] Cards respond to hover

#### Language Selection
- [ ] Clicking card opens confirmation modal
- [ ] Modal displays selected language
- [ ] Cancel button closes modal
- [ ] Clicking outside modal closes it
- [ ] Start button navigates to lesson

#### User Stats
- [ ] Streak counter displays
- [ ] XP counter displays
- [ ] Stats update after lesson completion
- [ ] Logout button works

#### Games Banner
- [ ] Banner displays correctly
- [ ] Link to games page works
- [ ] Styled with gradient background

### Lesson Page (lesson.html)

#### Page Load
- [ ] Redirects if no language selected
- [ ] Lesson content loads
- [ ] Progress dots display
- [ ] Lesson counter shows (e.g., "3/5")

#### Lesson Content
- [ ] Lesson title displays
- [ ] Emoji/image displays
- [ ] Lesson text/vocabulary displays
- [ ] Exercise options display

#### Exercise Interactions
- [ ] Options are clickable
- [ ] Selected option shows visual feedback
- [ ] Correct answer shows green feedback
- [ ] Incorrect answer shows red feedback
- [ ] Answer explanation displays
- [ ] Can proceed to next exercise

#### Navigation
- [ ] Back button returns to dashboard
- [ ] Next lesson loads after completion
- [ ] Progress is saved

### Quiz Page (quiz.html)

#### Page Load
- [ ] Quiz loads with 5 questions
- [ ] Question counter displays (e.g., "1/5")
- [ ] Progress bar loads

#### Quiz Interaction
- [ ] Question displays with image
- [ ] Answer options display
- [ ] Options are clickable
- [ ] Selected answer shows visual feedback
- [ ] Correct answer is highlighted
- [ ] Incorrect answer is highlighted
- [ ] Next button appears after selection
- [ ] Can't select multiple answers

#### Quiz Completion
- [ ] Completion screen displays
- [ ] XP earned displays
- [ ] Stats summary shows
- [ ] Can return to dashboard
- [ ] Progress is saved

---

## Automated Testing

### Browser Console Testing
```javascript
// Check for errors
// Open DevTools > Console > Run tests

// Test localStorage
localStorage.setItem('test', 'value');
console.log(localStorage.getItem('test')); // Should output: value
localStorage.removeItem('test');

// Test Service Worker
navigator.serviceWorker.ready.then(reg => {
  console.log('Service Worker ready');
});

// Test theme
document.documentElement.setAttribute('data-theme', 'dark');
console.log(getComputedStyle(document.body).backgroundColor);
```

### Link Validation
```javascript
// Check all links work
const links = document.querySelectorAll('a');
links.forEach(link => {
  console.log(`${link.textContent}: ${link.href}`);
});
```

### Accessibility Checks
```javascript
// Find elements without alt text
const images = document.querySelectorAll('img');
images.forEach(img => {
  if (!img.alt) console.warn('Missing alt:', img);
});

// Find buttons without labels
const buttons = document.querySelectorAll('button');
buttons.forEach(btn => {
  if (!btn.textContent && !btn.getAttribute('aria-label')) {
    console.warn('Button missing text/label:', btn);
  }
});
```

---

## Performance Testing

### Lighthouse Audit
```bash
# Using Chrome DevTools
1. Open DevTools (F12)
2. Go to Lighthouse tab
3. Run audit
4. Target scores:
   - Performance: 90+
   - Accessibility: 95+
   - Best Practices: 95+
   - SEO: 90+
```

### Page Speed Insights
- Visit: https://pagespeed.web.dev/
- Enter your URL
- Analyze metrics
- Check Core Web Vitals

### Load Time Testing
```javascript
// In console
performance.mark('start');
// Do something
performance.mark('end');
performance.measure('test', 'start', 'end');
console.log(performance.getEntriesByName('test')[0].duration);
```

### Bundle Size Analysis
- CSS: < 50KB
- JavaScript: < 100KB
- Total HTML: < 200KB

---

## Security Testing

### Content Security Policy
```bash
# Check CSP headers
curl -I https://efklearning.com/
# Should have: Content-Security-Policy header
```

### HTTPS/SSL
- [ ] Site accessible over HTTPS
- [ ] Mixed content warning doesn't appear
- [ ] Certificate is valid
- [ ] No untrusted certificate warnings

### Form Security
- [ ] Password fields use type="password"
- [ ] Form data not logged in console
- [ ] localStorage data is not sensitive
- [ ] No API keys exposed

### Input Sanitization
```javascript
// Test XSS prevention
// Try entering: <script>alert('XSS')</script>
// Should not execute, should display as text
```

### CORS Testing
```bash
# Test CORS headers for fonts
curl -I -H "Origin: http://example.com" https://fonts.googleapis.com/css2?family=Poppins

# Should see: Access-Control-Allow-Origin header
```

---

## Accessibility Testing

### Keyboard Navigation
- [ ] Tab through all interactive elements
- [ ] Shift+Tab goes backwards
- [ ] Visible focus indicator on all elements
- [ ] Logical tab order
- [ ] Can activate buttons with Enter
- [ ] Can interact with form fields with keyboard
- [ ] Can close modals with Escape

### Screen Reader Testing
```
Use: NVDA (Windows) or VoiceOver (Mac)

Test:
- Page structure is announced
- Headings are announced with levels
- Form labels are associated with inputs
- Errors are announced
- Success messages are announced
- Image alt text is announced
- Links have descriptive text
```

### Color Contrast
```bash
# Using Chrome DevTools
1. Open DevTools > Inspect element
2. Go to Accessibility tab
3. Check contrast ratio
4. Target: 4.5:1 (AA) or 7:1 (AAA)
```

### ARIA Attributes
- [ ] aria-label present on icon buttons
- [ ] aria-live on dynamic content
- [ ] aria-describedby for errors
- [ ] aria-expanded for accordions
- [ ] role attributes where needed

---

## Cross-Browser Testing

### Browser Matrix
| Browser | Version | Status |
|---------|---------|--------|
| Chrome  | Latest  | ✅ Test |
| Firefox | Latest  | ✅ Test |
| Safari  | Latest  | ✅ Test |
| Edge    | Latest  | ✅ Test |
| IE11    | N/A     | ❌ Not supported |

### Test Checklist
For each browser:
- [ ] Page loads without errors
- [ ] CSS displays correctly
- [ ] JavaScript functions work
- [ ] Form validation works
- [ ] Dark mode works
- [ ] Animations work
- [ ] Responsive design works
- [ ] No console errors

### Browser-Specific Testing
```javascript
// Detect browser
function detectBrowser() {
  const browsers = {
    Chrome: /Chrome/.test(navigator.userAgent),
    Firefox: /Firefox/.test(navigator.userAgent),
    Safari: /Safari/.test(navigator.userAgent) && !/Chrome/.test(navigator.userAgent),
    Edge: /Edg/.test(navigator.userAgent),
  };
  return Object.keys(browsers).find(b => browsers[b]);
}
console.log('Browser:', detectBrowser());
```

---

## Mobile Testing

### Device Sizes
- [ ] iPhone SE (375px)
- [ ] iPhone 12/13 (390px)
- [ ] Samsung S20 (360px)
- [ ] iPad Mini (768px)
- [ ] iPad Pro (1024px)

### Mobile Interaction
- [ ] Touch targets are 44px+ minimum
- [ ] Buttons are easy to tap
- [ ] Forms are easy to fill on mobile
- [ ] No hover-only interactions
- [ ] Readable font size (16px+ for inputs)
- [ ] Proper viewport meta tag
- [ ] No horizontal scrolling

### Mobile Performance
- [ ] Page loads under 3 seconds
- [ ] Images are optimized
- [ ] No excessive animations
- [ ] Service Worker works
- [ ] localStorage works

### Testing Tools
```bash
# Chrome DevTools device emulation
1. Open DevTools (F12)
2. Click device icon
3. Select device from dropdown
4. Test responsiveness

# Using BrowserStack (paid)
- Access real devices
- Test various OS versions
- Test various browsers
```

---

## Test Results Template

```markdown
## Test Date: [DATE]
## Tester: [NAME]
## Environment: [BROWSER/DEVICE]

### Functionality
- [ ] Feature X: ✅ Pass / ❌ Fail / ⚠️ Partial
  - Details: [Notes]

### Performance
- Page Load Time: [X]s
- Lighthouse Score: [X/100]
- Mobile Friendly: ✅ / ❌

### Issues Found
1. [Issue 1]
   - Severity: High/Medium/Low
   - Steps to reproduce: [...]
   - Expected: [...]
   - Actual: [...]

### Recommendations
- [Recommendation 1]
- [Recommendation 2]

### Sign-off
- [ ] Ready for production
- [ ] Needs fixes
- [ ] Needs further testing

Tester Signature: _____________ Date: _______
```

---

## Continuous Testing

### Pre-Deployment Checklist
```
24 Hours Before Deployment:
- [ ] Run full test suite
- [ ] Performance audit
- [ ] Accessibility check
- [ ] Security scan
- [ ] Mobile testing
- [ ] Cross-browser testing
- [ ] User acceptance testing

2 Hours Before Deployment:
- [ ] Final smoke test
- [ ] Documentation review
- [ ] Rollback plan ready
- [ ] Monitoring set up

After Deployment:
- [ ] Monitor error logs
- [ ] Check analytics
- [ ] User feedback
- [ ] Performance metrics
```

---

## Quick Test Commands

```bash
# Check links
grep -ro 'href="[^"]*"' *.html | cut -d'"' -f2 | sort | uniq

# Check for console errors
npm install -g http-server
http-server

# Validate HTML
npm install -g html-validator-cli
html-validator index.html

# Check CSS validity
npm install -g csslint
csslint css/style.css

# Test accessibility
npm install -g pa11y-cli
pa11y index.html
```

---

## Resources

- **Lighthouse**: https://developers.google.com/web/tools/lighthouse
- **WebAIM Contrast**: https://webaim.org/resources/contrastchecker/
- **WAVE Tool**: https://wave.webaim.org/
- **NVDA Screen Reader**: https://www.nvaccess.org/
- **BrowserStack**: https://www.browserstack.com/

---

**Last Updated**: January 27, 2026
**Version**: 2.0

Happy Testing! 🧪
