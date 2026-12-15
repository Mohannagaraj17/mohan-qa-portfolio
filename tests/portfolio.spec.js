import { test, expect } from '@playwright/test';

test.describe('Mohan QA Portfolio E2E', () => {
  test('renders hero, consistent experience, showcases, and 8 certifications', async ({ page, request }) => {
    await page.goto('/');

    await expect(page).toHaveTitle(/Mohan Nagaraj/);
    await expect(page.getByRole('heading', { level: 1, name: 'Mohan Nagaraj' })).toBeVisible();
    await expect(page.getByText('1.3+ years of QA experience')).toBeVisible();
    await expect(page.locator('#skillsGrid .skill-card')).toHaveCount(8);
    await expect(page.locator('.cert-card')).toHaveCount(8);

    // Verify Resume PDF is downloadable over HTTP 200
    const resumeHref = await page.locator('a[download]').first().getAttribute('href');
    expect(resumeHref).toBe('assets/Mohan_Nagaraj_Resume.pdf');
    const pdfRes = await request.get(`/${resumeHref}`);
    expect(pdfRes.status()).toBe(200);
    expect(pdfRes.headers()['content-type']).toContain('application/pdf');
  });

  test('filters skill cards by category and supports keyboard navigation', async ({ page }) => {
    await page.goto('/');
    await page.locator('#skills').scrollIntoViewIfNeeded();
    await expect(page.locator('#skills')).toHaveClass(/is-inview/);

    await expect(page.locator('#skillsGrid .skill-card:visible')).toHaveCount(8);
    await page.getByRole('tab', { name: 'Security' }).click();
    await expect(page.locator('#skillsGrid .skill-card:visible')).toHaveCount(1);
    await expect(page.getByRole('heading', { name: 'Security', exact: true })).toBeVisible();

    await page.keyboard.press('ArrowRight');
    await expect(page.getByRole('tab', { name: 'Database' })).toBeFocused();
    await expect(page.getByRole('heading', { name: 'Database', exact: true })).toBeVisible();

    await page.getByRole('tab', { name: 'AI Testing' }).click();
    await expect(page.locator('#skillsGrid .skill-card:visible')).toHaveCount(1);
    await expect(page.getByRole('heading', { name: 'AI Testing', exact: true })).toBeVisible();

    await page.getByRole('tab', { name: 'All', exact: true }).click();
    await expect(page.locator('#skillsGrid .skill-card:visible')).toHaveCount(8);
  });

  test('filters project cards by professional/personal scope and toggles QA notes', async ({ page }) => {
    await page.goto('/');

    await expect(page.locator('#projectsGrid .project-card:visible')).toHaveCount(5);
    await expect(page.locator('#projectsGrid .project-card.is-flagship')).toHaveCount(2);

    await page.getByRole('tab', { name: 'Professional' }).click();
    await expect(page.locator('#projectsGrid .project-card:visible')).toHaveCount(4);

    await page.getByRole('tab', { name: 'Personal / OSS' }).click();
    await expect(page.locator('#projectsGrid .project-card:visible')).toHaveCount(1);

    await page.getByRole('tab', { name: 'Web & Mobile QA' }).click();
    await expect(page.locator('#projectsGrid .project-card:visible')).toHaveCount(2);

    const firstCard = page.locator('#projectsGrid .project-card:visible').first();
    const toggle = firstCard.getByRole('button', { name: /QA & Architecture Notes/i });
    const drawer = firstCard.locator('.project-notes');

    await expect(toggle).toHaveAttribute('aria-expanded', 'false');
    await expect(drawer).toBeHidden();
    await toggle.click();
    await expect(toggle).toHaveAttribute('aria-expanded', 'true');
    await expect(drawer).toBeVisible();

    await page.getByRole('tab', { name: /All Projects/i }).click();
    await page.getByRole('button', { name: /View Project Details/i }).click();
    await expect(page.locator('#projectModal')).toBeVisible();
    await expect(page.locator('#projectModalTitle')).toHaveText('PowerConnect AI');
    await page.locator('#projectModalClose').click();
    await expect(page.locator('#projectModal')).toBeHidden();
  });

  test('switches Automation and API showcase tabs', async ({ page }) => {
    await page.goto('/');

    await page.getByRole('tab', { name: 'Playwright JS' }).click();
    await expect(page.locator('[data-showcase-panel="playwright"]')).toBeVisible();

    await page.getByRole('tab', { name: 'Jenkins CI/CD & Reports' }).click();
    await expect(page.locator('[data-showcase-panel="jenkins"]')).toBeVisible();

    await page.getByRole('tab', { name: 'Postman Collections' }).click();
    await expect(page.locator('[data-api-panel="postman"]')).toBeVisible();

    await page.getByRole('tab', { name: 'SQL DB Validation' }).click();
    await expect(page.locator('[data-api-panel="sql"]')).toBeVisible();
  });

  test('toggles dark/light theme, opens cert modal, and copies email', async ({ page }) => {
    await page.goto('/');

    await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
    await page.locator('#themeToggle').click();
    await expect(page.locator('html')).toHaveAttribute('data-theme', 'light');
    await page.locator('#themeToggle').click();
    await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');

    await page.getByRole('button', { name: 'View Certificate' }).first().click();
    await expect(page.locator('#certModal')).toBeVisible();
    await page.locator('#certModalClose').click();
    await expect(page.locator('#certModal')).toBeHidden();

    await page.getByRole('button', { name: 'Copy Email' }).click();
    await expect(page.locator('#copyToast')).toContainText('mohannagaraj2002@gmail.com');
  });

  test('supports mobile navigation without horizontal overflow', async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 812 });
    await page.goto('/');

    const hasOverflow = await page.evaluate(() => {
      return document.documentElement.scrollWidth > document.documentElement.clientWidth;
    });
    expect(hasOverflow).toBe(false);

    await page.locator('#navToggle').click();
    await expect(page.locator('#primaryNav')).toHaveClass(/open/);
  });
});
