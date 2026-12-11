---
myst:
  html_meta:
    "description": "The exports of @plonegovbr/vlibras, the framework-free core shared by the VLibras add-ons."
    "property=og:description": "The exports of @plonegovbr/vlibras, the framework-free core shared by the VLibras add-ons."
    "property=og:title": "@plonegovbr/vlibras"
    "keywords": "Plone, VLibras, TypeScript, reference"
---

# `@plonegovbr/vlibras`

`@plonegovbr/vlibras` holds the settings and the loader of the VLibras widget.
It has no dependencies and no React code.
Both add-ons depend on it.
Install one of the add-ons instead of this package.

(vlibras-settings-label)=

## Settings

`resolveSettings(settings?)`
:   Returns the settings with every default filled in, as `ResolvedVLibrasSettings`.
    An unknown `avatar` or `position` falls back to the default.

`widgetOptions(settings)`
:   Returns the options of `new VLibras.Widget(options)`: `rootPath`, `avatar`, `position`, and `personalization` when it is set.

`defaultSettings`
:   The default settings, as `ResolvedVLibrasSettings`.

`DEFAULT_ROOT_PATH`
:   `'https://vlibras.gov.br/app'`.

`AVATARS`
:   `['icaro', 'hosana', 'guga', 'random']`.

`POSITIONS`
:   `['R', 'L']`.

(vlibras-loader-label)=

## Loader

`loadVLibras(settings, doc?)`
:   Sets the button style, adds the script to the page, and creates the widget when the script loads.
    It runs once per document.
    Later calls return the promise of the first call.
    The promise resolves to `true` when the widget exists, and to `false` when `enabled` is `false` or the script fails to load.
    After a failure, the next call tries again.

`setWidgetVisible(visible, doc?)`
:   Sets the `hidden` attribute of the elements the widget adds to the page.
    It skips the elements that do not exist yet.

`SCRIPT_ID`
:   The `id` of the script element: `'vlibras-plugin'`.

`WIDGET_ELEMENT_IDS`
:   The `id` of the elements of the widget: `'vlibras-access-wrapper'`, which holds the button, and `'vlibras-app-root'`, which holds the window.

(vlibras-paths-label)=

## Paths

`matchesPath(pathname, pattern)`
:   Whether a path matches a string prefix or a regular expression.
    See {ref}`settings-excluded-paths-label`.

`isExcludedPath(pathname, patterns)`
:   Whether a path matches any of the patterns.

(vlibras-button-style-label)=

## Button style

`BUTTON_STYLE_PROPERTIES`
:   The CSS custom property of each key of `ButtonStyle`.

`cssVariables(style)`
:   Returns a map from CSS custom property to value, for the keys that have a value.

`applyButtonStyle(style, element?)`
:   Sets the CSS custom properties on an element, by default the `<html>` element.
    It removes the properties without a value.

(vlibras-preview-label)=

## Preview

`previewHtml(settings, text?)`
:   Returns a complete HTML page that loads the widget with the settings and shows a paragraph of text.
    The stories of both add-ons show it in an `iframe`.

`PREVIEW_TEXT`
:   The default paragraph of `previewHtml`, in Portuguese.

(vlibras-types-label)=

## Types

`VLibrasSettings`, `ResolvedVLibrasSettings`, `ButtonStyle`, `Avatar`, `Position`, `PathPattern`, `WidgetOptions`, and `VLibrasGlobals`.
{doc}`settings` describes the fields of `VLibrasSettings`.
