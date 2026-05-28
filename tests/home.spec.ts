import { test, expect } from '@playwright/test';

test('homepage carrega corretamente', async ({ page }) => {
  await page.goto('/');

  await expect(page.locator('body')).toBeVisible();
  await expect(page.locator('h1')).toBeVisible();
});

test('página possui pelo menos um CTA visível', async ({ page }) => {
  await page.goto('/');

  const buttons = page.locator('a, button');

  await expect(buttons.first()).toBeVisible();
});

test('não há overflow horizontal no mobile', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });

  await page.goto('/');

  const hasOverflow = await page.evaluate(() => {
    return (
      document.documentElement.scrollWidth >
      document.documentElement.clientWidth
    );
  });

  expect(hasOverflow).toBe(false);
});