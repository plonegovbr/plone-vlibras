---
myst:
  html_meta:
    "description": "Allow the hosts of the VLibras widget in the Content Security Policy of a Plone site."
    "property=og:description": "Allow the hosts of the VLibras widget in the Content Security Policy of a Plone site."
    "property=og:title": "Allow the widget in a Content Security Policy"
    "keywords": "Plone, VLibras, CSP, Content Security Policy, security"
---

# Allow the widget in a Content Security Policy

This guide shows you how to allow the VLibras widget in the Content Security Policy (CSP) of your site.
Skip it when your site sends no CSP header.

(allow-the-widget-in-a-csp-hosts-label)=

## Add the VLibras hosts

The widget uses two hosts.

`https://vlibras.gov.br`
:   Serves the script `vlibras-plugin.js` and redirects to the files of the app.

`https://cdn.jsdelivr.net`
:   Serves the files of the app that the script loads.

Add both hosts to `script-src`, `style-src`, `img-src`, `media-src`, and `connect-src`, or to `default-src` when your policy relies on it.

```text
script-src  'self' https://vlibras.gov.br https://cdn.jsdelivr.net;
style-src   'self' https://vlibras.gov.br https://cdn.jsdelivr.net;
img-src     'self' https://vlibras.gov.br https://cdn.jsdelivr.net;
media-src   'self' https://vlibras.gov.br https://cdn.jsdelivr.net;
connect-src 'self' https://vlibras.gov.br https://cdn.jsdelivr.net;
```

Keep the other sources of each directive.
The policy must also allow your own site, as it did before.

(allow-the-widget-in-a-csp-check-label)=

## Check the policy

Open a page of your site with the developer tools of your browser open.
Select the VLibras button, then select some text.
The console lists every request the policy blocked.
Add the host or source it names to the directive it names, and try again.
The app can need other sources, such as `blob:` or `'unsafe-eval'`, depending on its release and on the browser.

```{note}
VLibras can move its files to other hosts in a new release.
The console of the browser is the authority for the hosts your policy needs.
```

```{seealso}
When you serve the app from your own server, as {doc}`self-host-the-app` describes, list your server instead of the VLibras hosts.
```
