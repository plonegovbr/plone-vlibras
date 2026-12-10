---
myst:
  html_meta:
    "description": "The exports and behavior of @plonegovbr/aurora-vlibras, the VLibras add-on for Plone Aurora."
    "property=og:description": "The exports and behavior of @plonegovbr/aurora-vlibras, the VLibras add-on for Plone Aurora."
    "property=og:title": "@plonegovbr/aurora-vlibras"
    "keywords": "Plone, Plone Aurora, VLibras, add-on, reference"
---

# `@plonegovbr/aurora-vlibras`

`@plonegovbr/aurora-vlibras` is the VLibras add-on for Plone Aurora.

(aurora-vlibras-exports-label)=

## Exports

`default`
:   The add-on installer, `install(config)`.
    Plone Aurora calls it when the add-on is in the `addons` key of a registered add-on.

`SLOT`
:   The name of the slot of the widget: `'postFooter'`.

`VLibras`
:   The slot component.

`isCmsUiPath(pathname)`
:   Whether a path is a screen of the CMS UI: any segment of the path starts with `@@`, such as `/@@edit/news`.

`showsOn(pathname, settings)`
:   Whether the widget shows on a path, for resolved settings.

`VLibrasSettings`
:   The TypeScript type of `config.settings.vlibras`.
    See {doc}`settings`.

(aurora-vlibras-config-label)=

## Configuration

`install` makes the following changes to the configuration.

-   It sets `config.settings.vlibras` to a copy of its current value, or to `{}`.
-   It registers the `VLibras` component, with the name `VLibras`, in the `postFooter` slot.

Plone Aurora renders the `postFooter` slot in the footer of every public page.
The CMS UI has a layout of its own, without this slot.

(aurora-vlibras-component-label)=

## The `VLibras` component

The component renders nothing.
It loads the VLibras script on the first page where the widget shows.
It then shows or hides the elements the script adds to the page.

The widget hides in the following cases.

-   `enabled` is `false`.
-   The path is a screen of the CMS UI, as `isCmsUiPath` reports.
-   The path matches an entry of `excludedPaths`.
-   The component unmounts, such as when the visitor opens the CMS UI.

(aurora-vlibras-requirements-label)=

## Requirements

| Requirement | Version |
|---|---|
| Plone Aurora | 1.0.0-alpha.37 or later |
| `@plonegovbr/vlibras` | the same release of this repository |
