# Issue tracker

Local markdown. Issues and specs for this workspace live as files under `.scratch/<feature>/`. This workspace is copied into a Git repository, but `.scratch/` is ignored by the repository.

## Layout

- `.scratch/<feature>/spec.md` ,  feature spec
- `.scratch/<feature>/issues/NN-<slug>.md` ,  one file per issue, numbered from `01`
- `Status:` line near the top of each issue records triage state
- `.scratch/<feature>/map.md` ,  wayfinding map with Decisions-so-far
- Comments append under an `## Comments` heading

## Reading

Enumerate all `*.md` under `.scratch/<feature>/` for open issues (skip `map.md`, `spec.md`). Read each issue file's `Status:` line and body.

## Writing

Create a new file under `.scratch/<feature>/issues/`. Never use an external tracker.
