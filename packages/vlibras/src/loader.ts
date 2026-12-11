import { applyButtonStyle } from './buttonStyle';
import { widgetOptions } from './settings';
import type { ResolvedVLibrasSettings, VLibrasGlobals } from './types';

/** The id of the script element the loader adds. */
export const SCRIPT_ID = 'vlibras-plugin';

/**
 * The elements the VLibras script adds to `<body>`: the button, in a
 * shadow root, and the app, once a visitor opens it.
 */
export const WIDGET_ELEMENT_IDS: readonly string[] = [
  'vlibras-access-wrapper',
  'vlibras-app-root',
];

const loads = new WeakMap<Document, Promise<boolean>>();

/**
 * Load the VLibras widget into a document, once.
 *
 * The first call adds the script and, when it has loaded, creates the
 * widget with the settings. The widget reads its options only when it is
 * created: later calls, with the same or other settings, return the first
 * call's promise and change nothing. A page reload applies new settings.
 *
 * @param settings The resolved settings.
 * @param doc The document to load the widget into.
 * @returns A promise of whether the widget was created: `false` when it is
 *   disabled or the script failed to load.
 */
export function loadVLibras(
  settings: ResolvedVLibrasSettings,
  doc: Document = document,
): Promise<boolean> {
  if (!settings.enabled) {
    return Promise.resolve(false);
  }
  const existing = loads.get(doc);
  if (existing) {
    return existing;
  }
  const load = new Promise<boolean>((resolve) => {
    applyButtonStyle(settings.buttonStyle, doc.documentElement);
    const script = doc.createElement('script');
    script.id = SCRIPT_ID;
    script.src = settings.scriptSrc;
    script.async = true;
    script.addEventListener('load', () => {
      const win = doc.defaultView as (Window & VLibrasGlobals) | null;
      const Widget = win?.VLibras?.Widget;
      if (!Widget) {
        resolve(false);
        return;
      }
      new Widget(widgetOptions(settings));
      resolve(true);
    });
    script.addEventListener('error', () => {
      // Let a later call try again, such as after the network comes back.
      loads.delete(doc);
      script.remove();
      resolve(false);
    });
    doc.body.appendChild(script);
  });
  loads.set(doc, load);
  return load;
}

/**
 * Show or hide the widget. The VLibras script puts its elements directly in
 * `<body>`, outside any React tree, so a component cannot hide them by
 * rendering less: this sets their `hidden` attribute.
 *
 * Elements the widget has not created yet are skipped. The app element
 * appears when a visitor opens the widget, so call this again after that
 * if it must stay hidden.
 *
 * @param visible Whether the widget shows.
 * @param doc The document of the widget.
 */
export function setWidgetVisible(
  visible: boolean,
  doc: Document = document,
): void {
  for (const id of WIDGET_ELEMENT_IDS) {
    const element = doc.getElementById(id);
    if (element) {
      element.hidden = !visible;
    }
  }
}
