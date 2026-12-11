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

The project publishes three npm packages.

`@plonegovbr/volto-vlibras`
:   The add-on for sites with Volto.

`@plonegovbr/aurora-vlibras`
:   The add-on for sites with Plone Aurora.

`@plonegovbr/vlibras`
:   The settings and the loader of the widget, shared by both add-ons.
    You do not install it yourself.

Both add-ons show the widget on every public page and hide it on the editing screens.
You configure the avatar, the position of the button, its style, and the paths where it does not show.

The [Storybook](https://plonegovbr.github.io/plone-vlibras/storybook/) shows the widget with each setting.

(index-sections-label)=

## Sections

```{toctree}
:maxdepth: 2

tutorials/index
how-to-guides/index
reference/index
explanation/index
contributing
```
