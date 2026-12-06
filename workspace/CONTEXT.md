# Portfolio workspace - the pipeline

Agree on the change, make it, send it for review.

| Stage | Job | Check |
|---|---|---|
| [01_brief](stages/01_brief/CONTEXT.md) | say what changes and why | the owner approves |
| [02_build](stages/02_build/CONTEXT.md) | make the change and prove it | scripts, then `done-or-ask` |
| [03_ship](stages/03_ship/CONTEXT.md) | open the pull request | the owner merges |

- **Stable, every run:** `_shared/` and `decisions/`.
- **New each run:** each stage's `output/`. A new run clears all three; git keeps the old ones.
- **Status:** the first lines of each output file. Outputs that match `main` belong to a run that has shipped.

The method is ICM by Jake Van Clief and David McDermott: [icm-architect](https://github.com/RinDig/icm-architect). The decision files are our own addition, so change their shape if it gets in the way.
