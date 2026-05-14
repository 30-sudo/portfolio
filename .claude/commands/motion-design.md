---
name: motion-design
description: >
  Apply this skill whenever a website, component, or UI needs animations, transitions, scroll effects, micro-interactions, parallax, cursor interactions, stagger reveals, or any kind of motion. Use this skill for any project that should feel premium, cinematic, or modern — even if the user doesn't explicitly ask for animation. Triggers include: "make it feel alive", "smooth transitions", "scroll animations", "like Apple/Stripe/Framer", "add motion", "animate", "interactive", "feels static". Always apply this skill when building landing pages, hero sections, or any frontend work where perceived quality matters.
---

# Motion Design Skill

Motion is the single biggest differentiator between a generic website and a premium one. Every animation decision must feel intentional, expensive, and smooth.

## Core Philosophy

Motion should:
- **Guide attention** — direct the eye to what matters
- **Reward interaction** — make hovering and clicking feel satisfying
- **Communicate hierarchy** — reveal content in order of importance
- **Feel cinematic** — slow enough to be elegant, fast enough to feel responsive

Motion must NEVER:
- Distract from content
- Loop endlessly without purpose
- Block user interaction
- Feel mechanical or bouncy
- Cause layout shift

---

## Animation Timing System

### Easing Curves (CSS)
```css
--ease-out-expo:    cubic-bezier(0.16, 1, 0.3, 1);      /* Primary — most reveals */
--ease-out-quart:   cubic-bezier(0.25, 1, 0.5, 1);      /* Subtle hovers */
--ease-in-out-circ: cubic-bezier(0.85, 0, 0.15, 1);     /* State transitions */
--ease-spring:      cubic-bezier(0.34, 1.56, 0.64, 1);  /* Playful scale pops */
--ease-linear:      linear;                               /* Marquees, progress */
```

### Duration Scale
| Use | Duration |
|-----|----------|
| Micro (hover color, opacity) | 150–200ms |
| Standard (hover transform, fade) | 250–350ms |
| Reveal (scroll-triggered entry) | 500–700ms |
| Hero / Page load | 800–1200ms |
| Stagger delay between items | 60–120ms |

---

## Pattern Library

### 1. Fade + Rise (Universal Reveal)
The most versatile scroll reveal. Items fade in while rising 24–40px.

```css
.reveal {
  opacity: 0;
  transform: translateY(32px);
  transition: opacity 0.6s var(--ease-out-expo),
              transform 0.6s var(--ease-out-expo);
}
.reveal.in-view {
  opacity: 1;
  transform: translateY(0);
}
```

**Stagger with JS:**
```js
elements.forEach((el, i) => {
  el.style.transitionDelay = `${i * 80}ms`;
});
```

### 2. Hero Entrance (Page Load Sequence)
Stagger the navbar → headline → subtext → CTA → visual in order.

```css
@keyframes heroFadeUp {
  from { opacity: 0; transform: translateY(48px); }
  to   { opacity: 1; transform: translateY(0); }
}

.hero-headline { animation: heroFadeUp 0.9s var(--ease-out-expo) 0.1s both; }
.hero-sub      { animation: heroFadeUp 0.9s var(--ease-out-expo) 0.25s both; }
.hero-cta      { animation: heroFadeUp 0.9s var(--ease-out-expo) 0.4s both; }
.hero-visual   { animation: heroFadeUp 1.1s var(--ease-out-expo) 0.55s both; }
```

### 3. Hover Card Lift
Premium card interaction — subtle lift with shadow bloom.

```css
.card {
  transition: transform 0.3s var(--ease-out-quart),
              box-shadow 0.3s var(--ease-out-quart);
}
.card:hover {
  transform: translateY(-6px);
  box-shadow: 0 24px 64px rgba(0,0,0,0.12);
}
```

### 4. Magnetic Button Effect (JS)
```js
btn.addEventListener('mousemove', e => {
  const rect = btn.getBoundingClientRect();
  const x = (e.clientX - rect.left - rect.width / 2) * 0.25;
  const y = (e.clientY - rect.top - rect.height / 2) * 0.25;
  btn.style.transform = `translate(${x}px, ${y}px)`;
});
btn.addEventListener('mouseleave', () => {
  btn.style.transform = '';
});
```

