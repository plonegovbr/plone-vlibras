---
myst:
  html_meta:
    "description": "Change the outline, focus style, and hover filter of the VLibras button."
    "property=og:description": "Change the outline, focus style, and hover filter of the VLibras button."
    "property=og:title": "Restyle the VLibras button"
    "keywords": "Plone, VLibras, button, CSS, accessibility"
---

# Restyle the VLibras button

This guide shows you how to change the outline, the focus style, and the hover effect of the VLibras button.

The button lives in a shadow root.
The styles of your theme do not reach it.
The widget reads four CSS custom properties instead, and the add-ons set them from `buttonStyle`.

(restyle-the-button-set-label)=

## Set the button style

Set `buttonStyle` in `config.settings.vlibras`, in the configuration of your project's add-on.
Each value is any valid CSS value for its property.

```ts
config.settings.vlibras = {
  ...config.settings.vlibras,
  buttonStyle: {
    outline: '2px solid #ffcd07',
    focusVisibleOutline: '3px solid #1351b4',
    focusVisibleShadow: '0 0 0 4px rgb(19 81 180 / 40%)',
    hoverFilter: 'brightness(1.1)',
  },
};
```

Restart Volto or Plone Aurora to apply the change.

The add-on writes the properties on the `<html>` element of the page.
Leave out a key to keep the style of the widget for that property.

{ref}`settings-button-style-label` lists the CSS property of each key.

```{tip}
Keep a visible focus outline.
Keyboard users need it to find the button.
```
