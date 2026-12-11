---
myst:
  html_meta:
    "description": "Keep the VLibras widget off some pages of a Plone site, or turn it off."
    "property=og:description": "Keep the VLibras widget off some pages of a Plone site, or turn it off."
    "property=og:title": "Hide the widget on some paths"
    "keywords": "Plone, VLibras, paths, exclude"
---

# Hide the widget on some paths

This guide shows you how to keep the widget off some pages of the site.
The widget never shows on the editing screens.
You do not list them.

(hide-on-some-paths-prefix-label)=

## Hide it under a path

Add the path to `excludedPaths` in `config.settings.vlibras`.

```ts
config.settings.vlibras = {
  ...config.settings.vlibras,
  excludedPaths: ['/search', '/intranet'],
};
```

A path hides the widget on that page and on every page below it.
`/intranet` matches `/intranet` and `/intranet/news`.
It does not match `/intranet-2`.

(hide-on-some-paths-regexp-label)=

## Hide it on paths that match a pattern

Give a regular expression when a prefix is not enough.
The add-on tests it against the whole path of the page.

```ts
config.settings.vlibras = {
  ...config.settings.vlibras,
  excludedPaths: [/\/print$/, /^\/[a-z]{2}\/forms\//],
};
```

Restart Volto or Plone Aurora to apply the change.

(hide-on-some-paths-disable-label)=

## Turn the widget off

Set `enabled` to `false` to keep the widget off every page.
The add-on then never loads the VLibras script.

```ts
config.settings.vlibras = {
  ...config.settings.vlibras,
  enabled: false,
};
```
