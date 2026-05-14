/* ============================================================
   CUSTOM CURSOR — smooth lag follow
============================================================ */
const cursor    = document.querySelector('.cursor');
const cursorDot = document.querySelector('.cursor-dot');

if (cursor && cursorDot) {
  let mouseX = 0, mouseY = 0;
  let cx = 0, cy = 0;

  document.addEventListener('mousemove', e => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    cursorDot.style.left = mouseX + 'px';
    cursorDot.style.top  = mouseY + 'px';
  });

  (function animateCursor() {
    cx += (mouseX - cx) * 0.14;
    cy += (mouseY - cy) * 0.14;
    cursor.style.left = cx + 'px';
    cursor.style.top  = cy + 'px';
    requestAnimationFrame(animateCursor);
  })();

  /* Grow on interactive elements */
  document.querySelectorAll('a, button').forEach(el => {
    el.addEventListener('mouseenter', () => {
      cursor.style.width  = '58px';
      cursor.style.height = '58px';
      cursor.style.background = 'rgba(183,75,75,0.08)';
    });
    el.addEventListener('mouseleave', () => {
      cursor.style.width  = '';
      cursor.style.height = '';
      cursor.style.background = '';
    });
  });
}

/* ============================================================
   NAV — compact on scroll
============================================================ */
const nav = document.getElementById('nav');
window.addEventListener('scroll', () => {
  nav.classList.toggle('scrolled', window.scrollY > 30);
}, { passive: true });

/* ============================================================
   MOBILE MENU (hamburger — kept for fallback, hidden via CSS)
============================================================ */
const hamburger  = document.getElementById('hamburger');
const mobileMenu = document.getElementById('mobileMenu');

if (hamburger && mobileMenu) {
  hamburger.addEventListener('click', () => {
    const isOpen = mobileMenu.classList.toggle('open');
    hamburger.classList.toggle('open', isOpen);
    hamburger.setAttribute('aria-expanded', isOpen);
    mobileMenu.setAttribute('aria-hidden', !isOpen);
  });
}

function closeMenu() {
  if (!mobileMenu) return;
  mobileMenu.classList.remove('open');
  hamburger && hamburger.classList.remove('open');
  hamburger && hamburger.setAttribute('aria-expanded', false);
  mobileMenu.setAttribute('aria-hidden', true);
}

/* ============================================================
   GOOEY NAV (mobile / tablet)
============================================================ */
const gooeyNav     = document.getElementById('gooeyNav');
const gooeyTrigger = document.getElementById('gooeyTrigger');

const gooeyOverlay = document.getElementById('gooeyOverlay');

if (gooeyNav && gooeyTrigger) {
  function openGooey() {
    gooeyNav.classList.add('open');
    gooeyNav.setAttribute('aria-hidden', 'false');
    gooeyTrigger.setAttribute('aria-expanded', 'true');
    gooeyTrigger.setAttribute('aria-label', 'Close navigation');
    if (gooeyOverlay) {
      gooeyOverlay.classList.add('visible');
      gooeyOverlay.setAttribute('aria-hidden', 'false');
    }
    document.body.style.overflow = 'hidden'; /* prevent scroll while nav is open */
  }

  function closeGooey() {
    gooeyNav.classList.remove('open');
    gooeyNav.setAttribute('aria-hidden', 'true');
    gooeyTrigger.setAttribute('aria-expanded', 'false');
    gooeyTrigger.setAttribute('aria-label', 'Open navigation');
    if (gooeyOverlay) {
      gooeyOverlay.classList.remove('visible');
      gooeyOverlay.setAttribute('aria-hidden', 'true');
    }
    document.body.style.overflow = '';
  }

  gooeyTrigger.addEventListener('click', () => {
    gooeyNav.classList.contains('open') ? closeGooey() : openGooey();
  });

  /* Close when a nav item is tapped */
  gooeyNav.querySelectorAll('.gooey-item').forEach(item => {
    item.addEventListener('click', closeGooey);
  });

  /* Close when overlay is tapped */
  if (gooeyOverlay) {
    gooeyOverlay.addEventListener('click', closeGooey);
  }
}

/* ============================================================
   SCROLL REVEAL — IntersectionObserver
============================================================ */
const revealObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

/* ============================================================
   SCROLL PROGRESS BORDER
============================================================ */
const progressFill = document.querySelector('.site-progress-fill');

