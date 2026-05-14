---
name: bento-grid
description: >
  Use this skill whenever building bento-style grid layouts — asymmetric card arrangements, feature grids, dashboard panels, portfolio mosaics, or "Mac App Store"-style layouts. Triggers include: "bento grid", "bento layout", "feature cards", "card grid", "mosaic layout", "dashboard grid", "features section", or when a section needs visual variety beyond a simple 3-column grid. Also apply when the user wants something that feels like Linear, Vercel, or Apple's feature pages. Use alongside the design-system and motion-design skills for hover states and animations.
---

# Bento Grid Skill

Bento grids are asymmetric card compositions where cards span different column/row widths to create visual rhythm and hierarchy. The name comes from Japanese bento boxes — compartmentalized, varied, but perfectly organized.

## Core Principle

The magic of a bento grid is **intentional asymmetry**. Not every card should be the same size. Size communicates importance:
- **Large card** = primary feature, hero message, or visual centerpiece
- **Medium card** = supporting feature with visual
- **Small card** = stat, metric, icon + label

---

## CSS Grid Foundation

```css
.bento {
  display: grid;
  grid-template-columns: repeat(12, 1fr);
  gap: 16px;
}

/* Card base */
.bento-card {
  background: var(--color-bg-subtle);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-2xl);
  padding: var(--space-7);
  overflow: hidden;
  position: relative;
  transition: transform 0.3s cubic-bezier(0.16, 1, 0.3, 1),
              box-shadow 0.3s cubic-bezier(0.16, 1, 0.3, 1);
}
.bento-card:hover {
  transform: translateY(-4px);
  box-shadow: 0 20px 60px rgba(0,0,0,0.1);
}
```

---

## Layout Patterns

### Pattern A: 2-1-1-2 (6 cards, most balanced)
```
┌─────────────────┬────────┬────────┐
│                 │        │        │
│   LARGE (8col)  │  MED   │  MED   │
│                 │ (4col) │ (4col) │
├────────┬────────┴────────┴────────┤
│        │                          │
│  SMALL │      WIDE (8col)         │
│ (4col) │                          │
└────────┴──────────────────────────┘
```
```css
.card-a { grid-column: span 8; grid-row: span 1; }
.card-b { grid-column: span 4; grid-row: span 1; }
.card-c { grid-column: span 4; grid-row: span 1; }
.card-d { grid-column: span 4; grid-row: span 1; }
.card-e { grid-column: span 8; grid-row: span 1; }
```

### Pattern B: Hero Left (5 cards)
```
┌─────────────────┬────────┐
│                 │  SMALL │
│   HERO (8col,   ├────────┤
│    2 rows)      │  SMALL │
│                 ├────────┤
├────────┬────────┤  SMALL │
│   MED  │   MED  │        │
└────────┴────────┴────────┘
```
```css
.card-hero { grid-column: span 8; grid-row: span 2; }
.card-sm-1 { grid-column: span 4; }
.card-sm-2 { grid-column: span 4; }
.card-sm-3 { grid-column: span 4; }
.card-md-1 { grid-column: span 4; }
.card-md-2 { grid-column: span 4; }
```

### Pattern C: Stats Row (for metrics/numbers)
```
┌──────────┬──────────┬──────────┬──────────┐
│  METRIC  │  METRIC  │  METRIC  │  METRIC  │
│  (3col)  │  (3col)  │  (3col)  │  (3col)  │
└──────────┴──────────┴──────────┴──────────┘
```
Equal-width cards work here because stats are equal-importance.

### Pattern D: Magazine (editorial, 4 cards)
```
┌────────┬────────┬────────────────┐
│        │        │                │
│  MED   │  MED   │   TALL (4col,  │
│ (4col) │ (4col) │    2 rows)     │
│        ├────────┤                │
│        │  WIDE  │                │
└────────┴────────┴────────────────┘
```

---

## Card Type Recipes

### Stat Card
```html
<div class="bento-card stat-card">
  <span class="stat-number">2,400+</span>
  <span class="stat-label">Active customers</span>
  <div class="stat-trend">↑ 32% this month</div>
</div>
```
```css
.stat-number {
  font-size: var(--text-6xl);
  font-weight: var(--weight-black);
  letter-spacing: var(--tracking-tight);
  background: linear-gradient(135deg, var(--color-text), var(--color-text-muted));
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
}
.stat-label { font-size: var(--text-sm); color: var(--color-text-muted); margin-top: var(--space-2); }
```

