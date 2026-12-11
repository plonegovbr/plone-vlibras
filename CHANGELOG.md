# Changelog

<!-- towncrier release notes start -->
## 1.0.0 (2026-12-11)

### @plonegovbr/volto-vlibras


#### Breaking

- The add-on now shows the widget on every page by itself: remove the `appExtras` entry for `Libras` that the README of the 0.x releases asked you to add to your project. The `ciProfile` export is gone, and the component no longer renders the `vw` markup, which VLibras 7 ignores. @ericof [#7](https://github.com/plonegovbr/plone-vlibras/issues/7)


#### Feature

- Configure the widget in `config.settings.vlibras`: the avatar, the position of the button, a self-hosted VLibras app, the avatar personalization of partner institutions, the CSS custom properties of the button, and the paths where the widget does not show. @ericof 


#### Bugfix

- Hide the VLibras button and window on the editing and administration screens. They used to stay visible, because the component hid only its own empty markup, not the elements the VLibras script adds to the page. The script now loads on the first page where the widget shows. @ericof 


#### Internal

- Develop the add-on in TypeScript with Volto 19, Vitest and Storybook, in the repoplone 2 layout of the `plonegovbr/plone-vlibras` repository. @ericof [#7](https://github.com/plonegovbr/plone-vlibras/issues/7)


#### Documentation

- Add a README to the package, with the install, configuration and upgrade steps for Volto. @ericof [#7](https://github.com/plonegovbr/plone-vlibras/issues/7)
- Link the README to the upgrade guide, and write one sentence per line. @ericof

### @plonegovbr/aurora-vlibras


#### Feature

- Add `@plonegovbr/aurora-vlibras`: the VLibras widget for Plone Aurora, in the `postFooter` slot of the public pages, configured in `config.settings.vlibras` and hidden in the CMS UI and on excluded paths. @ericof [#8](https://github.com/plonegovbr/plone-vlibras/issues/8)


#### Documentation

- Align the install and configuration steps of the README with the documentation: add the package to your project's add-on, and type the settings with `VLibrasSettings`. @ericof

### @plonegovbr/vlibras


#### Feature

- Add `@plonegovbr/vlibras`: the settings, the script loader and the visibility of the VLibras widget, without React, shared by the Volto and Plone Aurora add-ons. @ericof [#8](https://github.com/plonegovbr/plone-vlibras/issues/8)


#### Documentation

- Link the README to the reference of the exports and of the settings. @ericof

### Project


#### Feature

- Add the Plone Aurora app in `aurora/`, its demo add-on and the `demo:aurora` profile of the backend, with Playwright acceptance specs and a Storybook that shows the stories of both add-ons. @ericof [#8](https://github.com/plonegovbr/plone-vlibras/issues/8)


#### Internal

- Publish `@plonegovbr/vlibras`, `@plonegovbr/volto-vlibras` and `@plonegovbr/aurora-vlibras` to npm with trusted publishing, from the `Release` workflow, in the order of their dependencies. @ericof [#7](https://github.com/plonegovbr/plone-vlibras/issues/7)
- Run CI on the shared plone/meta workflows, with one job per component read from `repository.toml`, acceptance tests for both apps, the Storybook of both add-ons, and the documentation and Storybook published together on GitHub Pages. Dependabot keeps the GitHub Actions up to date. @ericof [#7](https://github.com/plonegovbr/plone-vlibras/issues/7)
- Reorganize the repository in the repoplone 2 layout: the Volto app in `volto/`, a demo backend in `backend/` with a `volto` site and example content, and the published packages in `packages/`. The repository is now `plonegovbr/plone-vlibras`. @ericof [#7](https://github.com/plonegovbr/plone-vlibras/issues/7)
- Add the framework-free package `@plonegovbr/vlibras`, shared by the Volto and Plone Aurora add-ons. @ericof [#8](https://github.com/plonegovbr/plone-vlibras/issues/8)
- Rename the docs-live make target to docs-livehtml, and share the editor settings of the repository in `.vscode/`. @ericof 


#### Documentation

- Write the documentation, published at https://plonegovbr.github.io/plone-vlibras/: a tutorial with the demo sites, how-to guides to install, configure and upgrade the add-ons, the reference of the settings and of each package, and how the widget loads. @ericof [#7](https://github.com/plonegovbr/plone-vlibras/issues/7)
- Show early in the documentation that a site uses either the Volto or the Plone Aurora add-on, with a "Choose your frontend" section on the home page and cards on the index pages. @ericof 


#### Tests

- Replace the Cypress acceptance test with Playwright specs that run against the demo backend: the widget shows on pages with the settings of the site, hides on the edit form and on excluded paths, and loads once. The VLibras script is replaced by a stub in CI; one spec checks the real widget and runs only outside CI. @ericof [#7](https://github.com/plonegovbr/plone-vlibras/issues/7)
