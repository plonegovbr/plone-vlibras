import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { act, render } from '@testing-library/react';
import config from '@plone/registry';
import * as vlibras from '@plonegovbr/vlibras';
import { VLibras, isCmsUiPath, showsOn } from './VLibras';

vi.mock('@plonegovbr/vlibras', async (importOriginal) => {
  const original = await importOriginal<typeof vlibras>();
  return {
    ...original,
    loadVLibras: vi.fn(() => Promise.resolve(true)),
    setWidgetVisible: vi.fn(),
  };
});

const loadVLibras = vi.mocked(vlibras.loadVLibras);
const setWidgetVisible = vi.mocked(vlibras.setWidgetVisible);
const settings = config.settings as { vlibras?: vlibras.VLibrasSettings };

/** Let the promise of the load settle. */
const flush = () => act(() => Promise.resolve());

const at = (pathname: string) => ({ pathname });

describe('isCmsUiPath', () => {
  it.each(['/@@edit/news', '/@@add', '/@@controlpanel/site', '/a/b/@@history'])(
    '%s is a CMS UI screen',
    (path) => {
      expect(isCmsUiPath(path)).toBe(true);
    },
  );

  it.each(['/', '/news', '/news/item', '/email@example'])(
    '%s is a public page',
    (path) => {
      expect(isCmsUiPath(path)).toBe(false);
    },
  );
});

describe('showsOn', () => {
  const resolved = vlibras.resolveSettings({ excludedPaths: ['/intranet'] });

  it('shows on public pages', () => {
    expect(showsOn('/news', resolved)).toBe(true);
  });

  it('hides on CMS UI screens and excluded paths', () => {
    expect(showsOn('/@@edit/news', resolved)).toBe(false);
    expect(showsOn('/intranet/a', resolved)).toBe(false);
  });

  it('hides everywhere when disabled', () => {
    expect(showsOn('/', vlibras.resolveSettings({ enabled: false }))).toBe(
      false,
    );
  });
});

describe('VLibras', () => {
  let saved: vlibras.VLibrasSettings | undefined;

  beforeEach(() => {
    saved = settings.vlibras;
    settings.vlibras = {};
    loadVLibras.mockClear();
    setWidgetVisible.mockClear();
  });

  afterEach(() => {
    settings.vlibras = saved;
  });

  it('renders nothing of its own', () => {
    const { container } = render(<VLibras location={at('/')} />);
    expect(container).toBeEmptyDOMElement();
  });

  it('loads the widget with the settings of the site', async () => {
    settings.vlibras = { avatar: 'guga', position: 'L' };
    render(<VLibras location={at('/')} />);
    await flush();
    expect(loadVLibras).toHaveBeenCalledTimes(1);
    expect(loadVLibras.mock.calls[0][0]).toMatchObject({
      avatar: 'guga',
      position: 'L',
    });
    expect(setWidgetVisible).toHaveBeenLastCalledWith(true);
  });

  it('lets its settings prop take precedence over the site', async () => {
    settings.vlibras = { avatar: 'guga' };
    render(<VLibras location={at('/')} settings={{ avatar: 'hosana' }} />);
    await flush();
    expect(loadVLibras.mock.calls[0][0].avatar).toBe('hosana');
  });

  it('does not load the script on an excluded path', async () => {
    settings.vlibras = { excludedPaths: ['/search'] };
    render(<VLibras location={at('/search')} />);
    await flush();
    expect(loadVLibras).not.toHaveBeenCalled();
    expect(setWidgetVisible).toHaveBeenLastCalledWith(false);
  });

  it('does not load the script when disabled', async () => {
    settings.vlibras = { enabled: false };
    render(<VLibras location={at('/')} />);
    await flush();
    expect(loadVLibras).not.toHaveBeenCalled();
  });

  it('hides the widget when it unmounts, as on the way to the CMS UI', async () => {
    const { unmount } = render(<VLibras location={at('/news')} />);
    await flush();
    expect(setWidgetVisible).toHaveBeenLastCalledWith(true);
    unmount();
    expect(setWidgetVisible).toHaveBeenLastCalledWith(false);
  });

  it('keeps the widget hidden when it unmounts before the script loads', async () => {
    let finish: (value: boolean) => void = () => {};
    loadVLibras.mockImplementationOnce(
      () => new Promise<boolean>((resolve) => (finish = resolve)),
    );
    const { unmount } = render(<VLibras location={at('/news')} />);
    unmount();
    await act(async () => finish(true));
    expect(setWidgetVisible).not.toHaveBeenCalledWith(true);
    expect(setWidgetVisible).toHaveBeenLastCalledWith(false);
  });

  it('hides and shows the widget as the visitor moves between pages', async () => {
    settings.vlibras = { excludedPaths: ['/search'] };
    const { rerender } = render(<VLibras location={at('/news')} />);
    await flush();
    rerender(<VLibras location={at('/search')} />);
    await flush();
    expect(setWidgetVisible).toHaveBeenLastCalledWith(false);
    rerender(<VLibras location={at('/news')} />);
    await flush();
    expect(setWidgetVisible).toHaveBeenLastCalledWith(true);
  });
});
