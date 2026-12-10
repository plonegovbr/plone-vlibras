import { describe, expect, it } from 'vitest';
import type { ConfigType } from '@plone/registry';
import install from './settings';

const makeConfig = (settings: Record<string, unknown> = {}) =>
  ({ settings: { appExtras: [], ...settings } }) as unknown as ConfigType;

describe('install', () => {
  it('starts with empty settings, which mean the defaults', () => {
    const config = makeConfig();
    expect(install(config)).toBe(config);
    expect(config.settings.vlibras).toEqual({});
  });

  it('keeps settings given before it', () => {
    const config = install(makeConfig({ vlibras: { position: 'L' } }));
    expect(config.settings.vlibras).toEqual({ position: 'L' });
  });
});
