---
myst:
  html_meta:
    "description": "How the VLibras add-ons load the widget once, show and hide it between pages, and share their code."
    "property=og:description": "How the VLibras add-ons load the widget once, show and hide it between pages, and share their code."
    "property=og:title": "How the widget loads"
    "keywords": "Plone, Volto, Plone Aurora, VLibras, architecture"
---

# How the widget loads

This page explains how the add-ons load the VLibras widget, and why they show and hide it the way they do.

(how-the-widget-loads-script-label)=

## The script lives outside React

The VLibras script adds its elements straight to `<body>`.
The button goes in `#vlibras-access-wrapper`, inside a shadow root.
The window goes in `#vlibras-app-root`, which appears the first time a visitor opens it.

These elements are outside the React tree of Volto and Plone Aurora.
A React component cannot remove them by rendering less.
For that reason, the components of the add-ons render nothing.
They call the loader of `@plonegovbr/vlibras` and set the `hidden` attribute of the elements of the widget.

(how-the-widget-loads-once-label)=

## One widget per page load

Volto and Plone Aurora change pages without reloading the document.
The widget must survive these changes.
The visitor keeps the window open, and the avatar keeps its state.

The widget also reads its options only the first time it is created.
A second widget in the same document keeps the options of the first.
Removing the elements of the widget does not reset it either.

So the loader runs once per document.
It adds the script, creates the widget with the settings of the site, and remembers the result.
Every later call returns that result.
New settings take effect on the next full page load.

(how-the-widget-loads-lazy-label)=

## The script loads where the widget shows

The loader runs on the first page where the widget shows.
A visit that starts on an editing screen does not load the script.
An editor who never visits a public page never downloads it.

(how-the-widget-loads-cms-ui-label)=

## Why the widget hides on the editing screens

The button floats over the page.
On the editing screens, it covers the tools of the editor, such as the toolbar or the sidebar.
Editors also do not need a translation of the form they are filling in.

Each add-on recognizes the CMS UI of its frontend.

Volto
:   The `Libras` component is mounted on every route, through `appExtras`.
    It asks the `isCmsUi` helper of Volto whether the path is an editing or administration screen.

Plone Aurora
:   The CMS UI lives under `/@@`, in a layout of its own.
    The `VLibras` component lives in the `postFooter` slot of the public layout.
    It unmounts when the visitor enters the CMS UI, and hides the widget as it does.
    It also checks for `@@` in the path.

Both components apply the same visibility after the script loads.
The script loads asynchronously.
The visitor can be on another page by the time it ends.

(how-the-widget-loads-core-label)=

## One core for two frontends

Volto and Plone Aurora differ in how they mount a component.
They do not differ in what the widget needs.
The settings, the loader, the paths, and the button style are the same for both.

These parts live in `@plonegovbr/vlibras`, which has no dependencies and no React code.
Each add-on is a thin component around it.
A fix to the loader reaches both frontends in one release.
