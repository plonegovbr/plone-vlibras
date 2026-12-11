---
myst:
  html_meta:
    "description": "Run the demo sites of VLibras for Plone and use the VLibras widget in Volto and in Plone Aurora."
    "property=og:description": "Run the demo sites of VLibras for Plone and use the VLibras widget in Volto and in Plone Aurora."
    "property=og:title": "Try the VLibras widget in the demo sites"
    "keywords": "Plone, Volto, Plone Aurora, VLibras, demo, tutorial"
---

# Try the VLibras widget in the demo sites

<!-- vale Microsoft.We = NO -->

In this tutorial, we will run the demo sites of this repository and use the VLibras widget in both of them.
We will see the widget on a page, open the avatar, and watch the widget hide while we edit the page.

(try-the-demo-requirements-label)=

## Requirements

You need the following tools on a computer with Linux or macOS.

-   [Git](https://git-scm.com/)
-   [uv](https://docs.astral.sh/uv/getting-started/installation/)
-   [Node.js](https://nodejs.org/en) 24, with [Corepack](https://github.com/nodejs/corepack) enabled
-   [Make](https://www.gnu.org/software/make/)
-   [jq](https://jqlang.org/)

Enable Corepack once.
Each app then gets the pnpm version it asks for.

```shell
corepack enable
```

(try-the-demo-install-label)=

## Install the demo

Clone the repository and enter it.

```shell
git clone https://github.com/plonegovbr/plone-vlibras.git
cd plone-vlibras
```

Install the backend, the two Plone sites, and both frontend apps.

```shell
make install
```

The command takes several minutes.
When it ends, the backend has two Plone sites: `volto` and `aurora`.
Each site has the page {guilabel}`Sobre o VLibras`.

(try-the-demo-start-backend-label)=

## Start the backend

Start Plone in a terminal of its own.

```shell
make backend-start
```

Wait for a line that starts with `Serving on`.
Keep this terminal open for the rest of the tutorial.

(try-the-demo-volto-label)=

## See the widget in Volto

Open a second terminal in the repository, and start the Volto app.

```shell
make volto-start
```

When the app reports that it is ready, open `http://localhost:3000/sobre-o-vlibras` in your browser.

Notice the blue VLibras button on the left edge of the window.
The demo site puts it on the left.
The default position is on the right.

Select the button.
The VLibras window opens with the avatar Hosana.
Select a sentence of the page.
Hosana signs it in Libras.

(try-the-demo-edit-label)=

## Edit the page

Log in at `http://localhost:3000/login` with the user name `admin` and the password `admin`.
Go back to the page, and select {guilabel}`Edit` in the toolbar.

Notice that the VLibras button is gone.
The widget does not show on the editing screens, where it would cover the editor's tools.

Go back to the page with the back button of your browser.
The page shows again, and so does the button.

Stop the Volto app with {kbd}`Control-C`.

(try-the-demo-aurora-label)=

## See the widget in Plone Aurora

In the same terminal, start the Plone Aurora app.

```shell
make aurora-start
```

Open `http://localhost:3100/sobre-o-vlibras` in your browser.
The same button is on the left, and the same avatar answers it.
The Plone Aurora app has the same settings as the Volto app.

Open `http://localhost:3100/search`.
Notice that the button is not there.
The demo site lists `/search` among the paths where the widget does not show.

Stop both apps with {kbd}`Control-C` in each terminal.

You have used the widget in a Volto site and in a Plone Aurora site.
To add it to your own project, follow {doc}`/how-to-guides/install-volto` or {doc}`/how-to-guides/install-aurora`.
