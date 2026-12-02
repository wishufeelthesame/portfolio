import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  site: process.env.SITE_URL || 'https://wishufeelthesame.github.io',
  base: process.env.BASE_PATH || '/',
  output: 'static',
  vite: {
    plugins: [tailwindcss()],
  },
});
