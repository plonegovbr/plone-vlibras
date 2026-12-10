import { addons } from '@plone/aurora/registry.config';

// The demo project, which installs @plonegovbr/aurora-vlibras: last, so
// its configuration wins.
addons.push('demo');

export { addons };
