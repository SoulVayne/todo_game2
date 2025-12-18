import { test, expect } from '@playwright/test';

test('Codegen: add and complete todos', async ({ page }) => {
  await page.goto('https://demo.playwright.dev/todomvc/');

  await page.getByPlaceholder('What needs to be done?').fill('Write Code');
  await page.getByPlaceholder('What needs to be done?').press('Enter');

  await page.getByPlaceholder('What needs to be done?').fill('Test App');
  await page.getByPlaceholder('What needs to be done?').press('Enter');

  await page.locator('.todo-list li', { hasText: 'Write Code' })
            .locator('input[type="checkbox"]')
            .check();

  await expect(page.locator('.todo-list li', { hasText: 'Write Code' })).toBeVisible();
  await expect(page.locator('.todo-list li', { hasText: 'Test App' })).toBeVisible();
});
