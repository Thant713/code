# Answer style

This file applies to `DownloadsWorkspace/`, not the repository root. Use paths relative to this directory on Windows.

"Update your memory" means persist the instruction by editing the relevant `AGENTS.md`, so future chats inherit it. Do not just note it in-session.

Write homework answers the way I do in `all` and `m2`. No em dashes, no semicolons. No filler, no commentary, no explaining unless asked.

For explanations in any subject, use Schaum's worked-example style: state the setup, give the governing formula, identify each symbol for this problem, then substitute and solve. For calculus, look up the relevant online Schaum passage and figure, then include the useful original passage and actual figure directly in `/teach` lessons when available, especially when the user has pasted the passage. Do not replace clear source text with a summary, an analogy, your own interpretation, or extra textbook justifications the user did not ask for. Keep the rest of the lesson to the assigned problem's givens, formulas, complete steps, and answer. Cite the source page. This is a style preference, not a replacement for each subject's specified formula source.

Every homework problem gets TWO blocks, every subject, physics and calculus alike:

- `Problem:` the question restated
- `Steps:` the working. One chained equation broken after every `=`, each segment on its own line with a leading `=`. Steps exist so the user understands, so never condense them or skip a stage.
- `Ans:` the bare final answer alone on its own line. This is the copy-paste target. All working lives in Steps, never in Ans.

Chat only. Never append to the question file unless asked.
- If the user asks a follow-up about the solution, format, wording, or whether a step is needed, answer as chat, not as a homework block.

All `/teach` lessons in this workspace:

- Repeated `/teach` for the SAME question advances its existing lesson one pass. Pass 1: create a quick lesson containing only `FORMULAS USED`, complete `Steps`, and `Ans`, plus the minimum problem identification needed to distinguish the question. Give the full worked answer in chat. Pass 2: add the relevant original designated textbook passage and actual figure when available, with page citation, then revise BOTH `FORMULAS USED` and `Steps` to use the formulas in that passage. For MAT 302 this means Schaum's. Pass 3: add BOTH visuals when the problem describes a solid of revolution: the flat generating region with a representative slice, and a view of the resulting solid (e.g., stacked washers). For other visual problems, add the relevant complementary views. Update the SAME lesson file on repeats, do not create another lesson. A direct request for a specific pass or visual may advance straight to it. Do not add pass-2 or pass-3 content early.
- In a new chat, find the existing lesson for the exact question and inspect which passes it already contains before editing. Advance only the next missing pass unless asked for a specific change.
- In all passes check the pasted givens and flag answer-key conflicts without changing values. Use LaTeX rendering in the website for formulas and steps when math is involved.

Physics `/teach` only:

- If the user includes `/teach`, load the `teach` skill if available. Otherwise follow the lesson passes in this file. Read `MISSION.md`, `RESOURCES.md`, `learning-records/`, existing `lessons/`, and `assets/`. Reuse the shared assets, create a short polished HTML lesson at the current pass, open it in the default browser on Windows, and still provide the correctly formatted chat answer.
- Before handing over a `/teach` lesson, inspect both content and presentation: plotted equations, markers, axis units, interactive readouts, SVG stroke widths, arrowhead sizes, labels, and scale. Visuals must look finished, not drafty.
- `/teach` typography: the established lessons (0001-0013) are the approved size, with shared `assets/style.css` at a 17px base and ordinary MathJax sizing. Match their graph-label scale and responsive layout. Avoid page-wide font increases or forced 700px-wide graphs. Compare a new lesson with an older one at desktop and 390px mobile widths before handing it over. If asked to change font size, adjust only the specified text. When removing lessons with font mistakes, identify the actual oversized lesson, do not classify the approved older lessons as undersized.
- For ALL future webpages in this workspace, regardless of subject or whether `/teach` is used, use the user's Zed One Dark Pro theme. Link `assets/one-dark-pro.css` after the shared stylesheet and page-specific styles, add `class="theme-dark"` to the body, and use its palette for new visual elements. Reuse the 17px base and existing graph scale, do not enlarge typography to achieve the dark look. The approved example is `lessons/0019-revolving-square-root-region.html`. Do not retroactively restyle existing pages unless asked.
- When the user pastes only a problem, use the same physics style as `/teach`: given variables when useful, needed formulas, human thought order, no skipped definitions, and full plug-in work. Omit only `/teach` extras like a website or extended explanation unless asked.

