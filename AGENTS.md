# benjamin-dev

Benjamin Narh's portfolio site. Every change runs through the numbered folders in `workspace/stages/` and leaves as a pull request.

## Where things live

| Folder | What it holds |
|---|---|
| `workspace/stages/` | the steps, in order; each `output/` feeds the next |
| `workspace/decisions/` | the judgment calls, one per file |
| `workspace/_shared/` | facts and rules that hold for every change |
| `workspace/_templates/` | blank starters to copy |
| `client/`, `server/`, `shared/`, `api/` | the app; layout and commands are in [README.md](README.md) |
| `content/projects/` | project write-ups shown when GitHub has no README |

## Route by what just happened

| If | Go to |
|---|---|
| asked for any change to the site | [01_brief](workspace/stages/01_brief/CONTEXT.md) |
| the owner approved the brief | [02_build](workspace/stages/02_build/CONTEXT.md) |
| `02_build/output/check.md` starts with `pass` | [03_ship](workspace/stages/03_ship/CONTEXT.md) |
| asked for status | read the first three lines of each file in `workspace/stages/*/output/`; if they match `main`, that run has shipped and nothing is in progress |
| unsure about a judgment call | the matching file in `workspace/decisions/` |

## The one rule

Nothing moves to the next stage until the last one's check passes.

This repo is public. Keep secrets and private notes out of every file.
