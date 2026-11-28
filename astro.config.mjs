import { defineConfig } from 'astro/config';

// https://astro.build/config
export default defineConfig({
  // Set your production URL when you attach a custom domain:
  // site: 'https://tamalahmed.dev',
  output: 'static',
  build: {
    format: 'directory',
  },
});
