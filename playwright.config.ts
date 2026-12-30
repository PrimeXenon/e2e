import { existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { defineConfig } from '@playwright/test';

const envFile = fileURLToPath(new URL('.env', import.meta.url));
if (existsSync(envFile)) process.loadEnvFile(envFile);

const baseURL = process.env.BASE_URL;
if (!baseURL) {
  throw new Error('BASE_URL belum diisi. Salin .env.example menjadi .env, lalu isi BASE_URL.');
}

export default defineConfig({
  testDir: './test',
  // Kuota devel hanya 300 thread per user, jadi tes selalu berjalan satu per satu.
  workers: 1,
  // Tanpa retry supaya tes yang tidak stabil terlihat, bukan tertutup.
  retries: 0,
  timeout: 30_000,
  reporter: 'list',
  use: {
    baseURL,
    browserName: 'chromium',
    navigationTimeout: 15_000,
    actionTimeout: 10_000,
    screenshot: 'only-on-failure',
    video: 'off',
    trace: 'off',
  },
});
