import { defineConfig } from 'vite';

const isThreeImport = (source) => source === 'three' || source.startsWith('three/');

export default defineConfig({
  plugins: [
    {
      name: 'externalize-three-importmap-specifiers',
      enforce: 'pre',
      resolveId(source) {
        // Preserve bare Three.js imports so the browser import map resolves them
        // identically in the Vite dev server and the production build.
        if (isThreeImport(source)) {
          return { id: source, external: true };
        }
        return null;
      },
    },
  ],
  server: { host: '0.0.0.0' },
  preview: { host: '0.0.0.0' },
  optimizeDeps: { exclude: ['three'] },
});
