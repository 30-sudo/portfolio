---
name: design-system
description: >
  Use this skill whenever establishing or enforcing visual consistency across a website or UI — including spacing, typography scale, color tokens, grid systems, or component foundations. Triggers include: "design system", "consistent styling", "spacing scale", "color tokens", "typography system", "make it consistent", "design tokens", or any project where multiple sections/components need to feel cohesive. Also apply proactively whenever building a multi-section website, landing page, dashboard, or any UI larger than a single component. Use alongside the landing-page and frontend-design skills.
---

# Design System Skill

A design system is the invisible foundation that makes a website feel premium. Inconsistency is the enemy of perceived quality. Every spacing, color, and type decision should come from a defined set of tokens — not guesswork.

## CSS Custom Properties Foundation

Always begin every project by defining these tokens in `:root`. This is the single source of truth.

```css
:root {
  /* ── SPACING SCALE (4px base) ── */
  --space-1:  4px;
  --space-2:  8px;
  --space-3:  12px;
  --space-4:  16px;
  --space-5:  24px;
  --space-6:  32px;
  --space-7:  48px;
  --space-8:  64px;
  --space-9:  96px;
  --space-10: 128px;

  /* ── TYPOGRAPHY SCALE ── */
  --text-xs:   0.75rem;   /* 12px — labels, captions */
  --text-sm:   0.875rem;  /* 14px — meta, secondary */
  --text-base: 1rem;      /* 16px — body copy */
  --text-lg:   1.125rem;  /* 18px — lead paragraph */
  --text-xl:   1.25rem;   /* 20px — card headlines */
  --text-2xl:  1.5rem;    /* 24px — section sub-heads */
  --text-3xl:  1.875rem;  /* 30px — section headlines */
  --text-4xl:  2.25rem;   /* 36px */
  --text-5xl:  3rem;      /* 48px */
  --text-6xl:  3.75rem;   /* 60px */
  --text-7xl:  4.5rem;    /* 72px — hero */
  --text-8xl:  6rem;      /* 96px — display */

  /* ── LINE HEIGHTS ── */
  --leading-tight:  1.1;
  --leading-snug:   1.25;
  --leading-normal: 1.5;
  --leading-relaxed:1.625;

  /* ── LETTER SPACING ── */
  --tracking-tight:  -0.03em;
  --tracking-snug:   -0.02em;
  --tracking-normal:  0em;
  --tracking-wide:    0.05em;
  --tracking-wider:   0.1em;

  /* ── FONT WEIGHTS ── */
  --weight-regular: 400;
  --weight-medium:  500;
  --weight-semibold:600;
  --weight-bold:    700;
  --weight-black:   900;

  /* ── BORDER RADIUS ── */
  --radius-sm:   4px;
  --radius-md:   8px;
  --radius-lg:   12px;
  --radius-xl:   16px;
  --radius-2xl:  24px;
  --radius-full: 9999px;

  /* ── SHADOWS ── */
  --shadow-sm:  0 1px 3px rgba(0,0,0,0.06), 0 1px 2px rgba(0,0,0,0.04);
  --shadow-md:  0 4px 16px rgba(0,0,0,0.08);
  --shadow-lg:  0 12px 40px rgba(0,0,0,0.10);
  --shadow-xl:  0 24px 64px rgba(0,0,0,0.12);
  --shadow-2xl: 0 40px 80px rgba(0,0,0,0.16);

  /* ── TRANSITIONS ── */
  --transition-fast:   150ms cubic-bezier(0.25, 1, 0.5, 1);
  --transition-base:   300ms cubic-bezier(0.16, 1, 0.3, 1);
  --transition-slow:   600ms cubic-bezier(0.16, 1, 0.3, 1);

  /* ── Z-INDEX SCALE ── */
  --z-below:    -1;
  --z-base:      0;
  --z-raised:    10;
  --z-overlay:   100;
  --z-modal:     200;
  --z-nav:       300;
  --z-toast:     400;
}
```

---

## Color System

### Light Theme (default)
```css
:root {
  /* Backgrounds */
  --color-bg:        #ffffff;
  --color-bg-subtle: #f8f8f8;
  --color-bg-muted:  #f0f0f0;

  /* Borders */
  --color-border:       rgba(0,0,0,0.08);
  --color-border-strong:rgba(0,0,0,0.16);

  /* Text */
  --color-text:         #0a0a0a;
  --color-text-muted:   #6b6b6b;
  --color-text-subtle:  #a0a0a0;

  /* Accent (customize per project) */
  --color-accent:       #0066ff;
  --color-accent-hover: #0052cc;
  --color-accent-muted: rgba(0,102,255,0.1);

  /* Status */
  --color-success: #16a34a;
  --color-warning: #d97706;
  --color-error:   #dc2626;
}
```

### Dark Theme
```css
[data-theme="dark"], .dark {
  --color-bg:        #0a0a0a;
  --color-bg-subtle: #111111;
  --color-bg-muted:  #1a1a1a;

  --color-border:       rgba(255,255,255,0.08);
  --color-border-strong:rgba(255,255,255,0.16);

  --color-text:        #f5f5f5;
  --color-text-muted:  #a0a0a0;
  --color-text-subtle: #6b6b6b;

  --color-accent:       #3385ff;
  --color-accent-hover: #5599ff;
  --color-accent-muted: rgba(51,133,255,0.15);
}
```

