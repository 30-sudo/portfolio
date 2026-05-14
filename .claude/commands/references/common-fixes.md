# Common UI Issues & Ready-to-Use Fixes

Reference this file when you've identified an issue and need the exact code fix to include in your report.

---

## Responsive Typography Fixes

### Hero headline wrapping on mobile
```css
/* Replace fixed font-size with clamp */
.hero-headline {
  font-size: clamp(2rem, 6vw, 5rem);
  line-height: 1.05;
  letter-spacing: -0.03em;
}
```

### Body text too small on mobile (iOS zoom trigger)
```css
/* Minimum 16px — iOS Safari zooms on <16px inputs */
body { font-size: 16px; }
input, textarea, select { font-size: 16px; }
```

### Text line too wide (readability issue)
```css
p, .body-text {
  max-width: 65ch; /* ~65 characters per line is optimal */
}
```

---

## Spacing Fixes

### Section padding inconsistent
```css
/* Standardize all section padding */
section {
  padding: 96px 0;
}
@media (max-width: 768px) {
  section { padding: 64px 0; }
}
@media (max-width: 480px) {
  section { padding: 48px 0; }
}
```

### Content touching viewport edge on mobile
```css
.container {
  width: 100%;
  max-width: 1280px;
  margin: 0 auto;
  padding: 0 64px;
}
@media (max-width: 768px) {
  .container { padding: 0 24px; }
}
```

---

## Horizontal Scroll Fixes

### Element causing overflow
```css
/* Diagnostic — add temporarily to find culprit */
* { outline: 1px solid red; }

/* Fix — prevent any element from exceeding viewport */
html, body { overflow-x: hidden; }

/* Better fix — find the specific element and constrain it */
.offending-element {
  max-width: 100%;
  overflow: hidden;
}
```

### Image wider than container
```css
img {
  max-width: 100%;
  height: auto;
  display: block;
}
```

---

## Touch Target Fixes

### Button too small to tap
```css
/* Minimum 44×44px for all interactive elements */
button, a, .clickable {
  min-height: 44px;
  min-width: 44px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
}
```

### Links too close together on mobile
```css
/* Add padding to increase tap area without changing visual size */
nav a {
  padding: 12px 16px;
}
```

---

## CTA & Form Fixes

### Placeholder-only form labels (accessibility)
```html
<!-- Bad -->
<input type="email" placeholder="Enter your email">

<!-- Good -->
<label for="email">Email address</label>
<input type="email" id="email" placeholder="you@example.com">
```

### Button has no hover state
```css
.btn {
  transition: transform 0.25s cubic-bezier(0.16, 1, 0.3, 1),
              box-shadow 0.25s cubic-bezier(0.16, 1, 0.3, 1),
              background-color 0.2s ease;
}
.btn:hover {
  transform: translateY(-2px);
  box-shadow: 0 8px 24px rgba(0,0,0,0.15);
}
.btn:active {
  transform: translateY(0);
}
```

### Cursor not pointer on clickable element
```css
button, a, [role="button"], .clickable {
  cursor: pointer;
}
```

---

## Accessibility Fixes

### Missing focus styles (keyboard navigation broken)
```css
/* Never do this: */
/* *:focus { outline: none; } */

/* Do this instead: */
:focus-visible {
  outline: 2px solid var(--color-accent, #0066ff);
  outline-offset: 3px;
  border-radius: 3px;
}
```

### Icon button missing label
```html
<!-- Bad -->
<button><svg>...</svg></button>

<!-- Good -->
<button aria-label="Close menu"><svg aria-hidden="true">...</svg></button>
```

### Images missing alt text
```html
<!-- Decorative image -->
<img src="bg-pattern.png" alt="">

<!-- Content image -->
<img src="team-photo.jpg" alt="Our founding team at our San Francisco office">

<!-- Never -->
<img src="photo.jpg" alt="image">
```

### Heading order broken
```html
<!-- Bad — skips H2 -->
<h1>Page Title</h1>
<h3>Section</h3>

<!-- Good -->
<h1>Page Title</h1>
<h2>Section</h2>
<h3>Subsection</h3>
```

---

## Animation Fixes

### Respecting reduced motion preference
```css
@media (prefers-reduced-motion: reduce) {
  *,
  *::before,
  *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
    scroll-behavior: auto !important;
  }
}
```

### Animation causing layout shift (CLS)
```css
/* Bad — animating layout properties */
.bad { animation: expand 0.5s; }
@keyframes expand { from { height: 0; } to { height: 200px; } }

/* Good — animate transform only */
.good {
  transform: scaleY(0);
  transform-origin: top;
  transition: transform 0.5s cubic-bezier(0.16, 1, 0.3, 1);
}
.good.open { transform: scaleY(1); }
```

### Scroll reveal fires immediately (threshold too low)
```js
const observer = new IntersectionObserver(
  entries => entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.classList.add('in-view');
      observer.unobserve(e.target);
    }
  }),
  { threshold: 0.15 } // 15% of element must be visible — adjust if needed
);
```

---

## Meta & SEO Fixes

### Missing essential meta tags
```html
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Product Name — Clear Value Proposition</title>
  <meta name="description" content="1-2 sentence description under 160 characters.">

  <!-- Open Graph (for social sharing) -->
  <meta property="og:title" content="Product Name">
  <meta property="og:description" content="Same as meta description">
  <meta property="og:image" content="https://yourdomain.com/og-image.png">
  <meta property="og:url" content="https://yourdomain.com">
  <meta property="og:type" content="website">
</head>
```

### Font causing render blocking
```html
<!-- Add display=swap to Google Fonts -->
<link href="https://fonts.googleapis.com/css2?family=Outfit:wght@400;700&display=swap" rel="stylesheet">
```

```css
/* Or in @font-face */
@font-face {
  font-family: 'CustomFont';
  src: url('font.woff2') format('woff2');
  font-display: swap; /* prevents invisible text during load */
}
```

---

## Contrast Quick Reference

WCAG AA Requirements:
| Text Type | Minimum Ratio |
|-----------|--------------|
| Normal text (<18px) | 4.5:1 |
| Large text (≥18px bold, ≥24px) | 3:1 |
| UI components (borders, icons) | 3:1 |

Common failures on light backgrounds:
| Color | On #fff | Pass AA? |
|-------|---------|----------|
| #767676 (gray) | 4.54:1 | ✅ barely |
| #888888 | 3.54:1 | ❌ normal text |
| #999999 | 2.85:1 | ❌ |
| #6b6b6b | 5.08:1 | ✅ |
