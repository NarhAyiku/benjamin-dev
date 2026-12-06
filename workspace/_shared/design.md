# Design - how the site looks today

- **Look:** black and white. Near-black page, white and grey text, no accent colour, no gradients. The only colour is in the project screenshots. Type is Inter.
- **Portrait:** Benjamin cut out on black, in four greys and fine dots, after the [Select26 speakers](https://onepagelove.com/section/speakers/select26). Rebuild it with `python3 scripts/generate-portrait.py PHOTO`. Keep his skin tone true to the photo, which stays out of the repo.
- **Portrait motion:** his dots scatter like sand under the cursor and spring back, he leans towards it, and steady dust drifts behind him. No glow or pulsing light: the owner turned it down.
- **Robots:** two behind him, a square one at his shoulder on the left and a round one by his ear on the right. Same dots, dimmer than him, and they turn to watch the cursor. Rebuild them with `python3 scripts/generate-bots.py`. The owner asked for exactly two.
- **Phones:** everything that follows the mouse also follows a finger, even while scrolling. With no finger on the screen, a pass plays across the portrait every few seconds.
- **Only the portrait is dithered.** The owner asked for no ASCII or pixel styling anywhere else.
- **Projects:** a carousel of full-colour screenshots that moves every 5 seconds, then a plain list for work without a picture. Copy and pictures are set in `client/src/components/home/projectDetails.ts`; pictures live in `client/public/shots/`.
- **Colours and layout:** page styles in `client/src/components/home/home.css`, shared tokens in `client/src/index.css`.
- **Avoid:** the old lavender and glow (Benjamin turned them down), gradients and decorative icons.
- **Parts:** shadcn/ui components in `client/src/components/ui/`.
- **Share image and icon:** `client/public/og.png` (1200×630) and `client/public/favicon.svg`. Update both when the look changes.

`_archive/BAUHAUS_DESIGN_SYSTEM.md` describes an older design. Don't follow it.
