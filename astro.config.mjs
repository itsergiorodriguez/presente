import { defineConfig } from 'astro/config';
export default defineConfig({
  site: 'https://presente.smr-dev.com.ar',
  build: { inlineStylesheets: 'never' },
  devToolbar: { enabled: false },
});
