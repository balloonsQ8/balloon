import { test, expect } from '@playwright/test';

test('homepage has correct title', async ({ page }) => {
    await page.goto('/');
    await expect(page).toHaveTitle(/Balloonat/);
});

test('can navigate to shop', async ({ page }) => {
    await page.goto('/');
    await page.click('text=Shop Toys');
    await expect(page).toHaveURL(/.*shop/);
});

test('auth pages are accessible', async ({ page }) => {
    await page.goto('/auth/signin');
    await expect(page.locator('h1')).toContainText('Welcome Back');
});
