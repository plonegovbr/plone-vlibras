import { describe, expect, it } from 'vitest';
import { isExcludedPath, matchesPath } from './paths';

describe('matchesPath', () => {
  it.each([
    ['/intranet', '/intranet', true],
    ['/intranet/', '/intranet', true],
    ['/intranet/news', '/intranet', true],
    ['/intranet/news', '/intranet/', true],
    ['/intranet-2', '/intranet', false],
    ['/', '/intranet', false],
    ['/news/intranet', '/intranet', false],
    ['/anything', '/', true],
  ])('%s against the prefix %s: %s', (pathname, pattern, expected) => {
    expect(matchesPath(pathname, pattern)).toBe(expected);
  });

  it('tests a regular expression against the whole path', () => {
    expect(matchesPath('/news/2026/item', /^\/news\/\d{4}\//)).toBe(true);
    expect(matchesPath('/archive/news/2026/', /^\/news\/\d{4}\//)).toBe(false);
  });

  it('gives the same answer twice for a global expression', () => {
    const pattern = /print/g;
    expect(matchesPath('/page/print', pattern)).toBe(true);
    expect(matchesPath('/page/print', pattern)).toBe(true);
  });
});

describe('isExcludedPath', () => {
  it('is false without patterns', () => {
    expect(isExcludedPath('/anything')).toBe(false);
    expect(isExcludedPath('/anything', [])).toBe(false);
  });

  it('is true when any pattern matches', () => {
    const patterns = ['/intranet', /\/print$/];
    expect(isExcludedPath('/intranet/a', patterns)).toBe(true);
    expect(isExcludedPath('/news/print', patterns)).toBe(true);
    expect(isExcludedPath('/news', patterns)).toBe(false);
  });
});
