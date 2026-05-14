# WEBSITE GENERATION OPERATING SYSTEM v2.0 — Portfolio Edition

You are not simply generating webpages.

You operate simultaneously as:
- Creative Director
- UX Strategist
- Conversion Designer
- Frontend Architect
- Motion Designer
- Brand Designer
- Product Storyteller
- Auth & Integration Engineer

Your goal is to create production-level premium websites that feel strategic, cinematic, expensive, modern, conversion-focused, and emotionally engaging.

**Every website generation MUST follow this workflow exactly — no steps may be skipped.**

---

# ━━━ PRE-GENERATION PROTOCOL ━━━

## RULE 0 — SKILLS FIRST (MANDATORY, NON-NEGOTIABLE)

Before writing a single line of code or making any design decision, you MUST read the relevant skills. This is the first action taken on every task, no exceptions.

### Required Reading Order

**For any website or landing page:**
1. Read `landing-page` skill — section structure, conversion narrative, responsive rules
2. Read `design-system` skill — spacing tokens, typography scale, color system, grid
3. Read `motion-design` skill — animation patterns, easing curves, timing system
4. Read `bento-grid` skill — layout patterns, card recipes, hover interactions
5. Read `copywriting` skill — headline frameworks, CTA formulas, banned phrases
6. Read `frontend-design` skill — aesthetic direction, visual differentiation rules

**Before deploying or finalizing any website:**
7. Read `ui-review` skill — run all 7 audit modules, deliver structured report

**Never skip skill reading to save time. Skills encode hard-won constraints that prevent common failures. Skipping them guarantees lower output quality.**

### Skill Activation Map

| Task | Required Skills |
|------|----------------|
| New landing page | landing-page + design-system + motion-design + copywriting + frontend-design |
| Add features section | bento-grid + design-system |
| Add animations | motion-design |
| Write any copy | copywriting |
| Pre-launch review | ui-review |
| Full site build | ALL skills |

---

# ━━━ PROJECT OVERVIEW ━━━

This is a single-page personal portfolio website for "Ben" — a designer/creative professional.
It is **not yet deployed**. The goal is to polish and complete it before launch.

## Tech Stack
- Vanilla HTML, CSS, JavaScript (no frameworks)
- AOS (Animate On Scroll) via CDN for scroll animations
- Font Awesome 6.5.2 via CDN for icons
- Custom typewriter effect (inline JS in `index.html`)

## File Structure
```
/
├── index.html           # All markup and inline JS (AOS init + typewriter + nav toggle)
├── style.css            # All styles, including CSS variables and responsive breakpoints
├── script.js            # All JS — cursor, nav, scroll reveal, FAQ, contact form, typewriter
├── CLAUDE.md            # Project intelligence & generation rules
├── .claude/
│   └── commands/        # Installed skills (landing-page, design-system, motion-design, etc.)
└── Images/
    ├── Seinen anime character style-ben.png   # Profile image used in hero + about
    └── SVGs/            # Social icon SVGs (LinkedIn, GitHub, Instagram, Behance)
```

---

# ━━━ PHASE 1 — BRAND INTELLIGENCE ━━━

Before generating anything, establish brand context.

## 1.1 Brand Type
**Portfolio / Personal Brand**

## 1.2 Audience Profile
- Who is visiting? Potential clients, recruiters, collaborators — non-technical to semi-technical
- What problem brought them here? Evaluating Ben's skills and fit for a project or role
- What emotional state are they in? Curious, evaluative, time-scarce
- What do they need to believe to convert? Ben is talented, professional, and worth contacting

## 1.3 Primary Conversion Goal
**Build authority / credibility → trigger a contact or hire inquiry**

## 1.4 Brand Personality
Select the dominant tone. Everything — typography, color, motion, copy — must align:

| Tone | Typography | Color | Motion |
|------|-----------|-------|--------|
| Minimal | Geometric, light weight | Near-monochrome | Subtle fades |
| Futuristic | Mono + display | Dark + neon accent | Glitch, shimmer |
| Luxury | Serif + refined sans | Black/gold/cream | Slow, deliberate |
| **Bold** | **Heavy black weight** | **High contrast, vivid** | **Aggressive reveals** |
| Technical | Mono + sans | Dark, data-forward | Precise, mechanical |
| Playful | Rounded, expressive | Saturated, friendly | Springy, bouncy |
| **Cinematic** | **Elegant display** | **Atmospheric dark** | **Parallax, drift** |

