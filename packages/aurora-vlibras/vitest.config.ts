import { fileURLToPath } from 'node:url';
import { defineConfig } from 'vitest/config';

export default defineConfig({
  resolve: {
    alias: [
      // The shared package, from its source: the tests need no build.
      {
        find: /^@plonegovbr\/vlibras$/,
        replacement: fileURLToPath(
          new URL('../vlibras/src/index.ts', import.meta.url),
        ),
      },
    ],
    // `@plonegovbr/vlibras` is shared with the Volto app, and is linked
    // into this one: use the React of this app.
    dedupe: ['react', 'react-dom'],
  },
  test: {
    globals: true,
    environment: 'jsdom',
    setupFiles: './setupTesting.ts',
    exclude: ['**/node_modules/**'],
  },
});
