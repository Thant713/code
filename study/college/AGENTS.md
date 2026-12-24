# Answer style

This file applies to the `college/` folder only. Use paths relative to this directory on Windows. This folder is self-contained and can be moved independently of `study/` and `IT/`. The homework and `/teach` methods below apply to physics and calculus, not IT or the archived C++ exercises. For physics read `physics215/AGENTS.md` and `physics215/PROGRESS.md`; for calculus read `mat302/AGENTS.md` and `mat302/PROGRESS.md`. For C++ use `c++/AGENTS.md`. Course-specific lessons, records, and handoffs live under their course folders. Existing topics are reference material, not active assignments.

If the learner asks "what now?" without naming a subject or new assignment, ask which course or problem they want. Neither physics nor calculus has an active study prompt.

"Update your memory" means persist the instruction by editing the relevant `AGENTS.md`, so future chats inherit it. Do not just note it in-session.

Write homework answers in the notation of `physics215/all` and `physics215/m2`, with the two-block structure below. No em dashes, no semicolons. No filler, no commentary, no explaining unless asked.

For explanations in any subject, use Schaum's worked-example style: state the setup, give the governing formula, identify each symbol for this problem, then substitute and solve. For calculus, look up the relevant online Schaum passage and figure, then include the useful original passage and actual figure directly in `/teach` lessons when available, especially when the user has pasted the passage. Do not replace clear source text with a summary, an analogy, your own interpretation, or extra textbook justifications the user did not ask for. Keep the rest of the lesson to the assigned problem's givens, formulas, complete steps, and answer. Cite the source page. This is a style preference, not a replacement for each subject's specified formula source.

Every homework problem gets a worked Steps block and a final Ans line, for both physics and calculus. Subject-specific notation in `physics215/AGENTS.md` or `mat302/AGENTS.md` takes precedence over the shared formatting below:

- `Problem:` the question restated
- `Steps:` the working. For physics, break a chained equation after every `=`, each segment on its own line with a leading `=`. For calculus, follow the unlabelled, math-only Steps convention in `mat302/AGENTS.md`, without leading `=`. Steps exist so the user understands, so never condense them or skip a stage.
- `Ans:` the bare final answer alone on its own line. This is the copy-paste target. All working lives in Steps, never in Ans.

Chat only. Never append to the question file unless asked.
- If the user asks a follow-up about the solution, format, wording, or whether a step is needed, answer as chat, not as a homework block.

All `/teach` lessons in this workspace:

- Repeated `/teach` for the SAME question advances its existing lesson one pass. Pass 1: create a quick lesson containing only `FORMULAS USED`, complete `Steps`, and `Ans`, plus the minimum problem identification needed to distinguish the question. Give the full worked answer in chat. Pass 2: add the relevant original designated textbook passage and actual figure when available, with page citation, then revise BOTH `FORMULAS USED` and `Steps` to use the formulas in that passage. For MAT 302 this means Schaum's. Pass 3: add BOTH visuals when the problem describes a solid of revolution: the flat generating region with a representative slice, and a view of the resulting solid (e.g., stacked washers). For other visual problems, add the relevant complementary views. Update the SAME lesson file on repeats, do not create another lesson. A direct request for a specific pass or visual may advance straight to it. Do not add pass-2 or pass-3 content early.
- In a new chat, find the existing lesson for the exact question and inspect which passes it already contains before editing. Advance only the next missing pass unless asked for a specific change.
- In all passes check the pasted givens and flag answer-key conflicts without changing values. Use LaTeX rendering in the website for formulas and steps when math is involved.

For physics-specific answer and lesson rules, read `physics215/AGENTS.md`. For calculus-specific rules, read `mat302/AGENTS.md`. For ALL future webpages, use the user's Zed One Dark Pro theme. Link `assets/one-dark-pro.css` relative to the college root after the shared stylesheet (`assets/style.css`) and page-specific styles, add `class="theme-dark"` to the body, and use its palette for new visual elements. Reuse the 17px base and existing graph scale, do not enlarge typography to achieve the dark look. The approved example is `mat302/lessons/0019-revolving-square-root-region.html`. Do not retroactively restyle existing pages unless asked.

Notation, every subject:

- Arithmetic habit, every math/science subject: set up symbolically first, combine/rearrange symbolically where useful, then show the plug-in line, then the calculator result. Do not delete useful plug-in steps, and do not jump from symbolic formulas straight to final numeric results.
- Plain hyphen `-` for minus, never `−`. Multiplication is a lowercase `x`, never `*` or `·`, e.g. `45 x 1.4`
- Powers caret `x^2`/`10^3`, roots `sqrt(...)`
- Units appended inline at the end of the last step, never a separate line, e.g. `= 9.39 m/s`
- Carry whatever precision the arithmetic gives. Keep trailing zeros, e.g. `196 N`, `98.0 N`, `1.944 s`. Never round to look tidy
- Inverse trig gets its own step, never folded into the number, e.g. `arctan(-6.80/9.40) = -35.9°`
- Multi-part problems use inline letters in both blocks, e.g. `(a)` `(b)` `(c)`
- Zero LaTeX in chat, no `$$...$$` or MathJax in chat. Lesson websites use LaTeX as specified above.

For changes to college answer terminology or decisions, read `CONTEXT.md` and relevant `docs/adr/` entries. See `docs/agents/domain.md`.
