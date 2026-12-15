import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { resolve } from 'node:path';

const rootDir = process.cwd();
const html = readFileSync(resolve(rootDir, 'index.html'), 'utf8');
const css = readFileSync(resolve(rootDir, 'styles.css'), 'utf8');
const js = readFileSync(resolve(rootDir, 'script.js'), 'utf8');

test('index.html has consistent 1.3+ years QA experience, SEO meta, and landmarks', () => {
  assert.match(html, /<h1>Mohan Nagaraj<\/h1>/);
  assert.match(html, /1\.3\+ years of QA experience/);
  assert.match(html, /2\+ years of overall technical experience/);
  assert.equal(/1\.4\+/i.test(html), false, 'Should not contain inconsistent 1.4+ QA experience');
  assert.match(html, /property="og:title"/);
  assert.match(html, /rel="canonical"/);
  assert.match(html, /<main id="main-content">/);
});

test('index.html includes all 8 skill categories, 5 projects, showcases, GitHub, and 8 certs', () => {
  const skillCards = html.match(/class="skill-card"/g) || [];
  const projectCards = html.match(/class="project-card(?:\s|")/g) || [];
  const flagshipCards = html.match(/class="project-card is-flagship"/g) || [];
  const certCards = html.match(/class="cert-card(?:\s|")/g) || [];

  assert.equal(skillCards.length, 8);
  assert.equal(projectCards.length, 5);
  assert.equal(flagshipCards.length, 2);
  assert.equal(certCards.length, 8);
  assert.match(html, /id="automation-showcase"/);
  assert.match(html, /id="api-showcase"/);
  assert.match(html, /id="ai-security"/);
  assert.match(html, /id="github"/);
});

test('local resume PDF and certificate assets exist on disk', () => {
  const requiredAssets = [
    'assets/Mohan_Nagaraj_Resume.pdf',
    'assets/certs/hf-fundamentals-llm.webp',
    'assets/certs/tau-intro-playwright.jpg',
    'assets/certs/tau-service-apis.jpg',
    'assets/certs/tau-visual-testing.jpg'
  ];

  for (const rel of requiredAssets) {
    assert.equal(existsSync(resolve(rootDir, rel)), true, `Missing asset: ${rel}`);
  }
});

test('assets reference valid local files and contain no placeholder tokens', () => {
  assert.match(html, /href="styles\.css"/);
  assert.match(html, /src="script\.js"/);
  assert.ok(css.includes('html[data-theme="light"]'));
  assert.ok(js.includes('data-showcase-tab'));
  assert.ok(js.includes('data-api-tab'));
  assert.equal(/\[placeholder\]|TODO|Lorem ipsum/i.test(html), false);
});

test('futuristic SDET dashboard elements and reduced-motion rules are wired', () => {
  const thumbs = html.match(/class="project-thumb-wrap/g) || [];
  const detailButtons = html.match(/data-project-open="/g) || [];
  assert.equal(thumbs.length, 5);
  assert.equal(detailButtons.length, 5);
  assert.match(html, /data-featured="true"/);
  assert.match(html, /id="projectModal"/);
  assert.match(html, /id="scrollProgress"/);
  assert.match(html, /id="statsDashboard"/);
  assert.match(html, /class="report-preview report-dashboard"/);
  assert.ok(css.includes('@media (prefers-reduced-motion: reduce)'));
  assert.ok(css.includes('backdrop-filter: blur('));
  assert.ok(css.includes('grid-template-columns: repeat(3, minmax(0, 1fr))'));
  assert.ok(js.includes('scrollProgressBar'));
  assert.ok(js.includes('runMetricCounters'));
  assert.ok(js.includes('PROJECT_DETAILS'));
});
