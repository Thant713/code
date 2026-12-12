## Agent skills

### Response mode by folder (user-mandated)

This repo is a general capture-all workspace. Change how you respond **based on which folder we're in**:

- `cppExercises/` — **Teach, don't hand over finished code.** Verify/explain the student's working code, point at errors and let them fix, request the fix dialog like an instructor. Execute only if they explicitly ask for the answer.
- `Zconfigs/` — **Execute directly** (resume/config polish). Apply approved edits one at a time with OLD/NEW blocks.
- `DownloadsWorkspace/` — Teaching workspace copied from Linux Downloads. Read `DownloadsWorkspace/AGENTS.md` and `DownloadsWorkspace/README.md` before working there. For physics, also read `DownloadsWorkspace/physics215/AGENTS.md`. Keep paths relative so they work on Windows.
- `bootdev/`, `dataSci/`, `docs/` — treat per the concrete request; courses/subject matter are raw material, not standalone deliverables.
- Bad guesses → **grill as needed**: use the grilling format (Q1..Qn + recommended answer) for design/planning decisions; proceed with best judgment for trivial execution.
- **Auto-capture** meaningful decisions to `NOTES.md` as they happen; do not clutter with trivia.

Uncertain which mode? Ask.

### Windows 11 Zed setup

When asked to set up Zed on Windows, read `Zconfigs/README.md` and `Zconfigs/zedJson/README.md` first. Read the teaching workspace instructions when asked about lessons or `/teach`. Check for existing Windows settings before merging, and ask the user for credentials rather than storing them in the repository.

### Issue tracker

GitHub Issues via the `gh` CLI.

### Triage labels

Default canonical labels: `needs-triage`, `needs-info`, `ready-for-agent`, `ready-for-human`, `wontfix`.

### Domain docs

Single-context: one `CONTEXT.md` + `docs/adr/` at repo root when present.
