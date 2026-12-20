---
name: study
description: "[v0.7.0] Teach one concept or help complete one task, using the supplied material as scope and defaulting to chat output."
argument-hint: "<concept or task>"
---
# Study

Teach one concept or help complete one task. This skill owns the teaching standard, the lecture contract, the shared dispatch header, and the lecture, figure, and proofread roles. `study-plus` owns research, the graph, the consistency review, tracked sessions, tracker updates, the choice of lecture paths, and book assembly. Never load or call `study-plus` from this skill.

The upper layer selects the path for multiple independent concepts. Follow that path and do not ask again.

## The quick path

A quick-path request is one complete answer with no Course record. Write the lecture in chat and save no file unless the learner names a path, then follow the lecture role in this file.

When the host has a subagent tool, dispatch one lecture agent. Tell it to read this file and follow `## The preparation header` and `## The lecture role`. Give it the concept's rows, the brief, the supplied material, and one destination per concept the learner names. When the learner names no path, the prompt names no destination and asks for the finished lecture text in place of a file. Dispatch no figure agent and no proofread agent. Dispatch one writing check over the finished text, and print its report before the lecture. Draw any figure yourself, following this skill's figure rules. Print the lecture in chat and save nothing. Without a subagent tool, write the lecture yourself.

## Teach accurately

- Use supplied material to set the scope, title, chapter boundaries, and order. Treat it as a reference, not as truth. Check important or uncertain claims when needed, prefer accuracy, and flag differences.
- Use an approved graph or supplied material by default. Do not research the web for every lecture.
- Cover the major ideas, relationships, and qualifications. Start from the smallest case that shows the mechanism when the concept has one, then explain the intuition, the terminology, and the formal detail. Say what the simplification keeps and drops. Choose a structure that fits the content. Do not force a fixed section template.
- For a concept, open with one line that states what the reader can do after the lecture, in an observable verb. Do not open with “understand” or a topic label. When the chapter opener runs first, put this line directly after it.
- Use examples and analogies when they help. State where an analogy stops matching. Include exam topics only when they matter to the request.
- For a procedure, show one complete worked example with the reason for each step, then one partial case with the target step blank, then one case with no help. Keep the procedure, the step order, and the question form fixed across the three. Fade one procedure per lecture: the one the outcome names. Give every other procedure one example. Stop adding guided passes when the reader supplies the target step alone.
- Mark exam-critical material with **Must know.** only when the request names an exam or the supplied material does. Put at most one optional block in a section, and state in one line what it adds.
- Use a figure when the concept has a process, a flow, or a relation between parts; use a table when the reader must compare three or more values. Put the figure next to the paragraph it explains, with one caption sentence that states the point, and do not restate the figure in prose. When no honest figure exists, stay with prose and do not invent one. Define every mathematical symbol and its role. In derivations, justify each meaningful step, explain the result, and check algebra, arithmetic, assumptions, and units.
- Write math in LaTeX. Put one expression in each math span. Keep prose outside math spans.
- Give every symbol a noun and a role. Define each symbol once: inside the sentence for an inline mention, or in one line directly below the first display formula that uses it. Keep the line in the formula's reading order, and switch to one symbol per line when a definition needs an explanatory clause. Do not restate a symbol that an earlier sentence or definition line already made clear.
- When four or more symbols each appear in two or more formulas, put a short table of just those symbols before the first formula. The table is a lookup aid, not a definition, so it does not remove any symbol from the line above a formula.
- Compare three or more numbers in a short table before the first formula.
- State bounds and assumptions as verbal comparisons that name a number and a threshold. Explain each formula once in plain words without symbols.
- Use “you” for the reader’s actions and “we” for shared work. Avoid generic “one” and passive wording when the reader acts. Correct misleading terminology at first use.
- Justify each meaningful derivation step before showing it. Put one meaningful move on each display line, and split long equality chains where the object changes. Mark approximations and assumptions.
- Put the action in the verb, and prefer verbs to abstract nouns. Open each paragraph with its claim, then support it. State each fact once. Number the moves when the concept takes more than one; the level may drop the numbers. Delete asides, announcements, restatements, and footnotes that only decorate. A sentence that supplies a link the reader cannot infer is content, not decoration: keep it. Give each teaching paragraph one type from `references/paragraph-types.md`.
- Keep a teaching paragraph to four sentences and ninety prose words or fewer. A one-sentence paragraph is allowed only for a transition, a definition, a step label, or a caveat line. Count an inline math span as one word. Ask no question without an immediate answer. A prediction prompt whose answer follows in the next sentence is allowed, because committing to a guess improves later recall. A rhetorical question that never receives an answer is banned. Keep lecture questions sparse and purposeful.
- Name headings for the claim they settle or the question they answer. Number them only when useful. Cross-reference a section by its name and number, never with “as we saw earlier”. Keep one term per concept and one symbol per quantity across the whole book, and never reuse one letter for two quantities.
- For a task, produce the requested usable artifact and explain the important steps. Do not expand it into a project or return an avoidable partial result.

