# Mohan — Software Test Engineer Portfolio

A responsive, zero-build neo-brutalist portfolio website for **Mohan** (Software Test Engineer / QA Automation Engineer) with light & dark mode, interactive project & certificate modals, Node.js `node:test` unit tests, and Playwright E2E tests.

## Local Preview
```powershell
cd C:\Users\Mohan\.gemini\antigravity\scratch\mohan-qa-portfolio
node scripts/serve.js
```
Open `http://127.0.0.1:4175` in your browser.

## Run Tests
```powershell
# Zero-dependency unit tests
node --test tests/portfolio.test.js

# Optional: Playwright E2E tests
npm.cmd install
npx.cmd playwright install chromium
npm.cmd run test:e2e
```
