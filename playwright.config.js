import { defineConfig } from '@playwright/test';

export default defineConfig({
  testDir: './e2e',
  use: { baseURL: 'http://127.0.0.1:5517', channel: 'chrome' },
  webServer: [
    { command: 'npm --prefix ../server start', port: 5500, env: { PORT: '5500' } },
    { command: 'npm run dev -- --host 127.0.0.1 --port 5517 --strictPort', url: 'http://127.0.0.1:5517', env: { API_PROXY_TARGET: 'http://127.0.0.1:5500' } }
  ]
});
