pass

# Moving portrait and project carousel

done-or-ask: `done` (reserved: no, scripts: yes, evidence: yes)

1. **Portrait:** 300 x 288 dots in four greys. Compared side by side with the photo.
2. **Movement:** dots spring back in about half a second, at about 60 frames per second. Covered by `portraitDots.test.ts` and `dust.test.ts`.
3. **Steady light:** the area beside him stayed between 8.10 and 8.14 out of 255 for 6 seconds.
4. **Carousel:** all seven projects show. Autoplay, drag, arrows, clicking a neighbour, hover and pause work.
5. **Layout:** no sideways scrolling or errors at 320, 390, 768, 1024 and 1440 px. Everything stays still with reduced motion.

Sizes and links are in [site-report.md](site-report.md).
