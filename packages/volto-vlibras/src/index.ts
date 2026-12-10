import type { ConfigType } from '@plone/registry';
import Libras from './components/Libras';

export type { VLibrasSettings } from './types';

/**
 * Show the VLibras widget on every page of the site.
 *
 * The widget takes its settings from `config.settings.vlibras`, which a
 * project or another add-on fills in after this one.
 *
 * @param config The Volto configuration.
 * @returns The configuration.
 */
export default function applyConfig(config: ConfigType): ConfigType {
  config.settings.vlibras = { ...config.settings.vlibras };
  config.settings.appExtras = [
    ...(config.settings.appExtras ?? []),
    {
      match: '',
      component: Libras,
      props: {},
    },
  ];
  return config;
}
