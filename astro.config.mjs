// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  site: 'https://nook-labs.github.io',
  // privacy.astro → privacy.html 로 출력해서 기존 URL(스토어 등록 주소 포함)을 그대로 유지한다.
  build: { format: 'file' },
  trailingSlash: 'never',
  integrations: [sitemap()],
  vite: {
    plugins: [tailwindcss()],
  },
});