if (progressFill) {
  function getScrollPct() {
    const scrollTop = window.scrollY;
    const viewportH  = window.innerHeight;
    const docHeight  = document.documentElement.scrollHeight;
    return ((scrollTop + viewportH) / docHeight) * 100;
  }

  /* Draw in on page load — slow, theatrical */
  progressFill.style.transition = 'height 2s cubic-bezier(0.16, 1, 0.3, 1)';
  requestAnimationFrame(() => requestAnimationFrame(() => {
    progressFill.style.height = getScrollPct() + '%';
  }));

  /* Hand off to live scroll tracking after load animation */
  setTimeout(() => {
    progressFill.style.transition = 'height 0.14s ease';
    window.addEventListener('scroll', () => {
      progressFill.style.height = getScrollPct() + '%';
    }, { passive: true });
  }, 2100);
}

/* ============================================================
   SKILL MONUMENTS — counter + bar animation on scroll
============================================================ */
const monumentObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    const monument = entry.target;

    const fill = monument.querySelector('.sm-fill');
    if (fill) {
      fill.style.width = fill.dataset.pct + '%';
      setTimeout(() => fill.classList.add('filled'), 1600);
    }

    const counter = monument.querySelector('.sm-counter');
    if (counter) {
      const target = parseInt(counter.dataset.target, 10);
      const duration = 1400;
      const startTime = performance.now();
      (function tick(now) {
        const t = Math.min((now - startTime) / duration, 1);
        counter.textContent = Math.round((1 - Math.pow(1 - t, 3)) * target);
        if (t < 1) requestAnimationFrame(tick);
      })(performance.now());
    }

    monumentObserver.unobserve(monument);
  });
}, { threshold: 0.3 });

document.querySelectorAll('.skill-monument').forEach(el => monumentObserver.observe(el));

/* ============================================================
   TYPEWRITER
============================================================ */
const typeWord = document.querySelector('.type-word');

if (typeWord) {
  const words = ['Web Designer', 'Video Editor', '3D Designer', 'Drone Pilot', 'Brand Strategist'];
  let wordIdx = 0, charIdx = 0, deleting = false;

  function tick() {
    const word = words[wordIdx];

    if (deleting) {
      typeWord.textContent = word.substring(0, --charIdx);
    } else {
      typeWord.textContent = word.substring(0, ++charIdx);
    }

    if (!deleting && charIdx === word.length) {
      deleting = true;
      setTimeout(tick, 2200);
      return;
    }

    if (deleting && charIdx === 0) {
      deleting = false;
      wordIdx = (wordIdx + 1) % words.length;
      setTimeout(tick, 480);
      return;
    }

    setTimeout(tick, deleting ? 52 : 108);
  }

  tick();
}

/* ============================================================
   FAQ ACCORDION
============================================================ */
document.querySelectorAll('.faq-question').forEach(btn => {
  btn.addEventListener('click', () => {
    const item    = btn.parentElement;
    const isOpen  = item.classList.contains('open');

    // Close all
    document.querySelectorAll('.faq-item.open').forEach(el => {
      el.classList.remove('open');
      el.querySelector('.faq-question').setAttribute('aria-expanded', 'false');
    });

    // Open clicked (if it wasn't already open)
    if (!isOpen) {
      item.classList.add('open');
      btn.setAttribute('aria-expanded', 'true');
    }
  });
});

/* ============================================================
   CONTACT FORM
============================================================ */
(function initContactForm() {
  const form    = document.getElementById('contactForm');
  const submit  = document.getElementById('cfSubmit');
  const success = document.getElementById('cfSuccess');
  if (!form) return;

  const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  function setField(input, error, msg) {
    if (msg) {
      input.classList.add('is-error');
      error.textContent = msg;
    } else {
      input.classList.remove('is-error');
      error.textContent = '';
    }
  }

  function setLoading(on) {
    submit.querySelector('.btn-text').hidden = on;
    submit.querySelector('.btn-loading').hidden = !on;
    submit.disabled = on;
    form.querySelectorAll('.cf-input, .cf-textarea').forEach(el => el.disabled = on);
  }

  form.addEventListener('submit', async e => {
    e.preventDefault();

    const nameEl    = form.querySelector('#cf-name');
    const emailEl   = form.querySelector('#cf-email');
    const subjectEl = form.querySelector('#cf-subject');
    const msgEl     = form.querySelector('#cf-message');

    const nameErr    = nameEl.nextElementSibling;
    const emailErr   = emailEl.nextElementSibling;
    const subjectErr = subjectEl.nextElementSibling;
    const msgErr     = msgEl.nextElementSibling;

    let valid = true;

    if (!nameEl.value.trim()) {
      setField(nameEl, nameErr, 'Name is required');
      valid = false;
    } else { setField(nameEl, nameErr, ''); }

    if (!emailRe.test(emailEl.value.trim())) {
      setField(emailEl, emailErr, 'Enter a valid email address');
      valid = false;
    } else { setField(emailEl, emailErr, ''); }

    if (!subjectEl.value.trim()) {
      setField(subjectEl, subjectErr, 'Subject is required');
      valid = false;
    } else { setField(subjectEl, subjectErr, ''); }

    if (!msgEl.value.trim()) {
      setField(msgEl, msgErr, 'Message is required');
      valid = false;
    } else { setField(msgEl, msgErr, ''); }

    if (!valid) return;

    setLoading(true);

    try {
      /* Wire to Formspree or EmailJS — replace the URL below */
      const res = await fetch('https://formspree.io/f/YOUR_FORM_ID', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
        body: JSON.stringify({
          name:    nameEl.value.trim(),
          email:   emailEl.value.trim(),
          subject: subjectEl.value.trim(),
          message: msgEl.value.trim(),
        }),
      });

      if (!res.ok) throw new Error('Submission failed');

      form.querySelectorAll('.cf-group, .cf-row, .cf-footer').forEach(el => el.hidden = true);
      success.hidden = false;
    } catch {
      /* Fallback — show mailto on error */
      window.location.href = `mailto:hello@ben.design?subject=${encodeURIComponent(subjectEl.value)}&body=${encodeURIComponent(msgEl.value)}`;
    } finally {
      setLoading(false);
    }
  });
})();

