import { defineConfig } from 'astro/config';
export default defineConfig({
  site: 'https://alina-yakusheva.github.io',
  trailingSlash: 'ignore',
  build: { format: 'directory' },
});
