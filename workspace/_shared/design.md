# Design - how the site looks today

- **Idea:** Benjamin's face drawn in text characters, beside a command line that works.
- **Look:** dark leaf green, khaki and peach, all taken from the portrait photo. One typeface, Martian Mono, set narrow for headings.
- **Colours:** tokens in `client/src/index.css`. Use the tokens, not raw values.
- **Layout and parts:** `client/src/components/home/`, styled by `home.css` in the same folder.
- **Portrait:** real text, coloured by a tiny image. Characters are picked by shape, and project names show around the cursor. Rebuild with `scripts/generate-portrait.py`; its header explains how. Keep his skin tone true to the photo, and keep other people out of it.
- **Project screenshots:** `client/public/shots/`, 1280x800 WebP, named in `projectDetails.ts`.
- **Share image and icon:** `client/public/og.png` (1200x630) and `client/public/favicon.svg`. Update both when the look changes.

Older designs are in `_archive/`. Don't follow them.
