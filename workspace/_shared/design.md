# Design - how the site looks today

- **Look:** near-black page, lavender accent, and a purple, blue, gold and rust glow (`.mesh`) on the hero and contact cards only. Type is Inter.
- **Portrait:** real ASCII text standing out of the hero card, set in Martian Mono. Rebuild it with `scripts/generate-portrait.py`. Keep his skin tone true to the photo.
- **Projects:** one large lead project, then uneven sizes, then a plain list for work without a picture. Copy and pictures are set in `client/src/components/home/projectDetails.ts`; pictures live in `client/public/shots/`.
- **Colours and layout:** page styles in `client/src/components/home/home.css`, shared tokens in `client/src/index.css`.
- **Avoid:** gradient-filled headings, rows of equal cards, decorative icons.
- **Parts:** shadcn/ui components in `client/src/components/ui/`.
- **Share image and icon:** `client/public/og.png` (1200×630) and `client/public/favicon.svg`. Update both when the look changes.

`_archive/BAUHAUS_DESIGN_SYSTEM.md` describes an older design. Don't follow it.
