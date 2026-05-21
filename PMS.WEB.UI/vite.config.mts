import { defineConfig } from 'vite';

export default defineConfig({
  optimizeDeps: {
    // html5-qrcode ships CJS bundles that confuse Vite's dep pre-bundler,
    // causing missing chunk-*.js errors when a second client (e.g. a phone)
    // connects to the dev server. Excluding it makes Vite serve the package
    // directly without pre-bundling, which works on all devices.
    exclude: ['html5-qrcode'],
  },
});
