// Light (default) / Dark Theme Toggle
const themeToggle = document.getElementById('themeToggle');
const rootEl = document.documentElement;

function applyTheme(theme) {
  const isDark = theme === 'dark';
  rootEl.classList.toggle('dark', isDark);
  rootEl.setAttribute('data-theme', isDark ? 'dark' : 'light');
  if (!themeToggle) return;
  const icon = themeToggle.querySelector('.theme-icon');
  if (icon) icon.textContent = isDark ? '☀' : '🌙';
  themeToggle.setAttribute('aria-label', isDark ? 'Switch to light theme' : 'Switch to dark theme');
}

const savedTheme = (() => {
  try {
    return localStorage.getItem('mohan-portfolio-theme');
  } catch {
    return null;
  }
})();
applyTheme(savedTheme === 'dark' ? 'dark' : 'light');

themeToggle?.addEventListener('click', () => {
  const next = rootEl.classList.contains('dark') ? 'light' : 'dark';
  applyTheme(next);
  try {
    localStorage.setItem('mohan-portfolio-theme', next);
  } catch {
    // Ignore storage errors in restricted environments
  }
});

// Mobile Navigation Toggle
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

// Project Filter Tabs
const filterButtons = Array.from(document.querySelectorAll('[data-project-filter]'));
const projectCards = Array.from(document.querySelectorAll('#projectsGrid .project-card'));

filterButtons.forEach((btn) => {
  btn.addEventListener('click', () => {
    const filter = btn.getAttribute('data-project-filter') || 'all';
    filterButtons.forEach((b) => {
      const active = b === btn;
      b.classList.toggle('active', active);
      b.setAttribute('aria-selected', String(active));
    });

    projectCards.forEach((card) => {
      const categories = (card.getAttribute('data-project-category') || '').split(/\s+/);
      const show = filter === 'all' || categories.includes(filter);
      card.classList.toggle('hidden', !show);
    });
  });
});

