import { fileURLToPath } from 'node:url';
import tailwindcss from '@tailwindcss/vite';
import { defineConfig } from 'vite';

/**
 * The Vite configuration of the Storybook, instead of the app's
 * `vite.config.ts`: the app's plugins build a React Router app, which a
 * Storybook isn't.
 */
export default defineConfig({
  plugins: [tailwindcss()],
  resolve: {
    alias: [
      // The stories use the source of @plonegovbr/vlibras, not its build:
      // the Storybook reloads when it changes, without building it.
      {
        find: /^@plonegovbr\/vlibras$/,
        replacement: fileURLToPath(
          new URL('../../packages/vlibras/src/index.ts', import.meta.url),
        ),
      },
    ],
    // Resolve these from this app, wherever the importing file is: the
    // packages in `../packages` don't install Storybook, and
    // `../packages/vlibras` is shared with the Volto app.
    dedupe: ['react', 'react-dom', 'storybook', '@storybook/addon-docs'],
  },
});
