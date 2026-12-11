# VLibras for Plone documentation

Documentation for VLibras for Plone, the VLibras widget for Plone sites with Volto or Plone Aurora.

The documentation is a Sphinx project, written in MyST Markdown, with the [Plone Sphinx Theme](https://github.com/plone/plone-sphinx-theme).
Its sources are in `docs/docs`.


## Prerequisites

-   [uv](https://docs.astral.sh/uv/) manages Python and the dependencies.
-   [Make](https://www.gnu.org/software/make/) runs the commands below.

To install uv, use the following command, or visit the [uv installation page](https://docs.astral.sh/uv/getting-started/installation/) for alternative methods.

```shell
curl -LsSf https://astral.sh/uv/install.sh | sh
```


## Installation

The documentation has no environment of its own.
It uses the Python virtual environment of the repository, `.venv` at the repository root.
The backend installs it, with the `docs` extra of the demo project, within the Plone constraints.

If you already ran `make install` at the repository root, the documentation tools are installed.
Otherwise, run the following command in the `docs` folder.

```shell
make install
```


## Build documentation

Run the following commands in the `docs` folder.

To build the HTML documentation, issue the following command.

```shell
make html
```

To build the HTML documentation and view a live preview while editing your documentation, issue the following command.

```shell
make livehtml
```

To check for broken links in your documentation, issue the following command.

```shell
make linkcheckbroken
```

To check spelling, grammar, and style in your documentation, issue the following command.
Continuous integration fails on errors and warnings.

```shell
make vale VALEOPTS="--minAlertLevel='warning'"
```

To delete the build directory and install the documentation tools again, issue the following command.

```shell
make init
```

For more `make` commands, issue the following command.

```shell
make help
```


## Customize the documentation

The file `docs/conf.py` controls the configuration of the documentation.
It has extensive comments for each part, often with links to the authoritative documentation for extensions and configuration.
It reads the version from `version.txt` at the repository root.

The following sections describe customization not addressed in `docs/conf.py`.


### Manage dependencies

The dependencies of the documentation are the `docs` extra of the demo project, in `backend/pyproject.toml`.
`backend/mx.ini` installs that extra with the `test` one.

To add a requirement, add it to the `docs` extra, then reinstall.

```shell
make install
```

To remove a requirement, remove it from the `docs` extra, then recreate the virtual environment.

```shell
make -C ../backend clean install
```

After installing a dependency, you might need to add it to the configuration file, `conf.py`, under the `extensions` key.


### Replace static files

The static files are in `docs/_static`: the logo, `plonegovbr.png`, and the favicon, `icon.png`.
Plone Sphinx Theme uses these files when rendering documentation to HTML.

If you rename `plonegovbr.png`, you must update `conf.py`, under the `html_logo` and `ogp_image` keys.


## Publication

The `CI` workflow publishes this documentation to https://plonegovbr.github.io/plone-vlibras/ on every push to `main` that changes it, with `.github/workflows/docs-publish.yml`.
It publishes the Storybook of both add-ons under `/storybook/`, at https://plonegovbr.github.io/plone-vlibras/storybook/.

