import { test, expect } from '@playwright/test';

test.describe('Mohan QA Portfolio E2E', () => {
  test('renders hero, sections, 6 skills, 6 projects, 8 certifications, and downloadable resume PDF', async ({ page, request }) => {
    await page.goto('/');

    await expect(page).toHaveTitle(/Mohan \| Software Test Engineer/);
    await expect(page.getByRole('heading', { level: 1, name: 'Mohan' })).toBeVisible();
    await expect(page.locator('#skillsGrid .skill-card')).toHaveCount(6);
    await expect(page.locator('#projectsGrid .project-card')).toHaveCount(6);
    await expect(page.locator('.cert-card')).toHaveCount(8);

    const resumeHref = await page.locator('a[download]').first().getAttribute('href');
    expect(resumeHref).toBe('assets/Mohan_Software_Test_Engineer_Resume.pdf');
    const pdfRes = await request.get(`/${resumeHref}`);
    expect(pdfRes.status()).toBe(200);
    expect(pdfRes.headers()['content-type']).toContain('application/pdf');
  });

  test('filters project cards and opens project details modal', async ({ page }) => {
    await page.goto('/');

    await expect(page.locator('#projectsGrid .project-card:visible')).toHaveCount(6);

    await page.getByRole('tab', { name: 'Professional' }).click();
    await expect(page.locator('#projectsGrid .project-card:visible')).toHaveCount(4);

    await page.getByRole('tab', { name: 'Open Source' }).click();
    await expect(page.locator('#projectsGrid .project-card:visible')).toHaveCount(2);

    await page.getByRole('tab', { name: /All Projects/i }).click();
    await expect(page.locator('#projectsGrid .project-card:visible')).toHaveCount(6);

    await page.getByRole('button', { name: 'View Details' }).first().click();
    await expect(page.locator('#projectModal')).toBeVisible();
    await expect(page.locator('#projectModalTitle')).toHaveText('PowerConnect AI');
    await page.locator('#projectModalClose').click();
    await expect(page.locator('#projectModal')).toBeHidden();
  });

  test('toggles light/dark theme, opens cert modal, and copies email', async ({ page }) => {
    await page.goto('/');

    await expect(page.locator('html')).toHaveAttribute('data-theme', 'light');
    await page.locator('#themeToggle').click();
    await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
    await page.locator('#themeToggle').click();
    await expect(page.locator('html')).toHaveAttribute('data-theme', 'light');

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
