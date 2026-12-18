import { z } from 'astro/zod';
import { parse } from 'yaml';
import raw from '../data/site.yaml?raw';

const siteSchema = z.strictObject({
  url: z.url(),
  name: z.string(),
  shortName: z.string(),
  timeZone: z.string(),
  email: z.email(),
  event: z.strictObject({
    start: z.coerce.date(),
    end: z.coerce.date(),
    capacity: z.int().positive(),
    venue: z.strictObject({
      name: z.string(),
      room: z.string(),
      street: z.string(),
      city: z.string(),
      region: z.string(),
      regionCode: z.string(),
      postalCode: z.string(),
      countryCode: z.string().length(2),
    }),
  }),
  tickets: z.strictObject({
    salesOpen: z.coerce.date(),
    transferUntil: z.coerce.date(),
    refundDays: z.int().positive(),
  }),
  call: z.strictObject({
    opens: z.coerce.date(),
    closes: z.coerce.date(),
    results: z.coerce.date(),
    confirm: z.coerce.date(),
    slides: z.coerce.date(),
  }),
  organizers: z.array(
    z.strictObject({ shortName: z.string(), name: z.string(), meetup: z.url().optional() }),
  ),
  indexNowKey: z.string().regex(/^[\da-f]{32}$/),
  googleSiteVerification: z.string(),
  links: z.strictObject({
    tickets: z.url(),
    call: z.url(),
    meetup: z.url(),
    builderCenter: z.url(),
    survey: z.url(),
    awsCodeOfConduct: z.url(),
  }),
});

export const site = siteSchema.parse(parse(raw));

/** Address that opens the venue in any map app. */
export const mapUrl = () => {
  const { name, street, city, region } = site.event.venue;
  const query = encodeURIComponent(`${name}, ${street}, ${city}, ${region}`);
  return `https://www.google.com/maps/search/?api=1&query=${query}`;
};
