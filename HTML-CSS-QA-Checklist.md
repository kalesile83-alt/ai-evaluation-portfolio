# HTML/CSS QA Checklist

A structured checklist used when reviewing web pages and frontend components
prior to release. Grouped by category for consistent, repeatable QA passes.

## 1. HTML Structure & Semantics
- [ ] Document uses a single `<h1>` per page, with logical heading hierarchy (no skipped levels)
- [ ] Semantic elements used where appropriate (`<nav>`, `<main>`, `<header>`, `<footer>`, `<article>`)
- [ ] All images have meaningful `alt` text (or `alt=""` for purely decorative images)
- [ ] Forms have associated `<label>` elements for every input
- [ ] No duplicate `id` attributes on the page
- [ ] Links have descriptive text (avoid bare "click here")
- [ ] Markup validates without critical errors (W3C validator or equivalent)

## 2. Accessibility (WCAG-aligned)
- [ ] Sufficient color contrast for text vs. background (AA minimum, 4.5:1 for body text)
- [ ] Page is fully navigable via keyboard (Tab, Shift+Tab, Enter, Esc)
- [ ] Focus states are visible on interactive elements
- [ ] Interactive elements (buttons, links) have accessible names for screen readers
- [ ] No content conveyed by color alone
- [ ] ARIA attributes used correctly, not as a substitute for semantic HTML

## 3. Layout & Responsiveness
- [ ] Page renders correctly at common breakpoints (320px, 768px, 1024px, 1440px)
- [ ] No horizontal scroll on mobile viewports
- [ ] Text remains readable without zooming on small screens
- [ ] Images and media scale proportionally, no overflow or distortion
- [ ] Sticky/fixed elements don't overlap or obscure content on resize
- [ ] Spacing and alignment consistent across breakpoints

## 4. Cross-Browser & Cross-Device
- [ ] Verified in Chrome, Firefox, Safari, and Edge
- [ ] Verified on at least one real iOS and one real Android device (not just emulator)
- [ ] Fonts render consistently (fallback fonts checked)
- [ ] CSS Grid/Flexbox layouts degrade gracefully on older browsers if support is required

## 5. Functional & Visual Regression
- [ ] No broken links (internal or external)
- [ ] No console errors or warnings on page load
- [ ] Hover, active, and disabled states styled and working correctly
- [ ] Form validation messages display correctly for invalid input
- [ ] Compare against design mockup for spacing, alignment, and typography drift
- [ ] Re-test after any CSS/JS change that touches shared components (regression pass)

## 6. Performance & Content Consistency
- [ ] Images optimized/compressed, no oversized assets
- [ ] No layout shift (CLS) as images/fonts load
- [ ] Content matches approved copy (no placeholder/lorem ipsum left in)
- [ ] Meta title/description present and accurate for the page

---
*Used as a repeatable pre-release QA pass across web-based projects, covering
structure, accessibility, responsiveness, and cross-browser consistency.*
