import type { ConfigType } from '@plone/registry';

/**
 * Start `config.settings.vlibras`, keeping the settings an add-on gave
 * before this one. Empty settings mean the defaults of the widget.
 *
 * @param config The Volto configuration.
 * @returns The configuration.
 */
export default function install(config: ConfigType): ConfigType {
  config.settings.vlibras = { ...config.settings.vlibras };
  return config;
}
