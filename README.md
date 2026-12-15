# Mohan Nagaraj — QA Automation & SDET Portfolio

A fast, zero-build dark-mode portfolio website for **Mohan Nagaraj** (Software Test Engineer / SDET), tested with **Node.js `node:test`** and **Playwright E2E** and ready for **GitHub Pages**.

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

## Deploy Free on GitHub Pages
1. Push this folder to a GitHub repository (e.g. `https://github.com/Mohannagaraj17/mohan-qa-portfolio`).
2. In GitHub **Settings → Pages**, set **Source** to **GitHub Actions**.
3. On every push to `main`, `.github/workflows/ci-pages.yml` runs the unit + Playwright E2E tests and publishes the site live.
