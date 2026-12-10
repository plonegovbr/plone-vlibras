import { describe, expect, it } from 'vitest';
import type { ConfigType } from '@plone/registry';
import applyConfig from './index';
import Libras from './components/Libras';

const makeConfig = (settings: Record<string, unknown> = {}) =>
  ({ settings: { appExtras: [], ...settings } }) as unknown as ConfigType;

describe('applyConfig', () => {
  it('shows the widget on every page', () => {
    const config = applyConfig(makeConfig());
    expect(config.settings.appExtras).toEqual([
      { match: '', component: Libras, props: {} },
    ]);
  });

  it('keeps the other app extras', () => {
    const other = { match: '/news', component: () => null, props: {} };
    const config = applyConfig(makeConfig({ appExtras: [other] }));
    expect(config.settings.appExtras).toHaveLength(2);
    expect(config.settings.appExtras[0]).toBe(other);
  });

  it('starts with empty settings, which mean the defaults', () => {
    const config = applyConfig(makeConfig());
    expect(config.settings.vlibras).toEqual({});
  });

  it('keeps settings given before it', () => {
    const config = applyConfig(makeConfig({ vlibras: { position: 'L' } }));
    expect(config.settings.vlibras).toEqual({ position: 'L' });
  });
});
