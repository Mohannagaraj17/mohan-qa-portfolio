import { test, expect } from '@playwright/test';

test.describe('Mohan QA Portfolio E2E', () => {
  test('renders hero, career timeline, and certifications', async ({ page }) => {
    await page.goto('/');

    await expect(page).toHaveTitle(/Mohan Nagaraj/);
    await expect(page.getByRole('heading', { level: 1, name: 'Mohan Nagaraj' })).toBeVisible();
    await expect(page.getByText('Software Test Engineer & SDET')).toBeVisible();
    await expect(page.locator('.cert-card')).toHaveCount(8);
  });

  test('filters skill cards by category', async ({ page }) => {
    await page.goto('/');

    await expect(page.locator('#skillsGrid .skill-card:visible')).toHaveCount(5);
    await page.getByRole('tab', { name: 'AI / LLM QA' }).click();
    await expect(page.locator('#skillsGrid .skill-card:visible')).toHaveCount(1);
    await expect(page.getByRole('heading', { name: /AI & LLM Application Testing/i })).toBeVisible();

    await page.getByRole('tab', { name: 'All', exact: true }).click();
    await expect(page.locator('#skillsGrid .skill-card:visible')).toHaveCount(5);
  });

  test('filters project cards by tag', async ({ page }) => {
    await page.goto('/');

    await expect(page.locator('#projectsGrid .project-card:visible')).toHaveCount(5);
    await page.getByRole('tab', { name: 'Web & Mobile QA' }).click();
    await expect(page.locator('#projectsGrid .project-card:visible')).toHaveCount(2);
    await expect(page.getByRole('heading', { name: /Gear Giver/i })).toBeVisible();
  });

  test('copies contact email and updates status toast', async ({ page }) => {
    await page.goto('/');

    await page.getByRole('button', { name: 'Copy Email' }).click();
    await expect(page.locator('#copyToast')).toContainText('mohannagaraj2002@gmail.com');
  });
});
