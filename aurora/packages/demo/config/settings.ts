import type { ConfigType } from '@plone/registry';
import type { VLibrasSettings } from '@plonegovbr/aurora-vlibras';

/** The languages of the interface: the demo site is in Brazilian Portuguese. */
export const SUPPORTED_LANGUAGES = ['en', 'pt-BR'];

/**
 * The language of a browser that asks for none of them, and the fallback of a
 * missing translation. Plone Aurora's Brazilian Portuguese catalog doesn't
 * translate every message yet: with `pt-BR` here, those would show as keys.
 */
export const DEFAULT_LANGUAGE = 'en';

/**
 * The VLibras settings of the demo site, the same as the Volto app's. They
 * differ from the defaults, so the demo, and its acceptance tests, show that
 * the settings reach the widget.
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
 * Set the languages of the interface and the VLibras settings of the demo
 * site. Plone Aurora supports only English unless the app's configuration
 * adds more.
 *
 * @param config The Plone Aurora configuration.
 * @returns The configuration.
 */
export default function install(config: ConfigType) {
  config.settings.supportedLanguages = SUPPORTED_LANGUAGES;
  config.settings.defaultLanguage = DEFAULT_LANGUAGE;
  const settings = config.settings as { vlibras?: VLibrasSettings };
  settings.vlibras = { ...settings.vlibras, ...VLIBRAS_SETTINGS };
  return config;
}
