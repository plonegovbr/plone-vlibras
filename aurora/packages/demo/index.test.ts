import { describe, expect, it } from 'vitest';
import type { ConfigType } from '@plone/registry';
import install from './index';
import { VLIBRAS_SETTINGS } from './config/settings';

const makeConfig = (settings: Record<string, unknown>) =>
  ({ settings }) as unknown as ConfigType;

describe('install', () => {
  it('sets the languages of the demo site', () => {
    const config = makeConfig({
      supportedLanguages: ['en'],
      defaultLanguage: 'de',
    });
    expect(install(config)).toBe(config);
    expect(config.settings.supportedLanguages).toEqual(['en', 'pt-BR']);
    expect(config.settings.defaultLanguage).toBe('en');
  });

  it('sets the VLibras settings of the demo site', () => {
    const config = makeConfig({ vlibras: { enabled: true } });
    install(config);
    expect((config.settings as Record<string, unknown>).vlibras).toEqual({
      enabled: true,
      ...VLIBRAS_SETTINGS,
    });
  });
});
