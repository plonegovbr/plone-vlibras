---
myst:
  html_meta:
    "description": "Choose the avatar the VLibras widget starts with and the side of the window where its button shows."
    "property=og:description": "Choose the avatar the VLibras widget starts with and the side of the window where its button shows."
    "property=og:title": "Choose the avatar and the position of the button"
    "keywords": "Plone, VLibras, avatar, position"
---

# Choose the avatar and the position of the button

This guide shows you how to choose the avatar the widget starts with and where its button shows.
The steps are the same for Volto and for Plone Aurora.

(choose-avatar-label)=

## Choose the avatar

Set `avatar` in `config.settings.vlibras`, in the configuration of your project's add-on.

```ts
config.settings.vlibras = {
  ...config.settings.vlibras,
  avatar: 'guga',
};
```

The values are `icaro`, `hosana`, `guga`, and `random`.
The value `random` picks one of the three avatars on each page load.
Visitors can still change the avatar in the VLibras window.

(choose-position-label)=

## Choose the position of the button

Set `position` to `L` for the left edge of the window, or `R` for the right edge.

```ts
config.settings.vlibras = {
  ...config.settings.vlibras,
  position: 'L',
};
```

Restart Volto or Plone Aurora to apply the change.

```{note}
An unknown value falls back to the default, `icaro` or `R`.
A typo does not break the page.
```

```{seealso}
The `OnTheLeftWithGuga` story of the [Storybook](https://plonegovbr.github.io/plone-vlibras/storybook/) shows both settings.
```
