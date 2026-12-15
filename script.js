// Filterable Skill & Project Cards (with ARIA keyboard navigation)
function setupFilters(buttonAttr, cardSelector, matchFn) {
  const buttons = Array.from(document.querySelectorAll(`[${buttonAttr}]`));
  const cards = Array.from(document.querySelectorAll(cardSelector));

  function activateButton(btn) {
    const value = btn.getAttribute(buttonAttr);
    const grid = cards[0]?.parentElement;
    if (grid && grid.id === 'skillsGrid' && window.innerWidth > 640) {
      if (value === 'all') {
        grid.style.minHeight = '';
      } else if (!grid.style.minHeight && grid.offsetHeight > 0) {
        grid.style.minHeight = `${grid.offsetHeight}px`;
      }
    }

    buttons.forEach((b) => {
      const isActive = b === btn;
      b.classList.toggle('active', isActive);
      b.setAttribute('aria-selected', String(isActive));
      b.setAttribute('tabindex', isActive ? '0' : '-1');
    });

    let visibleIdx = 0;
    cards.forEach((card) => {
      const visible = value === 'all' || matchFn(card, value);
      card.classList.toggle('hidden', !visible);
      if (visible) {
        card.style.setProperty('--stagger', String(visibleIdx++));
        card.classList.remove('is-entering');
        void card.offsetWidth;
        card.classList.add('is-entering');
      }
    });
  }

  buttons.forEach((btn, idx) => {
    btn.setAttribute('tabindex', btn.classList.contains('active') ? '0' : '-1');
    btn.addEventListener('click', () => activateButton(btn));
    btn.addEventListener('keydown', (e) => {
      let nextIdx = null;
      if (e.key === 'ArrowRight') nextIdx = (idx + 1) % buttons.length;
      else if (e.key === 'ArrowLeft') nextIdx = (idx - 1 + buttons.length) % buttons.length;
      else if (e.key === 'Home') nextIdx = 0;
      else if (e.key === 'End') nextIdx = buttons.length - 1;

      if (nextIdx !== null) {
        e.preventDefault();
        buttons[nextIdx].focus();
        activateButton(buttons[nextIdx]);
      }
    });
  });
}

setupFilters('data-skill-filter', '#skillsGrid .skill-card', (card, value) => {
  return card.dataset.category === value;
});

setupFilters('data-project-filter', '#projectsGrid .project-card', (card, value) => {
  const categories = (card.dataset.projectCategory || '').split(/\s+/);
  return categories.includes(value);
});

// Tabbed Showcases (Automation & API)
function setupTabs(tabAttr, panelAttr) {
  const tabs = Array.from(document.querySelectorAll(`[${tabAttr}]`));
  const panels = Array.from(document.querySelectorAll(`[${panelAttr}]`));

  tabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      const target = tab.getAttribute(tabAttr);
      tabs.forEach((t) => {
        const isActive = t === tab;
        t.classList.toggle('active', isActive);
        t.setAttribute('aria-selected', String(isActive));
      });
      panels.forEach((panel) => {
        const show = panel.getAttribute(panelAttr) === target;
        panel.classList.toggle('hidden', !show);
      });
    });
  });
}

setupTabs('data-showcase-tab', 'data-showcase-panel');
setupTabs('data-api-tab', 'data-api-panel');

// Expandable QA & Architecture Notes drawers
document.querySelectorAll('.notes-toggle').forEach((toggle) => {
  toggle.addEventListener('click', () => {
    const targetId = toggle.getAttribute('aria-controls');
    const panel = targetId ? document.getElementById(targetId) : null;
    if (!panel) return;

    const expanded = toggle.getAttribute('aria-expanded') === 'true';
    toggle.setAttribute('aria-expanded', String(!expanded));
    panel.hidden = expanded;
  });
});

// Dark / Light Theme Toggle
const themeToggle = document.getElementById('themeToggle');
const rootEl = document.documentElement;

function applyTheme(theme) {
  rootEl.setAttribute('data-theme', theme);
  if (!themeToggle) return;
  const icon = themeToggle.querySelector('.theme-icon');
  const label = themeToggle.querySelector('.theme-label');
  const isLight = theme === 'light';
  if (icon) icon.textContent = isLight ? '🌙' : '☀';
  if (label) label.textContent = isLight ? 'Dark' : 'Light';
  themeToggle.setAttribute('aria-label', isLight ? 'Switch to dark theme' : 'Switch to light theme');
}

const savedTheme = (() => {
  try {
    return localStorage.getItem('mohan-portfolio-theme');
  } catch {
    return null;
  }
})();
applyTheme(savedTheme === 'light' ? 'light' : 'dark');

if (themeToggle) {
  themeToggle.addEventListener('click', () => {
    const current = rootEl.getAttribute('data-theme') === 'light' ? 'light' : 'dark';
    const next = current === 'light' ? 'dark' : 'light';
    applyTheme(next);
    try {
      localStorage.setItem('mohan-portfolio-theme', next);
    } catch {
      // Ignore storage failures in restricted contexts
    }
  });
}

// Mobile navigation toggle
const navToggle = document.getElementById('navToggle');
const primaryNav = document.getElementById('primaryNav');

if (navToggle && primaryNav) {
  navToggle.addEventListener('click', () => {
    const isOpen = primaryNav.classList.toggle('open');
    navToggle.setAttribute('aria-expanded', String(isOpen));
  });

  primaryNav.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      primaryNav.classList.remove('open');
      navToggle.setAttribute('aria-expanded', 'false');
    });
  });
}

