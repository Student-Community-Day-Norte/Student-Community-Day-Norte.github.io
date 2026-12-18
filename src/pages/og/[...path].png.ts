import { getCollection } from 'astro:content';
import type { APIRoute, GetStaticPaths } from 'astro';
import { useTexts } from '../../i18n/index.ts';
import { LOCALES } from '../../i18n/locales.ts';
import { ROUTES } from '../../i18n/routes.ts';
import type { BrandColor } from '../../lib/catalog.ts';
import { formatDate } from '../../lib/format.ts';
import { ogImagePath } from '../../lib/og.ts';
import { renderOgImage } from '../../lib/og-image.ts';
import { site } from '../../lib/site.ts';

type Card = {
  path: string;
  title: string;
  detail?: string;
  color?: BrandColor;
};

const toParam = (path: string) => ogImagePath(path).replace(/^\/og\/|\.png$/g, '');

async function listCards(): Promise<Card[]> {
  const prose = await getCollection('pages');
  return LOCALES.flatMap((locale) => {
    const t = useTexts(locale);
    const detail = `${formatDate(site.event.start, locale)}, ${site.event.venue.name}, ${site.event.venue.city}`;
    const conduct = prose.find(({ id }) => id === `conduct/${locale}`)?.data.title ?? 'conduct';
    return [
      { path: ROUTES.home[locale], title: site.name, detail },
      { path: ROUTES.schedule[locale], title: t.schedule.title, detail },
      { path: ROUTES.speak[locale], title: t.speak.title, detail, color: 'purple' },
      { path: ROUTES.sponsor[locale], title: t.sponsor.title, detail, color: 'blue' },
      { path: ROUTES.materials[locale], title: t.materials.title, detail, color: 'green' },
      { path: ROUTES.faq[locale], title: t.faq.title, detail },
      { path: ROUTES.conduct[locale], title: conduct },
    ] satisfies Card[];
  });
}

export const getStaticPaths = (async () => [
  { params: { path: '404' }, props: { path: '/404', title: useTexts('pt').notFound.title } },
  ...(await listCards()).map((card) => ({ params: { path: toParam(card.path) }, props: card })),
]) satisfies GetStaticPaths;

export const GET: APIRoute<Card> = async ({ props }) =>
  new Response(await renderOgImage({ ...props, seed: props.path }), {
    headers: { 'Content-Type': 'image/png' },
  });
