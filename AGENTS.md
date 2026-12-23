# Workspace routing

This is a collection of exercises, teaching material, and machine configuration, not one application. There is no root-wide build or test command; verify changes in the relevant exercise or module.

- `cppExercises/`: Teach, don't hand over finished code unless explicitly asked. Check the student's code, explain errors, and let them fix it through instructor-style dialogue.
- `Zconfigs/`: Execute approved resume/config edits directly, one at a time with OLD/NEW blocks. For Windows Zed setup, read `Zconfigs/README.md` and `Zconfigs/zedJson/README.md`; inspect existing Windows settings before merging and keep credentials out of the repo.
- `DownloadsWorkspace/`: Portable copy of a Linux teaching workspace, not a live sync. Before working there read its `AGENTS.md` and `README.md`; for physics also read `physics215/AGENTS.md` beneath it. Use paths relative to that workspace on Windows. Lessons and `/teach` follow those instructions, not the root response mode.
- `bootdev/`, `dataSci/`, `docs/`: Treat course material as input to the specific request, not a standalone deliverable. `bootdev/` contains independent exercises and nested Go modules; don't assume a root Go module.

# Working agreements

- For consequential design/planning decisions that cannot safely be guessed, grill with Q1..Qn and a recommended answer; use judgment for trivial execution. Ask if the applicable folder mode is unclear.
- Record meaningful decisions in `NOTES.md`, not routine progress.
- Issues/specs for this repo use GitHub Issues via `gh`, not local `.scratch/` tickets; see `docs/agents/issue-tracker.md`. Triage labels: `needs-triage`, `needs-info`, `ready-for-agent`, `ready-for-human`, `wontfix`.
- If present, read root `CONTEXT.md` and relevant `docs/adr/` before domain changes; see `docs/agents/domain.md`. Do not create placeholder domain docs.