// Interactive Project Details Modal
const PROJECT_DETAILS = {
  'powerconnect-ai': {
    title: 'PowerConnect AI',
    date: 'Sep 2025 – Dec 2026 · App Innovation Technologies (AIT)',
    overview: 'Enterprise AI communications platform uniting Voice AI, inbound/outbound Call & IVR call flows, Agentic AI, AI Assistant, and external chatbots with utility and ERP back-office systems.',
    role: 'Software Test Engineer owning 200+ test cases & automated regression scripts, API contract checks, Burp Suite security testing, and 500+ user Apache JMeter load validation.',
    scenarios: [
      'Voice AI, inbound/outbound Call & IVR menu routing, AI-initiated reminder calls, and Dispatcher 360 workflows.',
      'LLM intent accuracy, relevance, fallback behavior, and expected-response edge cases.',
      'Enterprise system integrations across Oracle (Oracle Account Connect), SAP, NorthStar, Jomar, and AUS.',
      'Selenium WebDriver (Core Java, TestNG, POM) + Playwright (JavaScript) suites integrated with Jenkins CI/CD.',
      'REST/SOAP API verification (Postman, Swagger, REST Assured) and OWASP/Burp Suite checks (SQLi, XSS, RBAC).'
    ],
    tech: ['Selenium WebDriver', 'Playwright', 'Core Java', 'TestNG', 'JavaScript', 'Postman', 'REST Assured', 'Jenkins', 'Apache JMeter', 'Burp Suite'],
    linkLabel: 'View Experience Timeline',
    linkHref: '#experience',
    linkExternal: false
  },
  'job-finder-agent': {
    title: 'Software Tester Job-Finder Agent',
    date: 'Dec 2026 – Present · Open Source',
    overview: 'Open-source Node.js job discovery and resume-matching framework tailored for Software Tester and QA Automation roles.',
    role: 'Creator & SDET designing multi-source JSON/RSS ingestion, optional Playwright browser scraping, skill matching, and native node:test assertions.',
    scenarios: [
      'Public ATS board ingestion (Greenhouse, Lever, AshbyHQ) and RSS XML feed parsing.',
      'Boundary-aware QA keyword scoring and seniority filtering across job descriptions.',
      'Cross-board URL and normalized title deduplication verified by 8/8 passing unit tests.'
    ],
    tech: ['Playwright', 'JavaScript', 'Node.js', 'REST APIs', 'node:test', 'Git'],
    linkLabel: 'Open GitHub Repository ↗',
    linkHref: 'https://github.com/Mohannagaraj17/software-tester-job-agent',
    linkExternal: true
  },
  'my-cookie-family': {
    title: 'My Cookie Family',
    date: 'Sep 2025 – Nov 2025 · App Innovation Technologies (AIT)',
    overview: 'Task and event management platform across web and mobile tested for functional stability, regression coverage, API contracts, and load stability.',
    role: 'Software Test Engineer owning test design, JIRA defect tracking, Selenium POM automation, Postman/Swagger API checks, and JMeter load testing.',
    scenarios: [
      'Designed and executed 100+ test cases covering smoke, sanity, functional, UI/UX, and E2E cycles.',
      'Built Selenium WebDriver (Core Java, TestNG, POM) regression scripts cutting manual effort by ~25%.',
      'Validated REST APIs in Postman/Swagger and load-tested workflows in Apache JMeter.'
    ],
    tech: ['Selenium WebDriver', 'Core Java', 'TestNG', 'POM', 'Postman', 'Swagger', 'Apache JMeter', 'JIRA'],
    linkLabel: 'View Experience Timeline',
    linkHref: '#experience',
    linkExternal: false
  },
  'gear-giver': {
    title: 'Gear Giver',
    date: 'Oct 2025 – Dec 2025 · App Innovation Technologies (AIT)',
    overview: 'Mobile sports-gear donation application connecting donors and recipients with cart, fee calculation, shipping logic, and real-time messaging.',
    role: 'QA Engineer leading manual mobile testing, UI/UX verification, payment breakdown checks, Postman API validation, and JIRA defect tracking.',
    scenarios: [
      'Tested donation listing, search, cart, and equipment request flows across mobile states.',
      'Validated handling-fee and shipping-charge calculations and boundary edge cases.',
      'Verified real-time chat delivery, push notifications, and backend REST responses in Postman.'
    ],
    tech: ['Mobile Testing', 'Functional QA', 'UI/UX Testing', 'Postman', 'JIRA'],
    linkLabel: 'View Experience Timeline',
    linkHref: '#experience',
    linkExternal: false
  },
  'design-workflow-utility': {
    title: 'Design Workflow Automation Utility',
    date: 'Sep 2024 – May 2025 · Amman Graphics',
    overview: 'Internal desktop automation utility and batch CLI script suite built to automate high-volume image resizing, renaming, and format conversion.',
    role: 'Developer & Tool Builder implementing Python Pillow/Tkinter tooling integrated with Adobe CLI workflows under Git.',
    scenarios: [
      'Drag-and-drop Tkinter interface for batch image resizing with aspect-ratio preservation.',
      'Automated file renaming rules and multi-format batch conversion.',
      'Improved daily team workflow efficiency by 30%.'
    ],
    tech: ['Python', 'Pillow', 'Tkinter', 'Adobe CLI', 'Git'],
    linkLabel: 'View Experience Timeline',
    linkHref: '#experience',
    linkExternal: false
  },
  'qa-portfolio-suite': {
    title: 'QA Portfolio & E2E Test Suite',
    date: 'Dec 2026 · Open Source',
    overview: 'Personal QA engineering portfolio built with semantic HTML/CSS/JS and verified by automated unit tests and Playwright Chromium E2E tests.',
    role: 'Author and QA Engineer verifying accessibility, light/dark theme switching, modal dialogs, responsive mobile layout, and resume download delivery.',
    scenarios: [
      'Automated Playwright Chromium E2E suite checking navigation, filters, theme toggle, modals, and mobile overflow.',
      'Zero-dependency Node.js unit test suite verifying assets and markup integrity.',
      'Continuous verification on push via GitHub Actions.'
    ],
    tech: ['Playwright E2E', 'node:test', 'HTML5', 'CSS3', 'JavaScript', 'GitHub Actions'],
    linkLabel: 'Open GitHub Repository ↗',
    linkHref: 'https://github.com/Mohannagaraj17/mohan-qa-portfolio',
    linkExternal: true
  }
};

const projectModal = document.getElementById('projectModal');
const projectModalClose = document.getElementById('projectModalClose');
const projectModalTitle = document.getElementById('projectModalTitle');
const projectModalDate = document.getElementById('projectModalDate');
const projectModalOverview = document.getElementById('projectModalOverview');
const projectModalRole = document.getElementById('projectModalRole');
const projectModalScenarios = document.getElementById('projectModalScenarios');
const projectModalTech = document.getElementById('projectModalTech');
const projectModalLink = document.getElementById('projectModalLink');
let lastProjectTrigger = null;

function closeProjectModal() {
  if (!projectModal) return;
  projectModal.hidden = true;
  document.body.style.overflow = '';
  lastProjectTrigger?.focus();
}

