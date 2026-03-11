import { test, expect } from '@playwright/test';

test.describe('BonoboLab Survey', () => {

  test.beforeEach(async ({ page }) => {
    await page.goto('http://localhost:5173');
  });

  test('loads step 1', async ({ page }) => {
    await expect(page.getByTestId('step-1')).toBeVisible();
    await expect(page.getByTestId('input-name')).toBeVisible();
    await expect(page.getByTestId('input-city')).toBeVisible();
    await expect(page.getByTestId('input-occupation')).toBeVisible();
  });

  test('shows validation errors on empty step 1', async ({ page }) => {
    await page.getByTestId('btn-next').click();
    await expect(page.getByRole('alert').first()).toBeVisible();
  });

  test('completes step 1 and moves to step 2', async ({ page }) => {
    await page.getByTestId('input-name').fill('Aimar');
    await page.getByTestId('input-city').fill('Amsterdam');
    await page.getByTestId('input-occupation').fill('Developer');
    await page.getByTestId('btn-next').click();
    await expect(page.getByTestId('step-2')).toBeVisible();
  });

  test('completes step 2 and moves to step 3', async ({ page }) => {
    // Step 1
    await page.getByTestId('input-name').fill('Aimar');
    await page.getByTestId('input-city').fill('Amsterdam');
    await page.getByTestId('input-occupation').fill('Developer');
    await page.getByTestId('btn-next').click();

    // Step 2
    await page.getByTestId('input-skill-teach').fill('React');
    await page.getByTestId('input-skill-learn').fill('Photography');
    await page.getByTestId('btn-next').click();
    await expect(page.getByTestId('step-3')).toBeVisible();
  });

  test('completes full survey and shows fortuna code', async ({ page }) => {
    // Step 1
    await page.getByTestId('input-name').fill('Aimar');
    await page.getByTestId('input-city').fill('Amsterdam');
    await page.getByTestId('input-occupation').fill('Developer');
    await page.getByTestId('btn-next').click();

    // Step 2
    await page.getByTestId('input-skill-teach').fill('React');
    await page.getByTestId('input-skill-learn').fill('Photography');
    await page.getByTestId('btn-next').click();

    // Step 3
    await page.getByTestId('btn-next').click();

    // Step 4
    await expect(page.getByTestId('step-4')).toBeVisible();
    await expect(page.getByTestId('fortuna-code')).toBeVisible();
    await expect(page.getByText('Thank you, Aimar.')).toBeVisible();
  });
});
