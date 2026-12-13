// @ts-check
import { defineConfig } from 'astro/config';

// TODO: replace with the client's real domain once they have one.
export default defineConfig({
  site: 'https://thespoiltdog.com.au',
  output: 'static',
  build: { inlineStylesheets: 'always' },
  prefetch: false,
  devToolbar: { enabled: false },
  server: { port: 4325 },
});
