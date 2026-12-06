pass

# Robots behind the portrait, and no crash after updates

done-or-ask: `done` (reserved: no, scripts: yes, evidence: yes)

1. **Robots:** two, where the owner asked. No sideways scrolling or errors at 320, 390, 768, 1024 and 1440 px, at about 60 frames per second.
2. **Watching the cursor:** covered by `botGaze.test.ts` and seen in a browser.
3. **Updates:** with its files removed, "Read more" crashed the page before the fix. Now the page reloads once and "Read more" works.

Sizes and links are in [site-report.md](site-report.md).
