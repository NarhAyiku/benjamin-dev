status: approved

# The animations work on phones

- **Lane:** fix
- **Why:** the portrait effects waited for a mouse, so phones missed them. The owner wants them on both.

## Changes
1. Scatter the dots and turn the robots for a finger, even while scrolling. Proof: a touch test.
2. Play the effect by itself on phones every few seconds. Proof: a run on emulated Android and iPhone.
3. Keep the carousel moving after a tap. Proof: a touch test.

## Not changing
- How it works with a mouse.
