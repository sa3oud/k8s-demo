import { test, expect } from '@playwright/test';

test.describe('Button component', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('http://localhost:6006/iframe.html?id=components-button--primary');
  });
  test('renders primary button', async ({ page }) => {
    const button = page.getByRole('button', { name: 'Button' });
    await expect(button).toBeVisible();
    await expect(button).toHaveClass(/ds-button--primary/);
  });
  test('button is clickable', async ({ page }) => {
    await page.getByRole('button', { name: 'Button' }).click();
  });
});

test.describe('Button - Loading state', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('http://localhost:6006/iframe.html?id=components-button--loading');
  });
  test('disabled when loading', async ({ page }) => {
    const button = page.getByRole('button');
    await expect(button).toBeDisabled();
    await expect(button).toHaveAttribute('aria-busy', 'true');
  });
});

test.describe('Button - Disabled state', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('http://localhost:6006/iframe.html?id=components-button--disabled');
  });
  test('is disabled', async ({ page }) => {
    await expect(page.getByRole('button')).toBeDisabled();
  });
});
