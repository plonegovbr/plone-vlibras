import type { VLibrasSettings } from '@plonegovbr/vlibras';

declare module '@plone/types' {
  interface SettingsConfig {
    /**
     * The settings of the VLibras widget. See `VLibrasSettings` in
     * `@plonegovbr/vlibras`: every setting is optional.
     */
    vlibras?: VLibrasSettings;
  }
}

export type { VLibrasSettings };
