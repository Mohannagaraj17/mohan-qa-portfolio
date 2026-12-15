import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';

const rootDir = process.cwd();
const html = readFileSync(resolve(rootDir, 'index.html'), 'utf8');
const css = readFileSync(resolve(rootDir, 'styles.css'), 'utf8');
const js = readFileSync(resolve(rootDir, 'script.js'), 'utf8');

test('index.html contains Mohan Nagaraj profile, links, and accessibility landmarks', () => {
  assert.match(html, /<h1>Mohan Nagaraj<\/h1>/);
  assert.match(html, /Software Test Engineer &amp; SDET/);
  assert.match(html, /https:\/\/www\.linkedin\.com\/in\/mohan-nagaraj-qa\//);
  assert.match(html, /https:\/\/github\.com\/Mohannagaraj17\/software-tester-job-agent/);
  assert.match(html, /mohannagaraj2002@gmail\.com/);
  assert.match(html, /\+91 63830 46776/);
  assert.match(html, /<main id="main-content">/);
});

test('index.html includes all 5 skill groups, 5 projects, flagship callouts, and 8 certifications', () => {
  const skillCards = html.match(/class="skill-card"/g) || [];
  const projectCards = html.match(/class="project-card(?:\s|")/g) || [];
  const flagshipCards = html.match(/class="project-card is-flagship"/g) || [];
  const impactCallouts = html.match(/class="impact-callout"/g) || [];
  const notesToggles = html.match(/class="notes-toggle"/g) || [];
  const certCards = html.match(/class="cert-card"/g) || [];

  assert.equal(skillCards.length, 5);
  assert.equal(projectCards.length, 5);
  assert.equal(flagshipCards.length, 2);
  assert.equal(impactCallouts.length, 5);
  assert.equal(notesToggles.length, 5);
  assert.equal(certCards.length, 8);
  assert.match(html, /Fundamentals of LLMs/);
  assert.match(html, /Introduction to Playwright/);
});

test('assets reference valid local files and contain no placeholder tokens', () => {
  assert.match(html, /href="styles\.css"/);
  assert.match(html, /src="script\.js"/);
  assert.ok(css.includes('--cyan: #38bdf8'));
  assert.ok(js.includes('data-skill-filter'));
  assert.ok(js.includes('data-project-filter'));
  assert.equal(/\[placeholder\]|TODO|Lorem ipsum/i.test(html), false);
});
