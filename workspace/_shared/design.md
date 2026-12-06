# Design - how the site looks today

- **Look:** near-black page, bright lavender accent, and a vivid purple, blue, orange and red glow (`.mesh`) on the hero and contact cards only. Type is Inter.
- **Portrait:** four lavender tones blended with a dot grid, after the [Select26 speakers](https://onepagelove.com/section/speakers/select26). It dissolves into the hero glow. Rebuild it with `python3 scripts/generate-portrait.py PHOTO`. The photo itself stays out of the repo.
- **Only the portrait is dithered.** The owner asked for no ASCII or pixel styling anywhere else.
- **Projects:** a strict two-column grid of full-colour screenshots, then a plain list for work without a picture. Copy and pictures are set in `client/src/components/home/projectDetails.ts`; pictures live in `client/public/shots/`.
- **Colours and layout:** page styles in `client/src/components/home/home.css`, shared tokens in `client/src/index.css`.
- **Avoid:** gradient-filled headings and decorative icons.
- **Parts:** shadcn/ui components in `client/src/components/ui/`.
- **Share image and icon:** `client/public/og.png` (1200×630) and `client/public/favicon.svg`. Update both when the look changes.

`_archive/BAUHAUS_DESIGN_SYSTEM.md` describes an older design. Don't follow it.
