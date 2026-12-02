// @ts-check
import { defineConfig } from 'astro/config';

export default defineConfig({
  // GitHub Pages (sitio de proyecto). Con dominio propio: site = 'https://dominio' y base = '/'.
  site: 'https://missger.github.io',
  base: '/iris-galvez-lopez',
  build: { inlineStylesheets: 'always' },
  // esbuild en vez de lightningcss: este último pliega animation-timeline dentro del shorthand `animation`.
  vite: { build: { cssMinify: 'esbuild', assetsInlineLimit: 0 } },
});
