import { test, expect } from '@playwright/test';

// Hanya memastikan server, jaringan, dan browser siap. Tidak login dan tidak menguji fitur.
test('smoke: halaman login bisa dibuka', async ({ page }, testInfo) => {
  await test.step('Buka halaman login', async () => {
    const response = await page.goto('');
    expect(response?.status(), 'status HTTP halaman login').toBe(200);
  });

  await test.step('Kolom password tampil', async () => {
    await expect(page.locator('input[type="password"]').first()).toBeVisible();
  });

  await page.screenshot({ path: testInfo.outputPath('login.png'), fullPage: true });
});