/* ============================================================
   FOOTER MINI-TESTIMONIALS — quote switcher
============================================================ */
(function initFooterTestimonials() {
  const ftData = [
    { quote: 'This changed everything for me.',           role: 'Designer at Figma'   },
    { quote: 'Simply brilliant. Nothing else compares.',  role: 'Engineer at Vercel'  },
    { quote: 'The attention to detail is unmatched.',     role: 'Founder at Craft'    },
  ];

  const ftQuoteEl = document.getElementById('ftQuote');
  const ftRoleEl  = document.getElementById('ftRole');
  const ftBtns    = document.querySelectorAll('.ft-btn');

  if (!ftQuoteEl || !ftRoleEl || !ftBtns.length) return;

  let activeIdx   = 0;
  let isAnimating = false;

  ftBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const idx = parseInt(btn.dataset.index, 10);
      if (idx === activeIdx || isAnimating) return;
      isAnimating = true;

      ftQuoteEl.classList.add('is-out');
      ftRoleEl.classList.add('is-out');

      setTimeout(() => {
        ftQuoteEl.textContent = ftData[idx].quote;
        ftRoleEl.textContent  = ftData[idx].role;

        ftBtns.forEach(b => {
          b.classList.remove('is-active');
          b.setAttribute('aria-pressed', 'false');
        });
        btn.classList.add('is-active');
        btn.setAttribute('aria-pressed', 'true');
        activeIdx = idx;

        ftQuoteEl.classList.remove('is-out');
        ftRoleEl.classList.remove('is-out');

        setTimeout(() => { isAnimating = false; }, 350);
      }, 280);
    });
  });
})();

/* ============================================================
   TESTIMONIALS — quote switcher
============================================================ */
(function initTestimonials() {
  const testiData = [
    { quote: 'This changed everything for me.',         role: 'Designer at Figma'   },
    { quote: 'Simply brilliant. Nothing else compares.', role: 'Engineer at Vercel' },
    { quote: 'The attention to detail is unmatched.',   role: 'Founder at Craft'    },
  ];

  const quoteEl = document.getElementById('testiQuote');
  const roleEl  = document.getElementById('testiRole');
  const btns    = document.querySelectorAll('.testi-btn');

  if (!quoteEl || !roleEl || !btns.length) return;

  let activeIdx   = 0;
  let isAnimating = false;

  btns.forEach(btn => {
    btn.addEventListener('click', () => {
      const idx = parseInt(btn.dataset.index, 10);
      if (idx === activeIdx || isAnimating) return;
      isAnimating = true;

      quoteEl.classList.add('is-out');
      roleEl.classList.add('is-out');

      setTimeout(() => {
        quoteEl.textContent = testiData[idx].quote;
        roleEl.textContent  = testiData[idx].role;

        btns.forEach(b => {
          b.classList.remove('is-active');
          b.setAttribute('aria-pressed', 'false');
        });
        btn.classList.add('is-active');
        btn.setAttribute('aria-pressed', 'true');
        activeIdx = idx;

        quoteEl.classList.remove('is-out');
        roleEl.classList.remove('is-out');

        setTimeout(() => { isAnimating = false; }, 350);
      }, 280);
    });
  });
})();
