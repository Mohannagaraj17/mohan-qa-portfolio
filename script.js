function setupFilters(buttonAttr, cardSelector, matchFn) {
  const buttons = Array.from(document.querySelectorAll(`[${buttonAttr}]`));
  const cards = Array.from(document.querySelectorAll(cardSelector));

  buttons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const value = btn.getAttribute(buttonAttr);
      buttons.forEach((b) => {
        const isActive = b === btn;
        b.classList.toggle('active', isActive);
        b.setAttribute('aria-selected', String(isActive));
      });

      cards.forEach((card) => {
        const visible = value === 'all' || matchFn(card, value);
        card.classList.toggle('hidden', !visible);
      });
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

// Expandable QA & Architecture Notes drawers inside project cards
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
