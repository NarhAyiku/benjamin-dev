# 01_brief - say what changes

One job: turn a request into a brief the owner can approve in a minute.

## Inputs
- Working (this run): the owner's request
- Reference (every run): `../../decisions/which-lane.md`
- Reference (every run): `../../_templates/brief.md`
- Reference (every run): `../../_shared/site-facts.md`

Do NOT load: app code beyond the files the request touches, `_archive/`.

## Process
1. Answer `which-lane`. If the answer is `ask`, stop and ask.
2. Delete the last run's files from all three `output/` folders.
3. Copy the brief template to `output/brief.md` and fill it in.
4. In the redesign lane, also render two visual directions with real content, so the owner picks from something they can see.

## Outputs
- `brief.md` -> `output/`

## Check
The owner reads `brief.md` and approves it. Set its first line to `status: approved`. If the request already spelled out the whole change, that request is the approval.