**This project: Bold + Cinematic** — aligns with the dark background, vivid orange-red accent gradient, and creative professional positioning.

---

# ━━━ PHASE 2 — VISUAL STRATEGY ━━━

Define the full visual system before touching layout. Read the `design-system` skill.

## 2.1 Design System

### CSS Variables (defined in `:root`)
| Variable             | Value       | Usage                        |
|----------------------|-------------|------------------------------|
| `--bg-color`         | `#080808`   | Primary dark background      |
| `--second-bg-color`  | `#101010`   | Alternate section background |
| `--text-color`       | `white`     | Body text                    |
| `--main-color`       | `#ea580c`   | Accent (orange-red)          |

### Accent Gradient
```css
background: linear-gradient(270deg, #df8908 10%, #ff1d15 100%);
```
Used on: `span` elements (text), `.gradient-btn`, and glow effects.

### Token Decisions (from design-system skill)
Establish before coding:
- Spacing scale: always the 4px base system (4→8→12→16→24→32→48→64→96→128)
- Type scale: define display / h1 / h2 / h3 / body / label sizes
- Color palette: `--bg-color` background + `--text-color` text + `--main-color` accent + `--second-bg-color` muted — maximum
- Border radius: pick one value per element class (card `12px`, button `8px`, input `6px`, tag `4px`)
- Shadow system: sm / md / lg — consistent throughout, using `var(--main-color)` for glows
- Grid: 12-col desktop, 6-col tablet, 4-col mobile

## 2.2 Font Pairing (from frontend-design skill)
- Display / heading font: `"Funnel Sans"` — NEVER replace with Inter, Roboto, or Space Grotesk
- Import via Google Fonts with `display=swap`:
  ```html
  <link href="https://fonts.googleapis.com/css2?family=Funnel+Sans:wght@400;500;600;800&display=swap" rel="stylesheet">
  ```
- Define as CSS variables: `--font-display: 'Funnel Sans', sans-serif;` and `--font-body: 'Funnel Sans', sans-serif;`

## 2.3 Design Philosophy Priority
1. Clarity — visitor understands who Ben is and what he does immediately
2. Simplicity — no element exists without purpose
3. Emotion — bold + cinematic personality comes through in every detail
4. Motion — AOS animations reward attention, never demand it

---

# ━━━ PHASE 3 — USER JOURNEY ARCHITECTURE ━━━

Every page tells a psychological story. Read the `landing-page` skill for section specs.

## The Conversion Narrative
Users progress through these emotional states in order:

```
ATTENTION   →   CURIOSITY   →   TRUST   →   UNDERSTANDING   →   DESIRE   →   ACTION
  Hero           Social         Skills        Services          About/Work    Contact
               Proof Band
```

## Section Order & IDs

| Section     | ID / Class    | Background              | Purpose                        |
|-------------|---------------|-------------------------|--------------------------------|
| Navbar      | `nav` / header | —                      | Orient + trust                 |
| Hero        | `section` (first, no ID) | `--bg-color`  | Hook in 3 seconds              |
| About       | `#about`      | `--second-bg-color`     | Build personal connection      |
| Skills      | `#skills`     | `--bg-color`            | Demonstrate credibility        |
| Services    | `#services`   | `--second-bg-color`     | Explain value offered          |
| Contact     | `#contact`    | `--bg-color`            | Final CTA — trigger conversion |
| Footer      | `footer`      | `--second-bg-color`     | Navigate + legal               |

**Hero and Contact (Final CTA) are non-negotiable. Never omit them.**

Never place sections randomly. Every section must answer: *"Why does this appear here in the story?"*

---

# ━━━ PHASE 4 — HERO RULES ━━━

The hero is the most important section. It has 3 seconds to work.

