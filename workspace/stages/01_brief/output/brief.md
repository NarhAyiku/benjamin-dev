status: approved

# Moving portrait and project carousel

- **Lane:** redesign
- **Why:** the owner wants Benjamin's portrait cut out and reacting to the mouse, and the projects in a slider. They tried it on localhost and said to ship it.

## Changes
1. Redraw the portrait with finer dots, clean edges and his true skin tone. Proof: side by side with the photo.
2. Make it move: dots scatter under the cursor, he leans towards it, and dust drifts behind. Proof: tests and a browser run.
3. Keep the light behind him steady. Proof: brightness measured over 6 seconds.
4. Put projects with pictures in a carousel. Proof: a browser run of autoplay, drag, arrows, hover and pause.

## Not changing
- Colours, copy, and which projects appear.
