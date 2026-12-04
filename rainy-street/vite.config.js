import { defineConfig } from 'vite';

export default defineConfig({
  server: { host: '0.0.0.0' },
  preview: { host: '0.0.0.0' },
  // Keep the bare `three` import external so the browser resolves it through
  // the import map in index.html instead of bundling a second copy.
  optimizeDeps: { exclude: ['three'] },
  build: {
    rollupOptions: {
      external: ['three'],
    },
  },
});