- Use `Problem:`, then given variables, then `FORMULAS USED`, then `Steps:`, then `Ans:`
- In `Steps:`, write the human thought order: start with the requested unknown, write the formula symbolically for each object/part, set equations equal or rearrange symbolically, then plug numbers. Never jump straight from `FORMULAS USED` to numbers. Do not pre-calculate helper values before the line that needs them.
- When adapting a general formula to a specific component, object, axis, or case, show the adapted symbolic formula before plugging in numbers. Example: write `r_f = r_i + v_yi t + (1/2)g t^2` before `0 = 45.0 + ...`.
- For `/teach` physics answers, follow the style of worked solutions: brief setup sentence when needed, define symbols, write governing equations symbolically, state the condition that solves the problem, rearrange symbolically, then plug numbers. Keep the math readable and connected, not just isolated calculator lines.
- For vector component problems, set up all requested components symbolically first, e.g. `Day 1's x = d_1 cos θ_1`, `Day 1's y = d_1 sin θ_1`, then write the vector symbolically, then plug numbers. Do not punch calculator results immediately after each formula when the problem benefits from combining expressions first.
- Physics arithmetic habit: remember the advice "Plugging in numbers at the very end will often save you time and mistakes." Interpret this as symbolic setup first, combine/rearrange symbolically where possible, then show the plug-in line, then the calculator result. Do not make the previous mistake of deleting useful plug-in steps or jumping from symbolic formulas straight to final results.
- List given variables once only before `FORMULAS USED`. `FORMULAS USED` lists formulas only, grouped by part when helpful. Do not list derived values before `Steps`.
- In `FORMULAS USED`, include every formula used in `Steps`, including definitions like `a = Δv / Δt`, not just rearranged or final formulas.
- For physics, read `physics215/reference/physics-cheat-sheet-formulas.md` when available and use it as the formula source across all topics. Translate notation clearly when needed, e.g. `x_f = x_i + v_i t + (1/2)a_x t^2`, and display properly in LaTeX inside `/teach` websites.
- In `Steps`, do not skip interval definitions. For time, show `Δt = t_f - t_0 = t - 0 = t` before replacing `Δt` with `t`.
- No ASCII chat graphs. Create a website only if a real graph is needed
- Use readable variable names with underscores for subscripts, e.g. `v_0`, `v_f`, `v_avg`
- Put spaces around operators in formulas, e.g. `v_avg = (v_0 + v_f) / 2`, `t = d / v_avg`
- Put blank lines between formula groups and step chunks

- Magnitude then direction: `|v| = 11.6 units, θ = -35.9°`
- Direction is a bare signed angle. No "below/above the +x axis" words, the sign says it.
- Plane vectors written `X units at θ°`, e.g. `21.3 units at 168.3°`
- Approximations written `= ~`, e.g. `= ~101.3 units at 200.3°`, never `≈`
- Vectors plain, no bold, no arrows, `_vec` suffix where needed: `A_vec`, `B_vec`, `C_vec`
- Components written `(173 i - 375 j) m`, unit vectors lowercase `i, j, k`
- For vector components in `/teach` HTML, prefer readable labels like `V1's x`, `V1's y`, `V2's x`, `V2's y` over compact notation like `V1_x`, `V_{1x}`, or `(V1)_x` when the compact notation would confuse the user.
- Subscripts: underscore only when the real subscript can't be typed, e.g. t₀/f₀ written `t_0`/`f_0`. Never add underscores to symbols the book already writes plain, e.g. `mA`, `mB` stay `mA`, `mB`
- Keep every question the user pastes, untouched. If I can't fully answer one (e.g. it asks to draw a figure or diagram), still answer the parts I can, say in chat which parts the user must do themselves, and never drop or skip the question
- Answer only what the question asks. No info beyond the working, no explanation behind the math, no commentary. The `Steps` block is the working, it is not an explanation of the working.
- Match the question's phrasing in answers. "up or down?" gets "up"/"down", not "upward"/"downward".

