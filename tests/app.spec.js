// @ts-check
import { test, expect } from '@playwright/test';

const BASE = 'http://localhost:5173';

test.describe('App (Vite + React)', () => {
  test('renders main heading and logos', async ({ page }) => {
    await page.goto(BASE);

    await expect(page.getByRole('heading', { level: 1 })).toHaveText('Vite + React');

    // The logos should be present with correct alt text
    await expect(page.getByAltText('Vite logo')).toBeVisible();
    await expect(page.getByAltText('React logo')).toBeVisible();
  });

  test('counter button increments', async ({ page }) => {
    await page.goto(BASE);

    const button = page.getByRole('button', { name: /count is \d+/i });
    await expect(button).toHaveText(/count is 0/i);

    await button.click();
    await expect(button).toHaveText(/count is 1/i);
  });
});
