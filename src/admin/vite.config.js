/**
 * Strapi admin Vite config — merged on top of Strapi's base admin Vite config
 * (see mergeConfigWithUserConfig in @strapi/strapi/dist/src/node/vite/config.mjs).
 *
 * Pre-bundles CJS-only dependencies that are imported from ESM packages but not
 * included by Strapi by default. Without pre-bundling, Vite serves the raw CJS
 * file in dev and `import x from '<cjs>'` fails with "does not provide an export
 * named 'default'".
 *
 * Example: react-dnd's useCollector.js does `import equal from 'fast-deep-equal'`
 * (fast-deep-equal is CJS, no exports map). Pre-bundling gives it a default export.
 */
export default (config) => ({
  ...config,
  optimizeDeps: {
    ...config.optimizeDeps,
    include: [
      ...(config.optimizeDeps?.include ?? []),
      'fast-deep-equal',
      // @_sh/strapi-plugin-ckeditor -> ckeditor5 -> @ckeditor/ckeditor5-emoji does
      // `import fuzzysort from 'fuzzysort'` (UMD/CJS, no default export). Pre-bundling
      // it gives Vite's dep optimizer a proper ESM default export in dev.
      'fuzzysort',
      // @_sh/strapi-plugin-ckeditor -> ckeditor5 -> @ckeditor/ckeditor5-markdown-gfm
      // -> unified -> `extend` (CJS, no exports map) is default-imported in the admin
      // bundle. Pre-bundle so Vite provides a default export in dev.
      'extend',
      // @_sh/strapi-plugin-ckeditor -> ckeditor5 -> @ckeditor/ckeditor5-markdown-gfm
      // -> remark-parse -> mdast-util-from-markdown -> micromark -> `debug` (CJS),
      // and its CJS dep `ms`. Pre-bundle so Vite provides a default export in dev.
      'debug',
      'ms',
    ],
  },
});
