// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Host-agnostic: CI sets these per host. Locally the site is served from "/".
const { SITE_URL, BASE_PATH } = process.env;

export default defineConfig({
  site: SITE_URL || 'http://localhost:4321',
  base: BASE_PATH || '/',
  integrations: [sitemap()],
});
