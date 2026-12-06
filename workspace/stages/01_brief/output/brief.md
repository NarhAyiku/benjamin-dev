status: approved

# Launch fixes and the folder workflow

- **Lane:** fix
- **Why:** the live site works, but it has dead links, placeholder metadata, a heavy page, unbacked numbers and vulnerable packages.

## Changes
1. Set up this workspace. Proof: `links.py` finds no broken links, and a fresh agent can find its way.
2. Remove GitHub links to private repos. Proof: every project link returns 200.
3. Add a real title, description, share image and icon, and remove the unconfigured analytics tag. Proof: `check:site`.
4. Keep editor tooling out of the build and load the README viewer on demand. Proof: the size limits in `check:site`.
5. Use each repo's homepage as its live link, hide coursework and the profile repo, and read cached topics correctly. Proof: `server/projectList.test.ts`.
6. Replace the stats with counts from the project feed. Proof: they match the Projects page.
7. Update vulnerable packages. Proof: `pnpm audit --prod` shows nothing critical or high.

## Not changing
- The visual design. The redesign is the next run.

## Added during the build
- Phones scrolled sideways because the menu was too wide. Proof: no overflow from 320 to 1440 px.
- README images with relative paths were broken. Proof: `server/readmeLinks.test.ts`.
