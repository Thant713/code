# Issue tracker: GitHub

Issues and specs for this repo live in GitHub Issues at `Thant713/code`.
Use `gh` from this repository. Before the first issue creation in a
session, check `gh repo view --json nameWithOwner` to confirm the target.

Create: `gh issue create --title "..." --body "..."`
Read: `gh issue view <number> --json number,title,body,labels,comments`
List: `gh issue list --state open --json number,title,body,labels`
Comment: `gh issue comment <number> --body "..."`
Label: `gh issue edit <number> --add-label "..."`
Close: comment with the explanation, then `gh issue close <number>`.

If a skill says to publish a ticket or spec, create a GitHub issue.
If it says to fetch a ticket, read that issue.

## Pull requests as a triage surface

**PRs as a request surface: no.** Change this to `yes` only if external
PRs should enter the triage queue.
