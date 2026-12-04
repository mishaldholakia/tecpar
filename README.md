# NASA discoveries 2025

A Vue 3 + Vite web app that presents NASA's 2025 discoveries in the IBM Carbon design language.

It does **not** use Carbon components. It uses Carbon's colour tokens (White and Gray 100 themes), IBM Plex Sans and Mono, the 2x spacing scale, square corners and flat layering.

## Run

```bash
npm install
npm run dev          # http://localhost:5173
npm run build        # production build in dist/
npm run fetch:data   # re-pull the Ames article into src/data/ames-2025.json
```

## Data sources

| Source | How it is used |
| --- | --- |
| [2025 in Review: Highlights from NASA in Silicon Valley](https://www.nasa.gov/centers-and-facilities/ames/2025-in-review-highlights-from-nasa-in-silicon-valley/) | `scripts/fetch-ames.mjs` scrapes the 18 stories (title, text, image, caption, credit, deep link) into `src/data/ames-2025.json`. Run it again to refresh. |
| [NASA Image and Video Library API](https://images.nasa.gov) | The "Beyond Ames" section queries it live from the browser for 2025 imagery on Artemis II, Mars rovers, NISAR and the space station. |

The article lists stories as a flat set, so the five research areas (Moon & Mars exploration, Space science, Aeronautics, Spacecraft technology, Space biology) are an editorial grouping defined in `scripts/fetch-ames.mjs`.

The "Highlights by the numbers" figures in `src/data/categories.js` are quoted from the article text and are maintained by hand.

## Structure

```
scripts/fetch-ames.mjs       article -> JSON
src/styles/carbon.css        Carbon tokens, type, tags, buttons
src/composables/useTheme.js  White / Gray 100 toggle (saved, follows OS default)
src/components/              Header, Hero, Stats, Stories, StoryCard, StoryModal, BeyondAmes, Footer
```

## Accessibility

Skip link, native `<dialog>` for story details (focus trap, Esc to close), `aria-pressed` filters, live-region result counts, visible Carbon-style focus rings, and `prefers-reduced-motion` support.

## Notes

- Story text and imagery belong to NASA. This is an independent demo and is not affiliated with NASA.
- Images are hotlinked from nasa.gov and images-assets.nasa.gov.
- Not tested yet: keyboard flow and the layout at every breakpoint. Check these in a browser before sharing.
