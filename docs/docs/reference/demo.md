---
myst:
  html_meta:
    "description": "The demo project of the plone-vlibras repository: its Plone sites, profiles, settings, and commands."
    "property=og:description": "The demo project of the plone-vlibras repository: its Plone sites, profiles, settings, and commands."
    "property=og:title": "Demo project"
    "keywords": "Plone, VLibras, demo, profiles, Makefile"
---

# Demo project

The repository has a demo project for development and tests.
It publishes no Python package.

(demo-layout-label)=

## Layout

| Folder | Content |
|---|---|
| `backend/` | The Python project `demo`, with Plone 6.2 and the example content |
| `volto/` | The Volto app, with the add-on `demo` in `volto/packages/demo` |
| `aurora/` | The Plone Aurora app, with the add-on `demo` in `aurora/packages/demo` |
| `packages/vlibras/` | `@plonegovbr/vlibras` |
| `packages/volto-vlibras/` | `@plonegovbr/volto-vlibras` |
| `packages/aurora-vlibras/` | `@plonegovbr/aurora-vlibras` |
| `docs/` | This documentation |

(demo-profiles-label)=

## Profiles

`demo:default`
:   The base profile of the demo project.

`demo:volto`
:   The example content of the site `volto`: a home page and the page `sobre-o-vlibras`.

`demo:aurora`
:   The example content of the site `aurora`, with the same page.
    It depends on `plone.volto:aurora`.

`make backend-create-site` creates both sites, `volto` and `aurora`, in the backend at `http://localhost:8080`.

(demo-settings-label)=

## Settings of the demo sites

The add-on `demo` of each app sets the same settings.

```ts
{
  avatar: 'hosana',
  position: 'L',
  buttonStyle: {
    focusVisibleOutline: '3px solid #1351b4',
  },
  excludedPaths: ['/search'],
}
```

(demo-commands-label)=

## Commands

Run `make help` at the root of the repository for every command.
These are the main ones.

| Command | Action |
|---|---|
| `make install` | Install the backend, create both sites, and install both apps |
| `make backend-start` | Start Plone on port 8080 |
| `make volto-start` | Start the Volto app on port 3000, against the site `volto` |
| `make aurora-start` | Start the Plone Aurora app on port 3100, against the site `aurora` |
| `make lint` | Check the code of the backend and both apps |
| `make test` | Run the unit tests of the backend and both apps |
| `make storybook-start` | Start the Storybook of both add-ons on port 6106 |
| `make storybook-build` | Build the Storybook of both add-ons in `.storybook-build` |
| `make docs-livehtml` | Build this documentation and reload it on changes |
| `make stack-start` | Start the backend and both apps in containers |

The acceptance tests of each app run against the acceptance server of the backend.
`volto/Makefile` and `aurora/Makefile` have the `acceptance-*` commands.
