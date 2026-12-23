# Session notes

## 2026-12-13 — Current resume handoff (`Zconfigs/docsPDFs/resume.tex`)

- This section supersedes the older 2026-08-30 resume snapshot below. Resume targets Help Desk, Service Desk, Tier One, IT Technician, IT Support Technician, and Junior System Administrator; keep every claim relevant and supportable. Continue refining the same resume as the user gains experience.
- Current order: Education → Work History → Skills → Projects → Certifications. Name: Tommy Thant Naing Aung Shein. BMCC: Computer Network Technology (A.A.S.), `Ongoing - Dec 2027`, no GPA. Touro: Management (B.Sc.).
- Skills are two compact bold-label lines: `IT Skills` (including Git/GitHub) and `Additional Skills` (programming/web). Certifications use matching `IT Certifications` and `Additional Certifications` labels. CompTIA Network+ and Security+ are **being studied, not earned**; Certificate IV in TESOL was earned in 2024.
- Projects are most recent first. `AD Home Lab` is `Ongoing`, before Necklace-to-Bond. User-reported completed lab work: VirtualBox Windows Server 2025 DC01 and Windows 11 CLIENT01, AD DS/new forest, client DNS pointed at DC01, domain join, and computer object verified in ADUC. On 2026-12-21, user reported finishing the follow-up admin playbook: created OUs, users and security groups; assigned users to groups; moved the client into an OU; reset a user password; created, linked, updated and tested a logon banner Group Policy. The referenced `ToonWrld33/Active-Directory-Lab-Blueprint` GitHub repo is the instructions, not confirmed as the user's own portfolio repo; do not link it as their project. Only add future project bullets once completed and confirmed.
- Repo map / optional next step: `ToonWrld33/Active-Directory-Lab-Blueprint` also includes `Scripts/AD-Admin-Console.ps1` and `Scripts/README.md`. The console automates AD administration tasks (such as creating OUs, users and groups), not the entire VirtualBox/Windows lab setup. User completed the two manual walkthroughs; do not assume they ran or authored this script. If they later use it, discuss what they actually did before adding PowerShell automation to the resume.
- 2026-12-19 clarification: most lab work was done by following repository instructions; the user is still learning what the steps mean. For LinkedIn/resume wording, favor plain language and transparent "guided home lab"/"practicing" descriptions over dense technical claims or language implying independent expertise. Do not add troubleshooting or systems-administration claims without first checking that the user understands and actually performed the work.
- Coordinator (Building C): user coordinated with IT staff on teacher-reported network issues, relayed on-site context, followed up with teachers, and communicated with teachers/parents. Avoid claiming independent network troubleshooting for now. Future: user wants to describe resolving network issues on IT's behalf after learning from IT when staff visited; ask for specific first-hand examples and teacher requests before adding detailed technical claims. Office Assistant focuses on Excel data organization, documentation, and routine requests.
- Formatting: Times-family `mathptmx`, 11pt body, 16pt bold name, bold small-caps section headings; names/roles/project titles/category labels bold, degrees/employers/project technology lines italic, dates/locations/body text upright. Keep consistent within these rules; existing links underlined. Date ranges use plain hyphen. Local LaTeX compiler unavailable; user compiles with web pdflatex, so ask for a rendered PDF if page fit needs checking.
- Resume layout regression to prevent: a user-supplied PDF screenshot showed an extra blank-line-sized gap between the two Coordinator bullets, unlike Office Assistant. Changed `\resumeItem` to omit per-item `\vspace{-2pt}` and `\resumeItemListStart` to use enumitem `[noitemsep]`; **the rendered fix has not yet been confirmed**. Keep bullet spacing in the shared list definition, not per-item `\vspace` or one-off patches. After any resume content/formatting change, inspect the rendered PDF for consistent bullet spacing (especially long or wrapped lines), headings, page breaks, and one-page fit. If no LaTeX compiler is available locally, request the user's compiled PDF/screenshot; never claim a visual issue is fixed based on source or `git diff --check` alone.
- Resume/config changes in `Zconfigs/`: execute user-approved edits directly, one at a time with OLD/NEW blocks. Check existing content before changing; `NOTES.md` also contains other user work.

## 2026-12-12 — Engineering skill setup

- Root `AGENTS.md` points to `docs/agents/` for GitHub Issues and single-context domain docs. Keep the repo's existing `CONTEXT.md` convention rather than switching to the skill's newer `GLOSSARY.md` naming.

## 2026-12-12 — Windows Zed and teaching workspace

- Zed's sanitized Ubuntu snapshot and Windows setup guide live in `Zconfigs/zedJson/`. Open this repository in Zed on Windows and give its AI the prompt in `Zconfigs/zedJson/README.md`. Merge existing Windows settings instead of overwriting them. Credentials stay on the local machine.
- `DownloadsWorkspace/` contains a portable copy of the relevant Linux Downloads teaching workspace: lessons, styles/assets, course notes, formula references, and agent instructions. Books, installers, and unrelated personal downloads were excluded. This copy does not sync automatically with Linux Downloads.
- Root `AGENTS.md` routes agents by folder. `DownloadsWorkspace/AGENTS.md` defines the teaching workflow. The `/teach` skill itself was not present in Downloads; Windows agents without it should follow the documented three-pass workflow directly.

