import { defineConfig } from 'astro/config';
import preact from '@astrojs/preact';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  site: process.env.SITE_URL || 'https://wishufeelthesame.github.io',
  base: process.env.BASE_PATH || '/',
  output: 'static',
  integrations: [preact({ compat: true })],
  vite: {
    plugins: [tailwindcss()],
  },
});