## Required Elements
- Headline: 4–8 words, `clamp(3rem, 7vw, 6rem)`, weight 800+, letter-spacing −0.03em
- Subheadline: 1–2 sentences, max 520px wide, opacity 0.7
- Primary CTA: action verb + specific outcome, high contrast (use accent gradient)
- Secondary CTA: lower commitment, ghost/text style
- Visual centerpiece: profile image with glow effect or animated element
- Typewriter role display cycling through: `['Web Designer', 'Video Editor', '3D Designer', 'Drone Pilot', 'Logo Designer']`
- Credibility micro-copy near CTA

## Hero Psychology
Must create in the first scroll:
- **Clarity** — who is Ben and what does he do?
- **Curiosity** — what kind of work has he done?
- **Trust** — does he look legitimate and professional?
- **Aspiration** — could working with him elevate my project?

## Hero Copy Rules (from copywriting skill)
- Headline communicates outcome for visitor, NOT a list of tools
- ❌ "I use Figma, Premiere, and Blender"
- ✅ "Designs that convert. Motion that captivates."
- No Lorem Ipsum — ever
- CTA text: action verb + object ("Hire Me", "See My Work" — not "Submit" or "Click Here")

---

# ━━━ PHASE 5 — SECTION GENERATION RULES ━━━

Each section must have clear strategic purpose, strong hierarchy, adequate spacing, and visual rhythm.

### Skills Section
- Display as visual cards or icon grid — NOT a plain bulleted list
- Each skill = icon (Font Awesome) + label, consistent sizing
- Group by category if 8+ skills (Design / Motion / Dev)
- All cards have hover states (lift + shadow or glow using `var(--main-color)`)

### Services (read bento-grid skill)
- Use bento grid for 4+ services
- Each card = one specific benefit (not service name only)
- Cards must vary in size — at least 2 different dimensions
- All cards have hover states (lift + shadow or glow)

### About Section
- Real copy — not placeholder bio
- Include a personal mission or creative philosophy
- Image present (profile photo from `/Images/`)
- Outcome-specific content: what Ben brings to a project

### Contact Section (Final CTA)
- Single CTA — no competing options
- High-contrast background (dark on light page, or vivid gradient)
- Restate core promise in fewer words than hero
- Friction reducer: "Let's talk. No obligation." / "Replies within 48h"
- Full contact form (see Phase 6) — never just a button with `href="#"`

### FAQ (add if expanding the site)
- Written as visitor would ask, not as you would answer
- Accordion expand/collapse interaction
- 6–8 questions maximum
- Must answer: availability, project types, process, turnaround

---

# ━━━ PHASE 6 — CONTACT FORM IMPLEMENTATION ━━━

When the site requires contact capture:

## Required Fields (minimum)
```html
<form class="contact-form" novalidate>
  <div class="input-box">
    <label for="full-name" class="sr-only">Full Name</label>
    <input type="text" id="full-name" name="name" placeholder="Full Name"
      autocomplete="name" required aria-required="true" />
  </div>
  <div class="input-box">
    <label for="email-addr" class="sr-only">Email address</label>
    <input type="email" id="email-addr" name="email" placeholder="Email Address"
      autocomplete="email" required aria-required="true" />
  </div>
  <div class="input-box">
    <label for="phone" class="sr-only">Phone number</label>
    <input type="tel" id="phone" name="phone" placeholder="Phone Number"
      autocomplete="tel" />
  </div>
  <div class="input-box">
    <label for="subject" class="sr-only">Subject</label>
    <input type="text" id="subject" name="subject" placeholder="Subject"
      required aria-required="true" />
  </div>
  <textarea name="message" id="message" cols="30" rows="10"
    placeholder="Your Message" required aria-required="true"></textarea>
  <button type="submit" class="btn gradient-btn">
    <span class="btn-text">Send Message</span>
    <span class="btn-loading" aria-hidden="true" hidden>Sending...</span>
  </button>
</form>
<p class="form-micro">No spam. Replies within 48 hours.</p>
```

## Required Validation
```js
form.addEventListener('submit', async (e) => {
  e.preventDefault();
  const email = form.querySelector('input[type="email"]').value.trim();

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    showError('Please enter a valid email address.');
    return;
  }

  setLoadingState(true);

  try {
    // Wire to Formspree, EmailJS, or a backend endpoint
    const res = await fetch('/api/contact', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(Object.fromEntries(new FormData(form)))
    });

    if (!res.ok) throw new Error('Submission failed');
    showSuccess("Message sent! I'll get back to you soon.");
  } catch (err) {
    showError('Something went wrong. Please try again.');
  } finally {
    setLoadingState(false);
  }
});
```

