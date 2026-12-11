# @plonegovbr/aurora-vlibras

The [VLibras](https://www.gov.br/governodigital/pt-br/acessibilidade-e-usuario/vlibras) widget for Plone sites with [Plone Aurora](https://github.com/plone/aurora).
VLibras translates the content of a page into Brazilian Sign Language (Libras), with a 3D avatar.

The add-on shows the widget on every public page, and hides it on the screens of the CMS UI.

## Install

Add the package to your Plone Aurora app, and register it as an add-on in `registry.config.ts`:

```shell
pnpm add @plonegovbr/aurora-vlibras
```

```ts
import { addons } from '@plone/aurora/registry.config';

addons.push('@plonegovbr/aurora-vlibras');

export { addons };
```

## Configure

The settings are in `config.settings.vlibras`. Set them in an add-on of your project, registered after this one:

```ts
import type { ConfigType } from '@plone/registry';

export default function install(config: ConfigType) {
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

## License

MIT.
