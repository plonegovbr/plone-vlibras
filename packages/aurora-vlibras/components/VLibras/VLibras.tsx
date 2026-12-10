import { useEffect, useRef } from 'react';
import config from '@plone/registry';
import {
  isExcludedPath,
  loadVLibras,
  resolveSettings,
  setWidgetVisible,
  type ResolvedVLibrasSettings,
  type VLibrasSettings,
} from '@plonegovbr/vlibras';

export interface VLibrasProps {
  /** The location of the page. Plone Aurora passes it to slot components. */
  location?: { pathname: string } | null;
  /**
   * Settings that take precedence over `config.settings.vlibras`, for a
   * story or a test. Sites configure `config.settings.vlibras` instead.
   */
  settings?: VLibrasSettings;
}

/**
 * Whether a path is a screen of the CMS UI of Plone Aurora: its routes are
 * the views whose names start with `@@`, such as `/@@edit/news`.
 *
 * @param pathname The path of the page.
 * @returns Whether the path is a CMS UI screen.
 */
export function isCmsUiPath(pathname: string): boolean {
  return pathname.split('/').some((segment) => segment.startsWith('@@'));
}

/**
 * Whether the widget shows on a path: not on the CMS UI screens, and not on
 * the excluded paths of the settings.
 *
 * @param pathname The path of the page.
 * @param settings The resolved settings.
 * @returns Whether the widget shows.
 */
export function showsOn(
  pathname: string,
  settings: ResolvedVLibrasSettings,
): boolean {
  return (
    settings.enabled &&
    !isCmsUiPath(pathname) &&
    !isExcludedPath(pathname, settings.excludedPaths)
  );
}

/**
 * The VLibras widget, in a slot of the public pages. It renders nothing
 * itself: it loads the VLibras script, which adds the button and the app to
 * the page, and shows or hides them as the visitor moves between pages.
 *
 * The CMS UI of Plone Aurora has its own layout, without this slot: the
 * component unmounts there, and hides the widget when it does.
 */
export function VLibras({ location, settings }: VLibrasProps) {
  const path = location?.pathname ?? '/';
  const resolved = resolveSettings({
    ...(config.settings as { vlibras?: VLibrasSettings }).vlibras,
    ...settings,
  });
  const visible = showsOn(path, resolved);

  // The load is asynchronous: when it ends, the visitor may be on another
  // page, or out of the public pages. Read where they are then.
  const visibleRef = useRef(visible);
  visibleRef.current = visible;
  const settingsRef = useRef(resolved);
  settingsRef.current = resolved;
  const mounted = useRef(false);

  useEffect(() => {
    mounted.current = true;
    return () => {
      mounted.current = false;
      setWidgetVisible(false);
    };
  }, []);

  useEffect(() => {
    if (!visible) {
      setWidgetVisible(false);
      return;
    }
    // The widget creates its elements when the script has loaded, visible:
    // then apply the visibility of the page the visitor is on.
    loadVLibras(settingsRef.current).then(() => {
      setWidgetVisible(mounted.current && visibleRef.current);
    });
  }, [visible]);

  return null;
}

export default VLibras;
