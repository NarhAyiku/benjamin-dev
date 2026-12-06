# 03_ship - open the pull request

One job: put the checked change in front of the owner.

## Inputs
- Working (this run): `../01_brief/output/brief.md`
- Working (this run): `../02_build/output/check.md`

Do NOT load: anything else. The pull request describes these two files and the diff.

## Process
1. If `check.md` does not start with `pass`, stop.
2. Write `output/pr.md`: first line `status: open`, then what changed, how it was checked, and what the owner should look at.
3. Commit, push the branch to `origin`, and open the pull request with that text. Always push and open it as NarhAyiku, who owns this project.

## Outputs
- `pr.md` -> `output/`

## Check
The owner merges. Never push to `main` or deploy without being asked.
