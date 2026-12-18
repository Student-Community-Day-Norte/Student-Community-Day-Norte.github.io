# Documentation

| Document | Read it to |
|---|---|
| [Content rules](content-rules.md) | Know who the site is for and how to write for it |
| [Edit texts, numbers and links](edit-texts.md) | Change the schedule, sponsors, questions, deadlines or links |
| [Visual guide](visual.md) | Change the look or create a component |
| [Tech](tech.md) | Learn the tools, commands and technical decisions |
| [Structure](structure.md) | Find where each thing lives |
| [Deploy](deploy.md) | Understand the deploy and the daily rebuild |

## Rules that matter most

1. Never invent a fact. Dates, numbers, names and partners need a source.
2. Every text exists in both languages.
3. Texts and facts live in `src/content`, `src/data` and `src/i18n`, never inside a component.
4. Text over a vivid color is black. Text over a dark color is white.
5. A published address does not change. If it must, add a redirect in `astro.config.ts`.
