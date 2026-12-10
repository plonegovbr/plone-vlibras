import { cssVariables } from './buttonStyle';
import { widgetOptions } from './settings';
import type { ResolvedVLibrasSettings } from './types';

/** The default text of a preview page, in Portuguese, for VLibras to translate. */
export const PREVIEW_TEXT =
  'O VLibras traduz conteúdos em português para a Língua Brasileira de Sinais. ' +
  'Selecione este texto e clique no botão do VLibras para ver a tradução.';

const escapeHtml = (text: string): string =>
  text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');

/** JSON that is safe inside a `<script>` element. */
const scriptJson = (value: unknown): string =>
  JSON.stringify(value).replace(/</g, '\\u003c');

/**
 * A whole HTML page that shows the widget with some settings.
 *
 * The widget reads its settings only when it is created, once per page, so
 * comparing settings side by side needs one page each: put this in the
 * `srcdoc` of an `<iframe>`. Storybook uses it to show each setting.
 *
 * @param settings The resolved settings.
 * @param text The text of the page.
 * @returns The HTML of the page.
 */
export function previewHtml(
  settings: ResolvedVLibrasSettings,
  text: string = PREVIEW_TEXT,
): string {
  const variables = Object.entries(cssVariables(settings.buttonStyle))
    .map(([property, value]) => `${property}: ${value};`)
    .join(' ');
  const options = scriptJson(widgetOptions(settings));
  const src = escapeHtml(settings.scriptSrc);
  return `<!DOCTYPE html>
<html lang="pt-BR">
<head>
<meta charset="utf-8">
<title>VLibras</title>
<style>
:root { ${variables} }
body { font-family: sans-serif; margin: 2rem; max-width: 40rem; line-height: 1.5; }
</style>
</head>
<body>
<p>${escapeHtml(text)}</p>
<script src="${src}" onload="new window.VLibras.Widget(${escapeHtml(options)})"></script>
</body>
</html>
`;
}
