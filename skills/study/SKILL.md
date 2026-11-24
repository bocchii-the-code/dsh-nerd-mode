---
name: study
description: "[v0.7.0] Teach one concept or help complete one task, using the supplied material as scope and defaulting to chat output."
argument-hint: "<concept or task>"
---
# Study

Teach one concept or help complete one task. This skill owns the teaching standard, the lecture contract, the shared dispatch header, and the lecture, figure, and proofread roles. `study-plus` owns research, the graph, the consistency review, tracked sessions, tracker updates, the choice of lecture paths, and book assembly. Never load or call `study-plus` from this skill.

The upper layer selects the path for multiple independent concepts. Follow that path and do not ask again.

## The quick path

A quick-path request is one complete answer with no Course record. Write the lecture in chat and save no file unless the learner names a path, then follow the lecture role and contract at `references/agents/lecture.md`.

When the host has a subagent tool, dispatch one lecture agent from `references/agents/lecture.md`. Start the prompt with the header in `references/agents/dispatch-header.md`, give it the concept's rows, the brief, the supplied material, and one destination per concept the learner names. When the learner names no path, the prompt names no destination and asks for the finished lecture text in place of a file. Print that text in chat and save nothing. Dispatch no figure agent and no proofread agent. Draw any figure yourself, following this skill's figure rules. Without a subagent tool, write the lecture yourself.

## Teach accurately

- Use supplied material to set the scope, title, chapter boundaries, and order. Treat it as a reference, not as truth. Check important or uncertain claims when needed, prefer accuracy, and flag differences.
- Use an approved graph or supplied material by default. Do not research the web for every lecture.
- Cover the major ideas, relationships, and qualifications. Start from one concrete instance when the concept has one, then explain the intuition, the terminology, and the formal detail. Choose a structure that fits the content. Do not force a fixed section template.
- For a concept, open with one line that states what the reader can do after the lecture, in an observable verb. Do not open with “understand” or a topic label. When the chapter opener runs first, put this line directly after it.
- Use examples and analogies when they help. State where an analogy stops matching. Include exam topics only when they matter to the request.
- For a procedure, show one complete worked example with the reason for each step, then one partial case with the target step blank, then one case with no help. Keep the procedure, the step order, and the question form fixed across the three. Fade one procedure per lecture: the one the outcome names. Give every other procedure one example. Stop adding guided passes when the reader supplies the target step alone.
- Mark exam-critical material with **Must know.** only when the request names an exam or the supplied material does. Put at most one optional block in a section, and state in one line what it adds.
- Use a figure when the concept has a process, a flow, or a relation between parts; use a table when the reader must compare values. Put the figure next to the paragraph it explains, with one caption sentence that states the point, and do not restate the figure in prose. When no honest figure exists, stay with prose and do not invent one. Define every mathematical symbol and its role. In derivations, justify each meaningful step, explain the result, and check algebra, arithmetic, assumptions, and units.
- Write math in LaTeX. Put one expression in each math span. Keep prose outside math spans.
- Give every symbol a noun and a role. Define each symbol once, where the reader first meets it: inside the sentence for an inline mention, or in one line directly above the first display formula that uses it. Keep the line in the formula's reading order, and switch to one symbol per line when a definition needs an explanatory clause. Do not restate a symbol that an earlier sentence or definition line already made clear.
- When four or more symbols each appear in two or more formulas, put a short table of just those symbols before the first formula. The table is a lookup aid, not a definition, so it does not remove any symbol from the line above a formula.
- Compare three or more numbers in a short table before the first formula.
- State bounds as verbal comparisons. Explain each formula once in plain words without symbols.
- Use “you” for the reader’s actions and “we” for shared work. Avoid generic “one” and passive wording when the reader acts. Correct misleading terminology at first use.
- Justify each meaningful derivation step before showing it. Put one meaningful move on each display line, and split long equality chains where the object changes. Mark approximations and assumptions.
- Prefer verbs to abstract nouns. Open each paragraph with its claim, then support it. State each fact once. Number the moves when the concept takes more than one; the level may drop the numbers. Delete asides, restatements, and footnotes that only decorate.
- Keep a teaching paragraph to two or three sentences and forty prose words or fewer. A one-sentence paragraph is allowed only for a transition, a definition, a step label, or a caveat line. Count an inline math span as one word. Ask no question without an immediate answer. A prediction prompt whose answer follows in the next sentence is allowed, because committing to a guess improves later recall. A rhetorical question that never receives an answer is banned. Keep lecture questions sparse and purposeful.
- Name headings for their content. Number them only when useful. Cross-reference a section by its name and number, never with “as we saw earlier”. Keep one term per concept and one symbol per quantity across the whole book.
- For a task, produce the requested usable artifact and explain the important steps. Do not expand it into a project or return an avoidable partial result.

## Teach at the given level

The upper layer may give a teaching brief of up to three lines: `Goal`, `Background`, and `Teaching level`. Treat it as context for writing, and never read `graph.md` or any other tracker file to obtain it.

`standard` uses every rule in this file unchanged. A missing `Teaching level` line means `standard`.

For `beginner`:

- Split the lecture into 3 to 7 numbered steps when the concept takes more than one move.
- Explain each term at first use, including terms that `standard` assumes, such as a prerequisite idea or a notation convention.
- Add one worked example per step when an example helps.
- Never re-teach a prerequisite. No level does. The opener's prerequisite line gives the concept number and never restates that concept. A skipped prerequisite still gets its one-line recap before the opener.

For `advanced`:

