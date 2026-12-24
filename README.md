# Gabriel de Carvalho, portfolio

My résumé as a ride. You land in an illustrated city and pick where to go: a playable trip across the
three apps I work on, what I shipped recently, a shared ride to plan as the dispatcher, how I got here,
and a round of Muay Thai pad work. In English at `/` and in Brazilian Portuguese at `/pt-br`, by day and by
night.

Live at [gabriel11447.vercel.app](https://gabriel11447.vercel.app/).

## Run it

Needs Node 22.

```bash
yarn
yarn dev
```

`yarn build` makes the production build and `yarn lint` checks the code.

## Change the content

The words are in `src/i18n`: `en.ts` for English and `pt.ts` for Portuguese. TypeScript complains if one
has something the other doesn't.

The facts behind them, the same in both languages, are in `src/data`:

| File              | What it holds                                                 |
| ----------------- | ------------------------------------------------------------- |
| `profile.ts`      | Name, links, and the sections shown in the navigation         |
| `shipped.ts`      | "Just shipped". Give an item `art` to show it as a large card |
| `reach.ts`        | Languages, live or in progress                                |
| `career.ts`       | The timeline and the GitHub counts                            |
| `projects.ts`     | Side projects                                                 |
| `ride.ts`         | The steps of the playable trip and what each one points out   |
| `destinations.ts` | Where the landing screen can take you                         |
| `strikes.ts`      | The five Muay Thai strikes. The rules are in `lib/padwork.ts` |

The shared ride puzzle is worked out in `src/lib/pool.ts`, and the streets and landmarks of the landing
screen are laid out in `src/components/Hero/plan.ts`.

The icon is `src/app/icon.svg`. `favicon.ico`, `apple-icon.png` and the three `public/images/icon*.png`
files are exports of it. `public/images/share-*.png` are the pictures shown when someone shares a link, one
for each language.

## How it works

- **Two languages.** Each has its own static page, so search engines and shared links get the right one. The
  slider swaps the words in place, which keeps your spot on the page and any game in progress.
- **Day and night.** It follows the system until you use the slider, then remembers your choice
  (`src/lib/theme.ts`). In Sass, `@include night` styles both cases.
- **Between sections.** The drawings in `src/components/Seam` move with the scroll through CSS scroll-driven
  animations. Browsers without them show the finished picture.
- **Popping text.** Give an element `ref={pop}` from `src/lib/pop.ts` and it pops in when it gets on screen and
  out when it leaves. Headings also take `data-words` and a `Words` inside, so they pop word by word.
- **The trainer's voice.** Three takes of each strike in `public/sounds`, shouted as it is called and never the
  same one twice in a row. To use a real trainer, record over those files.

## Accessibility

The whole site, both games included, is meant to work with a screen reader, with only a keyboard, and with
less motion. When changing something, keep these true:

- Every control has a name that says what it does, and changes that matter are announced.
- Focus never gets lost when a button disappears.
- Drawings are described once or hidden, never read out piece by piece.
- With reduced motion nothing moves by itself, and the pad work starts at the slow pace.

This repository and the site are public. Only add work that has been released, described the way a
user would see it: no client names, internal services or unreleased features.

## Built with

Next.js, React, TypeScript and Sass. No UI or animation libraries: the city, the maps, the
phones, the ring and the trainer are SVG and CSS.

The trainer's voice was generated with [ElevenLabs](https://elevenlabs.io) (elevenlabs.io), then given the echo
of a gym. The clips come from their free plan, so they are for non-commercial use only and the credit under the
game has to stay.

Pokémon and League of Legends belong to their owners. This is a personal site with no affiliation.
