import { useEffect, useRef } from 'react';
import config from '@plone/volto/registry';
import { isCmsUi } from '@plone/volto/helpers/Url/Url';
import {
  isExcludedPath,
  loadVLibras,
  resolveSettings,
  setWidgetVisible,
  type ResolvedVLibrasSettings,
  type VLibrasSettings,
} from '@plonegovbr/vlibras';

export interface LibrasProps {
  /** The path of the page. Volto passes it to every `appExtras` entry. */
  pathname?: string;
  /** The location of the page, used when `pathname` is not given. */
  location?: { pathname: string };
  /**
   * Settings that take precedence over `config.settings.vlibras`, for a
   * story or a test. Sites configure `config.settings.vlibras` instead.
   */
  settings?: VLibrasSettings;
}

/**
 * Whether the widget shows on a path: not on the editing and administration
 * screens of Volto, and not on the excluded paths of the settings.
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
    !isCmsUi(pathname) &&
    !isExcludedPath(pathname, settings.excludedPaths)
  );
}

/**
 * The VLibras widget. It renders nothing itself: it loads the VLibras
 * script, which adds the button and the app to the page, and shows or hides
 * them as the visitor moves between pages.
 *
 * The script loads on the first page where the widget shows, so a visitor
 * who only edits content never downloads it.
 */
const Libras = ({ pathname, location, settings }: LibrasProps) => {
  const path = pathname ?? location?.pathname ?? '/';
  const resolved = resolveSettings({
    ...config.settings.vlibras,
    ...settings,
  });
  const visible = showsOn(path, resolved);

  // The load is asynchronous: when it ends, the visitor may be on another
  // page. Read the visibility of the current page then, not of the page
  // that started the load.
  const visibleRef = useRef(visible);
  visibleRef.current = visible;
  const settingsRef = useRef(resolved);
  settingsRef.current = resolved;

  useEffect(() => {
    if (!visible) {
      setWidgetVisible(false);
      return;
    }
    // The widget creates its elements when the script has loaded, visible:
    // then apply the visibility of the page the visitor is on.
    loadVLibras(settingsRef.current).then(() => {
      setWidgetVisible(visibleRef.current);
    });
  }, [visible]);

  return null;
};

export default Libras;
