import type { ConfigType } from '@plone/registry';
import type { VLibrasSettings } from '@plonegovbr/volto-vlibras';

/**
 * The languages whose translations the build includes. Volto reads the
 * languages of the site from the backend, and the demo site is in Brazilian
 * Portuguese.
 */
export const SUPPORTED_LANGUAGES = ['pt-br', 'en'];

/**
 * The VLibras settings of the demo site. They differ from the defaults, so
 * the demo, and its acceptance tests, show that the settings reach the
 * widget.
 */
export const VLIBRAS_SETTINGS: VLibrasSettings = {
  avatar: 'hosana',
  position: 'L',
  buttonStyle: {
    // The blue of the gov.br design system.
    focusVisibleOutline: '3px solid #1351b4',
  },
  excludedPaths: ['/search'],
};

/**
 * Set the languages of the build and the VLibras settings of the demo site.
 *
 * @param config The Volto configuration.
 * @returns The configuration.
 */
export default function install(config: ConfigType) {
  config.settings.supportedLanguages = SUPPORTED_LANGUAGES;
  config.settings.vlibras = {
    ...config.settings.vlibras,
    ...VLIBRAS_SETTINGS,
  };
  return config;
}