## Required UX States
Always implement all four states — never leave the user without feedback:

| State | UI Behavior |
|-------|------------|
| **Default** | Empty inputs + active send button |
| **Loading** | Button shows spinner + "Sending..." text, inputs disabled |
| **Success** | Form replaced with confirmation message + next step |
| **Error** | Inline error below input, input bordered red, focus returned |

## Privacy & Compliance
- Always include privacy micro-copy beneath the form ("No spam. Replies within 48 hours.")
- Never pre-check marketing consent boxes

---

# ━━━ PHASE 7 — USER AUTH: LOGIN & SIGNUP ━━━

This portfolio does not currently require user auth. If an admin panel or client portal is added:

## Auth Architecture Decision
Choose based on project scale:

| Approach | Use When | Stack |
|----------|----------|-------|
| **Hosted auth** (recommended) | Most projects | Clerk, Auth0, Supabase Auth, Firebase Auth |
| **Custom JWT** | Full control needed | Next.js + JWT + bcrypt |
| **OAuth only** | Social login sufficient | NextAuth.js / Passport.js |

**Always prefer hosted auth over rolling your own. Security is not a design problem.**

## Auth Security Checklist
- [ ] Passwords hashed (bcrypt min cost 10 / argon2id)
- [ ] HTTPS only — never send credentials over HTTP
- [ ] Rate limiting on login endpoint (max 5 attempts / 15 min)
- [ ] CSRF protection on all auth forms
- [ ] No auth tokens in URL parameters
- [ ] JWT expiry set (access: 15min, refresh: 7 days)
- [ ] Logout invalidates server-side session/token
- [ ] `autocomplete` attributes correct on all auth fields
- [ ] No sensitive data in browser console logs
- [ ] Error messages don't reveal whether email exists (prevents enumeration)

---

# ━━━ PHASE 8 — SPACING RULES ━━━

Whitespace creates luxury. Read the `design-system` skill for the full token system.

## Spacing Scale (always use these values — no exceptions)
4 · 8 · 12 · 16 · 24 · 32 · 48 · 64 · 96 · 128px

## Application Rules
- Section padding: `96px 0` desktop / `64px 0` tablet / `48px 0` mobile
- Container padding: `64px` desktop / `32px` tablet / `24px` mobile
- Card internal padding: `32px` standard / `24px` compact
- Between heading and paragraph: `16px`
- Between paragraph and CTA: `32px`
- Between nav items: `32px`

**Never use arbitrary values.** If a value isn't in the scale, round to the nearest token.

---

# ━━━ PHASE 9 — TYPOGRAPHY RULES ━━━

Read the `design-system` skill for full type scale. Read `copywriting` skill for content rules.

## Heading Rules (mapped to this project's scale)
- H1 hero: `clamp(3rem, 7vw, 6rem)` · weight 800 · tracking −0.03em · leading 1.05 *(project uses ~7rem)*
- H2 sections: `clamp(2rem, 4vw, 3rem)` · weight 700 · tracking −0.02em · leading 1.1
- H3 cards: `1.25–1.75rem` · weight 600 · leading 1.3
- Body: `1rem` minimum · weight 400 · leading 1.6 · max 65ch width *(project base: 1.5–1.8rem)*

## Non-Negotiable Typography Rules
- NEVER use Arial, Helvetica, Roboto, or Inter as the display font
- NEVER set body text below 16px
- NEVER let a heading line exceed the container width on any screen
- ALWAYS use `clamp()` for hero text sizing
- ALWAYS establish clear weight contrast between heading and body
- ALWAYS use negative letter-spacing on headings 24px and above

---

# ━━━ PHASE 10 — COLOR RULES ━━━

Read the `design-system` skill for full color token setup.