### Choosing an Accent Color
Match the brand personality:
| Personality | Accent Direction |
|-------------|-----------------|
| Tech / SaaS | Electric blue `#0066ff` or violet `#7c3aed` |
| Creative / Agency | Coral `#ff4d4d` or amber `#f59e0b` |
| Luxury / Premium | Gold `#c9a84c` or deep emerald `#065f46` |
| Clean / Minimal | Almost-black `#1a1a1a` with white accent |

Always keep saturation intentional — one accent, used sparingly.

---

## Typography System

### Font Selection Rules
- **Display/Heading font**: Choose something with personality. Options: Playfair Display, Clash Display, Cabinet Grotesk, Syne, DM Serif Display, Outfit, Plus Jakarta Sans
- **Body font**: Optimize for readability. Options: Inter (ok but common), DM Sans, Instrument Sans, Geist, Figtree
- **Mono font** (optional): JetBrains Mono, Geist Mono, Fira Code

**NEVER use**: Arial, Helvetica (without reason), Times New Roman, or overused "AI defaults" like Inter + Space Grotesk together

```css
/* Google Fonts import example */
@import url('https://fonts.googleapis.com/css2?family=Outfit:wght@400;500;600;700;800&family=DM+Sans:wght@400;500&display=swap');

:root {
  --font-display: 'Outfit', sans-serif;
  --font-body:    'DM Sans', sans-serif;
  --font-mono:    'JetBrains Mono', monospace;
}
```

### Heading Scale (applied)
```css
h1 { font-size: var(--text-7xl); font-weight: var(--weight-black);  line-height: var(--leading-tight); letter-spacing: var(--tracking-tight); }
h2 { font-size: var(--text-5xl); font-weight: var(--weight-bold);   line-height: var(--leading-snug);  letter-spacing: var(--tracking-snug); }
h3 { font-size: var(--text-3xl); font-weight: var(--weight-semibold);line-height: var(--leading-snug); }
h4 { font-size: var(--text-2xl); font-weight: var(--weight-semibold);line-height: var(--leading-normal); }
p  { font-size: var(--text-base); font-weight: var(--weight-regular); line-height: var(--leading-relaxed); color: var(--color-text-muted); }
```

---

## Grid System

```css
.container {
  width: 100%;
  max-width: 1280px;
  margin: 0 auto;
  padding: 0 var(--space-8);
}

.grid-12 { display: grid; grid-template-columns: repeat(12, 1fr); gap: var(--space-6); }
.grid-3  { display: grid; grid-template-columns: repeat(3, 1fr);  gap: var(--space-6); }
.grid-2  { display: grid; grid-template-columns: repeat(2, 1fr);  gap: var(--space-6); }

/* Responsive */
@media (max-width: 1024px) {
  .container { padding: 0 var(--space-6); }
  .grid-3    { grid-template-columns: repeat(2, 1fr); }
}
@media (max-width: 768px) {
  .container { padding: 0 var(--space-5); }
  .grid-12, .grid-3, .grid-2 { grid-template-columns: 1fr; }
}
```

### Section Spacing
```css
.section        { padding: var(--space-10) 0; }
.section-sm     { padding: var(--space-9)  0; }
.section-header { margin-bottom: var(--space-9); text-align: center; }
```

---

## Component Base Styles

### Buttons
```css
.btn {
  display: inline-flex;
  align-items: center;
  gap: var(--space-2);
  padding: var(--space-3) var(--space-6);
  border-radius: var(--radius-full);
  font-size: var(--text-sm);
  font-weight: var(--weight-semibold);
  letter-spacing: var(--tracking-wide);
  cursor: pointer;
  transition: var(--transition-base);
  border: none;
  text-decoration: none;
}
.btn-primary {
  background: var(--color-accent);
  color: #fff;
}
.btn-primary:hover {
  background: var(--color-accent-hover);
  transform: translateY(-1px);
  box-shadow: var(--shadow-md);
}
.btn-secondary {
  background: var(--color-bg-muted);
  color: var(--color-text);
  border: 1px solid var(--color-border);
}
```

### Label / Eyebrow Text
Used above section headlines to categorize.
```css
.eyebrow {
  display: inline-block;
  font-size: var(--text-xs);
  font-weight: var(--weight-semibold);
  letter-spacing: var(--tracking-wider);
  text-transform: uppercase;
  color: var(--color-accent);
  margin-bottom: var(--space-3);
}
```

---

## Tailwind Config (if using Tailwind)

```js
// tailwind.config.js
module.exports = {
  theme: {
    extend: {
      spacing: {
        '18': '4.5rem',  // 72px
        '22': '5.5rem',  // 88px
      },
      fontSize: {
        'display': ['6rem', { lineHeight: '1.05', letterSpacing: '-0.03em' }],
        'hero':    ['4.5rem', { lineHeight: '1.1',  letterSpacing: '-0.03em' }],
      },
      colors: {
        accent: { DEFAULT: '#0066ff', hover: '#0052cc', muted: 'rgba(0,102,255,0.1)' },
      },
    }
  }
}
```

---

## Quality Checklist

- [ ] All spacing uses scale tokens (no random `px` values)
- [ ] Typography uses the defined scale (no random `font-size`)
- [ ] One accent color used consistently throughout
- [ ] Dark/light modes both defined
- [ ] Grid max-width container applied to all sections
- [ ] Mobile padding doesn't go below `var(--space-5)` (20px)
- [ ] Headings use tight letter-spacing (`-0.02em` to `-0.03em`)
- [ ] Buttons have `transition` and hover states
- [ ] All interactive elements have min 44px touch targets on mobile
