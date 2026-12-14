// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// 14.12.2026 (👑 Ирина): карта сайта для Google — пересобирается сама при каждой публикации.
// Пока главные (/ и /ru/) только перебрасывают на «Услуги», в карту их не кладём.
// Когда появится настоящая главная — убрать фильтр.
const REDIRECT_PAGES = ['/', '/ru/'];

// Адрес публикации задаём при сборке (GitHub Pages → потом novirinka.com):
//   SITE_URL=https://novira8.github.io BASE_PATH=/novirinka-site npm run build
export default defineConfig({
  site: process.env.SITE_URL || 'https://novirinka.com',
  base: process.env.BASE_PATH || '/',
  trailingSlash: 'always',
  build: { format: 'directory' },
  devToolbar: { enabled: false },
  integrations: [
    sitemap({
      filter: (page) => !REDIRECT_PAGES.includes(new URL(page).pathname),
      i18n: { defaultLocale: 'en', locales: { en: 'en', ru: 'ru' } },
    }),
  ],
});
