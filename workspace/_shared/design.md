# Design - how the site looks today

- **Look:** black and white. Near-black page, white and grey text, no accent colour, no gradients. The only colour is in the project screenshots. Type is Inter.
- **Portrait:** a 3:4 tile in four greys blended with a dot grid, after the [Select26 speakers](https://onepagelove.com/section/speakers/select26). Rebuild it with `python3 scripts/generate-portrait.py PHOTO`. The photo itself stays out of the repo.
- **Only the portrait is dithered.** The owner asked for no ASCII or pixel styling anywhere else.
- **Projects:** a strict two-column grid of full-colour screenshots, then a plain list for work without a picture. Copy and pictures are set in `client/src/components/home/projectDetails.ts`; pictures live in `client/public/shots/`.
- **Colours and layout:** page styles in `client/src/components/home/home.css`, shared tokens in `client/src/index.css`.
- **Avoid:** the old lavender and glow (Benjamin turned them down), gradients and decorative icons.
- **Parts:** shadcn/ui components in `client/src/components/ui/`.
- **Share image and icon:** `client/public/og.png` (1200×630) and `client/public/favicon.svg`. Update both when the look changes.

`_archive/BAUHAUS_DESIGN_SYSTEM.md` describes an older design. Don't follow it.
