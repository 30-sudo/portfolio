---
name: landing-page
description: >
  Use this skill whenever building a landing page, marketing site, product page, SaaS homepage, agency website, portfolio, or any single-page website meant to convert visitors. Triggers include: "build me a website", "create a landing page", "homepage for my product", "marketing site", "I need a site for my business", "portfolio site", "make a page for [product/service]". Also use when the user wants something that feels like Apple, Stripe, Linear, Framer, or any premium modern website. Always use this skill in combination with the motion-design, design-system, and bento-grid skills.
---

# Landing Page Skill

A landing page is a conversion machine disguised as beautiful design. Every section serves a strategic purpose in a psychological narrative that moves the visitor from curiosity → trust → desire → action.

## Strategic Section Order

Every landing page should follow this proven conversion narrative:

```
1. Navbar          — Orient + trust signal
2. Hero            — Hook in 3 seconds
3. Social Proof    — "Others trust this"
4. Features/Value  — "Here's why it's great"
5. How It Works    — "It's simple"
6. Featured Work   — "See the proof"
7. Testimonials    — "Real people love it"
8. FAQ             — "Remove my doubts"
9. Final CTA       — "I'm ready, let's go"
10. Footer         — Navigate + legal
```

Never skip steps 2, 3, and 9. They are non-negotiable.

---

## Section Specifications

### 1. Navbar
**Purpose**: Orient, build trust, provide escape routes

Requirements:
- Logo (left)
- Nav links (center or right) — max 5 links
- Primary CTA button (right) — contrasting color
- Sticky with glass/blur effect on scroll
- Mobile: hamburger menu with full-screen overlay or slide drawer

```html
<nav class="navbar">
  <a class="logo" href="/">Brand</a>
  <ul class="nav-links">
    <li><a href="#features">Features</a></li>
    <li><a href="#work">Work</a></li>
    <li><a href="#pricing">Pricing</a></li>
  </ul>
  <a class="cta-btn" href="#contact">Get Started</a>
</nav>
```

---

### 2. Hero Section
**Purpose**: Make a single powerful promise in under 5 words. Create desire.

Requirements:
- **Headline**: 4–8 words, oversized (clamp 48px → 96px), bold
- **Subheadline**: 1–2 sentences expanding the promise
- **Primary CTA**: Action verb + specific outcome ("Start Free Trial", "See How It Works")
- **Secondary CTA**: Lower commitment ("View Demo", "Learn More")
- **Visual centerpiece**: Abstract graphic, product mockup, or cinematic illustration
- **Credibility micro-copy**: "Trusted by 2,000+ teams" or star ratings near CTA

Typography sizing:
```css
.hero-headline {
  font-size: clamp(3rem, 7vw, 6rem);
  line-height: 1.05;
  letter-spacing: -0.03em;
  font-weight: 800;
}
.hero-sub {
  font-size: clamp(1rem, 2vw, 1.25rem);
  max-width: 520px;
  opacity: 0.7;
}
```

---

### 3. Social Proof Band
**Purpose**: Immediate trust. "You're in good company."

Options (pick one or combine):
- **Logo marquee**: Scrolling client logos
- **Metrics row**: "2,400+ customers · 99.9% uptime · $42M revenue tracked"
- **Star rating + review count**: ★★★★★ 4.9/5 from 847 reviews

Keep this section compact (80–120px tall). It's a trust pill, not a feature.

---

### 4. Features / Value Props
**Purpose**: Answer "why this, not something else?"

Layout options:
- **Bento grid**: Asymmetric cards, see bento-grid skill
- **3-column icon grid**: Icon + headline + 1-sentence description
- **Alternating rows**: Large visual left/right with text opposite
- **Tabbed interface**: Category tabs reveal feature details

Each feature card must have:
- One specific benefit (not a feature name — "Ship 3x faster" not "Fast compiler")
- Visual or icon
- Optional: metric or proof point

---

### 5. How It Works / Process
**Purpose**: Make complexity feel simple. Remove "how do I start?" friction.

Layout: Numbered steps (3–5 max) in a horizontal timeline or vertical stepper.

```
Step 1: [Action]  →  Step 2: [Action]  →  Step 3: [Outcome]
```

Keep copy minimal. Each step = 1 sentence max. Let the number do the heavy lifting.

---

### 6. Featured Work / Case Studies
**Purpose**: Show, don't tell. Tangible proof of quality.

For agencies/portfolios:
- Large visual previews (16:9 or 4:3 aspect ratio)
- Client name + project type label
- 1 key result metric overlaid or below
- Hover: slight scale + overlay with "View Project" CTA

For SaaS:
- UI screenshots or short video loops
- "Before / After" comparisons
- Customer story snippets

---

### 7. Testimonials
**Purpose**: Social validation from humans, not brands.

Requirements:
- Real photo (or high-quality avatar)
- Full name + title + company
- Quote: 2–3 sentences, specific, outcome-focused
- Layout: 2–3 column grid or horizontal scroll carousel

Avoid generic quotes. Push for specifics: "We cut our onboarding time from 2 weeks to 3 days."

---

### 8. FAQ
**Purpose**: Remove final objections without a sales call.

Layout: Accordion (expand/collapse). Max 6–8 questions.

Common questions to answer:
- Pricing / what's included
- How long does it take?
- Do I need [technical skill]?
- What if it doesn't work for me? (refund/guarantee)
- How is this different from [competitor]?

```js
// Simple accordion
document.querySelectorAll('.faq-question').forEach(q => {
  q.addEventListener('click', () => {
    q.parentElement.classList.toggle('open');
  });
});
```

---

### 9. Final CTA Section
**Purpose**: Convert the visitor who made it this far. They're ready.

Requirements:
- Restate the core promise (shorter than hero version)
- Single large CTA button
- Remove all navigation distractions
- Optional: urgency ("Limited beta spots") or guarantee ("Free for 14 days")
- Background: High contrast vs. rest of page (dark section on light page, or gradient)

This section should feel like a moment, not just another section.

---

### 10. Footer
**Purpose**: Navigation for those who didn't convert (yet), legal coverage.

Structure:
```
Logo + tagline    |  Product links  |  Company links  |  Social links
Copyright © Year  |  Privacy Policy  |  Terms of Service
```

---

## Responsive Behavior

| Viewport | Behavior |
|----------|----------|
| Desktop (>1280px) | Full multi-column layouts |
| Tablet (768–1280px) | 2-column grids, reduce hero font 20% |
| Mobile (<768px) | Single column, stacked CTAs, 44px min touch targets |

Hero on mobile:
- Headline: clamp(2.2rem, 8vw, 3.5rem)
- Stack CTAs vertically
- Hide decorative visual elements or reduce to 60% opacity background

---

## Conversion Principles

1. **One ask per section** — don't put two CTAs in the same eyeline
2. **Specificity wins** — "Save 4 hours/week" beats "Save time"
3. **Friction removal** — every CTA should reduce perceived risk ("Free", "No credit card", "Cancel anytime")
4. **Above the fold** — the hero must communicate the full value prop before scroll
5. **Visual hierarchy** — big → medium → small guides the eye naturally to the CTA

---

## Quality Checklist

- [ ] Hero headline communicates the value prop in under 8 words
- [ ] Primary CTA appears in hero AND final section (minimum)
- [ ] Social proof is within the first scroll
- [ ] Features describe benefits, not just features
- [ ] At least one real-feeling testimonial with name + photo
- [ ] FAQ answers the top 3 objections to buying
- [ ] Mobile layout tested at 375px width
- [ ] All animations use motion-design skill patterns
- [ ] Typography uses design-system skill scale
