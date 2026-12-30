import { execFileSync } from 'node:child_process';
import { existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { defineConfig } from '@playwright/test';

const envFile = fileURLToPath(new URL('.env', import.meta.url));
if (existsSync(envFile)) process.loadEnvFile(envFile);

const baseURL = process.env.BASE_URL;
if (!baseURL) {
  throw new Error('BASE_URL belum diisi. Salin .env.example menjadi .env, lalu isi BASE_URL.');
}

// Mode hemat thread. Diatur di sini supaya berlaku untuk semua cara menjalankan tes.
// Worker dan browser mewarisi batas 2 core ini, jadi thread pool-nya ikut mengecil.
process.env.UV_THREADPOOL_SIZE = '1';
try {
  execFileSync('taskset', ['-a', '-c', '-p', '0,1', String(process.pid)], { stdio: 'pipe' });
} catch (error) {
  console.warn(`Mode hemat: batas 2 core gagal dipasang, tes tetap jalan. ${error}`);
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
    // Tab dan popup baru memakai proses yang sama, jadi jumlah thread tidak ikut naik.
    launchOptions: { args: ['--renderer-process-limit=1'] },
    navigationTimeout: 15_000,
    actionTimeout: 10_000,
    screenshot: 'only-on-failure',
    video: 'off',
    trace: 'off',
  },
});
