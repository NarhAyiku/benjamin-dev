# 02_build - make the change and prove it

One job: build what the approved brief says, and nothing else.

## Inputs
- Working (this run): `../01_brief/output/brief.md`
- Reference (every run): `../../_shared/definition-of-done.md`
- Reference (every run): `../../decisions/done-or-ask.md`
- Reference (when copy or numbers change): `../../decisions/claim-is-provable.md`
- Reference (when the look changes): `../../_shared/design.md`

Do NOT load: `_archive/`, other lanes' references.

## Process
1. If the first line of the brief is not `status: approved`, stop.
2. Write the failing test or check first, then make the change.
3. Run `pnpm check && pnpm test && pnpm build && pnpm check:site`. The last command writes `output/site-report.md` and deletes any old `check.md`.
4. Answer `done-or-ask`, then write `output/check.md`: the verdict on line 1, the name of the change on line 3, then the proof for each item in the brief.

## Outputs
- the change, on a branch
- `site-report.md` and `check.md` -> `output/`

## Check
`done-or-ask` decides the first line of `check.md`: `pass` when the answer is `done`, otherwise `fail: <why>`. No `check.md` means the build is not finished.
