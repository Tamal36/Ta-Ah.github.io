import { defineConfig } from 'astro/config';

// https://astro.build/config
export default defineConfig({
  site: 'https://tamal36.github.io',
  base: '/Ta-Ah.github.io',
  output: 'static',
  build: {
    format: 'directory',
  },
});
