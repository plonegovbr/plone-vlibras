---
myst:
  html_meta:
    "description": "VLibras for Plone adds the VLibras widget, which translates pages into Brazilian Sign Language, to Plone sites with Volto or Plone Aurora."
    "property=og:description": "VLibras for Plone adds the VLibras widget, which translates pages into Brazilian Sign Language, to Plone sites with Volto or Plone Aurora."
    "property=og:title": "VLibras for Plone"
    "keywords": "Plone, Volto, Plone Aurora, VLibras, Libras, accessibility"
---

# VLibras for Plone

VLibras for Plone adds the VLibras widget to Plone sites.
VLibras translates the text of a page into Brazilian Sign Language (Libras), with a 3D avatar.
The Brazilian federal government develops VLibras and offers it for free.

```{image} /_static/vlibras-usage.gif
:alt: The VLibras avatar signs the text a visitor selected on a Plone page.
:width: 400px
```

Both add-ons show the widget on every public page and hide it on the editing screens.
You configure the avatar, the position of the button, its style, and the paths where it does not show.

(index-frontend-label)=

## Choose your frontend

A Plone site runs one frontend: Volto or Plone Aurora.
VLibras for Plone has an add-on for each.
Install only the add-on of the frontend your site runs.

````{grid} 1 1 2 2
:gutter: 3

```{grid-item-card} Volto
:link: how-to-guides/install-volto
:link-type: doc

Install `@plonegovbr/volto-vlibras`, for sites on Volto 19.
```

```{grid-item-card} Plone Aurora
:link: how-to-guides/install-aurora
:link-type: doc

Install `@plonegovbr/aurora-vlibras`, for sites on Plone Aurora 1.0, in alpha.
```
````

The [Storybook](https://plonegovbr.github.io/plone-vlibras/storybook/) shows the widget with each setting.

(index-packages-label)=

## Packages

The project publishes three npm packages, released together.

| Package | What it is | License |
|---|---|---|
| `@plonegovbr/volto-vlibras` | The add-on for sites with Volto | MIT |
| `@plonegovbr/aurora-vlibras` | The add-on for sites with Plone Aurora | MIT |
| `@plonegovbr/vlibras` | The settings and the loader of the widget, shared by both add-ons | MIT |

The shared package comes with either add-on.
You do not install it yourself.

(index-docs-label)=

## Documentation

````{grid} 1 1 2 2
:gutter: 3

```{grid-item-card} Tutorials
:link: tutorials/index
:link-type: doc

Run the demo sites and use the widget in Volto and in Plone Aurora.
```

```{grid-item-card} How-to guides
:link: how-to-guides/index
:link-type: doc

Install an add-on, configure the widget, and upgrade from 0.x.
```

```{grid-item-card} Reference
:link: reference/index
:link-type: doc

The settings, the exports of each package, and the demo project.
```

```{grid-item-card} Explanation
:link: explanation/index
:link-type: doc

What VLibras is, and how the add-ons load the widget.
```
````

To work on this project, read {doc}`contributing`.

```{toctree}
:maxdepth: 2
:hidden: true

tutorials/index
how-to-guides/index
reference/index
explanation/index
```

```{toctree}
:caption: Appendices
:maxdepth: 2
:hidden: true

contributing
```
