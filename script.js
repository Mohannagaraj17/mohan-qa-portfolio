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

// Interactive Project Details Modal
const PROJECT_DETAILS = {
  'powerconnect-ai': {
    title: 'PowerConnect AI',
    date: 'Dec 2025 – Dec 2026',
    badges: [
      { label: 'Professional · AIT', cls: 'scope-badge scope-pro' },
      { label: 'AI & Enterprise', cls: 'project-badge' },
      { label: 'Featured Project', cls: 'flagship-badge' }
    ],
    impactTitle: '5 Enterprise Integrations + Voice, Call/IVR & Agentic AI QA',
    achievements: 'Validated Voice AI, inbound/outbound Call & IVR call flows, Agentic AI, AI Assistant, External Chatbot, Dispatcher 360, and AI-initiated reminder calls across Oracle, SAP, NorthStar, Jomar, and AUS.',
    overview: 'Enterprise AI communications platform uniting Voice AI, automated Call & IVR call flows, Agentic AI, AI Assistant, and external chatbots with utility/ERP back-office systems.',
    role: 'Software Test Engineer responsible for end-to-end functional, Call/IVR flow, AI/LLM response, automation, API integration, and security testing at AIT.',
    approach: 'Combined Call/IVR call-tree & conversational intent/LLM validation with UI automation (Selenium Java + Playwright JS), REST/SOAP contract checks, and Burp Suite security testing.',
    framework: 'Hybrid Page Object Model in Selenium WebDriver (Java + TestNG) and Playwright (JavaScript), integrated with Jenkins CI/CD regression pipelines.',
    scenarios: [
      'Inbound & outbound Call and IVR call flows: menu/DTMF navigation, voice intent routing, silence/timeout fallback prompts, call handoffs, and call completion states.',
      'AI-initiated reminder calls, Agentic AI workflows, and Dispatcher 360 orchestration transitions.',
      'LLM intent accuracy, fallback handling, and response grounding / hallucination edge cases.',
      'ERP/system sync checks across Oracle, SAP, NorthStar, Jomar, and AUS endpoints via Postman & REST Assured.',
      'OWASP-focused Burp Suite security checks (authentication, authorization/RBAC, SQLi/XSS input checks).'
    ],
    challenges: 'Validating live Voice/IVR call routing and non-deterministic LLM replies alongside strict ERP data contracts; solved by verifying IVR fallback branches, asserting intent constraints, and validating deterministic API/DB post-conditions.',
    tech: ['Selenium WebDriver', 'Playwright', 'Java', 'JavaScript', 'TestNG', 'REST Assured', 'Postman', 'Burp Suite', 'Jenkins', 'Voice AI / IVR Call QA'],
    linkLabel: 'View AI & Security QA →',
    linkHref: '#ai-security',
    linkExternal: false,
    privacyNote: 'Sanitized architecture preview (confidential client screenshots & proprietary data excluded).'
  },
  'job-finder-agent': {
    title: 'Software Tester Job-Finder Agent',
    date: 'Dec 2026 – Present',
    badges: [
      { label: 'Personal / Open Source', cls: 'scope-badge scope-personal' },
      { label: 'Node.js Tooling', cls: 'project-badge' },
      { label: 'Flagship', cls: 'flagship-badge' }
    ],
    impactTitle: 'Zero-Dep Automation Framework · 8/8 Unit Tests Passing',
    achievements: 'Automated multi-source QA job ingestion (JSON/RSS + Greenhouse/Lever/AshbyHQ), optional Playwright scraping, boundary-aware scoring, and daily email digest runs.',
    overview: 'Open-source Node.js job discovery and resume-matching utility built specifically for Software Tester / QA Automation opportunities.',
    role: 'Solo creator, developer, and SDET designing the modular ingestion, skill matching, Playwright scraper, and automated test suite.',
    approach: 'Tested feed parsing, boundary-aware skill matching, and cross-board deduplication deterministically using native Node.js node:test assertions.',
    framework: 'Zero-dependency Node.js CLI architecture with optional Playwright Chromium browser scraping and native node:test unit verification.',
    scenarios: [
      'Multi-board API and RSS XML parsing without external parser dependencies.',
      'Boundary-aware QA skill scoring and seniority filtering across job descriptions.',
      'Cross-source URL and normalized title deduplication across repeat runs.',
      'Optional headless Playwright scraping for JavaScript-rendered company career pages.'
    ],
    challenges: 'Avoiding false-positive skill matches and duplicate job alerts across multiple ATS boards; solved via boundary-aware regex matching and deterministic URL/title normalization tested with 8/8 unit tests.',
    tech: ['Playwright', 'JavaScript', 'Node.js', 'REST APIs', 'RSS/XML', 'node:test', 'Git'],
    linkLabel: 'View GitHub Repo →',
    linkHref: 'https://github.com/Mohannagaraj17/software-tester-job-agent',
    linkExternal: true,
    privacyNote: 'Open-source repository hosted publicly on GitHub.'
  },
  'my-cookie-family': {
    title: 'My Cookie Family',
    date: 'Sep 2025 – Nov 2025',
    badges: [
      { label: 'Professional · AIT', cls: 'scope-badge scope-pro' },
      { label: 'Web & Mobile QA', cls: 'project-badge' }
    ],
    impactTitle: '100+ Test Cases · ~25% Manual Regression Effort Reduced',
    achievements: 'Designed and executed 100+ functional/regression test cases, automated core web suites with Selenium TestNG POM (~25% effort saved), and ran Postman + JMeter validation.',
    overview: 'Web and mobile family task and event management application tested across release cycles for functional stability, API correctness, and load behavior.',
    role: 'Software Test Engineer owning test case design, defect tracking in JIRA, Selenium POM scripting, API verification, and JMeter load testing.',
    approach: 'Layered smoke, sanity, functional, UI/UX, and E2E release cycles paired with TestNG automation and API/load test plans.',
    framework: 'Selenium WebDriver with Core Java, TestNG suites, and Page Object Model (POM) encapsulating reusable page locators and SoftAssert checks.',
    scenarios: [
      '100+ test cases covering onboarding, task creation, shared schedules, and event notifications.',
      'Smoke & regression suites automated via TestNG POM across critical web journeys.',
      'REST API contract and response checks using Postman collections & Swagger specs.',
      'Concurrency and response-time validation under load via Apache JMeter.'
    ],
    challenges: 'Repetitive manual regression across frequent release builds slowed validation; introducing modular POM page classes cut manual regression effort by ~25%.',
    tech: ['Selenium WebDriver', 'Java', 'TestNG', 'POM', 'Postman', 'Swagger', 'JMeter', 'JIRA'],
    linkLabel: 'View Selenium POM Architecture →',
    linkHref: '#automation-showcase',
    linkExternal: false,
    privacyNote: 'Sanitized QA matrix view (client UI screens withheld under confidentiality).'
  },
  'gear-giver': {
    title: 'Gear Giver',
    date: 'Oct 2025 – Dec 2025',
    badges: [
      { label: 'Professional · AIT', cls: 'scope-badge scope-pro' },
      { label: 'Mobile App QA', cls: 'project-badge' }
    ],
    impactTitle: 'End-to-End Mobile, Payment Fee & Real-Time Chat QA',
    achievements: 'Verified end-to-end donation, search, cart, fee calculation, shipping logic, real-time chat, push notifications, and Postman backend API endpoints.',
    overview: 'Mobile sports-gear donation platform connecting donors and recipients with cart workflows, fee calculations, shipping rules, and real-time messaging.',
    role: 'QA Engineer leading manual mobile testing, UI/UX verification, payment breakdown validation, API checks, and defect reporting in JIRA.',
    approach: 'Device-based functional and UI/UX walkthroughs verified against backend REST API payloads in Postman and multi-state fee edge cases.',
    framework: 'Structured mobile E2E test suites backed by Postman API validation collections and JIRA defect lifecycle tracking.',
    scenarios: [
      'Gear listing creation, search filtering, donation cart management, and equipment request approvals.',
      'Accurate checkout fee math across handling fees, shipping charges, and total summaries.',
      'Real-time bidirectional chat delivery and push notification routing across states.',
      'Postman API validation for cart sync, listing status updates, and notification payloads.'
    ],
    challenges: 'Synchronizing asynchronous chat notifications and multi-component fee totals across mobile states; resolved through boundary value tests on fee formulas and API response checks.',
    tech: ['Mobile Testing', 'Functional QA', 'UI/UX Testing', 'Postman', 'JIRA'],
    linkLabel: 'View Experience Timeline →',
    linkHref: '#experience',
    linkExternal: false,
    privacyNote: 'Sanitized mobile E2E coverage view (proprietary client screens omitted).'
  },
  'design-workflow-utility': {
    title: 'Design Workflow Automation Utility',
    date: 'Sep 2024 – May 2025',
    badges: [
      { label: 'Professional · Amman Graphics', cls: 'scope-badge scope-pro' },
      { label: 'Python Tooling', cls: 'project-badge' }
    ],
    impactTitle: '30% Workflow Efficiency Gain in Daily Operations',
    achievements: 'Replaced repetitive manual resizing, renaming, and file conversions using a Tkinter drag-and-drop GUI + Pillow engine and Adobe CLI integration.',
    overview: 'Internal desktop automation utility and batch CLI script suite built at Amman Graphics to streamline high-volume print/digital image preparation.',
    role: 'Developer & Tool Builder designing requirements, implementing the Python Pillow/Tkinter tool, testing batch outputs, and maintaining scripts in Git.',
    approach: 'Validated dimension accuracy, aspect ratios, filename sanitization, and format outputs across batch folders before rollout.',
    framework: 'Python 3 desktop GUI (Tkinter) + Pillow image processing backend integrated with Adobe CLI batch commands under Git version control.',
    scenarios: [
      'Drag-and-drop multi-file ingestion for bulk image resizing and aspect-ratio preservation.',
      'Automated batch renaming rules and multi-format conversion workflows.',
      'Error handling for unsupported/corrupt input files and Adobe CLI handoff.'
    ],
    challenges: 'Manual repetitive file resizing slowed production turnarounds; automating batch operations in a one-step Tkinter GUI improved team workflow efficiency by 30%.',
    tech: ['Python', 'Pillow', 'Tkinter', 'CLI Automation', 'Git'],
    linkLabel: 'View Experience Timeline →',
    linkHref: '#experience',
    linkExternal: false,
    privacyNote: 'Sanitized workflow pipeline preview (internal company tooling).'
  }
};

