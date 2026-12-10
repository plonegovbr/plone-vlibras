# Demo backend

The `backend` component of this repository: `demo`, a Plone project that serves the sites of the two frontends.
This repository publishes no Python package: the VLibras widget lives entirely in the frontends.

`demo` has three profiles:

- `demo:default` registers the browser layer of the demo.
- `demo:volto` imports the example content of the Volto site.
- `demo:aurora` configures the site for Plone Aurora (`plone.volto:aurora`) and imports the example content of the Aurora site.

Each frontend has its own site: `/volto` for the Volto app in `../volto`, and `/aurora` for the Plone Aurora app in `../aurora`.

## Development

```shell
make install
make create-site
make start
```

`make test` runs the tests of the demo project, and `make lint` and `make format` check and format its code.
