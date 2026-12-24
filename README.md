# Gabriel de Carvalho, portfolio

My résumé as a ride: an illustrated city, a playable trip across the three apps I work on, what I
shipped recently, how I got here, a round of Muay Thai pad work and "Who's that Pokémon?".

Live at [gabriel11447.vercel.app](https://gabriel11447.vercel.app/).

## Run it

Needs Node 22.

```bash
yarn
yarn dev
```

`yarn build` makes the production build and `yarn lint` checks the code.

## Change the content

Most of the words live in `src/data`. Section intros and the "Also on my map" islands
(`Islands`) are in `src/components`:

| File          | What it holds                                                 |
| ------------- | ------------------------------------------------------------- |
| `profile.ts`  | Name, role, links, and the sections shown in the navigation   |
| `shipped.ts`  | "Just shipped". Give an item `art` to show it as a large card |
| `reach.ts`    | Languages, live or in progress                                |
| `career.ts`   | The timeline and the tools list                               |
| `projects.ts` | Side projects                                                 |
| `ride.ts`     | The steps of the playable trip and what each one points out   |
| `strikes.ts`  | The five Muay Thai strikes. The rules are in `lib/padwork.ts` |

The icon is `src/app/icon.svg`. `favicon.ico`, `apple-icon.png` and the three `public/images/icon*.png`
files are exports of it.

This repository and the site are public. Only add work that has been released, described the way a
user would see it: no client names, internal services or unreleased features.

## Built with

Next.js, React, TypeScript and Sass. No UI or animation libraries: the city, the maps, the
phones, the ring and the trainer are SVG and CSS. The Pokémon artwork is loaded from
[PokeAPI](https://github.com/PokeAPI/sprites).

Pokémon and League of Legends belong to their owners. This is a personal site with no affiliation.
