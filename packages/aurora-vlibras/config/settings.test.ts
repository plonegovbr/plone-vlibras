import { describe, expect, it } from 'vitest';
import type { ConfigType } from '@plone/registry';
import install from './settings';

const makeConfig = (settings: Record<string, unknown> = {}) =>
  ({ settings }) as unknown as ConfigType;

describe('install', () => {
  it('starts with empty settings, which mean the defaults', () => {
    const config = makeConfig();
    expect(install(config)).toBe(config);
    expect((config.settings as Record<string, unknown>).vlibras).toEqual({});
  });

  it('keeps settings given before it', () => {
    const config = install(makeConfig({ vlibras: { position: 'L' } }));
    expect((config.settings as Record<string, unknown>).vlibras).toEqual({
      position: 'L',
    });
  });
});