## 2026-12-06 — CSC 211 recursion assignment

- Follow the student's exam1 C++ style and file layout. User explicitly requested finished code.
- Fibonacci is a count of values starting at 0, all four calculations use recursion. Option 5 saves student info and current session results to a fresh `outdata.txt`. Screenshot deferred until code is settled.

## 2026-08-30 — Resume work (Zconfigs/docsPDFs/resume.tex)

Resume is just short of complete. Target visual: `handshake.pdf` (Times-family look on 10pt body, name 16pt bold, section headings `\large\scshape`).

### State of resume.tex

- `\documentclass[letterpaper,11pt]{article}`; **mathptmx** (Times-equivalent) — fontspec/Times New Roman/Cambria fail because the web LaTeX editor is pdflatex-only (no XeLaTeX); user accepted mathptmx as closest-to-Times that compiles.
- Full master-macro formatting (matches `resume-master/`): name `\fontsize{16}{20}\bfseries`, skills label-bold-only, single `labelitemii`.
- Content order (user-mandated 2026-08-31 update): Skills → Projects → Education → Work History; Professional Summary removed.
- Everything under the name is 11pt (no `\small`/`\large`); section headings bold `\bfseries\scshape` at 11pt.
- Section named "Work History"; dates "Month YYYY", no periods, plain `-` dash (ATS-safe, not `--`).
- Location shows "Jersey City, NJ / New York, NY" (small city / big city for ATS local filter).
- No math-mode left: `$|$` → `\textbar{}`.

### For specific job postings (future)

When tailoring a resume for a targeted job posting, apply (from ATS video):

- Mirror the JD's exact keyword spellings in Skills/Projects (e.g. `react.js` not `react`.
- List every tech in the JD even if obvious; the ATS can't assume.
- Soft-skill/passion words if the JD uses them heavily.
- If out-of-state and willing to relocate, add a "relocating to / looking forward to working in <city>, <state>" line to the summary.
- No metrics needed at entry level; do not invent numbers.

### Follow-ups deferred to user (2026-08-30)

- **Years of experience claim** — ATS filters on it; summary currently lacks it. Need user's real figure then add, e.g. "Backend-focused CS student with N+ years building Go APIs...".
- **LinkedIn sync** — video: bullets must also live on LinkedIn or "they don't exist"; any mismatch between resume and LinkedIn reads as misrepresentation. User updates profile manually to match resume.tex bullets/tech verbatim.

### Applied from video advice

- Bullets trimmed to one line; each names a technology/app; order plays to strengths.
- User DECLINED adding numeric metrics to bullets (asked twice).

### Open / next session

- Project section has 4 bullets (~3 recommended); trim proposal unanswered.
- No LaTeX toolchain locally; user compiles via web pdflatex — avoid XeLaTeX-only constructs.

## 2026-09-01 — cppExercises/csc211/inClass/1 (InventoryItem)

`main.cpp` is complete and correct. Missing only the `InventoryItem` class — user confirmed assumption: **only need to create files for the `InventoryItem` object** (nothing else in main.cpp to change). Files to create: `InventoryItem.h` (+ likely `InventoryItem.cpp`). Class must supply, per main.cpp usage: private `string/double/int` members (description, cost, units), a 3-arg constructor, and getters `getDescription()`/`getCost()`/`getUnits()`. Source: Gaddis Starting Out With C++ (9th Global Ed), the repo PDF. Per AGENTS.md: teach mode — walk through, don't hand over finished code.

### Completed: InventoryItem (.h + .cpp)

- `InventoryItem.h`: include guard `INVENTORYITEM_H`, `#include <string>`, `class InventoryItem { private: std::string item; double cost; int units; public: InventoryItem(std::string i, double c, int u); getters (const) };`
- `InventoryItem.cpp`: 3-arg constructor assigns `item=i; cost=c; units=u;`; getters `InventoryItem::getDescription()/getCost()/getUnits()` each `const`, return the member. Only include `"InventoryItem.h"` (no cstdlib/iostream needed).
- UML file `uml.uxf` in same dir is the solved diagram (User: "the ans i got for uml").

### UML generation (CLASS → .uxf diagram) — do this when asked

When user gives a class (`.h`/`.cpp`) and asks "make a UML like this one", emit the `.uxf` target format exactly like the solved `uml.uxf`:

```
<<Class>>
ClassName
--
-member: Type          (private)
-member: Type
--
+ClassNme(params: types)
+Method(param: Type): ReturnType
```

Rules (mirror `inClass/1/uml.uxf`):
- `<<Class>>` line, then class name.
- `--` divider, then **private** members `-name: Type` (lowercase types: `double`, `int`, `String` per the example — note example capitalizes String).
- `--` divider, then **public** methods `+Name(params): ReturnType`; constructor `+ClassName(`params`)` — no return type.
- Params written `(i: String, c: double, u: int)` (name: type, comma-separated).
- Getters listed as `+getDescription(): String`, etc.
- Ignores `const` (example doesn't show it) — do NOT include const in the UML.
- Save format: write/overwrite `uml.uxf` in the same dir as the class files.
