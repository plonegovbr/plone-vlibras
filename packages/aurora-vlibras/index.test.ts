import { describe, expect, it } from 'vitest';
import type { ConfigType } from '@plone/registry';
import install, { SLOT, VLibras } from './index';

interface FakeConfig {
  settings: Record<string, unknown>;
  slots: { name: string; slot: string; component: unknown }[];
  registerSlotComponent: (options: {
    name: string;
    slot: string;
    component: unknown;
  }) => void;
}

const makeConfig = (settings: Record<string, unknown> = {}): FakeConfig => {
  const config: FakeConfig = {
    settings,
    slots: [],
    registerSlotComponent: (options) => {
      config.slots.push(options);
    },
  };
  return config;
};

describe('install', () => {
  it('shows the widget in a slot of the public pages', () => {
    const config = makeConfig();
    install(config as unknown as ConfigType);
    expect(config.slots).toEqual([
      { name: 'VLibras', slot: 'postFooter', component: VLibras },
    ]);
    expect(SLOT).toBe('postFooter');
  });

  it('starts with empty settings, which mean the defaults', () => {
    const config = makeConfig();
    install(config as unknown as ConfigType);
    expect(config.settings.vlibras).toEqual({});
  });

  it('keeps settings given before it', () => {
    const config = makeConfig({ vlibras: { position: 'L' } });
    install(config as unknown as ConfigType);
    expect(config.settings.vlibras).toEqual({ position: 'L' });
  });
});