const projectModal = document.getElementById('projectModal');
const projectModalClose = document.getElementById('projectModalClose');
const projectModalBadges = document.getElementById('projectModalBadges');
const projectModalTitle = document.getElementById('projectModalTitle');
const projectModalDate = document.getElementById('projectModalDate');
const projectModalPreview = document.getElementById('projectModalPreview');
const projectModalImpactTitle = document.getElementById('projectModalImpactTitle');
const projectModalAchievements = document.getElementById('projectModalAchievements');
const projectModalOverview = document.getElementById('projectModalOverview');
const projectModalRole = document.getElementById('projectModalRole');
const projectModalApproach = document.getElementById('projectModalApproach');
const projectModalFramework = document.getElementById('projectModalFramework');
const projectModalScenarios = document.getElementById('projectModalScenarios');
const projectModalChallenges = document.getElementById('projectModalChallenges');
const projectModalTech = document.getElementById('projectModalTech');
const projectModalLink = document.getElementById('projectModalLink');
const projectModalPrivacyNote = document.getElementById('projectModalPrivacyNote');
let lastProjectTrigger = null;

function closeProjectModal() {
  if (!projectModal) return;
  projectModal.hidden = true;
  document.body.style.overflow = '';
  if (projectModalPreview) projectModalPreview.textContent = '';
  if (lastProjectTrigger && typeof lastProjectTrigger.focus === 'function') {
    lastProjectTrigger.focus();
  }
}

