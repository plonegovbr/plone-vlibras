import { describe, expect, it } from 'vitest';
import { PREVIEW_TEXT, previewHtml } from './preview';
import { resolveSettings } from './settings';

/** Parse the page the way a browser would, without running its scripts. */
const parse = (html: string): Document =>
  new DOMParser().parseFromString(html, 'text/html');

describe('previewHtml', () => {
  it('loads the script of the settings', () => {
    const doc = parse(
      previewHtml(resolveSettings({ rootPath: 'https://cdn.example.com/app' })),
    );
    const script = doc.querySelector('script');
    expect(script?.getAttribute('src')).toBe(
      'https://cdn.example.com/app/vlibras-plugin.js',
    );
  });

  it('creates the widget with the options of the settings', () => {
    const doc = parse(
      previewHtml(resolveSettings({ avatar: 'hosana', position: 'L' })),
    );
    const onload = doc.querySelector('script')?.getAttribute('onload') ?? '';
    const json = onload.match(/Widget\((.*)\)$/)?.[1];
    expect(JSON.parse(json ?? 'null')).toEqual({
      rootPath: 'https://vlibras.gov.br/app',
      avatar: 'hosana',
      position: 'L',
    });
  });

  it('sets the button style on the root element', () => {
    const html = previewHtml(
      resolveSettings({ buttonStyle: { hoverFilter: 'grayscale(1)' } }),
    );
    expect(html).toContain(
      ':root { --vlibras-btn-hover-filter: grayscale(1); }',
    );
  });

  it('shows the default text, or the given one, escaped', () => {
    expect(parse(previewHtml(resolveSettings())).body.textContent).toContain(
      PREVIEW_TEXT,
    );
    const doc = parse(previewHtml(resolveSettings(), '<b>Olá</b>'));
    expect(doc.querySelector('b')).toBeNull();
    expect(doc.querySelector('p')?.textContent).toBe('<b>Olá</b>');
  });

  it('cannot be broken out of by a setting', () => {
    const doc = parse(
      previewHtml(
        resolveSettings({
          rootPath: 'https://x.example/"><script>bad()</script>',
        }),
      ),
    );
    expect(doc.querySelectorAll('script')).toHaveLength(1);
  });
});
