---
myst:
  html_meta:
    "description": "Add the VLibras widget to a Plone site with Volto."
    "property=og:description": "Add the VLibras widget to a Plone site with Volto."
    "property=og:title": "Install the add-on in a Volto project"
    "keywords": "Plone, Volto, VLibras, install"
---

# Install the add-on in a Volto project

This guide shows you how to add the VLibras widget to a Plone site with Volto.
The add-on is developed and tested with Volto 19.
A site runs either Volto or Plone Aurora.
If your site runs Plone Aurora, follow {doc}`install-aurora` instead.

(install-volto-dependency-label)=

## Add the dependency

Your Volto project has an add-on of its own, often called the policy package.
Add `@plonegovbr/volto-vlibras` to the dependencies of your project's add-on, `my-project` in this guide.
Run the command from the folder of your Volto app.

```shell
pnpm --filter my-project add @plonegovbr/volto-vlibras
```

List the package in the `addons` key of the `package.json` of your add-on.

```json
{
  "name": "my-project",
  "addons": ["@plonegovbr/volto-vlibras"]
}
```

(install-volto-start-label)=

## Start Volto

Start Volto, or build it, as you usually do.

```shell
pnpm start
```

The widget shows on every page of the site with its default settings.
It does not show on the editing and administration screens.

(install-volto-configure-label)=

## Configure the widget

Set the settings in the configuration of your add-on, in `config.settings.vlibras`.
Keep the settings that another add-on set before.

```ts
import type { ConfigType } from '@plone/registry';

export default function applyConfig(config: ConfigType) {
  config.settings.vlibras = {
    ...config.settings.vlibras,
    avatar: 'hosana',
    position: 'L',
  };
  return config;
}
```

Restart Volto to apply the change.
{doc}`/reference/settings` lists every setting.