function openProjectModal(projectId, triggerBtn) {
  const details = PROJECT_DETAILS[projectId];
  if (!projectModal || !details) return;
  lastProjectTrigger = triggerBtn || null;

  if (projectModalTitle) projectModalTitle.textContent = details.title;
  if (projectModalDate) projectModalDate.textContent = details.date;
  if (projectModalImpactTitle) projectModalImpactTitle.textContent = details.impactTitle;
  if (projectModalAchievements) projectModalAchievements.textContent = details.achievements;
  if (projectModalOverview) projectModalOverview.textContent = details.overview;
  if (projectModalRole) projectModalRole.textContent = details.role;
  if (projectModalApproach) projectModalApproach.textContent = details.approach;
  if (projectModalFramework) projectModalFramework.textContent = details.framework;
  if (projectModalChallenges) projectModalChallenges.textContent = details.challenges;
  if (projectModalPrivacyNote) projectModalPrivacyNote.textContent = details.privacyNote;

  if (projectModalBadges) {
    projectModalBadges.textContent = '';
    details.badges.forEach((b) => {
      const span = document.createElement('span');
      span.className = b.cls;
      span.textContent = b.label;
      projectModalBadges.appendChild(span);
    });
  }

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

  if (projectModalPreview) {
    projectModalPreview.textContent = '';
    const cardSvg = document.querySelector(`.project-card[data-project-id="${projectId}"] .project-thumb-wrap svg`);
    if (cardSvg) {
      projectModalPreview.appendChild(cardSvg.cloneNode(true));
    }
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
}

document.querySelectorAll('[data-project-open]').forEach((btn) => {
  btn.addEventListener('click', () => {
    const id = btn.getAttribute('data-project-open');
    if (id) openProjectModal(id, btn);
  });
});

projectModalClose?.addEventListener('click', closeProjectModal);
projectModal?.querySelectorAll('[data-close-project-modal="true"]').forEach((el) => {
  el.addEventListener('click', closeProjectModal);
});
projectModalLink?.addEventListener('click', () => {
  if (!PROJECT_DETAILS[lastProjectTrigger?.getAttribute('data-project-open') || '']?.linkExternal) {
    closeProjectModal();
  }
});
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && projectModal && !projectModal.hidden) {
    closeProjectModal();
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
