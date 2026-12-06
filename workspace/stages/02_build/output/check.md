pass

# Redesign the home page around the real work

done-or-ask: `done` (reserved: no, scripts: yes, evidence: yes)

1. **One scrolling page:** no sideways scrolling or console errors at 320, 390, 768, 1024, 1440 and 1920 px.
2. **Addresses:** `/work`, `/about` and `/contact` open at their sections, and unknown addresses show a "No such page" message.
3. **Email:** the `email` command copied the address in a browser test.
4. **Screenshots:** no requests to microlink.io.
5. **Portrait:** same size and position in Chromium, Firefox and WebKit. The animation is off when the visitor prefers reduced motion.
6. **Fallback:** `server/projectFallback.test.ts`. The page also showed all 7 projects while GitHub was refusing requests.

68 tests pass. Sizes and links are in [site-report.md](site-report.md).
