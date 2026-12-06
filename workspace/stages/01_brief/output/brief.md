status: approved

# Robots behind the portrait, and no crash after updates

- **Lane:** redesign
- **Why:** the owner wants two AI robots behind Benjamin. They also hit an error on "Read more" in a tab that was open while the site was rebuilt. They tried both on localhost and said to ship it all.

## Changes
1. Put two robots behind him: one down at his shoulder on the left, one up by his ear on the right. Proof: screenshots.
2. Make them turn to watch the cursor. Proof: `botGaze.test.ts` and a browser run.
3. Reload an open tab when an update has replaced its files. Proof: `staleBuild.test.ts`, and a browser run that failed before the fix.

## Not changing
- The portrait, the carousel and the project pages.