### 5. Marquee / Infinite Scroll
For logo rails, tag lines, social proof bands.

```css
@keyframes marquee {
  from { transform: translateX(0); }
  to   { transform: translateX(-50%); }
}
.marquee-track {
  display: flex;
  width: max-content;
  animation: marquee 28s linear infinite;
}
.marquee-track:hover { animation-play-state: paused; }
```

### 6. Number Counter Animation
```js
function animateCount(el, target, duration = 1800) {
  let start = 0;
  const step = timestamp => {
    if (!start) start = timestamp;
    const progress = Math.min((timestamp - start) / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 4); // ease-out-quart
    el.textContent = Math.floor(eased * target).toLocaleString();
    if (progress < 1) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
}
```

### 7. Scroll-Triggered Intersection Observer
```js
const observer = new IntersectionObserver(
  entries => entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.classList.add('in-view');
      observer.unobserve(e.target); // fire once
    }
  }),
  { threshold: 0.15 }
);
document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
```

### 8. Smooth Page Scroll (CSS-only)
```css
html { scroll-behavior: smooth; }
```
For more control, use `window.scrollTo` with custom easing or a library like Lenis.

### 9. Glassmorphism Navbar on Scroll
```js
window.addEventListener('scroll', () => {
  const nav = document.querySelector('nav');
  nav.classList.toggle('scrolled', window.scrollY > 40);
});
```
```css
nav.scrolled {
  background: rgba(255,255,255,0.7);
  backdrop-filter: blur(20px);
  box-shadow: 0 1px 0 rgba(0,0,0,0.06);
}
```

### 10. Text Gradient Shimmer
```css
@keyframes shimmer {
  0%   { background-position: -200% center; }
  100% { background-position:  200% center; }
}
.gradient-text {
  background: linear-gradient(90deg, #a0a0a0, #fff, #a0a0a0);
  background-size: 200%;
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  animation: shimmer 4s linear infinite;
}
```

---

## Framer Motion Patterns (React)

### Stagger Container + Children
```jsx
const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08 } }
};
const item = {
  hidden: { opacity: 0, y: 32 },
  show:   { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] } }
};

<motion.ul variants={container} initial="hidden" whileInView="show" viewport={{ once: true }}>
  {items.map(i => <motion.li key={i} variants={item}>{i}</motion.li>)}
</motion.ul>
```

### Page Transition Wrapper
```jsx
<motion.div
  initial={{ opacity: 0, y: 16 }}
  animate={{ opacity: 1, y: 0 }}
  exit={{ opacity: 0, y: -16 }}
  transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
>
  {children}
</motion.div>
```

### Scroll-linked Parallax
```jsx
const { scrollYProgress } = useScroll();
const y = useTransform(scrollYProgress, [0, 1], ['0%', '30%']);
<motion.div style={{ y }}>{heroVisual}</motion.div>
```

---

## Performance Rules

- **Animate only `transform` and `opacity`** — never width, height, top, left (causes reflow)
- Use `will-change: transform` sparingly, only on elements actively animating
- Disable heavy animations on `prefers-reduced-motion`:

```css
@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after {
    animation-duration: 0.01ms !important;
    transition-duration: 0.01ms !important;
  }
}
```

- Keep stagger lists under 12 items — more than that feels slow
- Avoid animating more than 20 elements simultaneously

---

## Quality Checklist

Before finalizing motion:
- [ ] Does every animated element have a purpose?
- [ ] Does the hero entrance sequence feel cinematic?
- [ ] Do scroll reveals fire at the right scroll depth (threshold ~0.15)?
- [ ] Do hover states respond within 150ms?
- [ ] Are all animations using transform/opacity only?
- [ ] Is `prefers-reduced-motion` respected?
- [ ] Does the marquee pause on hover?
- [ ] Does the navbar blur/glass on scroll?