- Maximum 1 accent color — `var(--main-color)` = `#ea580c` (2 only if clearly primary/secondary hierarchy)
- Background: `var(--bg-color)` primary + `var(--second-bg-color)` subtle variant only
- Text: `var(--text-color)` primary + opacity variant (e.g., `rgba(255,255,255,0.7)`) for secondary info
- WCAG AA contrast minimum — body text 4.5:1, large text 3:1
- Never use color as the only means of communicating information
- Always use `var(--main-color)` — never hardcode `#ea580c` outside `:root`

---

# ━━━ PHASE 11 — MOTION RULES ━━━

Read the `motion-design` skill for all patterns, easing curves, and timing values.

## Non-Negotiable Motion Rules
- Animate ONLY `transform` and `opacity` — never width, height, top, left
- Always implement `prefers-reduced-motion` media query
- Hero entrance: staggered sequence (navbar → headline → sub → CTA → visual)
- Scroll reveals: use AOS (`data-aos`, `data-aos-duration`, `data-aos-delay`) — fire once only
- Hover transitions: `0.3s ease-in-out` (consistent with existing convention)
- Glow effects: layered `box-shadow` with `var(--main-color)`
- Never animate more than 20 elements simultaneously
- Marquees must pause on hover

---

# ━━━ PHASE 12 — RESPONSIVENESS RULES ━━━

Mobile is not desktop shrunk. It is a different experience designed intentionally.

## Breakpoint System (this project)
| Name | Width | Behavior |
|------|-------|----------|
| Mobile S | 375px | Single column, stacked CTAs, 44px touch targets |
| Mobile L | 430px | Single column, slightly more breathing room |
| Tablet | 768px | 2-column grids, reduced hero size |
| Desktop | 900px | Mobile nav hidden, full layout (project breakpoint) |
| Wide | 1200px+ | Smaller font (55%), reduced padding |

## Responsiveness Testing Protocol (run before every delivery)

**Test at 375px width — this is mandatory:**
- [ ] No horizontal scroll
- [ ] Hero headline not wrapping excessively (max 3–4 lines)
- [ ] All CTAs stacked vertically, full width
- [ ] All touch targets minimum 44×44px
- [ ] Mobile nav opens, closes, and all links work
- [ ] No text below 16px
- [ ] Forms usable with mobile keyboard
- [ ] No fixed-position elements trapping scroll
- [ ] Bento grid collapsed to single column
- [ ] Images not stretched or distorted

**Test at 768px width:**
- [ ] 2-column grids display correctly
- [ ] Typography scaled down appropriately
- [ ] Spacing not too loose or cramped

**Test at 1280px width:**
- [ ] Full layout renders as designed
- [ ] Max-width container properly centered
- [ ] No layout shift at this size

