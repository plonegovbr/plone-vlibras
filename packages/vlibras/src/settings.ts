import type {
  Avatar,
  Position,
  ResolvedVLibrasSettings,
  VLibrasSettings,
  WidgetOptions,
} from './types';

/** Where VLibras hosts its app. */
export const DEFAULT_ROOT_PATH = 'https://vlibras.gov.br/app';

/** The avatars the widget accepts. */
export const AVATARS: readonly Avatar[] = ['icaro', 'hosana', 'guga', 'random'];

/** The positions the widget accepts. */
export const POSITIONS: readonly Position[] = ['R', 'L'];

/**
 * The default settings: the widget of vlibras.gov.br, with Ícaro, on the
 * right, as the VLibras documentation describes it.
 */
export const defaultSettings: Readonly<ResolvedVLibrasSettings> = {
  enabled: true,
  rootPath: DEFAULT_ROOT_PATH,
  scriptSrc: `${DEFAULT_ROOT_PATH}/vlibras-plugin.js`,
  avatar: 'icaro',
  position: 'R',
  buttonStyle: {},
  excludedPaths: [],
};

const withoutTrailingSlash = (url: string): string => url.replace(/\/+$/, '');

/**
 * Fill in the defaults of the settings a site gives.
 *
 * An avatar or position the widget does not know falls back to the default,
 * so a typo in the configuration never breaks the page.
 *
 * @param settings The settings of the site, possibly partial or missing.
 * @returns The settings, with every default filled in.
 */
export function resolveSettings(
  settings: VLibrasSettings = {},
): ResolvedVLibrasSettings {
  const rootPath = withoutTrailingSlash(
    settings.rootPath || defaultSettings.rootPath,
  );
  const resolved: ResolvedVLibrasSettings = {
    enabled: settings.enabled ?? defaultSettings.enabled,
    rootPath,
    scriptSrc: settings.scriptSrc || `${rootPath}/vlibras-plugin.js`,
    avatar: AVATARS.includes(settings.avatar as Avatar)
      ? (settings.avatar as Avatar)
      : defaultSettings.avatar,
    position: POSITIONS.includes(settings.position as Position)
      ? (settings.position as Position)
      : defaultSettings.position,
    buttonStyle: { ...settings.buttonStyle },
    excludedPaths: [...(settings.excludedPaths ?? [])],
  };
  if (settings.personalization) {
    resolved.personalization = settings.personalization;
  }
  return resolved;
}

/**
 * The options for `new window.VLibras.Widget(options)`.
 *
 * @param settings The resolved settings.
 * @returns The options, without `personalization` when it is not set.
 */
export function widgetOptions(
  settings: ResolvedVLibrasSettings,
): WidgetOptions {
  const options: WidgetOptions = {
    rootPath: settings.rootPath,
    avatar: settings.avatar,
    position: settings.position,
  };
  if (settings.personalization) {
    options.personalization = settings.personalization;
  }
  return options;
}
