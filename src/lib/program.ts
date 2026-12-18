import { z } from 'astro/zod';
import { parse } from 'yaml';
import scheduleRaw from '../data/schedule.yaml?raw';
import sponsorsRaw from '../data/sponsors.yaml?raw';

const time = z.string().regex(/^([01]\d|2[0-3]):[0-5]\d$/);
const localized = z.strictObject({ pt: z.string().min(1), en: z.string().min(1) });

export const SESSION_KINDS = ['checkin', 'keynote', 'talk', 'panel', 'break', 'closing'] as const;
export type SessionKind = (typeof SESSION_KINDS)[number];

const scheduleSchema = z.strictObject({
  items: z.array(
    z.strictObject({
      start: time,
      end: time,
      kind: z.enum(SESSION_KINDS),
      title: localized,
      speaker: z.string().optional(),
      company: z.string().optional(),
    }),
  ),
});

export const SPONSOR_TIERS = ['ouro', 'prata', 'apoio'] as const;

const sponsorsSchema = z.strictObject({
  items: z.array(
    z.strictObject({
      name: z.string(),
      url: z.url(),
      tier: z.enum(SPONSOR_TIERS),
      logo: z.string().regex(/^[\w-]+\.(svg|png|webp|jpg)$/),
    }),
  ),
});

export const schedule = scheduleSchema
  .parse(parse(scheduleRaw))
  .items.toSorted((a, b) => a.start.localeCompare(b.start));

export const sponsors = sponsorsSchema.parse(parse(sponsorsRaw)).items;
