import { defineConfig } from 'vitest/config';

// Its own configuration: without it, Vitest would read the app's
// `vite.config.ts`, two folders up, which builds a React Router app.
export default defineConfig({
  test: {
    environment: 'node',
    include: ['**/*.test.ts'],
    exclude: ['**/node_modules/**'],
  },
});
