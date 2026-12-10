import { describe, expect, it } from 'vitest';
import type { ConfigType } from '@plone/registry';
import install, { VLIBRAS_SETTINGS } from './settings';

const makeConfig = (settings: Record<string, unknown> = {}) =>
  ({ settings: { appExtras: [], ...settings } }) as unknown as ConfigType;

describe('install', () => {
  it('limits the translations to those of the demo site', () => {
    const config = makeConfig({ supportedLanguages: ['en', 'de', 'pt_BR'] });
    expect(install(config)).toBe(config);
    expect(config.settings.supportedLanguages).toEqual(['pt-br', 'en']);
  });

  it('sets the VLibras settings of the demo site', () => {
    const config = install(makeConfig({ vlibras: {} }));
    expect(config.settings.vlibras).toEqual(VLIBRAS_SETTINGS);
    expect(config.settings.vlibras).toMatchObject({
      avatar: 'hosana',
      position: 'L',
    });
  });

  it('keeps VLibras settings it does not set', () => {
    const config = install(makeConfig({ vlibras: { enabled: true } }));
    expect(config.settings.vlibras?.enabled).toBe(true);
  });
});
