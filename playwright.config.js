import { defineConfig } from '@playwright/test';

const PORT = 5181;

export default defineConfig({
  testDir: 'tests',
  fullyParallel: true,
  workers: 4,
  reporter: 'list',
  use: {
    baseURL: `http://localhost:${PORT}`,
    contextOptions: { reducedMotion: 'reduce' }, // No waiting for smooth scrolling.
    channel: 'msedge', // Uses the installed Edge, so no browser download.
  },
  webServer: {
    command: `npm run dev -- --port ${PORT}`,
    env: { SILKSONG_SNAPSHOT: '' }, // Start with nothing ticked, whatever .env says.
    url: `http://localhost:${PORT}`,
  },
});