document.querySelectorAll('[data-project-open]').forEach((btn) => {
  btn.addEventListener('click', () => {
    const id = btn.getAttribute('data-project-open');
    const details = id ? PROJECT_DETAILS[id] : null;
    if (!projectModal || !details) return;

    lastProjectTrigger = btn;
    if (projectModalTitle) projectModalTitle.textContent = details.title;
    if (projectModalDate) projectModalDate.textContent = details.date;
    if (projectModalOverview) projectModalOverview.textContent = details.overview;
    if (projectModalRole) projectModalRole.textContent = details.role;

    if (projectModalScenarios) {
      projectModalScenarios.textContent = '';
      details.scenarios.forEach((item) => {
        const li = document.createElement('li');
        li.textContent = item;
        projectModalScenarios.appendChild(li);
      });
    }

    if (projectModalTech) {
      projectModalTech.textContent = '';
      details.tech.forEach((t) => {
        const span = document.createElement('span');
        span.className = 'chip';
        span.textContent = t;
        projectModalTech.appendChild(span);
      });
    }

    if (projectModalLink) {
      projectModalLink.textContent = details.linkLabel;
      projectModalLink.href = details.linkHref;
      if (details.linkExternal) {
        projectModalLink.target = '_blank';
        projectModalLink.rel = 'noopener noreferrer';
      } else {
        projectModalLink.removeAttribute('target');
        projectModalLink.removeAttribute('rel');
      }
    }

    projectModal.hidden = false;
    document.body.style.overflow = 'hidden';
    projectModalClose?.focus();
  });
});

projectModalClose?.addEventListener('click', closeProjectModal);
projectModal?.querySelectorAll('[data-close-project-modal="true"]').forEach((el) => {
  el.addEventListener('click', closeProjectModal);
});
projectModalLink?.addEventListener('click', () => {
  if (projectModalLink.getAttribute('target') !== '_blank') {
    closeProjectModal();
  }
});

// Certificate Lightbox Modal
const certModal = document.getElementById('certModal');
const certModalImg = document.getElementById('certModalImg');
const certModalTitle = document.getElementById('certModalTitle');
const certModalClose = document.getElementById('certModalClose');
let lastCertTrigger = null;

function closeCertModal() {
  if (!certModal) return;
  certModal.hidden = true;
  if (certModalImg) certModalImg.src = '';
  lastCertTrigger?.focus();
}

document.querySelectorAll('[data-cert-img]').forEach((trigger) => {
  trigger.addEventListener('click', () => {
    if (!certModal || !certModalImg || !certModalTitle) return;
    lastCertTrigger = trigger;
    certModalImg.src = trigger.getAttribute('data-cert-img') || '';
    certModalImg.alt = trigger.getAttribute('data-cert-title') || 'Certificate';
    certModalTitle.textContent = trigger.getAttribute('data-cert-title') || 'Certificate Preview';
    certModal.hidden = false;
    certModalClose?.focus();
  });
});

certModalClose?.addEventListener('click', closeCertModal);
certModal?.querySelector('[data-close-cert-modal="true"]')?.addEventListener('click', closeCertModal);

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    if (projectModal && !projectModal.hidden) closeProjectModal();
    if (certModal && !certModal.hidden) closeCertModal();
  }
});

// Copy-to-Clipboard Buttons
const copyToast = document.getElementById('copyToast');
document.querySelectorAll('.copy-btn').forEach((btn) => {
  btn.addEventListener('click', async () => {
    const text = btn.getAttribute('data-copy') || '';
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(text);
      }
      if (copyToast) copyToast.textContent = `Copied: ${text}`;
    } catch {
      if (copyToast) copyToast.textContent = `Copy ready: ${text}`;
    }
  });
});

// Contact Form Mailto Composer
const contactForm = document.getElementById('contactForm');
const contactFormStatus = document.getElementById('contactFormStatus');

contactForm?.addEventListener('submit', (e) => {
  e.preventDefault();
  const name = document.getElementById('contactName')?.value.trim() || '';
  const email = document.getElementById('contactEmail')?.value.trim() || '';
  const subject = document.getElementById('contactSubject')?.value.trim() || '';
  const message = document.getElementById('contactMessage')?.value.trim() || '';

  const body = `Name: ${name}\nEmail: ${email}\n\n${message}`;
  const mailtoUrl = `mailto:mohannagaraj2002@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  if (contactFormStatus) {
    contactFormStatus.textContent = 'Opening your email client to send message to mohannagaraj2002@gmail.com...';
  }
  window.location.href = mailtoUrl;
});

// Scroll Progress Bar
const scrollProgressBar = document.getElementById('scrollProgress');
if (scrollProgressBar) {
  let ticking = false;
  const updateProgress = () => {
    const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
    const ratio = maxScroll > 0 ? Math.min(Math.max(window.scrollY / maxScroll, 0), 1) : 0;
    scrollProgressBar.style.width = `${(ratio * 100).toFixed(2)}%`;
    ticking = false;
  };
  window.addEventListener(
    'scroll',
    () => {
      if (!ticking) {
        ticking = true;
        window.requestAnimationFrame(updateProgress);
      }
    },
    { passive: true }
  );
  updateProgress();
}