### Feature Card (icon + text)
```html
<div class="bento-card feature-card">
  <div class="feature-icon">⚡</div>
  <h3 class="feature-title">Blazing Fast</h3>
  <p class="feature-desc">Renders in under 100ms. Every time.</p>
</div>
```
```css
.feature-icon {
  width: 48px; height: 48px;
  background: var(--color-accent-muted);
  border-radius: var(--radius-lg);
  display: flex; align-items: center; justify-content: center;
  font-size: 1.5rem;
  margin-bottom: var(--space-5);
}
```

### Visual Card (image/graphic fills top)
```html
<div class="bento-card visual-card">
  <div class="visual-area">
    <!-- SVG, illustration, screenshot, or animated graphic -->
  </div>
  <div class="visual-text">
    <h3>Visual headline</h3>
    <p>Short supporting sentence.</p>
  </div>
</div>
```
```css
.visual-card { padding: 0; }
.visual-area {
  aspect-ratio: 16/9;
  overflow: hidden;
  background: var(--color-bg-muted);
}
.visual-text { padding: var(--space-6); }
```

### Quote / Testimonial Card
```html
<div class="bento-card quote-card">
  <div class="quote-text">"The best tool we've ever used. Period."</div>
  <div class="quote-author">
    <img src="avatar.jpg" alt="Jane" class="quote-avatar">
    <div>
      <div class="quote-name">Jane Smith</div>
      <div class="quote-role">CTO at Acme Corp</div>
    </div>
  </div>
</div>
```

### Gradient Accent Card (hero/CTA card)
```css
.card-accent {
  background: linear-gradient(135deg, var(--color-accent) 0%, color-mix(in srgb, var(--color-accent) 60%, #000) 100%);
  color: white;
  border: none;
}
.card-accent h3, .card-accent p { color: rgba(255,255,255,0.9); }
```

---

## Responsive Collapse

Bento grids collapse gracefully on mobile:

```css
@media (max-width: 1024px) {
  .bento { grid-template-columns: repeat(6, 1fr); }
  /* Halve column spans */
  .card-a { grid-column: span 6; } /* was 8 */
  .card-b { grid-column: span 3; } /* was 4 */
}

@media (max-width: 640px) {
  .bento { grid-template-columns: 1fr; gap: 12px; }
  .bento-card[class*="grid-column"] { grid-column: 1 / -1; grid-row: auto; }
}
```

---

## Hover Enhancement Patterns

### Glow on hover
```css
.bento-card::before {
  content: '';
  position: absolute;
  inset: 0;
  border-radius: inherit;
  background: radial-gradient(400px circle at var(--x, 50%) var(--y, 50%), rgba(255,255,255,0.06), transparent 60%);
  opacity: 0;
  transition: opacity 0.3s;
  pointer-events: none;
}
.bento-card:hover::before { opacity: 1; }
```
```js
// Spotlight effect — track mouse within each card
document.querySelectorAll('.bento-card').forEach(card => {
  card.addEventListener('mousemove', e => {
    const rect = card.getBoundingClientRect();
    card.style.setProperty('--x', `${e.clientX - rect.left}px`);
    card.style.setProperty('--y', `${e.clientY - rect.top}px`);
  });
});
```

### Border glow on hover
```css
.bento-card {
  border: 1px solid var(--color-border);
  transition: border-color 0.3s;
}
.bento-card:hover {
  border-color: var(--color-accent);
  box-shadow: 0 0 0 1px var(--color-accent), var(--shadow-xl);
}
```

---

## Quality Checklist

- [ ] At least 2 different card sizes in any bento section
- [ ] No more than 6–8 cards in a single bento (visual overload)
- [ ] Each card communicates one clear idea
- [ ] Hover states on all cards (lift or glow)
- [ ] Grid collapses to single column on mobile
- [ ] Large cards contain the most important/visual content
- [ ] Gap between cards is consistent (12–20px)
- [ ] Cards use design-system border-radius tokens (--radius-2xl recommended)
