// @ts-check
import react from '@astrojs/react';
import tailwindcss from '@tailwindcss/vite';
import { defineConfig } from 'astro/config';

// The static output is served under this category prefix.
process.env.ORIZ_PATH_PREFIX ||= 'social';

export default defineConfig({
  site: 'https://oriz.in',
  srcDir: './src',
  outDir: './out',
  output: 'static',
  integrations: [react()],
  trailingSlash: 'always',
  build: { format: 'directory', assets: 'social/_astro' },
  vite: { plugins: [tailwindcss()], resolve: { alias: { '~': new URL('./src', import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, '$1') } } },
});
