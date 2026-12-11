---
myst:
  html_meta:
    "description": "How-to guides for VLibras for Plone: install the add-ons and configure the widget."
    "property=og:description": "How-to guides for VLibras for Plone: install the add-ons and configure the widget."
    "property=og:title": "How-to guides"
    "keywords": "Plone, Volto, Plone Aurora, VLibras, how-to"
---

# How-to guides

How-to guides take you through the steps to reach one result.
Install the add-on of the frontend your site runs, then configure the widget.

(how-to-guides-install-label)=

## Install

````{grid} 1 1 2 2
:gutter: 3

```{grid-item-card} Install the add-on in a Volto project
:link: install-volto
:link-type: doc

Add `@plonegovbr/volto-vlibras` to a site with Volto.
```

```{grid-item-card} Install the add-on in a Plone Aurora project
:link: install-aurora
:link-type: doc

Add `@plonegovbr/aurora-vlibras` to a site with Plone Aurora.
```
````

(how-to-guides-configure-label)=

## Configure

````{grid} 1 1 2 2
:gutter: 3

```{grid-item-card} Choose the avatar and the position of the button
:link: choose-avatar-and-position
:link-type: doc

Choose the avatar the widget starts with and the side of the window where its button shows.
```

```{grid-item-card} Restyle the VLibras button
:link: restyle-the-button
:link-type: doc

Change the outline, the focus style, and the hover effect of the button.
```

```{grid-item-card} Hide the widget on some paths
:link: hide-on-some-paths
:link-type: doc

Keep the widget off some pages of the site, or turn it off.
```

```{grid-item-card} Serve the VLibras app from your own server
:link: self-host-the-app
:link-type: doc

Load the VLibras app from your own server instead of `vlibras.gov.br`.
```

```{grid-item-card} Allow the widget in a Content Security Policy
:link: allow-the-widget-in-a-csp
:link-type: doc

Add the hosts of the widget to the Content Security Policy of your site.
```
````

(how-to-guides-upgrade-label)=

## Upgrade

````{grid} 1 1 2 2
:gutter: 3

```{grid-item-card} Upgrade from volto-vlibras 0.x
:link: upgrade-from-0x
:link-type: doc

Remove the `appExtras` entry and the `ciProfile` imports of a Volto project.
```
````

```{toctree}
:maxdepth: 1
:hidden: true

install-volto
install-aurora
choose-avatar-and-position
restyle-the-button
hide-on-some-paths
self-host-the-app
allow-the-widget-in-a-csp
upgrade-from-0x
```
