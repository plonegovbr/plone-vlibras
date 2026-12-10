import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { SCRIPT_ID, loadVLibras, setWidgetVisible } from './loader';
import { resolveSettings } from './settings';
import type { VLibrasGlobals } from './types';

type TestWindow = Window & VLibrasGlobals;

/** A new document for each test: the loader remembers each document's load. */
function newDocument(): Document {
  return document.implementation.createHTMLDocument('test');
}

/** The window of a document made with `createHTMLDocument` is `null`: give it one. */
function withWindow(doc: Document, win: Partial<TestWindow>): Document {
  Object.defineProperty(doc, 'defaultView', { value: win, configurable: true });
  return doc;
}

const scriptsOf = (doc: Document) =>
  Array.from(doc.querySelectorAll<HTMLScriptElement>(`script#${SCRIPT_ID}`));

describe('loadVLibras', () => {
  let Widget: ReturnType<typeof vi.fn>;

  beforeEach(() => {
    Widget = vi.fn();
  });

  afterEach(() => {
    document.documentElement.removeAttribute('style');
  });

  it('adds the script of the settings to the body', () => {
    const doc = newDocument();
    loadVLibras(resolveSettings(), doc);
    const scripts = scriptsOf(doc);
    expect(scripts).toHaveLength(1);
    expect(scripts[0].src).toBe('https://vlibras.gov.br/app/vlibras-plugin.js');
    expect(scripts[0].async).toBe(true);
    expect(scripts[0].parentElement).toBe(doc.body);
  });

  it('creates the widget with the options when the script loads', async () => {
    const doc = withWindow(newDocument(), { VLibras: { Widget } });
    const load = loadVLibras(
      resolveSettings({ avatar: 'guga', position: 'L' }),
      doc,
    );
    scriptsOf(doc)[0].dispatchEvent(new Event('load'));
    await expect(load).resolves.toBe(true);
    expect(Widget).toHaveBeenCalledTimes(1);
    expect(Widget).toHaveBeenCalledWith({
      rootPath: 'https://vlibras.gov.br/app',
      avatar: 'guga',
      position: 'L',
    });
  });

  it('loads once per document, whatever the settings of later calls', async () => {
    const doc = withWindow(newDocument(), { VLibras: { Widget } });
    const first = loadVLibras(resolveSettings(), doc);
    const second = loadVLibras(resolveSettings({ position: 'L' }), doc);
    expect(second).toBe(first);
    expect(scriptsOf(doc)).toHaveLength(1);
    scriptsOf(doc)[0].dispatchEvent(new Event('load'));
    await first;
    expect(Widget).toHaveBeenCalledTimes(1);
    expect(Widget.mock.calls[0][0].position).toBe('R');
  });

  it('does nothing when disabled', async () => {
    const doc = newDocument();
    await expect(
      loadVLibras(resolveSettings({ enabled: false }), doc),
    ).resolves.toBe(false);
    expect(scriptsOf(doc)).toHaveLength(0);
  });

  it('resolves false when the script defines no widget', async () => {
    const doc = withWindow(newDocument(), {});
    const load = loadVLibras(resolveSettings(), doc);
    scriptsOf(doc)[0].dispatchEvent(new Event('load'));
    await expect(load).resolves.toBe(false);
  });

  it('lets a later call try again after the script fails', async () => {
    const doc = withWindow(newDocument(), { VLibras: { Widget } });
    const failed = loadVLibras(resolveSettings(), doc);
    scriptsOf(doc)[0].dispatchEvent(new Event('error'));
    await expect(failed).resolves.toBe(false);
    expect(scriptsOf(doc)).toHaveLength(0);

    const retry = loadVLibras(resolveSettings(), doc);
    expect(retry).not.toBe(failed);
    scriptsOf(doc)[0].dispatchEvent(new Event('load'));
    await expect(retry).resolves.toBe(true);
  });

  it('applies the button style', () => {
    const doc = newDocument();
    loadVLibras(resolveSettings({ buttonStyle: { hoverFilter: 'none' } }), doc);
    expect(
      doc.documentElement.style.getPropertyValue('--vlibras-btn-hover-filter'),
    ).toBe('none');
  });
});

describe('setWidgetVisible', () => {
  function withWidget(): Document {
    const doc = newDocument();
    for (const id of ['vlibras-access-wrapper', 'vlibras-app-root']) {
      const element = doc.createElement('div');
      element.id = id;
      doc.body.appendChild(element);
    }
    return doc;
  }

  it('hides and shows the button and the app', () => {
    const doc = withWidget();
    setWidgetVisible(false, doc);
    expect(doc.getElementById('vlibras-access-wrapper')?.hidden).toBe(true);
    expect(doc.getElementById('vlibras-app-root')?.hidden).toBe(true);
    setWidgetVisible(true, doc);
    expect(doc.getElementById('vlibras-access-wrapper')?.hidden).toBe(false);
    expect(doc.getElementById('vlibras-app-root')?.hidden).toBe(false);
  });

  it('skips the elements the widget has not created yet', () => {
    const doc = newDocument();
    expect(() => setWidgetVisible(false, doc)).not.toThrow();
  });
});