// Certificate Lightbox Modal
const certModal = document.getElementById('certModal');
const certModalImg = document.getElementById('certModalImg');
const certModalTitle = document.getElementById('certModalTitle');
const certModalClose = document.getElementById('certModalClose');

function closeCertModal() {
  if (!certModal) return;
  certModal.hidden = true;
  if (certModalImg) certModalImg.src = '';
}

document.querySelectorAll('[data-cert-img]').forEach((trigger) => {
  trigger.addEventListener('click', () => {
    if (!certModal || !certModalImg || !certModalTitle) return;
    certModalImg.src = trigger.getAttribute('data-cert-img') || '';
    certModalImg.alt = trigger.getAttribute('data-cert-title') || 'Certificate';
    certModalTitle.textContent = trigger.getAttribute('data-cert-title') || 'Certificate Preview';
    certModal.hidden = false;
    certModalClose?.focus();
  });
});

certModalClose?.addEventListener('click', closeCertModal);
certModal?.querySelector('[data-close-modal="true"]')?.addEventListener('click', closeCertModal);
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && certModal && !certModal.hidden) {
    closeCertModal();
  }
});

// Copy-to-clipboard for recruiter convenience
const copyToast = document.getElementById('copyToast');
document.querySelectorAll('.copy-btn').forEach((btn) => {
  btn.addEventListener('click', async () => {
    const text = btn.getAttribute('data-copy') || '';
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(text);
      }
      if (copyToast) {
        copyToast.textContent = `Copied: ${text}`;
      }
    } catch {
      if (copyToast) {
        copyToast.textContent = `Copy ready: ${text}`;
      }
    }
  });
});

// Scroll progress bar & subtle scroll-reveal / counter animations
const reducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const scrollProgressBar = document.getElementById('scrollProgress');

if (scrollProgressBar) {
  let progressTicking = false;
  const updateScrollProgress = () => {
    const doc = document.documentElement;
    const maxScroll = doc.scrollHeight - window.innerHeight;
    const ratio = maxScroll > 0 ? Math.min(Math.max(window.scrollY / maxScroll, 0), 1) : 0;
    scrollProgressBar.style.width = `${(ratio * 100).toFixed(2)}%`;
    progressTicking = false;
  };
  window.addEventListener(
    'scroll',
    () => {
      if (!progressTicking) {
        progressTicking = true;
        window.requestAnimationFrame(updateScrollProgress);
      }
    },
    { passive: true }
  );
  updateScrollProgress();
}

// Re-stagger visible project cards on filter click
document.querySelectorAll('[data-project-filter]').forEach((btn) => {
  btn.addEventListener('click', () => {
    let idx = 0;
    document.querySelectorAll('#projectsGrid .project-card').forEach((card) => {
      card.classList.remove('is-entering');
      if (!card.classList.contains('hidden')) {
        card.style.setProperty('--stagger', String(idx % 6));
        idx += 1;
        void card.offsetWidth;
        card.classList.add('is-entering');
      }
    });
  });
});

// Animated metric counters when stats dashboard enters viewport
const statsDashboard = document.getElementById('statsDashboard');
const runMetricCounters = () => {
  if (!statsDashboard || statsDashboard.dataset.counted === 'true') return;
  statsDashboard.dataset.counted = 'true';
  if (reducedMotion || typeof window.requestAnimationFrame !== 'function') return;

  statsDashboard.querySelectorAll('[data-count-to]').forEach((el) => {
    const target = Number.parseFloat(el.dataset.countTo || '0');
    const decimals = Number.parseInt(el.dataset.decimals || '0', 10);
    if (!Number.isFinite(target) || target <= 0) return;

    const start = performance.now();
    const duration = 700;
    const tick = (now) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - (1 - progress) ** 3;
      el.textContent = (target * eased).toFixed(decimals);
      if (progress < 1) {
        window.requestAnimationFrame(tick);
      } else {
        el.textContent = target.toFixed(decimals);
      }
    };
    window.requestAnimationFrame(tick);
  });
};

// Scroll-reveal animations for section cards & report dashboard
if (typeof IntersectionObserver !== 'undefined') {
  const revealTargets = document.querySelectorAll(
    '.skill-card, .project-card, .panel-card, .repo-card, .timeline-card, .cert-card, .report-dashboard'
  );
  const groupCounters = new Map();
  revealTargets.forEach((el) => {
    const key = el.parentElement ? el.parentElement.id || el.className : el.className;
    const index = groupCounters.get(key) || 0;
    el.style.setProperty('--stagger', String(index % 8));
    groupCounters.set(key, index + 1);
  });

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('reveal-in');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.08, rootMargin: '0px 0px -24px 0px' }
  );

  revealTargets.forEach((el) => observer.observe(el));

  if (statsDashboard) {
    const statsObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            runMetricCounters();
            statsObserver.unobserve(statsDashboard);
          }
        });
      },
      { threshold: 0.2 }
    );
    statsObserver.observe(statsDashboard);
  }

  const skillsSection = document.getElementById('skills');
  if (skillsSection) {
    const sectionObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            skillsSection.classList.add('is-inview');
            sectionObserver.unobserve(skillsSection);
          }
        });
      },
      { threshold: 0.08, rootMargin: '60px 0px' }
    );
    sectionObserver.observe(skillsSection);
  }
}
