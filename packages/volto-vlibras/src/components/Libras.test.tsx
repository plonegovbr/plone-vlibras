import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { act, render } from '@testing-library/react';
import config from '@plone/volto/registry';
import * as vlibras from '@plonegovbr/vlibras';
import Libras, { showsOn } from './Libras';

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

/** Let the promise of the load settle. */
const flush = () => act(() => Promise.resolve());

describe('showsOn', () => {
  const settings = vlibras.resolveSettings({ excludedPaths: ['/intranet'] });

  it.each(['/', '/news', '/news/item', '/intranet-2'])(
    'shows on %s',
    (path) => {
      expect(showsOn(path, settings)).toBe(true);
    },
  );

  it.each([
    '/news/edit',
    '/add',
    '/news/contents',
    '/controlpanel',
    '/intranet',
    '/intranet/a',
  ])('hides on %s', (path) => {
    expect(showsOn(path, settings)).toBe(false);
  });

  it('hides everywhere when disabled', () => {
    expect(showsOn('/', vlibras.resolveSettings({ enabled: false }))).toBe(
      false,
    );
  });
});

describe('Libras', () => {
  let saved: unknown;

  beforeEach(() => {
    saved = config.settings.vlibras;
    config.settings.vlibras = {};
    loadVLibras.mockClear();
    setWidgetVisible.mockClear();
  });

  afterEach(() => {
    config.settings.vlibras = saved as typeof config.settings.vlibras;
  });

  it('renders nothing of its own', () => {
    const { container } = render(<Libras pathname="/" />);
    expect(container.innerHTML).toBe('');
  });

  it('loads the widget with the settings of the site', async () => {
    config.settings.vlibras = { avatar: 'guga', position: 'L' };
    render(<Libras pathname="/" />);
    await flush();
    expect(loadVLibras).toHaveBeenCalledTimes(1);
    expect(loadVLibras.mock.calls[0][0]).toMatchObject({
      avatar: 'guga',
      position: 'L',
    });
    expect(setWidgetVisible).toHaveBeenLastCalledWith(true);
  });

  it('lets its settings prop take precedence over the site', async () => {
    config.settings.vlibras = { avatar: 'guga' };
    render(<Libras pathname="/" settings={{ avatar: 'hosana' }} />);
    await flush();
    expect(loadVLibras.mock.calls[0][0].avatar).toBe('hosana');
  });

  it('reads the path from the location', async () => {
    render(<Libras location={{ pathname: '/news/edit' }} />);
    await flush();
    expect(loadVLibras).not.toHaveBeenCalled();
  });

  it('does not load the script on an editing screen', async () => {
    render(<Libras pathname="/news/edit" />);
    await flush();
    expect(loadVLibras).not.toHaveBeenCalled();
    expect(setWidgetVisible).toHaveBeenLastCalledWith(false);
  });

  it('does not load the script when disabled', async () => {
    config.settings.vlibras = { enabled: false };
    render(<Libras pathname="/" />);
    await flush();
    expect(loadVLibras).not.toHaveBeenCalled();
  });

  it('hides the widget when the visitor goes to an editing screen, and shows it back', async () => {
    const { rerender } = render(<Libras pathname="/news" />);
    await flush();
    expect(setWidgetVisible).toHaveBeenLastCalledWith(true);

    rerender(<Libras pathname="/news/edit" />);
    await flush();
    expect(setWidgetVisible).toHaveBeenLastCalledWith(false);

    rerender(<Libras pathname="/news" />);
    await flush();
    expect(setWidgetVisible).toHaveBeenLastCalledWith(true);
  });

  it('keeps the widget hidden when the visitor leaves before the script loads', async () => {
    let finish: (value: boolean) => void = () => {};
    loadVLibras.mockImplementationOnce(
      () => new Promise<boolean>((resolve) => (finish = resolve)),
    );
    const { rerender } = render(<Libras pathname="/news" />);
    rerender(<Libras pathname="/news/edit" />);
    await act(async () => finish(true));
    expect(setWidgetVisible).not.toHaveBeenCalledWith(true);
    expect(setWidgetVisible).toHaveBeenLastCalledWith(false);
  });
});
