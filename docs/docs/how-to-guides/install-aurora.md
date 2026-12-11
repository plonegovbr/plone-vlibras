---
myst:
  html_meta:
    "description": "Add the VLibras widget to a Plone site with Plone Aurora."
    "property=og:description": "Add the VLibras widget to a Plone site with Plone Aurora."
    "property=og:title": "Install the add-on in a Plone Aurora project"
    "keywords": "Plone, Plone Aurora, VLibras, install"
---

# Install the add-on in a Plone Aurora project

This guide shows you how to add the VLibras widget to a Plone site with Plone Aurora.
The add-on is developed and tested with Plone Aurora 1.0.0-alpha.37.
A site runs either Volto or Plone Aurora.
If your site runs Volto, follow {doc}`install-volto` instead.

(install-aurora-dependency-label)=

## Add the dependency

Your Plone Aurora app registers add-ons in `registry.config.ts`.
Add `@plonegovbr/aurora-vlibras` to the dependencies of your project's add-on, `my-project` in this guide.
Run the command from the folder of your Plone Aurora app.

```shell
pnpm --filter my-project add @plonegovbr/aurora-vlibras
```

List the package in the `addons` key of the `package.json` of your add-on.

```json
{
  "name": "my-project",
  "addons": ["@plonegovbr/aurora-vlibras"]
}
```

Your project's add-on must be in `registry.config.ts`.

```ts
import { addons } from '@plone/aurora/registry.config';

addons.push('my-project');

export { addons };
```

(install-aurora-start-label)=

## Start Plone Aurora

Start Plone Aurora, or build it, as you usually do.

```shell
pnpm start
```

The widget shows on every public page with its default settings.
It does not show in the CMS UI, the screens under `/@@`.

(install-aurora-configure-label)=

## Configure the widget

Set the settings in the configuration of your add-on, in `config.settings.vlibras`.
Keep the settings that another add-on set before.

```ts
import type { ConfigType } from '@plone/registry';
import type { VLibrasSettings } from '@plonegovbr/aurora-vlibras';

export default function install(config: ConfigType) {
  const settings = config.settings as { vlibras?: VLibrasSettings };
  settings.vlibras = {
    ...settings.vlibras,
    avatar: 'hosana',
    position: 'L',
  };
  return config;
}
```

Restart Plone Aurora to apply the change.
{doc}`/reference/settings` lists every setting.
