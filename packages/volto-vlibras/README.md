# @plonegovbr/volto-vlibras

The [VLibras](https://www.gov.br/governodigital/pt-br/acessibilidade-e-usuario/vlibras) widget for Plone sites with [Volto](https://github.com/plone/volto).
VLibras translates the content of a page into Brazilian Sign Language (Libras), with a 3D avatar.

The add-on shows the widget on every page, and hides it on the editing and administration screens.

## Install

Add the package to your project's add-on, from the folder of your Volto app:

```shell
pnpm --filter my-project add @plonegovbr/volto-vlibras
```

List it in the `addons` key of your add-on's `package.json`:

```json
{
  "addons": ["@plonegovbr/volto-vlibras"]
}
```

## Configure

The settings are in `config.settings.vlibras`.
Set them in the configuration of your project's add-on:

```ts
import type { ConfigType } from '@plone/registry';

export default function applyConfig(config: ConfigType) {
  config.settings.vlibras = {
    ...config.settings.vlibras,
    avatar: 'hosana',
    position: 'L',
    excludedPaths: ['/search'],
  };
  return config;
}
```

Every setting is documented at https://plonegovbr.github.io/plone-vlibras/.

## Upgrade from 0.x

The add-on now adds the widget to `config.settings.appExtras` itself.
Remove the `appExtras` entry for `Libras` that your project added for 0.x.
The [upgrade guide](https://plonegovbr.github.io/plone-vlibras/how-to-guides/upgrade-from-0x.html) lists every step.

## License

MIT.