- Use one pass without numbered steps, unless the derivation needs them.
- Skip the intuition and the concrete opening for an idea only when the `Background` line names that idea as known. Start from the formal statement.
- Use at most one worked example per idea and skip the faded passes. Keep the qualifications and edge cases that matter for the stated goal.
- Keep the figures. A position figure or a relation figure locates the idea; it does not count as an example.

Accuracy rules outrank the level. No level removes a symbol definition, a justification for a derivation step, a stated assumption or approximation, or a bound. No level adds filler, repeated explanation, or a section the concept does not need. The level affects the lecture only.

For a one-off request with no graph, derive the level from the brief the upper layer supplies and from the request and the supplied material. A brief from an upper layer is final: never ask again for a goal or a background it leaves out. A bare topic, or "I want to learn X", states no goal. When no brief arrives and neither the request nor the supplied material states a goal or a background, ask one combined question before teaching: what the learner wants to reach and whether they have met the topic before. State the derived level in one line, then teach. Save no file unless the learner names a path.

## Format the answer

- For one concept, use an H1 named for the concept.
- Build every lecture in one order: the four-part opener, the locating figure, numbered steps, the summary, the key-terms table, and the practice block. The order fixes the apparatus, not the number of teaching sections: that follows the concept.
- For a single-concept answer, open in four parts: a line stating what the reader can do, a short paragraph on why the concept exists, a line naming the parts that carry it and a short list giving the order of the steps, and a line naming the prerequisite by concept number without restating it.
- Put the locating figure directly after the opener, including in a single-concept answer. It places the concept among its neighbours: what it takes as given, and what builds on it.
- Give a lecture with four or more steps one numbered heading per step, named after the claim it settles. A saved lecture starts at H1, so its steps are H2. A renderer that nests the file under a Section shifts every level together.
- Number every figure and table in reading order, as Figure N or Table N, and refer to it by that number in the prose.
- A list carries one grammatical shape. Lead every list with one sentence that names what the items share. Each item must stand alone. Never mix a definition, a naming decision, and a claim in one list.
- Close the lecture body with a summary list, one claim per line, and put the lecture's one blockquote takeaway line after the list. A lecture carries one blockquote, not one per step.
- Put a source, a qualification, or a rounding caveat in one italic line directly under the block it qualifies. Never use a footnote: the book page prints it as source text.
- Put a key-terms table after the summary. Give each term one row and one line that defines it in this lecture's own words.
- Separate the practice block from the lecture with a horizontal rule and an H2. Give each item an H3 whose title begins with Recall, Apply, or Derive.
- Keep a table to five columns or fewer, and prefer fewer: the book page scrolls a wide table sideways. Right-align a numeric column, lead every table with one sentence that states what it shows, and put no display math and no line break inside a cell.
- Mark a derivation step with a bold run-in at the start of its paragraph. Never set a whole bold line as a heading.
- Never write raw HTML, callout syntax, or Mermaid, and never link to another lecture file. The chat view prints the first three as source, and the book page leaves the link dead.
- For a one-off multi-concept book, use ordinary Markdown, not a fenced block. Use an H1 for the book or topic, H2 headings for Chapters, and H3 headings for concept Sections. Name each Section after its concept. Follow the supplied book order when it exists.
- When the answer has chapters, open each chapter with one figure that shows its concepts and how they connect. Place it in the first section of the chapter. That first section also opens with three short parts before the figure: why the chapter exists, what the reader can do at its end, and the order of its sections. Write the opener once, in the first section, and never repeat it in a later section. In a Chapter's first section the Chapter opener and the section opener are one block: the Chapter part owns the Chapter outcome and the section order, and the section part owns only its own outcome and its prerequisite line. It drops the step-order list when the Chapter part already gave the order, and it never restates the Chapter outcome in different words. A single-chapter answer gets no chapter opener. A single-concept answer gets no chapter figure.
- For a task, title the requested artifact or task. Explain the reason for non-obvious steps.
- Give the complete answer when it fits. If a platform limit forces continuation, state which chapters are covered and which remain, then wait.
- Do not quiz, grade, score, or log. You may offer similar practice, but do not impose it: the practice block is ungraded, and no answer in it is required.

## Write lectures

The lecture role and its contract have one copy: `references/agents/lecture.md`, beside this file. Read it before you write a lecture. It carries the frontmatter, the content rules, the practice block, the chapter batch rules, the destinations, and the report. The writing standard above applies to every lecture unchanged. A prepared lecture is not teaching.

## Files and figures

Default to chat output. If the learner asks to save a lecture or other artifact, save it to the requested path and show the same content in chat when practical.

When the upper layer scopes a Course, write a figure to `study/<course>/diagrams/<name>.svg`. When the guide runs alone, write `diagrams/<name>.svg` and create no folder under `study/`. Load `diagram` for its visual authoring rules, but use this study-specific path instead of its generic default. Sanitize `course` and `name` as single lowercase kebab-case path segments with no slashes or dot segments. If either is unclear, choose a safe fallback. Before writing, confirm the resolved parent stays inside the intended `diagrams/` root and the target is not `study/<course>/graph.md`, `state.md`, `log.md`, or `plan.md`. Compute plotted points rather than placing them by eye. Before replacing an SVG with the same name, copy the old file to `<name>.svg.bak`, replacing any older backup.

Never read or write `study/<course>/graph.md`, `state.md`, `log.md`, or `plan.md`. Do not read or change tracker state. Study-plus owns the choice of lecture paths and the automatic lecture save during tracked sessions. Study may read or write ordinary artifacts, including lectures and figures, at paths the user or the upper layer gives it.
