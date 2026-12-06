# done-or-ask - finished, or stop and ask?

**Look at:** the brief, the diff, and `site-report.md`. Answer three small questions, then read the table from the top. The first row that matches wins.

1. **Reserved:** does the diff change contact details, a claim about the owner, or anything that publishes, beyond what the brief approved?
2. **Scripts:** did every command in `02_build` pass?
3. **Evidence:** can you point to proof (a test, a script line, a screenshot) for every item in the brief?

| Reserved | Scripts | Evidence | Answer |
|---|---|---|---|
| yes or unsure | any | any | `ask` |
| no | no | any | `keep working`; after two failed tries at the same problem, `ask` |
| no | yes | no | `keep working` |
| no | yes | unsure | `ask` |
| no | yes | yes | `done` |
