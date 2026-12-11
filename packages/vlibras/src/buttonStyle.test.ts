import { describe, expect, it } from 'vitest';
import { applyButtonStyle, cssVariables } from './buttonStyle';

describe('cssVariables', () => {
  it('maps each key to its VLibras custom property', () => {
    expect(
      cssVariables({
        outline: '2px solid #000',
        focusVisibleOutline: '3px solid #fff',
        focusVisibleShadow: '0 0 10px 4px #1351b4',
        hoverFilter: 'brightness(1.2)',
      }),
    ).toEqual({
      '--vlibras-btn-outline': '2px solid #000',
      '--vlibras-btn-focus-visible-outline': '3px solid #fff',
      '--vlibras-btn-focus-visible-shadow': '0 0 10px 4px #1351b4',
      '--vlibras-btn-hover-filter': 'brightness(1.2)',
    });
  });

  it('leaves out keys without a value', () => {
    expect(cssVariables({ outline: '', hoverFilter: 'none' })).toEqual({
      '--vlibras-btn-hover-filter': 'none',
    });
    expect(cssVariables()).toEqual({});
  });
});

describe('applyButtonStyle', () => {
  it('sets the properties on the html element by default', () => {
    applyButtonStyle({ outline: '2px solid red' });
    expect(
      document.documentElement.style.getPropertyValue('--vlibras-btn-outline'),
    ).toBe('2px solid red');
    applyButtonStyle({});
  });

  it('removes the properties a new style does not have', () => {
    const element = document.createElement('div');
    applyButtonStyle({ outline: 'none', hoverFilter: 'none' }, element);
    applyButtonStyle({ hoverFilter: 'grayscale(1)' }, element);
    expect(element.style.getPropertyValue('--vlibras-btn-outline')).toBe('');
    expect(element.style.getPropertyValue('--vlibras-btn-hover-filter')).toBe(
      'grayscale(1)',
    );
  });
});
