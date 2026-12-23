# Teaching notes

- Answer style: tldr, formula-only, terse. NO analogies, NO metaphors, NO history, NO "did it stick?" calls, NO cheerleading. Derivations are the one exception, they are the `Steps` block and are never condensed.
- Responses run through to the arithmetic line, then keep going in full. Format and notation are defined in `AGENTS.md`, this file is teaching notes only.
- Physics: PHYS 215, Giancoli, chapters 1-3 only. Goal is understanding the specific assigned questions in `physics215/all` and `physics215/m2`.
- Calculus: MAT 302, questions come pasted into `mat302/hw`, one problem numbered. Power rule already known (LR-0002). No stated mission for the course yet, ask once.
- **Never write HTML entities or LaTeX in chat answers.** Stated directly: "just display it in a way i can see it, i dont think latex syntax displays as it should for the human reader in this ai chat", after `&Delta;x/&Delta;t` came through unreadable. This overrides the entity notation in `AGENTS.md` for chat output: write the real Unicode character (`Δ`, `φ`, `θ`, `ω`, `≠`, `≤`, `√`) instead of `&Delta;`, `&phi;`, `&theta;`, `&le;`, `&radic;`. Never `$$...$$`, never `\frac{}{}`, never `\vec{}`. Use plain-text math inside a fenced code block, one line per step, so it renders identically everywhere. Entities stay legal inside lesson HTML files, they are only banned in chat.
- **Prefer `distance / time` over Δx/Δt style shorthand.** The symbol shorthand is harder to read than the words, and it blocked the user once. Write `v_avg = total distance / total time`, and if a symbol must appear, gloss it on the same line. Related: spell out the skeleton of a formula and its rearrangements when the user asks "what is the skeleton formula", then name what each variable is and its units.
- **Don't invent values unless the problem asks for them.** If a number isn't given, write it as unknown (`d = ?`) and say so. Graphs may use estimates for shape, but label only what the problem actually supplies. Unlabelled guesses read as givens and add confusion about what info exists.
- Batch edits once the user has said "y to all". Asking for a separate approval per hunk wastes their time; show the full list, then apply in one pass. Answer in chat first, full and terse, then stop. Build lesson/reference/record files ONLY when asked. Building files unprompted was flagged as too slow and off-target. Steps are given in full, the user reads them to see how much goes in the notebook.
- **For `/teach`: graphs and formulas only. No prose, no quizzes.** Stated directly: "when i just need to see what formulas u used, so all u needed to do is to improve on ur graphs and only list formulas used for each segment, no quizzes either when u build stuff for /teach". A lesson is: one graph per part, the formula list for that part, done. No explanatory paragraphs, no "the one idea" callouts, no worked narrative, no `Quiz.render`. The graph teaches, the formula list gives the exam writeout, stop there. Verify each graph numerically once, no sweep, then open it and hand over. Any reasoning goes in chat as formulas only, per the answer style above.
- **Graph plus the formulas for every segment.** Stated directly: "i need the graph for the problem, the formulas used for each segment of the problem if ur gonna address the whole problem". Covering a multi-part problem means one graph per part, each showing that part's quantities, plus the formulas it uses. Displacement = heights and the jump. Average velocity = chord. Instantaneous velocity = tangent. No merged figure.
- **No ASCII chat graphs.** Graphs are useless unless `/teach` is used properly to create a website that displays them. For problems like constant-acceleration Q3, no graph is needed. Show the formulas being used explicitly instead.
- **Formula-first for physics.** Before listing the worked Steps, show the formulas needed for the problem first, in the preferred formula-sheet look. Then show the full Steps block.
- User doesn't know many formulas yet; math level unknown, ideas get taught on the fly as gaps appear.
- **The visual channel is the weak one.** Stated directly: "having trouble following along the steps since i cant see visually what is what." Chapter 1 closed clean because it had no geometry. Chapter 2 components did not, and the same scalar/vector confusion came back four times in one session even after the arithmetic was already correct. On any geometric topic, get a figure in front of the user before the algebra. Logged in LR-0001.
- Teaching workspace now exists at the workspace root: `MISSION.md`, `lessons/`, `reference/`, `learning-records/`, `assets/style.css`. Lessons link the shared stylesheet, so they look like one course. First lesson `lessons/0001-see-the-components.html`, first reference `reference/components-cheatsheet.html`. The glossary is deliberately deferred until the user demonstrates the concepts unaided, per the glossary rule.
- Pasted textbook limits: the first number is the UPPER limit (top of the integral sign), the second is the LOWER. A paste reading `1` then `0` means ∫₀¹, not ∫₁⁰. I read it backwards once and gave -1/3 for a problem whose answer is 1/3. When a limit paste is ambiguous, ask which number sits on top rather than assuming.
- Language: explain procedure as a concrete action the user can picture doing, not as compressed notation-speak. Confirmed good wording: "write the expression twice, once per bound, then subtract the second from the first." Rejected wording: "the bracket is one subtraction, top minus bottom, every bound replaces every x" (user: "idk what that means"). Same fix for any other procedure: do the action in full, longhand, one visible line per step.
- The user reads `Steps` for how much goes in the notebook, so keep derivations complete, but say the plain-language version of the rule alongside, not instead.
- Calculus steps must be exam writeout, explicit, nothing skipped (asked for directly after the `-1/3` slip). One step per line, no `=` at the start of a line, no numbered titles, no prose commentary, no summarizing of the rule.
- Carry the bounds on every line with the evaluation bar, `... |₁⁰`, instead of retyping `∫₁⁰` each time. The user writes it this way and finds the retype version harder to read.
- BLANK LINE between every step line, not a single newline. Markdown collapses single newlines, which is what made a correct answer render as an unreadable block. This was the actual complaint.
- Then name the antiderivative `F(t) = ...`, write `F(0) = ...` and `F(1) = ...` each on their own lines running to a number, then `F(0) - F(1)` on the last line.
- If a dropped `/3` or dropped factor is what went wrong last time, name it explicitly and point at the line where it should survive.
- For a sum under an integral, show the terms split as integrals before applying evaluation bars: `∫₂⁴ (2 + u^-2) du`, then `∫₂⁴ 2 du + ∫₂⁴ u^-2 du`, then `[2u] |₂⁴ + [-1/u] |₂⁴`. For a product such as `2u^-2`, keep it as one integrand and one antiderivative. `du` is not integrated separately with each factor. Do not put evaluation bars on terms that have not been integrated. Omit redundant helper lines such as `-2 + 1 = -1`, but retain the power-rule substitution and simplified antiderivative.
- For MAT 302 `/teach` Steps, use textbook-style typeset math written as a student would on an exam: connected calculation, only the necessary intermediate lines, no notes explaining every step. The book's worked examples are a visual reference, not extra material to add to the assigned problem. Confirmed while revising problem 5 after Example 33.2's skipped division steps caused confusion.
- MAT 302 exam 2 problem 13(b): user already guessed the correct upper y-bound √3 and inner radius y², but questioned x = 3 versus √3 and could not assign outer/inner radii in the washer integrand. Distinguish vertical bounds (heights 0 to √3) from horizontal distances (outer 3, inner y²). Connect a horizontal slice, x = y², its gap from the y-axis, and the washer. `lessons/0019-revolving-square-root-region.html` has a movable slice, stacked 3D washer schematic, setup check, and gated reveal. Even when the user repeats `/teach` without comments, address this specific confusion and provide the FULL steps and final answer in chat, not just a gated website.
- User says the visuals for 13(b) help, but jargon in the explanation makes it impossible to follow. Use plain spatial actions first: how high, how far right, where orange line starts/stops, what spins into a hole. Introduce terms such as radius and bound only after explaining the distance they name. Keep math symbols and full worked steps, but do not let technical vocabulary substitute for the reason a value belongs in an integral.
- Progress on MAT 302 exam 2 13(b): user understands the outer/right end is fixed x = 3 and inner/left end is the orange dot on y = √x. At height y, solve y = √x for x = y², so inner distance from y-axis x = 0 is y². At y = 0 it is 0, at y = √3 it is 3. Schaum's y-axis washer limits c,d are vertical y-values 0,√3. User independently reached V = π∫₀^√3(9 - y⁴)dy after correcting y² to (y²)², and independently reached π[9y - y⁵/5] |₀^√3. Avoid repeated setup lectures on these now-known parts. A prior quiz hint ('what gives its x-value?') failed because it withheld the missing connection, so give the answer directly before asking anything.
- For explanations generally, use Schaum's worked-example style as the model: state setup, formula, assignments, substitution, solve. In calculus `/teach`, look up the online Schaum chapter and place its useful original passage and actual figure in the lesson rather than paraphrasing the user's pasted passage. For 13(c), the user explicitly said their quoted "CYLINDRICAL SHELL METHOD" passage and Fig. 30-7 (p. 262) were sufficient. The extra p. 268 Problem 10 proof, ring diagram, 3D shell, imagined cutting/unwrapping, and long narratives were unwanted. Keep subject-specific formula sources unchanged. Avoid repeating derivations when asked only a conceptual follow-up.

