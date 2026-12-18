# Edit texts, numbers and links

| What | Where |
|---|---|
| Date, venue, capacity, ticket and call deadlines, organizers, e-mail | `src/data/site.yaml` |
| Links behind the QR codes on `/materiais` | `links` in `src/data/site.yaml` |
| Schedule | `src/data/schedule.yaml` |
| Sponsors | `src/data/sponsors.yaml`, with the logo in `src/assets/sponsors/` |
| Frequently asked questions | `src/content/faq/` |
| Code of Conduct | `src/content/pages/conduct/` |
| Titles, buttons and page texts | `src/i18n/pt.json` and `src/i18n/en.json` |

- Always change both languages. `npm test` fails when a text is missing in one of them.
- Parts between braces, such as `{date}`, are filled by the site. Keep them.
- While `schedule.yaml` has no items, the schedule page says when the talks will be announced.
- While `sponsors.yaml` has no items, the sponsor page says that the first sponsors will appear soon.
- The ticket and call texts change by themselves with the dates in `site.yaml`. The daily deploy keeps them current.
- When you change a file in `src/content/pages`, update its `updated` date.
- A question with `onHome: true` also appears on the home page.
- When another group creates its Meetup page for the event, add `meetup` to that organizer in `site.yaml`.
