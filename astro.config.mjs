// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// 14.12.2026 (👑 Ирина): карта сайта для Google — пересобирается сама при каждой публикации.
// Пока главные (/ и /ru/) только перебрасывают на «Услуги», в карту их не кладём.
// Когда появится настоящая главная — убрать фильтр.
// 18.12.2026: главная «котик-часы» живёт с 16.12 — фильтр снят, главные всех языков в карте.
const REDIRECT_PAGES = [];

// Адрес публикации задаём при сборке (GitHub Pages → потом novirinka.com):
//   SITE_URL=https://novira8.github.io BASE_PATH=/novirinka-site npm run build
export default defineConfig({
  site: process.env.SITE_URL || 'https://novirinka.com',
  base: process.env.BASE_PATH || '/',
  trailingSlash: 'always',
  // 15.12.2026: оформление встроено в каждую страницу — у Ирины не загрузился отдельный CSS
  // и значок-звёздочка стал огромным и чёрным. Так страница всегда приходит вместе со своим видом.
  build: { format: 'directory', inlineStylesheets: 'always' },
  devToolbar: { enabled: false },
  integrations: [
    sitemap({
      filter: (page) => !REDIRECT_PAGES.includes(new URL(page).pathname),
      i18n: { defaultLocale: 'en', locales: { en: 'en', ru: 'ru', it: 'it', uk: 'uk' } }, // 18.12.2026: + it (забыли 18.12) и uk
    }),
  ],
});
