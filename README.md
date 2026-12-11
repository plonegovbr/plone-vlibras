# VLibras for Plone

The [VLibras](https://www.gov.br/governodigital/pt-br/acessibilidade-e-usuario/vlibras) widget for Plone sites with Volto or Plone Aurora.
VLibras translates the text of a page into Brazilian Sign Language (Libras), with a 3D avatar.

[![CI](https://github.com/plonegovbr/plone-vlibras/actions/workflows/main.yml/badge.svg)](https://github.com/plonegovbr/plone-vlibras/actions/workflows/main.yml)
[![Documentation](https://img.shields.io/badge/docs-plonegovbr.github.io-1351b4)](https://plonegovbr.github.io/plone-vlibras/)
[![Storybook](https://img.shields.io/badge/-Storybook-ff4785?logo=Storybook&logoColor=white)](https://plonegovbr.github.io/plone-vlibras/storybook/)

<img alt="The VLibras button opens the window of the widget." src="./docs/docs/_static/vlibras-opening.gif" width="400" /> <img alt="The avatar signs the text selected on the page." src="./docs/docs/_static/vlibras-usage.gif" width="400" />

## Packages

| Package | For | npm |
|---|---|---|
| [`@plonegovbr/volto-vlibras`](packages/volto-vlibras) | Sites with Volto | [![npm](https://img.shields.io/npm/v/@plonegovbr/volto-vlibras)](https://www.npmjs.com/package/@plonegovbr/volto-vlibras) |
| [`@plonegovbr/aurora-vlibras`](packages/aurora-vlibras) | Sites with Plone Aurora | [![npm](https://img.shields.io/npm/v/@plonegovbr/aurora-vlibras)](https://www.npmjs.com/package/@plonegovbr/aurora-vlibras) |
| [`@plonegovbr/vlibras`](packages/vlibras) | The settings and the loader, shared by both add-ons | [![npm](https://img.shields.io/npm/v/@plonegovbr/vlibras)](https://www.npmjs.com/package/@plonegovbr/vlibras) |

Both add-ons show the widget on every public page, and hide it on the editing screens.

## Install

### Volto

Add the add-on to your project's add-on, from the folder of your Volto app:

```shell
pnpm --filter my-project add @plonegovbr/volto-vlibras
```

List it in the `addons` key of your add-on's `package.json`:

```json
{
  "addons": ["@plonegovbr/volto-vlibras"]
}
```

### Plone Aurora

Add the add-on to your project's add-on, from the folder of your Plone Aurora app:

```shell
pnpm --filter my-project add @plonegovbr/aurora-vlibras
```

List it in the `addons` key of your add-on's `package.json`:

```json
{
  "addons": ["@plonegovbr/aurora-vlibras"]
}
```

## Configure

Both add-ons read `config.settings.vlibras`. Set it in your project's add-on:

```ts
config.settings.vlibras = {
  ...config.settings.vlibras,
  avatar: 'hosana', // icaro (default), hosana, guga or random
  position: 'L', // R (default) or L
  buttonStyle: {
    focusVisibleOutline: '3px solid #1351b4',
  },
  excludedPaths: ['/search'],
};
```

The [settings reference](https://plonegovbr.github.io/plone-vlibras/reference/settings.html) lists every setting, including a self-hosted VLibras app.
If your site sends a Content Security Policy, allow `https://vlibras.gov.br` and `https://cdn.jsdelivr.net`.

To upgrade from `@plonegovbr/volto-vlibras` 0.x, remove the `appExtras` entry for `Libras` from your project.
The add-on now adds it.
The [upgrade guide](https://plonegovbr.github.io/plone-vlibras/how-to-guides/upgrade-from-0x.html) lists every step.

## Try it

The repository has a demo backend with a Plone site for each frontend.
You need uv, Node.js 24 with Corepack enabled, Make and jq.

```shell
make install
make backend-start
```

In another terminal, start one of the apps:

```shell
make volto-start   # http://localhost:3000/sobre-o-vlibras
make aurora-start  # http://localhost:3100/sobre-o-vlibras
```

To run everything in containers instead, use `make stack-start`, and visit http://plone-vlibras.localhost and http://aurora.plone-vlibras.localhost.

## Development

| Folder | Content |
|---|---|
| `backend/` | The demo project, with the `volto` and `aurora` profiles and their example content |
| `volto/` | The Volto app that develops `@plonegovbr/volto-vlibras` |
| `aurora/` | The Plone Aurora app that develops `@plonegovbr/aurora-vlibras` |
| `packages/` | The three npm packages |
| `docs/` | The documentation |

Run `make help` for every command.
These are the main ones.

```shell
make lint             # the linters of the backend and both apps
make test             # the unit tests of the backend and both apps
make storybook-start  # the Storybook of both add-ons
make docs-livehtml    # the documentation, rebuilt on changes
```

The repository shares its editor settings in `.vscode/`: the recommended extensions, and the linters and tests of each package.

The [contributing guide](https://plonegovbr.github.io/plone-vlibras/contributing.html) covers the acceptance tests and the change log.

## Credits

The development of this project is sponsored by the Brazilian Plone community, [PloneGov-BR](https://plone.org.br/).

Thanks to [jonhleno](https://github.com/jonhleno) for the first documentation of the add-on.

[![PloneGov-BR](./docs/docs/_static/plonegovbr.png)](https://plone.org.br/)

## License

The project is licensed under the MIT license.
