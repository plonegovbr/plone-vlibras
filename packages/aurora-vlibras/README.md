# @plonegovbr/aurora-vlibras

The [VLibras](https://www.gov.br/governodigital/pt-br/acessibilidade-e-usuario/vlibras) widget for Plone sites with [Plone Aurora](https://github.com/plone/aurora).
VLibras translates the content of a page into Brazilian Sign Language (Libras), with a 3D avatar.

The add-on shows the widget on every public page, and hides it on the screens of the CMS UI.

## Install

Add the package to your project's add-on, from the folder of your Plone Aurora app:

```shell
pnpm --filter my-project add @plonegovbr/aurora-vlibras
```

List it in the `addons` key of your add-on's `package.json`:

```json
{
  "addons": ["@plonegovbr/aurora-vlibras"]
}
```

Your project's add-on must be registered in the `registry.config.ts` of your app:

```ts
import { addons } from '@plone/aurora/registry.config';

addons.push('my-project');

export { addons };
```

## Configure

The settings are in `config.settings.vlibras`.
Set them in the configuration of your project's add-on:

```ts
import type { ConfigType } from '@plone/registry';
import type { VLibrasSettings } from '@plonegovbr/aurora-vlibras';

export default function install(config: ConfigType) {
  const settings = config.settings as { vlibras?: VLibrasSettings };
  settings.vlibras = {
    ...settings.vlibras,
    avatar: 'hosana',
    position: 'L',
    excludedPaths: ['/search'],
  };
  return config;
}
```

Every setting is documented at https://plonegovbr.github.io/plone-vlibras/.

## License

MIT.