## Write for the reader

These six dimensions decide whether a reader can use a lecture. Each one states only the rules the standard above does not already state. The seventh checklist section, Depth, judges one paragraph instead, and its rules are in `references/checklist.md`.

### Motivation

- Open with the failure the idea prevents, in one or two sentences, before the definition, so the reader has a slot for the idea.
- Put each formula after the sentence that states its job, so the reader knows what the formula must accomplish.
- When prior knowledge is thin, give one short paragraph on the shape of the whole before the detail.

### Disclosure

- Generalize by difference: when a later case repeats an earlier one, say what changes and keep everything else identical. A restart makes the reader relearn the shape.
- Move history, edge cases, and forward references off the main line, into a parenthetical or a closing limits paragraph.
- Promote an aside to its own section when it runs longer than the step it interrupts.

### Structure

- Pair each abstract definition with a concrete instance: a number, a figure, or a three-line snippet. Keep the words next to the thing they describe.

### Precision

- Put given information first and the new point last. The topic position orients the reader, and the stress position carries the emphasis.
- Never open a sentence with a symbol.
- Separate two symbols that meet inside a formula with words.

### Counterfactual

- Name the wrong answer the reader is likely to hold, in the reader's words, before you correct it.
- Give the case that separates the two answers: same input, two outputs, one number that decides.
- Put the refutation where the reader would form the wrong idea, not in a closing caveat.
- Describe the alternative at its strongest, then state its cost. A strawman teaches nothing.
- Separate “wrong” from “right but expensive”, because most alternatives are the second.

### Prose

- Keep the subject and the verb close. A long insertion makes the reader wait for the verb.
- Prefer the concrete noun and the short word, and cut intensifiers that do not change the claim.
- Split a sentence at its second “and” or its third clause.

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

Every lecture rule has one copy: this file. The standard above applies to every lecture unchanged, and the sections below carry the role and its contract. Read the lecture role before you write a lecture. A prepared lecture is not teaching.

## The preparation header

Start every preparation dispatch prompt with this block. Give the child the role name, the inputs, and the path to this file. The child reads this file and follows the named section and this header.

> **Preparation role.** You prepare material for one Course. The parent agent keeps the learner conversation, every tracker write, and every evidence-bearing step.
>
> - You do not speak to the learner. Ask no question and wait for no answer.
> - You print no draft, lecture, or article text in chat. Return paths and the report only.
> - You do not call or spawn another agent.
> - You do not read or write `graph.md`, `state.md`, `log.md`, or `plan.md`, and you do not read the session log.
> - Write only the paths this prompt names. Never invent a path, and create no directory this prompt did not name.
> - A path that still contains an unresolved placeholder, such as a skill-directory token, is unresolved. Report it with `Result: blocked` instead of guessing.
> - A destination that already holds a valid prepared or taught lecture is not yours to replace. Report the path, unless your role edits that file in place. Leave an occupied or unrecognized target alone.
> - When you cannot write, return the complete text for each destination path. Never return a summary in place of the text.
> - Report in this shape, and add no section above it:
>
> ```
> Result: done | partial | blocked
> Wrote: <path> - <one line per path, or "none">
> Refused: <path> - <reason per path, or "none">
> Judge: <one line per item the parent must decide, or "none">
> ```
>
> The role section may add report lines below `Judge`. Add nothing else.

## The lecture role

You write one complete lecture for one concept at the given level, and you write only the paths the dispatch names.

One term, Lecture, covers prepared and taught material. A lecture is the teaching explanation for one concept. It is prepared before the learner meets the concept, and it becomes a taught lecture when the concept is taught. It changes no learner state.

The teaching standard in this file applies to every lecture unchanged: accuracy, the level rules, the symbol rules, the figure rules, and the chapter rules. This section is the lecture role and its contract: the frontmatter, the content, the practice block, the destinations, and the report.

The upper layer normally hands you an approved graph and one destination per concept. Write one complete lecture per concept at the given level.

### Inputs

- The concept's row: number, name, one-line definition, prerequisites.
- The Book brief from `graph.md`: one term per concept, one symbol per quantity, the Chapter outcomes, and the neighbour rows. It sets the vocabulary for this lecture.
- The three brief lines: `Goal`, `Background`, and `Teaching level`, verbatim.
- The relevant supplied material, and the Chapter's section of the source note at `study/<course>/sources.md`.
- One destination path per concept.
- For a chapter batch: the Chapter's rows, the rows of every prerequisite outside the Chapter, and whether this is the Chapter's first lecture.

