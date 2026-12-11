import type { Page } from '@playwright/test';
import { expect, test } from './test';
import { login } from './login';
import { stubVLibras, widgetCalls } from './vlibras-stub';

/** The page of the example content of the demo site. */
const PAGE = '/sobre-o-vlibras';

/** The edit form of the page: Plone Aurora puts the CMS UI under `/@@`. */
const EDIT = `/@@edit${PAGE}`;

/** The button of the widget, which the VLibras script adds to `<body>`. */
const widget = (page: Page) => page.locator('#vlibras-access-wrapper');

/** The text of the example page, so the page is known to be drawn. */
const pageText = (page: Page) =>
  page.getByText('O VLibras é uma suíte de ferramentas gratuitas');

test.describe('The VLibras widget', () => {
  test('shows on a page, created once with the settings of the site', async ({
    page,
  }) => {
    const stub = await stubVLibras(page);
    await page.goto(PAGE);
    await expect(pageText(page)).toBeVisible();
    await expect(widget(page)).toBeVisible();
    // The demo add-on of the app sets these settings (aurora/packages/demo).
    expect(await widgetCalls(page)).toEqual([
      {
        rootPath: 'https://vlibras.gov.br/app',
        avatar: 'hosana',
        position: 'L',
      },
    ]);
    expect(stub.requests()).toBe(1);
  });

  test('sets the button style of the site on the page', async ({ page }) => {
    await stubVLibras(page);
    await page.goto(PAGE);
    await expect(widget(page)).toBeVisible();
    const outline = await page.evaluate(() =>
      document.documentElement.style.getPropertyValue(
        '--vlibras-btn-focus-visible-outline',
      ),
    );
    expect(outline).toBe('3px solid #1351b4');
  });

  test('stays one widget while the visitor moves between pages', async ({
    page,
  }) => {
    const stub = await stubVLibras(page);
    await page.goto('/');
    await expect(widget(page)).toBeVisible();
    await page.getByRole('link', { name: 'Sobre o VLibras' }).first().click();
    await expect(page).toHaveURL(PAGE);
    await expect(pageText(page)).toBeVisible();
    await expect(widget(page)).toHaveCount(1);
    await expect(widget(page)).toBeVisible();
    expect(await widgetCalls(page)).toHaveLength(1);
    expect(stub.requests()).toBe(1);
  });

  test('hides in the CMS UI, and shows again after it', async ({ page }) => {
    await stubVLibras(page);
    await login(page);
    await page.goto(PAGE);
    await expect(widget(page)).toBeVisible();

    // Move to the edit form inside the app, as an editor does.
    await page.getByRole('link', { name: 'Edit', exact: true }).click();
    await expect(page).toHaveURL(EDIT);
    await expect(page.getByRole('button', { name: 'Save' })).toBeVisible();
    await expect(widget(page)).toBeHidden();

    // Back to the page through the history, without a page load.
    await page.goBack();
    await expect(page).toHaveURL(PAGE);
    await expect(pageText(page)).toBeVisible();
    await expect(widget(page)).toBeVisible();
    expect(await widgetCalls(page)).toHaveLength(1);
  });

  test('does not load the script when the visit starts in the CMS UI', async ({
    page,
  }) => {
    const stub = await stubVLibras(page);
    await login(page);
    await page.goto(EDIT);
    await expect(page.getByRole('button', { name: 'Save' })).toBeVisible();
    await expect(widget(page)).toHaveCount(0);
    expect(stub.requests()).toBe(0);
  });

  test('does not show on an excluded path of the site', async ({ page }) => {
    const stub = await stubVLibras(page);
    // The demo add-on excludes `/search`.
    await page.goto('/search?SearchableText=vlibras');
    await expect(page.locator('#footer')).toBeAttached();
    // The script would load after hydration: wait until the page is quiet.
    await page.waitForLoadState('networkidle');
    await expect(widget(page)).toHaveCount(0);
    expect(stub.requests()).toBe(0);
  });
});

test.describe('The real VLibras widget @external', () => {
  // vlibras.gov.br is outside our control: CI does not depend on it.
  test.skip(!!process.env.CI, 'Runs against vlibras.gov.br, not in CI');

  test('starts on the left, as the demo site asks', async ({ page }) => {
    await page.goto(PAGE);
    const button = page.locator('#vlibras-access-wrapper #vlibras-button');
    await expect(button).toBeVisible({ timeout: 20_000 });
    const box = await button.boundingBox();
    const viewport = page.viewportSize();
    expect(box).not.toBeNull();
    expect(viewport).not.toBeNull();
    expect(box!.x).toBeLessThan(viewport!.width / 2);
  });
});
