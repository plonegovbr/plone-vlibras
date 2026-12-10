# @plonegovbr/vlibras

The settings and the loader of the [VLibras](https://www.gov.br/governodigital/pt-br/acessibilidade-e-usuario/vlibras) widget, shared by the Plone add-ons of [plone-vlibras](https://github.com/plonegovbr/plone-vlibras):

- [`@plonegovbr/volto-vlibras`](https://www.npmjs.com/package/@plonegovbr/volto-vlibras), for sites with Volto.
- [`@plonegovbr/aurora-vlibras`](https://www.npmjs.com/package/@plonegovbr/aurora-vlibras), for sites with Plone Aurora.

Install one of those add-ons, not this package: they depend on it.

This package has no dependencies and no React code. It exports:

- `resolveSettings(settings)`: the settings of a site, with the defaults filled in.
- `loadVLibras(settings)`: adds the VLibras script to the page, once, and creates the widget with the settings.
- `setWidgetVisible(visible)`: shows or hides the widget's button and window.
- `isExcludedPath(pathname, patterns)`: whether the widget must not show on a path.
- `cssVariables(buttonStyle)` and `applyButtonStyle(buttonStyle)`: the CSS custom properties of the VLibras button.

The settings are documented at https://plonegovbr.github.io/plone-vlibras/.

## License

MIT.