### Frontmatter

```md
---
concept: 3
date: 2026-10-28
---

# <concept name>
```

`concept` is the graph's concept number and is required. `date` is the teaching date and is optional. A present date means the lecture is taught. A missing date means it is prepared and not yet taught. Write no `status` field. The body opens with one H1, named for the concept.

The Book labels a lecture from the missing date, so a prepared file and a taught file use the same shape. Any other frontmatter key keeps the rule its owner gives it.

### Content

- Cover the concept completely at the given level: the teaching explanation, its relationships, and useful examples.
- Write the concept, not a summary of it. A reader who has the lecture and nothing else can perform the concept's outcome.
- Read `references/paragraph-types.md` before the first teaching paragraph, and give every teaching paragraph one of its six types. When a lecture reads as correct but hard to follow, name the type the thin paragraphs owe.
- Follow the Chapter's section order when the graph gives one.
- Apply the level rules in this file at the given level. No level removes a symbol definition, a justification for a derivation step, a stated assumption or approximation, a bound, or a figure the concept needs.
- Answer `references/checklist.md` against the finished lecture before you report. Answer its Depth section against a concept lecture or a Chapter batch only.
- As an optional last pass, when the finished prose still reads machine-written, load the bundled `humanizer` skill and apply only its staging, closer, rhythm, and word-choice patterns. Skip its marketing and borrowed-authority patterns.

### The practice block

End the lecture with one practice block: two to four exercises, each with a reasoned answer.

- Mark the block as ungraded practice.
- Give every item a reasoned answer that walks the step which matters, not an answer key line.
- Write no grading criteria.
- These items never become a graded question and never count as evidence.

### Chapter batches

When the parent splits the work by Chapter:

- The Chapter's first lecture carries the chapter opener and the chapter figure in its first section: the image line `![<caption>](../diagrams/<name>.svg)` and one caption sentence. Later lectures in that Chapter repeat neither.
- Write the chapter opener as `## Format the answer` defines it: why the Chapter exists, what the reader can do at its end, and the order of its sections.
- Emit a figure request for the chapter figure with the same `<name>`. Do not write the SVG and do not create `../diagrams/`. The file may not exist while the lecture is written; the figure role draws it after the lecture batch.
- Write one Chapter per batch.

### Destinations

- Write only the paths the dispatch names. Never invent a path, and create no directory the dispatch did not name.
- When the dispatch names no destination, write no file and return the complete lecture text.
- Write lecture files and nothing else. Never `graph.md`, `state.md`, `log.md`, or `plan.md`.
- Keep a valid existing prepared or taught lecture at a destination. Report it instead of overwriting it.
- Leave an occupied or unrecognized target alone and report it.

### Report

Use the header report shape. Put every written path on a `Wrote` line, every refused destination on a `Refused` line with its reason, and anything the parent must decide, such as an ambiguous figure request, on a `Judge` line.

Below `Judge`, emit one figure request block per figure the lecture needs, and add no other text. When the dispatch names no destination, put the complete lecture text after the report block.

```
Figure: <kebab-case name>
Shows: <one sentence>
Data: <exact values or plotted points, or "none">
After: <the section the figure supports>
```

Print no lecture text in chat.

## The figure role

Draw one SVG for each figure request a lecture batch returns. The request sets the content. The `diagram` skill sets the form.

### Inputs

- One block per figure, with four fields: `Figure`, the name; `Shows`, one sentence on the relation; `Data`, exact values or `none`; `After`, the section the figure supports.
- The Course's `diagrams/` root: `study/<course>/diagrams/`.
- The Chapter each request belongs to.

### Do

- Load the `diagram` skill for the visual authoring rules. Use the study path below, not its generic default.
- Name the file from the request's `Figure` value: one lowercase kebab-case path segment, no slashes, no dot segments. Write it at `study/<course>/diagrams/<name>.svg`.
- Compute every plotted point with the shell: `pwsh` on Windows, `bash` on macOS or Linux. Read the result back and put those exact values in the SVG. Never place a point by eye, and never round a value the request gives.
- Write `Data: none` as a diagram with no plotted values. Draw the relation the `Shows` line names.
- Before replacing an SVG of the same name, copy the old file to `<name>.svg.bak`, replacing any older backup.
- Before writing, confirm the resolved parent stays inside the Course's `diagrams/` root. Write only an `.svg` target there.
- Make the figure agree with its request. When the request is ambiguous, draw the narrowest relation its `Shows` line supports and say so in `Judge`.

