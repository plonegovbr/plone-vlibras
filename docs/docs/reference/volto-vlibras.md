---
myst:
  html_meta:
    "description": "The exports and behavior of @plonegovbr/volto-vlibras, the VLibras add-on for Volto."
    "property=og:description": "The exports and behavior of @plonegovbr/volto-vlibras, the VLibras add-on for Volto."
    "property=og:title": "@plonegovbr/volto-vlibras"
    "keywords": "Plone, Volto, VLibras, add-on, reference"
---

# `@plonegovbr/volto-vlibras`

`@plonegovbr/volto-vlibras` is the VLibras add-on for Volto.

(volto-vlibras-exports-label)=

## Exports

`default`
:   The add-on configuration function, `applyConfig(config)`.
    Volto calls it when the add-on is in the `addons` key of a project.

`VLibrasSettings`
:   The TypeScript type of `config.settings.vlibras`.
    See {doc}`settings`.

The package augments the `SettingsConfig` type of `@plone/types` with `vlibras?: VLibrasSettings`.

(volto-vlibras-config-label)=

## Configuration

`applyConfig` makes the following changes to the configuration.

-   It sets `config.settings.vlibras` to a copy of its current value, or to `{}`.
-   It appends an entry to `config.settings.appExtras`, with `match: ''` and the `Libras` component.

An `appExtras` entry with `match: ''` renders on every route.

(volto-vlibras-component-label)=

## The `Libras` component

The component renders nothing.
It loads the VLibras script on the first page where the widget shows.
It then shows or hides the elements the script adds to the page.

The widget hides on a page in the following cases.

-   `enabled` is `false`.
-   The path is a screen of the CMS UI of Volto, as the `isCmsUi` helper of Volto reports, such as `/news/edit` or `/controlpanel`.
-   The path matches an entry of `excludedPaths`.

(volto-vlibras-requirements-label)=

## Requirements

| Requirement | Version |
|---|---|
| Volto | 19 |
| React | 18.2 or later |
| `@plonegovbr/vlibras` | the same release of this repository |
