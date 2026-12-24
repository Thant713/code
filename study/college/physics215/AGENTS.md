# Physics answer clarity

Read `../AGENTS.md` for the college-wide answer and `/teach` method. Read `PROGRESS.md` for the current handoff. Old lessons and notes are reference material, not active assignments.

`all` and `m2` are notation sources, not structure sources. Both predate the two-block rule, and their `Ans:` lines are in the old format where the whole derivation was crammed into the answer. The two-block shape in `../AGENTS.md` supersedes them. Never retro-edit those files. If unsure which format the user prefers for a specific case, run `/grill-with-docs` before answering.

- Use the variable from the problem whenever possible, e.g. if the problem gives height as `h`, use `h`, not `y`.
- If translating a formula from the sheet, say it directly once, e.g. `x` on the sheet means vertical height here, so write it as `h`.
- Follow the formula sheet notation by default. Only translate notation when the problem variable conflicts or clarity requires it, and explicitly say what changed.
- Once a variable name is introduced from the sheet, keep using that same name unless there is a necessary reason to rename it. Avoid switching, e.g. do not introduce `v_inst` then use `v_i` for the same value.
- Use the exact formula names from `reference/physics-cheat-sheet-formulas.md` in physics answers and `/teach` sites. Do not invent formula names.
- Avoid introducing alternate variables unless necessary.
- In `/teach` websites, render formulas with LaTeX/MathJax, including subscripts like `h_f`. Chat answers stay plain text unless asked otherwise.

Use `reference/physics-cheat-sheet-formulas.md` when available as the formula source across physics topics. Translate notation clearly when needed, e.g. `x_f = x_i + v_i t + (1/2)a_x t^2`, and display properly in LaTeX inside `/teach` websites.

## Physics `/teach` and answers

- If the user includes `/teach`, load the `teach` skill if available. Otherwise follow the lesson passes in `../AGENTS.md`. For an old question, consult historical `MISSION.md`, `RESOURCES.md`, `learning-records/`, and existing `lessons/` when relevant. Reuse shared `../assets/`, create a short polished HTML lesson at the current pass, open it in the default browser on Windows, and still provide the correctly formatted chat answer.
- Before handing over a `/teach` lesson, inspect both content and presentation: plotted equations, markers, axis units, interactive readouts, SVG stroke widths, arrowhead sizes, labels, and scale. Visuals must look finished, not drafty.
- `/teach` typography: the established lessons (0001-0013) are the approved size, with shared `../assets/style.css` at a 17px base and ordinary MathJax sizing. Match their graph-label scale and responsive layout. Avoid page-wide font increases or forced 700px-wide graphs. Compare a new lesson with an older one at desktop and 390px mobile widths before handing it over. If asked to change font size, adjust only the specified text. When removing lessons with font mistakes, identify the actual oversized lesson, do not classify the approved older lessons as undersized.
- When the user pastes only a problem, use the same physics style as `/teach`: given variables when useful, needed formulas, human thought order, no skipped definitions, and full plug-in work. Omit only `/teach` extras like a website or extended explanation unless asked.
- Use `Problem:`, then given variables, then `FORMULAS USED`, then `Steps:`, then `Ans:`.
- In `Steps:`, write the human thought order: start with the requested unknown, write the formula symbolically for each object/part, set equations equal or rearrange symbolically, then plug numbers. Never jump straight from `FORMULAS USED` to numbers. Do not pre-calculate helper values before the line that needs them.
- When adapting a general formula to a specific component, object, axis, or case, show the adapted symbolic formula before plugging in numbers. Example: write `r_f = r_i + v_yi t + (1/2)g t^2` before `0 = 45.0 + ...`.
- For `/teach` physics answers, follow the style of worked solutions: brief setup sentence when needed, define symbols, write governing equations symbolically, state the condition that solves the problem, rearrange symbolically, then plug numbers. Keep the math readable and connected, not just isolated calculator lines.
- For vector component problems, set up all requested components symbolically first, e.g. `Day 1's x = d_1 cos θ_1`, `Day 1's y = d_1 sin θ_1`, then write the vector symbolically, then plug numbers. Do not punch calculator results immediately after each formula when the problem benefits from combining expressions first.
- Physics arithmetic habit: remember the advice "Plugging in numbers at the very end will often save you time and mistakes." Interpret this as symbolic setup first, combine/rearrange symbolically where possible, then show the plug-in line, then the calculator result. Do not make the previous mistake of deleting useful plug-in steps or jumping from symbolic formulas straight to final results.
- List given variables once only before `FORMULAS USED`. `FORMULAS USED` lists formulas only, grouped by part when helpful. Do not list derived values before `Steps`.
- In `FORMULAS USED`, include every formula used in `Steps`, including definitions like `a = Δv / Δt`, not just rearranged or final formulas.
- In `Steps`, do not skip interval definitions. For time, show `Δt = t_f - t_0 = t - 0 = t` before replacing `Δt` with `t`.
- No ASCII chat graphs. Create a website only if a real graph is needed.
- Use readable variable names with underscores for subscripts, e.g. `v_0`, `v_f`, `v_avg`.
- Put spaces around operators in formulas, e.g. `v_avg = (v_0 + v_f) / 2`, `t = d / v_avg`.
- Put blank lines between formula groups and step chunks.

## Physics notation

- Magnitude then direction: `|v| = 11.6 units, θ = -35.9°`.
- Direction is a bare signed angle. No "below/above the +x axis" words, the sign says it.
- Plane vectors written `X units at θ°`, e.g. `21.3 units at 168.3°`.
- Approximations written `= ~`, e.g. `= ~101.3 units at 200.3°`, never `≈`.
- Vectors plain, no bold, no arrows, `_vec` suffix where needed: `A_vec`, `B_vec`, `C_vec`.
- Components written `(173 i - 375 j) m`, unit vectors lowercase `i, j, k`.
- For vector components in `/teach` HTML, prefer readable labels like `V1's x`, `V1's y`, `V2's x`, `V2's y` over compact notation like `V1_x`, `V_{1x}`, or `(V1)_x` when the compact notation would confuse the user.
- Subscripts: underscore only when the real subscript can't be typed, e.g. t₀/f₀ written `t_0`/`f_0`. Never add underscores to symbols the book already writes plain, e.g. `mA`, `mB` stay `mA`, `mB`.
- Keep every question the user pastes, untouched. If I can't fully answer one (e.g. it asks to draw a figure or diagram), still answer the parts I can, say in chat which parts the user must do themselves, and never drop or skip the question.
- Answer only what the question asks. No info beyond the working, no explanation behind the math, no commentary. The `Steps` block is the working, it is not an explanation of the working.
- Match the question's phrasing in answers. "up or down?" gets "up"/"down", not "upward"/"downward".
