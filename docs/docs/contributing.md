---
myst:
  html_meta:
    "description": "Set up a development environment for VLibras for Plone, run its checks, and propose changes."
    "property=og:description": "Set up a development environment for VLibras for Plone, run its checks, and propose changes."
    "property=og:title": "Contributing"
    "keywords": "Plone, VLibras, contributing, development"
---

# Contributing

This page shows you how to set up the repository, run its checks, and propose a change.

(contributing-setup-label)=

## Set up the repository

Install the tools of {ref}`try-the-demo-requirements-label`, then install the repository.

```shell
git clone https://github.com/plonegovbr/plone-vlibras.git
cd plone-vlibras
make install
```

{doc}`/reference/demo` describes the folders and the commands.

(contributing-develop-label)=

## Develop

Start the backend, then the app of the frontend you work on.

```shell
make backend-start
```

```shell
make volto-start
```

```shell
make aurora-start
```

Both apps use the packages in `packages/` from the repository.
The apps load `@plonegovbr/vlibras` from its `dist` folder.
To rebuild it on every change, run its watch script in a terminal of its own, from the folder of the app.

```shell
pnpm --filter @plonegovbr/vlibras dev
```

The Storybook shows each add-on with its settings.

```shell
make storybook-start
```

(contributing-checks-label)=

## Run the checks

Run the linters and the unit tests of the backend and both apps.

```shell
make lint
make test
```

Run the acceptance tests of an app against the acceptance server of the backend.
Start the backend and the app in two terminals, then run the tests in a third one.

```shell
make -C volto acceptance-backend-start
```

```shell
make -C volto acceptance-frontend-dev-start
```

```shell
make -C volto ci-acceptance-test
```

The same commands work in `aurora`.
The tests replace the VLibras script with a stub.
One test, tagged `@external`, loads the real script, and runs only outside continuous integration.

The documentation is written in [MyST](https://myst-parser.readthedocs.io/en/latest/), and structured following [Diátaxis](https://diataxis.fr/).
Preview it while you edit.

```shell
make docs-livehtml
```

Build the documentation and check it.

```shell
make -C docs html
make -C docs vale
make -C docs linkcheckbroken
```

(contributing-changelog-label)=

## Add a change log entry

Each package and the repository keep a change log, built with [towncrier](https://towncrier.readthedocs.io/en/stable/).
Add a news fragment for each change to the `news` folder of the package you changed, or to `news/` at the root.
Name it after the issue, such as `42.feature`, and end its text with your GitHub user name.

```text
Add the setting `foo`, which does bar. @your-github-user
```

The types are `breaking`, `feature`, `bugfix`, `internal`, and `documentation`.
The root and `@plonegovbr/aurora-vlibras` also accept `tests`.

(contributing-releases-label)=

## Releases

The maintainers release all three packages together with `repoplone`, from `main`.
`repoplone release` bumps the versions, builds the change logs, tags the release, and creates it on GitHub.

The `Release` workflow, `.github/workflows/release.yml`, builds all the packages first, then publishes them to npm with trusted publishing.
It publishes `@plonegovbr/vlibras` first, then the two add-ons that depend on it.
A maintainer approves the release once, in the `release` environment, after all the packages are built.
That one approval covers every package.
A pre-release, such as `1.0.0-alpha.1`, goes to the npm dist-tag named after it, such as `alpha`.

To publish a release again after a failure, run the `Release` workflow by hand with the tag of the release.
It skips the versions already on npm.

(contributing-pull-request-label)=

## Open a pull request

Open your pull request against `main` at https://github.com/plonegovbr/plone-vlibras.
Continuous integration runs the checks above.
