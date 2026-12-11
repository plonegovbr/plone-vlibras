import type { ConfigType } from '@plone/registry';
import installSettings from './config/settings';

/**
 * The demo project of the Volto app, as `demo` in `backend/` is the Plone
 * project: it installs @plonegovbr/volto-vlibras, which its `addons` lists,
 * and holds the configuration of the demo site. The app registers it in
 * `volto.config.js`.
 */
export default function applyConfig(config: ConfigType) {
  installSettings(config);
  return config;
}
