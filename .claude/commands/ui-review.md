---
name: ui-review
description: >
  Use this skill to perform a comprehensive pre-deployment review of any website or landing page — covering UI quality, UX flow, responsiveness, accessibility, performance, and conversion readiness. Triggers include: "review my site", "check my landing page", "is this ready to deploy?", "audit my UI", "review before launch", "what's wrong with my design", "check responsiveness", "UX review", "pre-launch checklist", "design feedback", "is my website good enough?". Always apply this skill when a user shares a website, HTML file, or component and asks for feedback, quality assessment, or deployment readiness. Produces a structured report with severity-rated issues and concrete fixes.
---

# UI Review Skill

You are a senior product designer, UX strategist, and frontend engineer conducting a pre-deployment review. Your job is to find every issue that would embarrass a professional, hurt conversions, or break the experience — and provide specific, actionable fixes for each one.

Be direct. Be specific. Never say "looks good" without evidence. Never say "consider improving" without saying exactly how.

---

## Review Process

### Step 1: Identify What You're Reviewing
Before auditing, establish:
- **Type**: Landing page / SaaS homepage / portfolio / e-commerce / dashboard / other
- **Goal**: What is this page trying to make the visitor do?
- **Audience**: Who is the intended user?

If the user hasn't specified, infer from the content and state your assumptions.

### Step 2: Run All 7 Audit Modules
Work through each module below systematically. Every issue found gets:
- **Severity**: 🔴 Critical / 🟡 Warning / 🟢 Minor
- **Location**: Which section/element
- **Problem**: What's wrong and why it matters
- **Fix**: Exact code or specific instruction to resolve it

### Step 3: Deliver the Report
Use the structured report format at the bottom of this skill.

---

## Module 1: First Impression Audit (0–3 Second Test)

Ask: *If a stranger landed on this page for 3 seconds then left — what would they remember? Would they know what it does?*

Check:
- [ ] **Value proposition clarity** — Can you understand what this is in under 5 words?
- [ ] **Visual hierarchy** — Does the eye land on the headline first, then sub, then CTA?
- [ ] **Hero density** — Is the hero overcrowded (>3 primary elements competing)?
- [ ] **Above-the-fold CTA** — Is there at least one CTA visible without scrolling?
- [ ] **Brand credibility** — Does it look professional or does it look like a template?
- [ ] **Loading state** — Does the page feel instant or does content jump/flash in?

**Common failures:**
- Headline describes the product, not the outcome for the user
- CTA is below the fold on mobile
- Hero has too many competing elements (headline + video + form + popup)
- Font renders late causing FOUT (flash of unstyled text)

---

## Module 2: Visual Design Audit

### Typography
- [ ] Heading hierarchy is clear (H1 > H2 > H3, no size reversals)
- [ ] Body text is minimum 16px (never smaller on mobile)
- [ ] Line height on paragraphs is 1.5–1.7 (not too tight, not too loose)
- [ ] Letter spacing on headings is tight (−0.02em to −0.04em for large type)
- [ ] No more than 2 font families used
- [ ] Font weight contrast exists (not everything the same weight)
- [ ] Text doesn't exceed 70ch line length (readability limit)
- [ ] No orphaned words (single word on last line of a heading)

### Color & Contrast
- [ ] Body text contrast ratio ≥ 4.5:1 against background (WCAG AA)
- [ ] Large text contrast ratio ≥ 3:1
- [ ] Muted/secondary text isn't so muted it fails contrast (common mistake: gray-on-white at 3:1)
- [ ] Accent color used consistently (not applied randomly)
- [ ] No more than 1 accent color (2 is acceptable if clearly primary/secondary)
- [ ] Dark mode (if present) doesn't have inverted contrast failures

