# @plonegovbr/vlibras

The settings and the loader of the [VLibras](https://www.gov.br/governodigital/pt-br/acessibilidade-e-usuario/vlibras) widget, shared by the Plone add-ons of [plone-vlibras](https://github.com/plonegovbr/plone-vlibras):

- [`@plonegovbr/volto-vlibras`](https://www.npmjs.com/package/@plonegovbr/volto-vlibras), for sites with Volto.
- [`@plonegovbr/aurora-vlibras`](https://www.npmjs.com/package/@plonegovbr/aurora-vlibras), for sites with Plone Aurora.

Both add-ons depend on this package.
Install one of them instead.

This package has no dependencies and no React code.
Its main exports are these:

- `resolveSettings(settings)`: the settings of a site, with the defaults filled in.
- `loadVLibras(settings)`: adds the VLibras script to the page, once, and creates the widget with the settings.
- `setWidgetVisible(visible)`: shows or hides the widget's button and window.
- `isExcludedPath(pathname, patterns)`: whether the widget must not show on a path.
- `cssVariables(buttonStyle)` and `applyButtonStyle(buttonStyle)`: the CSS custom properties of the VLibras button.

The [reference](https://plonegovbr.github.io/plone-vlibras/reference/vlibras.html) lists every export, and the [settings reference](https://plonegovbr.github.io/plone-vlibras/reference/settings.html) every setting.

## License

MIT.
