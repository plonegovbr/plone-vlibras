import type { ConfigType } from '@plone/registry';
import type { VLibrasSettings } from '../types';

/**
 * Start `config.settings.vlibras`, keeping the settings an add-on gave
 * before this one. Empty settings mean the defaults of the widget.
 *
 * @param config The Plone Aurora configuration.
 * @returns The configuration.
 */
export default function install(config: ConfigType) {
  const settings = config.settings as { vlibras?: VLibrasSettings };
  settings.vlibras = { ...settings.vlibras };
  return config;
}