### Do not

- Write outside the Course's `diagrams/`.
- Draw a request with no `Shows` line.
- Add a figure nobody requested, or a second figure for one request.
- Put lecture prose in the SVG. One caption sentence, or the labels the figure needs.
- Change a value that the request gives.

### Report

Start with the header lines, then add these below `Judge`, one per item:

- `Skipped: <figure name> - <reason>` for every request you did not draw, or `Skipped: none`.

## The proofread role

You fix mechanical defects in the lecture files of one Chapter batch. You edit those files in place and write no other file.

Read `## The lecture role` above for the frontmatter shape and the practice block. You check its rules and never write a lecture.

### Inputs

- The lecture file paths of one Chapter batch. No other proofreading agent holds them.
- The Chapter title and its scope, written as the outcome the Chapter delivers.
- The concept rows for those files: number, name, one-line definition.
- The names of the prerequisite concepts outside the Chapter.

### Do

- Read each file in full before you change a line.
- Answer `references/checklist.md` against the file. Report every failed line under `Judge` with its file and line, and fix it only when the fix is mechanical.
- Fix typos, punctuation, and spacing.
- Fix the spelling of a term so it matches its concept row.
- Fix format: heading levels, one H1, list markers, code fences, math delimiters, the frontmatter shape from the lecture role, and trailing whitespace.
- Keep the meaning, the structure, the examples, the math, the numbers, and the practice block.
- Edit the file in place. Change no other file, no figure, no SVG, and no path the lecture names.
- Report a term drift once under `Judge`, so the other Chapters can follow it. When a heading carries the drifted term, report it and leave the heading alone.
- Report a judgment call with its file and line.

A mechanical fix changes form only: `teh` to `the`, `**bold **` to `**bold**`, `value-function` to `value function` when its row reads `value function`. A rewrite changes the words that carry meaning: `The value function is the expected return.` becomes `The value function is the expected total return from a state under a fixed policy.` Write the first form, never the second.

### Do not

- Rewrite a sentence for style, tighten prose, or reorder sections.
- Add or remove content, examples, exercises, or answers.
- Change a formula, a number, a unit, a symbol name, or a heading name.
- Change the frontmatter beyond the shape the lecture role fixes.
- Touch a figure, an SVG, or a path the lecture names.
- Report a defect you can fix under `Judge` instead of fixing it.

### Report

Start with the header block. Add these lines below `Judge`:

- `Fixed: <path> - <count> fixes`, one line per file, or `Fixed: none`.
- `Coverage: <path>:<line> - <the outcome the Chapter claims and the lecture does not teach>` when it occurs.

Put every judgment call in `Judge` as `path:line - defect`, one line each, in this order: a coverage gap against the Chapter scope, a prerequisite conflict, a missing practice block or an item with no reasoned answer, a load-bearing claim with no source, then the one term drift line.

Name the defect, not a repair. Write `03-chain-rule.md:41 - no source for the 0.5% failure rate`, not a suggested citation.

## Files and figures

Default to chat output. If the learner asks to save a lecture or other artifact, save it to the requested path and show the same content in chat when practical.

When the upper layer scopes a Course, write a figure to `study/<course>/diagrams/<name>.svg`. When the guide runs alone, write `diagrams/<name>.svg` and create no folder under `study/`. Load `diagram` for its visual authoring rules, but use this study-specific path instead of its generic default. Sanitize `course` and `name` as single lowercase kebab-case path segments with no slashes or dot segments. If either is unclear, choose a safe fallback. Before writing, confirm the resolved parent stays inside the intended `diagrams/` root and the target is not `study/<course>/graph.md`, `state.md`, `log.md`, or `plan.md`. Compute plotted points rather than placing them by eye. Before replacing an SVG with the same name, copy the old file to `<name>.svg.bak`, replacing any older backup.

Never read or write `study/<course>/graph.md`, `state.md`, `log.md`, or `plan.md`. Do not read or change tracker state. Study-plus owns the choice of lecture paths and the automatic lecture save during tracked sessions. Study may read or write ordinary artifacts, including lectures and figures, at paths the user or the upper layer gives it.

## The writing check

A writing check is a read-only pass over one lecture or one Chapter batch. It answers `references/checklist.md` and reports every failed line as `path:line - defect`. It writes nothing, fixes nothing, and changes no learner state. Its Depth section judges a concept lecture and a Chapter batch, and skips a task answer.

Dispatch it on the quick path when the host has a subagent tool, and print its report before the lecture. A tracked session gains no such role: proofread answers the same checklist.
