import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Browsers save progress per address, port included. A fixed port means the
// ticks are still there next time, instead of Vite moving to a free port.
const server = { port: 5180, strictPort: true };

export default defineConfig({
  plugins: [react()],
  base: './',
  envPrefix: 'SILKSONG_', // Lets the page read SILKSONG_SNAPSHOT from .env.
  server,
  preview: server,
});
