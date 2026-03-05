/* ===== Nav scroll detection ===== */
const nav = document.querySelector('nav');
if (nav) {
  window.addEventListener('scroll', () => {
    nav.classList.toggle('scrolled', window.scrollY > 20);
  }, { passive: true });
}

/* ===== Scroll reveal (Intersection Observer) ===== */
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.15 });

document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

/* ===== Hamburger toggle ===== */
const toggle = document.querySelector('.nav-toggle');
const navLinks = document.querySelector('.nav-links');
if (toggle && navLinks) {
  toggle.addEventListener('click', () => {
    navLinks.classList.toggle('open');
  });
}

/* ===== Theme toggle ===== */
const themeToggle = document.querySelector('.theme-toggle');
if (themeToggle) {
  const stored = localStorage.getItem('germanium-theme');
  if (stored) {
    const active = themeToggle.querySelector(`[data-theme-value="${stored}"]`);
    if (active) {
      themeToggle.querySelector('.active')?.classList.remove('active');
      active.classList.add('active');
    }
  }

  themeToggle.addEventListener('click', (e) => {
    const btn = e.target.closest('button[data-theme-value]');
    if (!btn) return;
    const value = btn.dataset.themeValue;

    themeToggle.querySelector('.active')?.classList.remove('active');
    btn.classList.add('active');

    if (value) {
      document.documentElement.setAttribute('data-theme', value);
      localStorage.setItem('germanium-theme', value);
    } else {
      document.documentElement.removeAttribute('data-theme');
      localStorage.removeItem('germanium-theme');
    }
  });
}

/* ===== Dot grid animation (homepage only) ===== */
const gridWrap = document.querySelector('.dot-grid');
if (gridWrap) {
  const COLS = 14;
  const ROWS = 8;
  const TOTAL = COLS * ROWS;

  // Predetermined layout: most green, some dim, one red
  const redIndex = 87; // row 7, col 4 — near bottom-left area
  const dimIndices = new Set([5, 19, 23, 34, 42, 56, 61, 73, 78, 95, 102]);

  // Create dots
  const dots = [];
  for (let i = 0; i < TOTAL; i++) {
    const dot = document.createElement('div');
    dot.className = 'dot';
    gridWrap.appendChild(dot);
    dots.push(dot);
  }

  const callout = document.querySelector('.bug-callout');

  // Animate: stagger from top-left to bottom-right
  const gridObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        gridObserver.unobserve(entry.target);
        animateDots();
      }
    });
  }, { threshold: 0.3 });

  gridObserver.observe(gridWrap);

  function animateDots() {
    dots.forEach((dot, i) => {
      const row = Math.floor(i / COLS);
      const col = i % COLS;
      const delay = (row * 60) + (col * 30) + (Math.random() * 40);

      setTimeout(() => {
        if (i === redIndex) {
          dot.classList.add('dot--red');
          // Show callout shortly after the red dot
          if (callout) {
            setTimeout(() => callout.classList.add('visible'), 300);
          }
        } else if (dimIndices.has(i)) {
          dot.classList.add('dot--dim');
        } else {
          dot.classList.add('dot--green');
        }
      }, delay);
    });
  }
}
