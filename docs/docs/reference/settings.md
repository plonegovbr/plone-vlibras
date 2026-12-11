---
myst:
  html_meta:
    "description": "The settings of the VLibras widget in config.settings.vlibras, with their types and defaults."
    "property=og:description": "The settings of the VLibras widget in config.settings.vlibras, with their types and defaults."
    "property=og:title": "Settings"
    "keywords": "Plone, Volto, Plone Aurora, VLibras, settings, configuration"
---

# Settings

Both add-ons read their settings from `config.settings.vlibras`.
Every setting is optional.
The type of the object is `VLibrasSettings`, which both add-ons export.

(settings-table-label)=

## Settings

| Setting | Type | Default | Description |
|---|---|---|---|
| `enabled` | `boolean` | `true` | Whether the widget loads at all. |
| `rootPath` | `string` | `https://vlibras.gov.br/app` | The URL of the folder of the VLibras app. A trailing slash is removed. |
| `scriptSrc` | `string` | `<rootPath>/vlibras-plugin.js` | The URL of the widget script. |
| `avatar` | `'icaro' \| 'hosana' \| 'guga' \| 'random'` | `'icaro'` | The avatar the widget starts with. `random` picks one on each page load. |
| `position` | `'R' \| 'L'` | `'R'` | Where the button starts: the right or the left edge of the window. |
| `personalization` | `string` | none | The URL of an avatar personalization file, given by VLibras to partner institutions. |
| `buttonStyle` | `ButtonStyle` | `{}` | The CSS custom properties of the button. See {ref}`settings-button-style-label`. |
| `excludedPaths` | `(string \| RegExp)[]` | `[]` | The paths where the widget does not show. See {ref}`settings-excluded-paths-label`. |

An `avatar` or `position` that the widget does not accept falls back to the default.

The widget applies `rootPath`, `avatar`, `position`, and `personalization` when it loads, once per page load.
A change takes effect on the next page load.

(settings-button-style-label)=

## Button style

Each key of `buttonStyle` sets one CSS custom property of the button.
The add-on sets the properties on the `<html>` element.
A key without a value leaves the property unset.

| Key | CSS custom property | Applies to |
|---|---|---|
| `outline` | `--vlibras-btn-outline` | the outline of the button |
| `focusVisibleOutline` | `--vlibras-btn-focus-visible-outline` | the outline on keyboard focus |
| `focusVisibleShadow` | `--vlibras-btn-focus-visible-shadow` | the box shadow on keyboard focus |
| `hoverFilter` | `--vlibras-btn-hover-filter` | the CSS filter on hover |

(settings-excluded-paths-label)=

## Excluded paths

Each entry of `excludedPaths` is a string or a regular expression.

A string
:   A path prefix that matches whole segments.
    `/intranet` matches `/intranet` and `/intranet/news`.
    It does not match `/intranet-2`.
    A trailing slash is ignored.
    `/` matches every path.

A regular expression
:   Tested against the whole path of the page, such as `/news/2026/item`.

The widget never shows on the editing and administration screens.
These screens need no entry in `excludedPaths`.
