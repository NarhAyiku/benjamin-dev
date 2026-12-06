status: open

# The animations work on phones

**Merging this updates the live site.**

## What visitors will see
- On phones, Benjamin's dots scatter under a finger, even while scrolling, and the robots turn to follow it.
- With no finger on the screen, the effect plays by itself every few seconds.
- The carousel keeps moving after a tap. Before, one tap could stop it.
- The menu bar is less see-through.

## Test plan
- [x] Types, tests and the production build pass
- [x] Emulated Android and iPhone: plays by itself, no errors
- [x] Emulated Android: follows a finger while scrolling
- [x] Mouse effects unchanged on desktop
- [ ] Try it on a real phone
