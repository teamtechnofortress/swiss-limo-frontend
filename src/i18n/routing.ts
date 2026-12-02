import { defineRouting } from 'next-intl/routing';

export const routing = defineRouting({
  locales: ['en', 'de', 'fr', 'it', 'es'],
  defaultLocale: 'en',
  localeDetection: true,
  localePrefix: 'always',
});
