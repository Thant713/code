# PHYS 215 historical teaching notes

These observations preserve earlier preferences and progress, not current instructions. Follow `../AGENTS.md` and `AGENTS.md` for the current method. See `PROGRESS.md` for the current handoff.

- Physics: PHYS 215, Giancoli, chapters 1-3 only. Previous goal was understanding the specific assigned questions in `all` and `m2`.
- **Never write HTML entities or LaTeX in chat answers.** Stated directly: "just display it in a way i can see it, i dont think latex syntax displays as it should for the human reader in this ai chat", after `&Delta;x/&Delta;t` came through unreadable. This overrides the entity notation in `AGENTS.md` for chat output: write the real Unicode character (`Δ`, `φ`, `θ`, `ω`, `≠`, `≤`, `√`) instead of `&Delta;`, `&phi;`, `&theta;`, `&le;`, `&radic;`. Never `$$...$$`, never `\frac{}{}`, never `\vec{}`. Use plain-text math inside a fenced code block, one line per step, so it renders identically everywhere. Entities stay legal inside lesson HTML files, they are only banned in chat.
- **Prefer `distance / time` over Δx/Δt style shorthand.** The symbol shorthand is harder to read than the words, and it blocked the user once. Write `v_avg = total distance / total time`, and if a symbol must appear, gloss it on the same line. Related: spell out the skeleton of a formula and its rearrangements when the user asks "what is the skeleton formula", then name what each variable is and its units.
- **Don't invent values unless the problem asks for them.** If a number isn't given, write it as unknown (`d = ?`) and say so. Graphs may use estimates for shape, but label only what the problem actually supplies. Unlabelled guesses read as givens and add confusion about what info exists.
- **For `/teach`: graphs and formulas only. No prose, no quizzes.** Stated directly: "when i just need to see what formulas u used, so all u needed to do is to improve on ur graphs and only list formulas used for each segment, no quizzes either when u build stuff for /teach". A lesson is: one graph per part, the formula list for that part, done. No explanatory paragraphs, no "the one idea" callouts, no worked narrative, no `Quiz.render`. The graph teaches, the formula list gives the exam writeout, stop there. Verify each graph numerically once, no sweep, then open it and hand over. Any reasoning goes in chat as formulas only, per the answer style above.
- **Graph plus the formulas for every segment.** Stated directly: "i need the graph for the problem, the formulas used for each segment of the problem if ur gonna address the whole problem". Covering a multi-part problem means one graph per part, each showing that part's quantities, plus the formulas it uses. Displacement = heights and the jump. Average velocity = chord. Instantaneous velocity = tangent. No merged figure.
- **No ASCII chat graphs.** Graphs are useless unless `/teach` is used properly to create a website that displays them. For problems like constant-acceleration Q3, no graph is needed. Show the formulas being used explicitly instead.
- **Formula-first for physics.** Before listing the worked Steps, show the formulas needed for the problem first, in the preferred formula-sheet look. Then show the full Steps block.
- User doesn't know many formulas yet; math level unknown, ideas get taught on the fly as gaps appear.
- **The visual channel is the weak one.** Stated directly: "having trouble following along the steps since i cant see visually what is what." Chapter 1 closed clean because it had no geometry. Chapter 2 components did not, and the same scalar/vector confusion came back four times in one session even after the arithmetic was already correct. On any geometric topic, get a figure in front of the user before the algebra. Logged in LR-0001.
- Historical teaching workspace files now live under `physics215/`: `MISSION.md`, `lessons/`, `reference/`, and `learning-records/`. Lessons link `../../assets/style.css` from within `physics215/lessons/`. First lesson `physics215/lessons/0001-see-the-components.html`, first reference `physics215/reference/components-cheatsheet.html`. The glossary was deliberately deferred until the user demonstrated the concepts unaided, per the glossary rule.
## Progress

Ch1 fully done: Q1, Q2, Q13, Q31, Q33, Q55 (sig figs, sci notation, %unc, unit chains, sphere A/V, dimensional analysis).
The previous mission was `physics215/exam1` (full file, 13 questions + 6 MC + a second problem set). This is no longer an active assignment.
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
