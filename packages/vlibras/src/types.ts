/**
 * The avatars of the VLibras widget. `random` picks one on each page load.
 */
export type Avatar = 'icaro' | 'hosana' | 'guga' | 'random';

/**
 * Where the VLibras button starts: on the right (`R`) or on the left (`L`)
 * of the window.
 */
export type Position = 'R' | 'L';

/**
 * The CSS custom properties of the VLibras button. The button lives in a
 * shadow root, so page styles do not reach it: these properties are the
 * only way to restyle it. Each value is any valid CSS value for the
 * property.
 */
export interface ButtonStyle {
  /** `--vlibras-btn-outline`: the outline of the button. */
  outline?: string;
  /** `--vlibras-btn-focus-visible-outline`: the outline on keyboard focus. */
  focusVisibleOutline?: string;
  /** `--vlibras-btn-focus-visible-shadow`: the box shadow on keyboard focus. */
  focusVisibleShadow?: string;
  /** `--vlibras-btn-hover-filter`: the CSS filter on hover. */
  hoverFilter?: string;
}

/**
 * A path where the widget does not show: a path prefix such as `/intranet`,
 * which also matches `/intranet/news` but not `/intranet-2`, or a regular
 * expression tested against the whole path.
 */
export type PathPattern = string | RegExp;

/**
 * The settings of the VLibras widget, as a site configures them. Every
 * setting is optional: `resolveSettings` fills in the defaults.
 */
export interface VLibrasSettings {
  /** Whether the widget loads at all. */
  enabled?: boolean;
  /**
   * Where the VLibras app is hosted. Change it only to serve a copy of the
   * app from your own server, which then no longer gets VLibras updates.
   */
  rootPath?: string;
  /** The URL of the widget script. Defaults to `<rootPath>/vlibras-plugin.js`. */
  scriptSrc?: string;
  /** The avatar the widget starts with. */
  avatar?: Avatar;
  /** Where the button starts. */
  position?: Position;
  /**
   * The URL of an avatar personalization file. VLibras gives one only to
   * partner institutions of the project.
   */
  personalization?: string;
  /** The CSS custom properties of the button. */
  buttonStyle?: ButtonStyle;
  /** Paths where the widget does not show, besides the editing screens. */
  excludedPaths?: PathPattern[];
}

/**
 * The settings with every default filled in.
 */
export interface ResolvedVLibrasSettings {
  enabled: boolean;
  rootPath: string;
  scriptSrc: string;
  avatar: Avatar;
  position: Position;
  personalization?: string;
  buttonStyle: ButtonStyle;
  excludedPaths: PathPattern[];
}

/**
 * The options of `new window.VLibras.Widget(options)`, in the object form of
 * the VLibras documentation.
 */
export interface WidgetOptions {
  rootPath: string;
  avatar: Avatar;
  position: Position;
  personalization?: string;
}

/**
 * What the VLibras script adds to `window`.
 */
export interface VLibrasGlobals {
  VLibras?: {
    Widget: new (options: WidgetOptions) => unknown;
  };
  VLibrasWidget?: {
    initBtn?: HTMLElement;
    open?: () => void;
  };
}