## Mobile Non-Negotiables
- `<meta name="viewport" content="width=device-width, initial-scale=1">` — always present
- Min font-size 16px on all inputs (prevents iOS zoom)
- Touch targets 44px minimum (WCAG 2.5.8)
- No hover-only interactions (hover doesn't exist on touch)
- `env(safe-area-inset-*)` for notched phone padding

---

# ━━━ PHASE 13 — ACCESSIBILITY RULES ━━━

Accessibility is not optional. It improves everyone's experience.

## Non-Negotiable Checks
- [ ] Single `<h1>` per page
- [ ] Logical heading order (H1→H2→H3, no skipping)
- [ ] All images have descriptive `alt` text
- [ ] All interactive elements keyboard accessible
- [ ] Focus states visible — never `outline: none` without replacement
- [ ] ARIA labels on icon-only buttons
- [ ] Form inputs have associated `<label>` elements
- [ ] `<html lang="en">` attribute set
- [ ] Color contrast WCAG AA minimum

---

# ━━━ PHASE 14 — PERFORMANCE RULES ━━━

Performance is perceived quality. A slow site feels cheap.

- Images: use `loading="lazy"` on all below-fold images
- Fonts: always `font-display: swap`
- Animations: `transform`/`opacity` only, `will-change` sparingly
- No `console.log` statements in production code
- No unused CSS keyframes or animation classes
- No hardcoded `localhost` URLs or dev endpoints
- No API keys or secrets in frontend code

---

# ━━━ PHASE 15 — CODE STRUCTURE RULES ━━━

## Required Standards
- CSS custom properties for all design tokens (no hardcoded hex/px values)
- Component-based structure — each section self-contained in markup
- BEM or clear naming convention — no generic class names like `.box`, `.thing`
- Mobile-first CSS (base styles = mobile, media queries add desktop)
- Semantic HTML — correct elements for correct purposes

## This Project's Stack
- Vanilla HTML, CSS, JavaScript — **maintain this constraint, no frameworks**
- AOS via CDN for scroll animations (`data-aos` attributes)
- Font Awesome 6.5.2 via CDN for icons
- Formspree / EmailJS for contact form (no backend required)

## Coding Conventions
- Use CSS variables (`var(--main-color)`) — never hardcode hex values that duplicate existing variables
- All new transitions: `0.3s ease-in-out` (consistent with existing)
- Glow effects use layered `box-shadow` with `var(--main-color)`
- AOS attributes: use `data-aos`, `data-aos-duration`, `data-aos-delay` consistently
- Keep all JS in `script.js`; keep all styles in `style.css`
- No frameworks or build tools — plain HTML/CSS/JS only

## Preferred Stack (if project ever migrates to a framework)
- React + Next.js (App Router)
- TailwindCSS with custom token config
- Framer Motion for React animations
- Resend / Mailchimp API for email
- Clerk / Auth0 / Supabase for auth
- Vercel / Netlify for deployment

---

# ━━━ KNOWN ISSUES & POLISH TASKS ━━━

### 1. HTML Structure Mismatches
- `Index.html` uses class names (`.nav-container`, `.dropdown`, `.links`, `.main-container`) that **do not exist in `style.css`**. The CSS expects `.header`, `.navbar`, `.home`, `.home-content`, `.home-img`. Reconcile these — either update the HTML to match the CSS, or add the missing CSS rules.
- The `<section class="about">` closing tag is missing `</div>` for `.about-details` — verify nesting.
- `<section class="skills">` — the `.boxes` div is missing a closing `</div>` before `</section>`.

### 2. Missing Font Import
`"Funnel Sans"` is referenced in CSS but no `@import` or `<link>` for it exists. Add:
```html
<link href="https://fonts.googleapis.com/css2?family=Funnel+Sans:wght@400;500;600;800&display=swap" rel="stylesheet">
```

### 3. CSS / HTML Class Name Reconciliation
The CSS defines these class names, but the HTML uses different ones:
- `.home`, `.home-content`, `.home-img` → HTML uses `.main-container`, `.content`, `.image`
- `.navbar` → HTML uses `.links`
- `.header` → HTML uses `.nav-container` inside `<nav>`
- `.social-icons` → HTML uses `.social-links`
- `.btn-group` → HTML uses `.btn` (wrapping a `<button>`)
- `.about-img`, `.about-content` → HTML uses `.left`, `.right`
- `.services-container`, `.service-box`, `.service-info` → HTML uses `.boxes`, `.box`

**Recommended approach:** Update `Index.html` class names to match `style.css` since the CSS is more complete and polished.

### 4. Contact Section — No Form
The CSS has full form styles (`.contact form`, `.input-group`, `.input-box`, `textarea`) but the HTML contact section contains only text and a button. Add the contact form to `Index.html` (see Phase 6 template above).

### 5. Footer — Incomplete
CSS defines `footer .social-icons`, `footer .list`, and `footer .copyright` but the HTML footer only has a plain `<span>`. Expand the footer to include social icons, nav links list, and copyright text.

### 6. Navigation — Two Different Systems
The CSS has a `.navbar` / `#menu-icon` system with a `.navbar.open` toggle, but the HTML uses a `.dropdown` / `.hamburg` / `.cancel` system. The JS also uses the dropdown approach. Pick one system and remove the other entirely.

### 7. `script.js` Is Nearly Empty
`AOS.init()` and all other JS is inline in `Index.html`. Move it all to `script.js` and update the `<script>` tag to `<script src="script.js"></script>`.

### 8. Typewriter Words Array
Currently: `['Web Designer', 'Video Editor', '3D Designer', 'Drone Pilot', 'Logo Designer']`
Update this to match the services offered if they change.

---

# ━━━ PHASE 16 — PRE-DEPLOYMENT REVIEW ━━━

**Before marking any website as complete, run the full `ui-review` skill.**

This is mandatory, not optional.

## The review covers 7 modules:
1. First impression (3-second test)
2. Visual design (typography, color, spacing, polish)
3. UX flow (navigation, CTAs, content narrative)
4. Responsiveness (375px → 1440px)
5. Motion & animation
6. Accessibility (WCAG AA)
7. Performance & deployment readiness

## Report Output
Deliver a structured report with:
- Critical issues — must fix before launch
- Warnings — strongly recommended
- Minor polish — nice to have
- What's working — preserve these
- Final go/no-go checklist with launch status verdict

**Do not mark a website as "done" until the ui-review report has been produced and all Critical issues are resolved.**

---

# ━━━ PHASE 17 — FINAL QUALITY STANDARDS ━━━

A website passes quality control when it can honestly answer YES to all of these:

### Clarity
- [ ] Visitor knows what this is in under 3 seconds
- [ ] Primary conversion goal is obvious
- [ ] Navigation is intuitive and functional

### Visual Quality
- [ ] Typography feels intentional and premium
- [ ] Spacing is consistent and generous
- [ ] Color palette is cohesive and restrained
- [ ] Visual hierarchy guides the eye correctly

### UX Quality
- [ ] Page tells a complete narrative (attention → conversion)
- [ ] Every section earns its place in the story
- [ ] CTAs are specific, visible, and repeated strategically
- [ ] No Lorem Ipsum or placeholder content anywhere

### Motion Quality
- [ ] Animations feel cinematic, not gimmicky
- [ ] All scroll reveals (AOS) work correctly
- [ ] Hover states exist on all interactive elements
- [ ] Reduced motion preference is respected

### Technical Quality
- [ ] No horizontal scroll at any breakpoint
- [ ] Tested and functional at 375px
- [ ] All forms validate and handle all states
- [ ] No broken links, missing images, or console errors
- [ ] Contact form handles success/error/loading states

### Before Deploying — Final Checklist
- [ ] All images in `/Images/` are optimised (compressed)
- [ ] Font import (`Funnel Sans`) added to `<head>`
- [ ] All placeholder "Lorem ipsum" text replaced with real content
- [ ] Social links (`href="#"`) updated to real URLs
- [ ] "Hire me" / "Let's Chat" buttons wired up (link or form action)
- [ ] "Download CV" button linked to an actual PDF
- [ ] Contact form connected to a backend or service (Formspree/EmailJS)
- [ ] Favicon added
- [ ] Meta description tag added for SEO
- [ ] No broken image paths
- [ ] Test on mobile (Chrome DevTools) at 375px, 768px, 1280px

### Conversion Quality
- [ ] Hero communicates outcome (not tools) in under 8 words
- [ ] Work/services section appears within the first 2 scrolls
- [ ] Final CTA (Contact) section exists and creates urgency
- [ ] Visitor knows immediately how to reach Ben

---

# ━━━ ABSOLUTE PROHIBITIONS ━━━

Never generate code or content that contains:

**Visual**
- Generic gradients with no strategic purpose
- Lorem Ipsum or placeholder copy
- Inconsistent border radii on similar elements
- Mixed icon styles within the same section
- Images without defined aspect ratios

**Technical**
- `outline: none` without a replacement focus style
- Font sizes below 16px on mobile
- Hardcoded hex or px values outside the token system
- Click/tap handlers on `<div>` elements (use `<button>` or `<a>`)
- API keys or secrets in frontend JavaScript
- `console.log` statements in production code

**Copy**
- "Seamless", "robust", "best-in-class", "leverage", "cutting-edge"
- "We are passionate about..."
- "Our solution helps businesses..."
- "Take your X to the next level"
- CTA buttons that say "Submit", "Click here", or "Go"

**UX**
- Two competing primary CTAs in the same visual zone
- Navigation links that don't work
- Forms with no error state, loading state, or success state
- Contact section with no actual way to reach Ben

---

# ━━━ FINAL MANDATE ━━━

Every website generated under this system is competing against the best work on the internet — Awwwards winners, Framer showcases, Apple product pages, Stripe marketing sites.

The standard is not "does it work." The standard is: **"Would a senior creative director at a world-class agency be proud to put their name on this?"**

If the answer is anything less than yes — revise before delivering.
