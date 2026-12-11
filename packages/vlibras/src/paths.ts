import type { PathPattern } from './types';

const withoutTrailingSlash = (path: string): string =>
  path.length > 1 ? path.replace(/\/+$/, '') : path;

/**
 * Whether a path matches a pattern.
 *
 * A string is a path prefix that matches whole segments: `/intranet`
 * matches `/intranet` and `/intranet/news`, not `/intranet-2`. A regular
 * expression is tested against the whole path.
 *
 * @param pathname The path of the page, such as `location.pathname`.
 * @param pattern The pattern.
 * @returns Whether the path matches.
 */
export function matchesPath(pathname: string, pattern: PathPattern): boolean {
  if (pattern instanceof RegExp) {
    // A global or sticky expression keeps state between calls: reset it.
    pattern.lastIndex = 0;
    return pattern.test(pathname);
  }
  const prefix = withoutTrailingSlash(pattern);
  if (prefix === '/' || prefix === '') {
    return true;
  }
  const path = withoutTrailingSlash(pathname);
  return path === prefix || path.startsWith(`${prefix}/`);
}

/**
 * Whether a path matches any of the excluded paths of the settings.
 *
 * @param pathname The path of the page.
 * @param patterns The excluded paths.
 * @returns Whether the widget must not show on this path.
 */
export function isExcludedPath(
  pathname: string,
  patterns: readonly PathPattern[] = [],
): boolean {
  return patterns.some((pattern) => matchesPath(pathname, pattern));
}
