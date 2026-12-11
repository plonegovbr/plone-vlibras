import type { ConfigType } from '@plone/registry';
import installSettings from './config/settings';

/**
 * The demo project of the Aurora app, as `demo` in `backend/` is the Plone
 * project: it installs @plonegovbr/aurora-vlibras, which its `addons` lists,
 * and holds the configuration of the demo site. The app registers it last.
 */
export default function install(config: ConfigType) {
  installSettings(config);
  return config;
}
