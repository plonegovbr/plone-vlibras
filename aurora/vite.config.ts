import { reactRouter } from '@react-router/dev/vite';
import { defineConfig } from 'vite';
import { PloneAuroraVitePlugin } from '@plone/aurora/vite';

export default defineConfig({
  // `PloneAuroraVitePlugin()` goes before `reactRouter()`.
  plugins: [PloneAuroraVitePlugin(), reactRouter()],
  resolve: {
    tsconfigPaths: true,
    // The add-ons in `../packages` are linked into this app: always use
    // the React of this app.
    dedupe: ['react', 'react-dom'],
  },
  server: {
    port: 3100,
  },
});
