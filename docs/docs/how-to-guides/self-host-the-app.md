---
myst:
  html_meta:
    "description": "Load the VLibras app from your own server instead of vlibras.gov.br."
    "property=og:description": "Load the VLibras app from your own server instead of vlibras.gov.br."
    "property=og:title": "Serve the VLibras app from your own server"
    "keywords": "Plone, VLibras, self-host, rootPath"
---

# Serve the VLibras app from your own server

This guide shows you how to load the VLibras app from your own server.

```{warning}
A copy of the app on your server no longer gets the updates of VLibras.
Its translations and avatars stay at the version you copied.
Use the default, `https://vlibras.gov.br/app`, unless your site cannot reach it.
```

(self-host-the-app-root-path-label)=

## Point the widget to your copy

Publish a copy of the VLibras app at a URL of your own.
The folder must hold `vlibras-plugin.js` and the files it loads.

Set `rootPath` in `config.settings.vlibras` to the URL of that folder.

```ts
config.settings.vlibras = {
  ...config.settings.vlibras,
  rootPath: 'https://static.example.org/vlibras/app',
};
```

The add-on loads `<rootPath>/vlibras-plugin.js`.
Set `scriptSrc` when the script has another URL.

```ts
config.settings.vlibras = {
  ...config.settings.vlibras,
  rootPath: 'https://static.example.org/vlibras/app',
  scriptSrc: 'https://static.example.org/vlibras/plugin.js',
};
```

Restart Volto or Plone Aurora to apply the change.

(self-host-the-app-personalization-label)=

## Use a personalized avatar

VLibras gives partner institutions an avatar personalization file.
Set its URL in `personalization`.

```ts
config.settings.vlibras = {
  ...config.settings.vlibras,
  personalization: 'https://static.example.org/vlibras/personalization.json',
};
```

```{seealso}
The [documentation of the VLibras widget](https://vlibras.gov.br/doc/widget/index.html) describes the app and its options.
```
