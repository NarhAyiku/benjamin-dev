status: approved

# Redesign the home page around the real work

- **Lane:** redesign
- **Why:** the site says "Building Digital Experiences", but the work is excavator hire, oilfields, audiobooks and phone calls. A visitor should see that in five seconds.

## Pick a direction

| | A: the sentence | B: the portrait |
|---|---|---|
| Idea | one sentence says what the software does; each phrase shows that project | Benjamin's face drawn in code characters, with a command line that works |
| Look | light, big type, each project brings its colour | dark green and khaki, monospace, colours from the photo |
| Best for | clients and businesses | developers and tech employers |

## Changes
1. Build the chosen direction as one scrolling page. Proof: screenshots at 320, 768, 1024 and 1440 px.
2. Give each section its own address, so `/about` works. Proof: each address opens its section on the preview.
3. Show the email address with a copy button instead of a form that only opens a mail app. Proof: a browser test copies it.
4. Keep project screenshots in the repo instead of loading them from a third-party service. Proof: no requests to microlink.io.

## Not changing
- The project feed, hidden repos and contact details.

## Decision
The owner picked **B, done as real ASCII** (2026-12-06): the portrait is text you can read and select, not a picture of text.

## Added during the build
- Characters are picked by shape, so the glasses and smile stay crisp, and project names appear around the cursor. The owner asked for ASCII "done well". References: [Alex Harri](https://alexharri.com/blog/ascii-rendering), [Codrops](https://tympanus.net/codrops/2026/09/04/beyond-the-luminance-ramp-a-shape-aware-ascii-renderer-in-three-js/) and [Good Fella](https://good-fella.com/). Techniques only; no code copied.
- A saved project list, so the page stays complete when GitHub is unavailable.
- The owner also likes the earlier black and lavender look. An elevated version of it is being built separately, so they can compare the two.
