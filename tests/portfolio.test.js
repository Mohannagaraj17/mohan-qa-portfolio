import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { resolve } from 'node:path';

const rootDir = process.cwd();
const html = readFileSync(resolve(rootDir, 'index.html'), 'utf8');
const css = readFileSync(resolve(rootDir, 'styles.css'), 'utf8');
const js = readFileSync(resolve(rootDir, 'script.js'), 'utf8');

test('index.html has Mohan branding, SEO meta, and neo-brutalist sections', () => {
  assert.match(html, /<h1 class="hero-name">Mohan<\/h1>/);
  assert.match(html, /1\.3\+ years of dedicated QA experience/);
  assert.match(html, /property="og:title"/);
  assert.match(html, /rel="canonical"/);
  assert.match(html, /<main id="main-content">/);
  for (const id of ['home', 'about', 'skills', 'experience', 'projects', 'education', 'certifications', 'resume', 'contact']) {
    assert.match(html, new RegExp(`id="${id}"`), `Missing section #${id}`);
  }
});

test('index.html includes 6 skill cards, 6 project cards, and 8 cert cards', () => {
  const skillCards = html.match(/class="doodle-card skill-card"/g) || [];
  const projectCards = html.match(/class="doodle-card project-card"/g) || [];
  const certCards = html.match(/class="doodle-card cert-card"/g) || [];

  assert.equal(skillCards.length, 6);
  assert.equal(projectCards.length, 6);
  assert.equal(certCards.length, 8);
});

test('local resume PDF, profile photo, and certificate assets exist on disk', () => {
  const requiredAssets = [
    'assets/Mohan_Software_Test_Engineer_Resume.pdf',
    'assets/mohan-profile.jpg',
    'assets/certs/hf-fundamentals-llm.webp',
    'assets/certs/tau-intro-playwright.jpg',
    'assets/certs/tau-service-apis.jpg',
    'assets/certs/tau-visual-testing.jpg'
  ];

  for (const rel of requiredAssets) {
    assert.equal(existsSync(resolve(rootDir, rel)), true, `Missing asset: ${rel}`);
  }
  assert.match(html, /src="assets\/mohan-profile\.jpg"/);
});

test('assets, themes, modals, and reduced-motion rules are wired with no placeholders', () => {
  assert.match(html, /href="styles\.css"/);
  assert.match(html, /src="script\.js"/);
  assert.match(html, /id="projectModal"/);
  assert.match(html, /id="certModal"/);
  assert.match(html, /id="contactForm"/);
  assert.ok(css.includes('html.dark'));
  assert.ok(css.includes('.underline-doodle::after'));
  assert.ok(css.includes('@media (prefers-reduced-motion: reduce)'));
  assert.ok(js.includes('PROJECT_DETAILS'));
  assert.ok(js.includes('applyTheme'));
  assert.equal(/\[placeholder\]|TODO|Lorem ipsum/i.test(html), false);
});
