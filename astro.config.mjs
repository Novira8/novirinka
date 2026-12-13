// @ts-check
import { defineConfig } from 'astro/config';

// Адрес публикации задаём при сборке (GitHub Pages → потом novirinka.com):
//   SITE_URL=https://novira8.github.io BASE_PATH=/novirinka-site npm run build
export default defineConfig({
  site: process.env.SITE_URL || 'https://novirinka.com',
  base: process.env.BASE_PATH || '/',
  trailingSlash: 'always',
  build: { format: 'directory' },
  devToolbar: { enabled: false },
});