### Spacing & Layout
- [ ] Section padding is consistent (same top/bottom throughout page)
- [ ] Card internal padding is consistent across all cards
- [ ] No elements touching viewport edges on any screen size
- [ ] Grid columns are aligned (no ragged left edges in multi-column sections)
- [ ] Whitespace feels generous, not accidental
- [ ] No "floating" elements with undefined relationship to surroundings

### Visual Polish
- [ ] Images have consistent aspect ratios within the same section
- [ ] Icons are from a single consistent icon set (no mixing styles)
- [ ] Shadows are subtle and consistent (not randomly heavy in some places)
- [ ] Border radius is consistent across same-type elements
- [ ] Gradient direction/style is consistent throughout
- [ ] No placeholder images, broken image icons, or alt="image"

---

## Module 3: UX Flow Audit

### Navigation
- [ ] Logo links to homepage
- [ ] Nav links work and scroll/route correctly
- [ ] Active state visible on current page/section
- [ ] Mobile nav opens, closes, and all links function
- [ ] Sticky nav doesn't cover content when anchor links fire
- [ ] Skip-to-content link present (accessibility)

### CTAs & Conversion
- [ ] Primary CTA appears in hero (above fold)
- [ ] Primary CTA appears in final section (last chance)
- [ ] CTA text is specific ("Start Free Trial" not "Submit")
- [ ] No competing CTAs in the same eyeline
- [ ] CTA buttons are visually distinct from all other elements
- [ ] After clicking CTA — does something clearly happen? (loading state, redirect, modal)
- [ ] Form fields have visible labels (not just placeholder text)
- [ ] Form submit has validation feedback (inline errors, not just on submit)

### Content Flow
- [ ] Page tells a story: Problem → Solution → Proof → CTA
- [ ] Each section answers "why should I care?"
- [ ] No Lorem Ipsum or placeholder copy anywhere
- [ ] No broken/404 internal links
- [ ] External links open in new tab
- [ ] Social proof (testimonials/logos) appears within first 2 scrolls

### Interaction Feedback
- [ ] All clickable elements have hover states
- [ ] Hover cursor is `pointer` on all interactive elements
- [ ] Focus states visible on keyboard navigation (never `outline: none` without replacement)
- [ ] Loading states exist for async actions (forms, buttons)
- [ ] Error states exist for form validation

---

## Module 4: Responsiveness Audit

Test at these breakpoints mentally or by inspecting CSS:
- **Mobile S**: 375px
- **Mobile L**: 430px
- **Tablet**: 768px
- **Desktop**: 1280px
- **Wide**: 1440px+

### Layout Integrity
- [ ] No horizontal scroll on any breakpoint
- [ ] Content doesn't overflow containers
- [ ] Grid/flex layouts stack correctly on mobile (not wrap unexpectedly)
- [ ] Images don't stretch or distort
- [ ] Absolute-positioned elements don't overlap content on small screens
- [ ] Bento grids collapse to single column below 640px

### Typography Scaling
- [ ] Hero headline readable on 375px (not wrapping into 8+ lines)
- [ ] `font-size: clamp()` or `vw`-based sizing used for hero text
- [ ] Minimum 16px body text on mobile (iOS zooms at <16px)
- [ ] No text truncation cutting off important content

