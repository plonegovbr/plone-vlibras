import type { ConfigType } from '@plone/registry';
import type { VLibrasSettings } from './types';
import { VLibras } from './components/VLibras/VLibras';

export type { VLibrasSettings } from './types';
export { VLibras, isCmsUiPath, showsOn } from './components/VLibras/VLibras';

/** The slot of the public pages where the widget lives. */
export const SLOT = 'postFooter';

/**
 * Plone Aurora add-on: show the VLibras widget on every public page.
 *
 * The widget takes its settings from `config.settings.vlibras`, which a
 * project or another add-on registered after this one fills in.
 *
 * @param config The Plone Aurora configuration.
 * @returns The configuration.
 */
export default function install(config: ConfigType) {
  const settings = config.settings as { vlibras?: VLibrasSettings };
  settings.vlibras = { ...settings.vlibras };
  config.registerSlotComponent({
    name: 'VLibras',
    slot: SLOT,
    component: VLibras,
  });
  return config;
}