## Progress

Ch1 fully done: Q1, Q2, Q13, Q31, Q33, Q55 (sig figs, sci notation, %unc, unit chains, sphere A/V, dimensional analysis).
Mission is now `physics215/exam1` (full file, 13 questions + 6 MC + a second problem set). Prune anything not serving it.
Covered: Q1 (`0003`), Q2 (`0004`). Zero lessons for Q3-Q13, MC1-MC6, second set.
Ch2 vectors: problem 2 of `physics215/q1` (C = A - 2B) worked end to end. Open items before moving on: scalar component vs vector component, and angle-from-negative-axis. Lesson 0001 built for exactly those two, and 0001/0002 double as the method for exam1 Q8/Q9/Q10.

## Formula deck (memorized by user)

- V_sphere = (4/3)πr³, A_sphere = 4πr², r = d/2
- [v] = L/T, [a] = L/T²; base dims L, T, M
- a = Δv/t
- %ΔQ = n·%Δr (n = exponent on variable)
- 1 yr = 3.15×10⁷ s
- sig figs: count nonzeros + zeros-between + trailing-after-decimal

## Preferred formula-sheet look

Use compact all-caps section headers and plain visible equations for formula lists:

1D MOTION (CONSTANT ACCELERATION)
x(t) = x0 + v0*t + 0.5*a*t^2
v(t) = v0 + a*t
vf^2 = v0^2 + 2*a*d

VECTORS IN 2D
a = a_x*i + a_y*j
|a| = sqrt(a_x^2 + a_y^2)
tan(theta) = a_y/a_x

CIRCULAR MOTION
r(t) = R*(cos((2*pi/T)*t)*i + sin((2*pi/T)*t)*j)
v = (2*pi*R)/T
a = -(4*pi^2/T^2)*r
|a| = v^2/R

PROJECTILE MOTION
x(t) = v0*cos(theta)*t
y(t) = v0*sin(theta)*t - 0.5*g*t^2
t* = 2*v0*sin(theta)/g
R = (v0^2*sin(2*theta))/g