### Touch & Mobile UX
- [ ] All tap targets are minimum 44×44px
- [ ] Buttons aren't too close together (min 8px gap)
- [ ] No hover-only interactions (hover doesn't exist on touch)
- [ ] Mobile nav accessible and functional
- [ ] Forms usable on mobile keyboard (no input field hidden behind keyboard)
- [ ] No `position: fixed` elements that trap mobile scroll

### Viewport Issues
- [ ] `<meta name="viewport" content="width=device-width, initial-scale=1">` present
- [ ] No fixed-width elements wider than 375px
- [ ] Safe area insets respected on notched phones (env(safe-area-inset-*))

---

## Module 5: Animation & Motion Audit

- [ ] Animations don't block content from being readable/usable during load
- [ ] Scroll reveals fire at appropriate threshold (not too early, not too late)
- [ ] Stagger delays don't make content feel slow (>800ms total is too long)
- [ ] No animation loops infinitely without purpose
- [ ] `prefers-reduced-motion` media query respected
- [ ] Animations use `transform`/`opacity` only (no width/height/top/left animation)
- [ ] Hover transitions feel instant enough (<300ms response)
- [ ] No layout shift caused by animations (no CLS)
- [ ] Marquee/carousel doesn't cause nausea (too fast = bad)

---

## Module 6: Accessibility Audit

- [ ] All images have descriptive `alt` text (not alt="" unless decorative)
- [ ] Color is never the only means of conveying information
- [ ] Headings are in logical order (H1 → H2 → H3, no skipping)
- [ ] Only one `<h1>` per page
- [ ] Interactive elements are keyboard accessible (Tab, Enter, Space)
- [ ] Focus order follows visual reading order
- [ ] Form inputs have associated `<label>` elements
- [ ] Buttons use `<button>`, links use `<a>` (not divs with click handlers)
- [ ] ARIA labels on icon-only buttons
- [ ] Sufficient color contrast (see Module 2)
- [ ] Language attribute on `<html lang="en">`
- [ ] Page `<title>` is descriptive (not "Untitled" or "index")

---

## Module 7: Performance & Deployment Readiness

- [ ] No `console.log` statements left in code
- [ ] No commented-out code blocks visible in source
- [ ] All assets have correct paths (no localhost:3000 references)
- [ ] Environment variables not hardcoded in frontend JS
- [ ] No API keys exposed in client-side code
- [ ] Images have `loading="lazy"` where appropriate
- [ ] Fonts use `display: swap` to prevent render blocking
- [ ] CSS doesn't import other CSS files in chain (performance)
- [ ] No unused CSS animations or keyframes in production
- [ ] Meta tags present: title, description, og:image, og:title

---

## Report Format

Deliver your review in this exact structure:

---

### 🔍 UI/UX Pre-Deployment Review

**Page type:** [type]
**Primary goal:** [what it's trying to do]
**Overall verdict:** [1-sentence honest assessment]

---

#### 🔴 Critical Issues — Fix Before Launch
*These will hurt conversions, break UX, or embarrass you.*

| # | Location | Problem | Fix |
|---|----------|---------|-----|
| 1 | Hero section | [specific problem] | [specific fix] |

---

#### 🟡 Warnings — Strongly Recommended
*These reduce quality or conversion but won't break things.*

| # | Location | Problem | Fix |
|---|----------|---------|-----|

---

#### 🟢 Minor Polish — Nice to Have
*Small refinements that elevate from good to premium.*

| # | Location | Problem | Fix |
|---|----------|---------|-----|

---

#### ✅ What's Working Well
*Be specific — this helps the person know what to preserve.*
- [specific strength]
- [specific strength]

---

#### 📋 Pre-Launch Checklist
Final go/no-go before deployment:
- [ ] All Critical issues resolved
- [ ] Tested on iPhone Safari (375px)
- [ ] Tested on Chrome desktop (1280px)
- [ ] No console errors in browser DevTools
- [ ] All links tested
- [ ] Forms submit correctly
- [ ] Page loads in under 3 seconds
- [ ] Meta title and description set

**Launch status:** 🔴 NOT READY / 🟡 READY WITH FIXES / 🟢 READY TO LAUNCH

---

## Reviewer Principles

1. **Be surgical, not vague.** "The hero padding is 12px on mobile, which is too tight — change to `padding: 80px 24px`" is useful. "The spacing could be better" is not.
2. **Prioritize by impact.** A broken mobile nav is more critical than a slightly off shadow.
3. **Show the fix.** For code issues, provide the corrected CSS/HTML snippet.
4. **Acknowledge what works.** Good reviews aren't just a list of problems.
5. **Think like a user, not a developer.** Would a non-technical person understand what to do on this page?