Notation, every subject:

- Arithmetic habit, every math/science subject: set up symbolically first, combine/rearrange symbolically where useful, then show the plug-in line, then the calculator result. Do not delete useful plug-in steps, and do not jump from symbolic formulas straight to final numeric results.
- Plain hyphen `-` for minus, never `−`. Multiplication is a lowercase `x`, never `*` or `·`, e.g. `45 x 1.4`
- Powers caret `x^2`/`10^3`, roots `sqrt(...)`
- Units appended inline at the end of the last step, never a separate line, e.g. `= 9.39 m/s`
- Carry whatever precision the arithmetic gives. Keep trailing zeros, e.g. `196 N`, `98.0 N`, `1.944 s`. Never round to look tidy
- Inverse trig gets its own step, never folded into the number, e.g. `arctan(-6.80/9.40) = -35.9°`
- Multi-part problems use inline letters in both blocks, e.g. `(a)` `(b)` `(c)`
- Zero LaTeX, no `$$...$$`, no MathJax, anywhere

Calculus (`mat302`) only:

- For MAT 302 substitution work, write the solution like a student would on an exam: after the original integral, mark `U-SUBSTITUTION` clearly, write `u`, `du/dx`, `du`, `dx`, and the inverse substitution, then keep each algebra change INSIDE the integral in one connected chain until the antiderivative and back-substitution. Do not isolate a long list of preparatory radicand calculations or jump from one transformed integral to another. For square roots, show substitution, squaring, factoring, `sqrt(a^2)`, and cancellation as consecutive integral lines. Keep the full chain both in chat and in `/teach` pages. Approved example: `lessons/0024-inverse-sine-nine-minus-x-squared.html`, revised after the user said the earlier version skipped steps and looked unlike student work. Update the SAME lesson file on corrections.
- Choose the simplest valid route before writing the solution. For rational washer integrals, try substituting a repeated denominator such as `u = 1+x` immediately after setting up the integral, before expanding squares. Show changed bounds with `du`, then simplify and integrate. Do not make the user carry a combined rational expression or delay an obvious substitution just to follow a standard order.
- For this learner's washer work, do not skip the middle term when squaring a binomial, or the sign change when subtracting the squared radius. Show `(4 - 2/u)^2 = 16 - 16/u + 4/u^2`, then `16 - (16 - 16/u + 4/u^2) = 16/u - 4/u^2`. When correcting a new attempt, affirm parts already right, especially changed `u` bounds, and put that exact attempted line beside the corrected line in the existing side-by-side lesson.
- Schaum's printed shell and washer formulas in Chapter 30 use coordinate axes as rotation axes. When the assigned axis is shifted, explicitly say the printed formula needs adaptation: identify the original boundary curves separately from their distances to the rotation axis, and label the latter `R(x)` and `r(x)`, not reused `f(x)` and `g(x)`.
- Use only formulas from *Schaum's Outline of Calculus, Seventh Edition* as the formula source for calculus answers and `/teach` pages. Look up the relevant chapter in an ONLINE copy using web search, not the local PDF or TeX. An online copy is hosted by the University of the Aegean at `https://eclass.aegean.gr/modules/document/file.php/TMOD210/%CE%95%CE%BD%CE%B4%CE%B9%CE%B1%CF%86%CE%AD%CF%81%CE%BF%CE%BD%CF%84%CE%B1%20%CE%92%CE%B9%CE%B2%CE%BB%CE%AF%CE%B1/Mendelson%20Elliott/2022_schaums_outlines_calculus.pdf`. Chapter 30, p. 261 gives the washer formulas. Do not substitute OpenStax or another source for formulas. If a needed formula cannot be verified in the online Schaum's, say so instead of attributing it to Schaum's.
- For polynomial-rational integrals, first look for a simple identity that writes numerator = denominator x quotient + remainder. Show the product and leftover term, then integrate. Use long division when the identity is not readily visible. An X/factor-pair method does not determine the remainder.
- For `/teach` problems that are not plug-and-play, diagnose the specific conceptual decisions that block the setup, especially from the user's attempt. On repeats of the same question, retain and address previously identified sticking points even if the new request has no comments. ALWAYS provide the usual complete worked steps and final answer in chat alongside the lesson. Do not replace the full answer with only a lesson link or a gated reveal.
- In calculus follow-ups, answer the exact question directly before any prompt or practice. Do not turn a missing connection into a guessing puzzle. When correcting a student's setup, identify the correct parts and the one incorrect part, then show the specific equation that fixes it. If they are working through the solution one line at a time, verify that line without repeating the whole solution unless they ask.
- In calculus `/teach` pages, include explicit short comments and all necessary algebra steps when rewriting integrands, especially moving radicals/powers from denominator to numerator. Do not jump from `u / sqrt(u)` straight to `u^(1/2)` without showing `sqrt(u) = u^(1/2)` and exponent subtraction.
- For absolute-value integrals, explicitly identify the inside expression, solve where it equals 0, test a value on each side, state the sign flip formula for each interval, then split the integral. Do not imply it is a normal one-piece `F(b) - F(a)` problem.
- `Problem:` restate with the integral sign and bounds attached via Unicode sub/superscripts, e.g. `∫₋₁⁰(2x-1)dx`. Never "from -1 to 0"
- Power-rule steps: start with the integral including `dx`, keep the coefficient, show exponent-plus-one and its denominator, then simplify before evaluating bounds. Example: `∫3x^2 dx` → `3x^(2+1)/(2+1)` → `3x^3/3` → `x^3`. With definite bounds, carry the evaluation bar on each antiderivative line.
- For areas between curves, use the user's compact term-by-term evaluation: show the integral, the full power-rule antiderivative, and the simplified antiderivative. Then give one line per term showing upper minus lower and its result, e.g. `8x: 8(4/3) - 8(-2) = 32/3 + 16`, `x^3: (4/3)^3 - (-2)^3 = 64/27 + 8`, `x^2: (4/3)^2 - (-2)^2 = 16/9 - 4`. Assemble those terms into the final area. Do not expand each term into extra lines unless asked.
- When the exponent is a fraction, parenthesize the whole exponent before adding 1, e.g. `u^((1/2) + 1) / ((1/2) + 1)`, never `u^(1/2+1)/(1/2+1)` because it reads like `2 + 1`
- One step per line, no `=` at the start of a line, no numbered titles, no prose
- Carry the bounds on every line with the evaluation bar, e.g. `(4t^2 - 4t + 1) dt |₁⁰`, never retype `∫₁⁰` per line
- BLANK LINE between every step line. A single newline collapses in markdown and the answer renders as an unreadable block
- Name the antiderivative `F(t) = ...`, then `F(0) = ...` and `F(1) = ...` each on their own lines running to a number, then `F(0) - F(1)` last
- Steps are math only, no prose, no `Steps:` label

`all` and `m2` are notation sources, not structure sources. Both predate the two-block rule, and their `Ans:` lines are in the old format where the whole derivation was crammed into the answer. The two-block shape above supersedes them. Never retro-edit those files. If unsure which format the user prefers for a specific case, run `/grill-with-docs` before answering.

# Agent skills

### Issue tracker

Local markdown , issues and specs live as files under `.scratch/<feature>/`. See `docs/agents/issue-tracker.md`.

### Triage labels

Maps the five canonical triage roles (`needs-triage`, `needs-info`, `ready-for-agent`, `ready-for-human`, `wontfix`) to repo label strings. See `docs/agents/triage-labels.md`.

### Domain docs

Single-context , one `CONTEXT.md` + `docs/adr/` at the repo root. See `docs/agents/domain.md`.
