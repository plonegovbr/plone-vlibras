# Changelog

<!-- You should *NOT* be adding new change log entries to this file.
     You should create a file in the news directory instead.
     For helpful instructions, please see:
     https://6.docs.plone.org/volto/developer-guidelines/contributing.html#create-a-pull-request
-->

<!-- towncrier release notes start -->

## 1.0.0 (2026-12-11)


### Breaking

- The add-on now shows the widget on every page by itself: remove the `appExtras` entry for `Libras` that the README of the 0.x releases asked you to add to your project. The `ciProfile` export is gone, and the component no longer renders the `vw` markup, which VLibras 7 ignores. @ericof [#7](https://github.com/plonegovbr/plone-vlibras/issues/7)


### Feature

- Configure the widget in `config.settings.vlibras`: the avatar, the position of the button, a self-hosted VLibras app, the avatar personalization of partner institutions, the CSS custom properties of the button, and the paths where the widget does not show. @ericof 


### Bugfix

- Hide the VLibras button and window on the editing and administration screens. They used to stay visible, because the component hid only its own empty markup, not the elements the VLibras script adds to the page. The script now loads on the first page where the widget shows. @ericof 


### Internal

- Develop the add-on in TypeScript with Volto 19, Vitest and Storybook, in the repoplone 2 layout of the `plonegovbr/plone-vlibras` repository. @ericof [#7](https://github.com/plonegovbr/plone-vlibras/issues/7)


### Documentation

- Add a README to the package, with the install, configuration and upgrade steps for Volto. @ericof [#7](https://github.com/plonegovbr/plone-vlibras/issues/7)
- Link the README to the upgrade guide, and write one sentence per line. @ericof 

## 0.4.1 (2024-04-08)

### Bugfix

- Add README.md to the NPM package on release [@ericof] [#5](https://github.com/plonegovbr/volto-vlibras/issue/5)

## 0.4.0 (2024-04-03)

### Feature

- Reorganize repository to use new Volto add-on format based on cookiecutter-volto [@ericof] [#3](https://github.com/plonegovbr/volto-vlibras/issue/3)

## [0.3.0](https://github.com/plonegovbr/volto-vlibras/compare/0.2.0...0.3.0) (2022-08-18)

## [0.2.0](https://github.com/plonegovbr/volto-vlibras/compare/0.1.0...0.2.0) (2022-08-08)


### Features

* Updated documentation about using the add-on ([a0dce7d](https://github.com/plonegovbr/volto-vlibras/commit/a0dce7db16085b550c372b25dfd50b29fb78fc4a))

## 0.1.0 (2022-08-08)


### Features

* Display VLibras widget only on content pages. ([2104d0d](https://github.com/plonegovbr/volto-vlibras/commit/2104d0df770da1eec942105693e11e39a6350d9f))