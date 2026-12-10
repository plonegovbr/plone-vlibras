---
myst:
  html_meta:
    "description": "Upgrade a Volto project from @plonegovbr/volto-vlibras 0.x to 1.0."
    "property=og:description": "Upgrade a Volto project from @plonegovbr/volto-vlibras 0.x to 1.0."
    "property=og:title": "Upgrade from volto-vlibras 0.x"
    "keywords": "Plone, Volto, VLibras, upgrade"
---

# Upgrade from `volto-vlibras` 0.x

This guide shows you how to upgrade a Volto project from `@plonegovbr/volto-vlibras` 0.x to 1.0.

In 0.x, your project added the `Libras` component to `config.settings.appExtras` itself.
In 1.0, the add-on adds it.
A project that keeps its own entry renders the component twice.

(upgrade-from-0x-update-label)=

## Update the dependency

Update the package from the folder of your Volto app.

```shell
pnpm --filter my-project add @plonegovbr/volto-vlibras@^1.0.0
```

(upgrade-from-0x-app-extras-label)=

## Remove the `appExtras` entry

Find the entry for `Libras` in the configuration of your project.
It looks like the following code.

```jsx
import Libras from '@plonegovbr/volto-vlibras/components/Libras';

config.settings.appExtras = [
  ...config.settings.appExtras,
  {
    match: '',
    component: Libras,
  },
];
```

Delete the entry and the import.
Keep `@plonegovbr/volto-vlibras` in the `addons` key of your `package.json`.

(upgrade-from-0x-ci-profile-label)=

## Remove `ciProfile`

The add-on no longer exports `ciProfile`.
Delete the imports of `ciProfile` from your project.

(upgrade-from-0x-settings-label)=

## Review the defaults

The widget looks and behaves as in 0.x unless you change its settings.
It now hides on the editing and administration screens.
{doc}`/reference/settings` lists the settings you can add.
