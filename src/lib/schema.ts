import { HTML_LANG, type Locale } from '../i18n/locales.ts';
import { site } from './site.ts';

type JsonLd = Record<string, unknown>;

const organizationId = (origin: URL) => new URL('/#organization', origin).href;

export function organization(origin: URL, description: string): JsonLd {
  return {
    '@type': 'Organization',
    '@id': organizationId(origin),
    name: site.name,
    alternateName: [site.shortName],
    url: origin.href,
    logo: new URL('/logo.png', origin).href,
    description,
    email: site.email,
    areaServed: site.event.venue.region,
    member: site.organizers.map(({ shortName, name }) => ({
      '@type': 'Organization',
      name: `AWS Student Builder Group ${shortName}`,
      parentOrganization: { '@type': 'CollegeOrUniversity', name },
    })),
  };
}

export const website = (origin: URL, locale: Locale): JsonLd => ({
  '@type': 'WebSite',
  '@id': new URL('/#website', origin).href,
  name: site.name,
  url: origin.href,
  inLanguage: HTML_LANG[locale],
  publisher: { '@id': organizationId(origin) },
});

export const breadcrumbs = (origin: URL, trail: { name: string; path: string }[]): JsonLd => ({
  '@type': 'BreadcrumbList',
  itemListElement: trail.map(({ name, path }, index) => ({
    '@type': 'ListItem',
    position: index + 1,
    name,
    item: new URL(path, origin).href,
  })),
});

export function eventSchema(origin: URL, description: string, imageUrl: string): JsonLd {
  const { start, end, venue } = site.event;
  return {
    '@type': 'Event',
    name: site.name,
    description,
    startDate: start.toISOString(),
    endDate: end.toISOString(),
    eventStatus: 'https://schema.org/EventScheduled',
    eventAttendanceMode: 'https://schema.org/OfflineEventAttendanceMode',
    inLanguage: 'pt-BR',
    maximumAttendeeCapacity: site.event.capacity,
    location: {
      '@type': 'Place',
      name: venue.name,
      address: {
        '@type': 'PostalAddress',
        streetAddress: venue.street,
        addressLocality: venue.city,
        addressRegion: venue.regionCode,
        postalCode: venue.postalCode,
        addressCountry: venue.countryCode,
      },
    },
    image: [imageUrl],
    url: origin.href,
    offers: {
      '@type': 'Offer',
      url: site.links.tickets,
      validFrom: site.tickets.salesOpen.toISOString(),
    },
    organizer: { '@id': organizationId(origin) },
  };
}
