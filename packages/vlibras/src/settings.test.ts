import { describe, expect, it } from 'vitest';
import {
  DEFAULT_ROOT_PATH,
  defaultSettings,
  resolveSettings,
  widgetOptions,
} from './settings';
import type { VLibrasSettings } from './types';

describe('resolveSettings', () => {
  it('gives the defaults without settings', () => {
    expect(resolveSettings()).toEqual(defaultSettings);
    expect(resolveSettings({})).toEqual(defaultSettings);
  });

  it('defaults to the widget of vlibras.gov.br, Ícaro, on the right', () => {
    const settings = resolveSettings();
    expect(settings.enabled).toBe(true);
    expect(settings.rootPath).toBe('https://vlibras.gov.br/app');
    expect(settings.scriptSrc).toBe(
      'https://vlibras.gov.br/app/vlibras-plugin.js',
    );
    expect(settings.avatar).toBe('icaro');
    expect(settings.position).toBe('R');
    expect(settings).not.toHaveProperty('personalization');
  });

  it('keeps the given values', () => {
    const settings = resolveSettings({
      enabled: false,
      avatar: 'guga',
      position: 'L',
      personalization: 'https://example.com/logo.json',
      buttonStyle: { hoverFilter: 'none' },
      excludedPaths: ['/intranet'],
    });
    expect(settings).toMatchObject({
      enabled: false,
      avatar: 'guga',
      position: 'L',
      personalization: 'https://example.com/logo.json',
      buttonStyle: { hoverFilter: 'none' },
      excludedPaths: ['/intranet'],
    });
  });

  it.each(['icaro', 'hosana', 'guga', 'random'] as const)(
    'accepts the avatar %s',
    (avatar) => {
      expect(resolveSettings({ avatar }).avatar).toBe(avatar);
    },
  );

  it('falls back to the default avatar and position on unknown values', () => {
    const settings = resolveSettings({
      avatar: 'Ícaro',
      position: 'right',
    } as unknown as VLibrasSettings);
    expect(settings.avatar).toBe('icaro');
    expect(settings.position).toBe('R');
  });

  it('derives the script from the root path, without a trailing slash', () => {
    const settings = resolveSettings({
      rootPath: 'https://cdn.example.com/vlibras/',
    });
    expect(settings.rootPath).toBe('https://cdn.example.com/vlibras');
    expect(settings.scriptSrc).toBe(
      'https://cdn.example.com/vlibras/vlibras-plugin.js',
    );
  });

  it('keeps an explicit script URL', () => {
    const settings = resolveSettings({
      rootPath: 'https://cdn.example.com/vlibras',
      scriptSrc: 'https://cdn.example.com/plugin.js',
    });
    expect(settings.scriptSrc).toBe('https://cdn.example.com/plugin.js');
  });

  it('copies the button style and the excluded paths', () => {
    const given: VLibrasSettings = {
      buttonStyle: { outline: 'none' },
      excludedPaths: ['/a'],
    };
    const settings = resolveSettings(given);
    settings.buttonStyle.outline = '1px solid red';
    settings.excludedPaths.push('/b');
    expect(given.buttonStyle).toEqual({ outline: 'none' });
    expect(given.excludedPaths).toEqual(['/a']);
  });

  it('does not change the defaults', () => {
    resolveSettings({ excludedPaths: ['/a'] }).excludedPaths.push('/b');
    expect(defaultSettings.excludedPaths).toEqual([]);
    expect(defaultSettings.rootPath).toBe(DEFAULT_ROOT_PATH);
  });
});

describe('widgetOptions', () => {
  it('gives the object form of the VLibras constructor', () => {
    expect(
      widgetOptions(resolveSettings({ avatar: 'hosana', position: 'L' })),
    ).toEqual({
      rootPath: 'https://vlibras.gov.br/app',
      avatar: 'hosana',
      position: 'L',
    });
  });

  it('adds the personalization when it is set', () => {
    const options = widgetOptions(
      resolveSettings({ personalization: 'https://example.com/logo.json' }),
    );
    expect(options.personalization).toBe('https://example.com/logo.json');
  });
});
