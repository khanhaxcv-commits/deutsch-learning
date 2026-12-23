import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  site: 'https://khanhaxcv-commits.github.io',
  base: '/deutsch-learning/',
  vite: { plugins: [tailwindcss()] },
});

