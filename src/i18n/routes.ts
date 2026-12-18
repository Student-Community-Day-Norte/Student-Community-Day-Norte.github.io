import type { Locale } from './locales.ts';

export const ROUTES = {
  home: { pt: '/', en: '/en' },
  schedule: { pt: '/programacao', en: '/en/schedule' },
  speak: { pt: '/palestrar', en: '/en/speak' },
  sponsor: { pt: '/patrocinio', en: '/en/sponsor' },
  materials: { pt: '/materiais', en: '/en/materials' },
  faq: { pt: '/faq', en: '/en/faq' },
  conduct: { pt: '/codigo-de-conduta', en: '/en/code-of-conduct' },
} as const satisfies Record<string, Record<Locale, string>>;

export type RouteKey = keyof typeof ROUTES;
export type LocalizedPath = Record<Locale, string>;
