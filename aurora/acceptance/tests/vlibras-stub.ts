import type { Page } from '@playwright/test';

/** The script URL of the default settings. */
export const VLIBRAS_SCRIPT = 'https://vlibras.gov.br/app/vlibras-plugin.js';

/**
 * A stand-in for the VLibras script. It records the options of each
 * `new VLibras.Widget(options)` and adds the elements the real widget adds
 * to `<body>`, so the tests check our side without depending on
 * vlibras.gov.br.
 */
const STUB = `
window.__vlibrasCalls = window.__vlibrasCalls || [];
window.VLibras = {
  Widget: function (options) {
    window.__vlibrasCalls.push(options);
    var wrapper = document.createElement('div');
    wrapper.id = 'vlibras-access-wrapper';
    var button = document.createElement('button');
    button.id = 'vlibras-button';
    button.type = 'button';
    button.textContent = 'VLibras';
    wrapper.appendChild(button);
    document.body.appendChild(wrapper);
    window.VLibrasWidget = { initBtn: button };
  },
};
`;

export interface VLibrasStub {
  /** How many times the browser asked for the VLibras script. */
  requests: () => number;
}

/**
 * Serve the stub instead of the VLibras script, for every page of the test.
 *
 * @param page The page of the test.
 * @returns A handle that counts the script requests.
 */
export async function stubVLibras(page: Page): Promise<VLibrasStub> {
  let count = 0;
  await page.route(VLIBRAS_SCRIPT, (route) => {
    count += 1;
    return route.fulfill({
      status: 200,
      contentType: 'application/javascript',
      body: STUB,
    });
  });
  return { requests: () => count };
}

/**
 * The options of each widget the page created.
 *
 * @param page The page of the test.
 * @returns The options, in the order of the calls.
 */
export async function widgetCalls(
  page: Page,
): Promise<Record<string, unknown>[]> {
  return page.evaluate(
    () =>
      (window as unknown as { __vlibrasCalls?: Record<string, unknown>[] })
        .__vlibrasCalls ?? [],
  );
}
