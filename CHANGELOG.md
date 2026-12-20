# Changelog

Every npm release of `dsh-nerd-mode` gets an entry here. The format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/) and versions follow [Semantic Versioning](https://semver.org/), newest first.

## [0.7.0] - 2026-12-21

### Added

- One Book brief in `graph.md`: one term per concept, one symbol per quantity, each Chapter's outcome, and every concept's prerequisite row. Every Chapter receives it verbatim, so parallel Chapters share one vocabulary.
- A quick path. The opening question's path item chooses one complete answer or a Course. The first loads `study` alone, writes in chat, saves only at a path the learner names, and dispatches one lecture agent.
- `skills/study/references/paragraph-types.md`: six teaching paragraph types, each with one model paragraph on next-token prediction. The lecture role reads it before the first teaching paragraph, so a paragraph states the reason, the instance, the refutation, or the bound its neighbours need.
- A seventh checklist section, Depth. It gives each teaching paragraph a type and fails a paragraph that states a fact where the concept needed an argument. It judges a concept lecture and a Chapter batch, and skips a task answer.
- An optional `humanizer` pass in the lecture role, restricted to its staging, closer, rhythm, and word-choice patterns.

### Changed

- The paragraph limit rises from sixty prose words to ninety. Three published texts put 29% to 45% of their paragraphs above sixty words, while all three stay under the four-sentence cap.
- The deletion rule keeps one exception: a sentence that supplies a link the reader cannot infer is content, not decoration.
- The evidence lecture `docs/examples/lecture-12-next-token-rewrite.md` follows the catalog. It now names a wrong answer, states where each claim stops, and hands off to the next step.
- The checklist keeps seven sections. The first six judge a page, and Depth judges one paragraph.
- The bundled `answer-me-with-html` CLI moves from 0.5.5 to 0.6.4, and the Book page follows its new toolbar and panel markup.
- Lecture preparation moved to `study`. The lecture contract, the dispatch header, and the lecture, figure, and proofread roles live in `study`'s `SKILL.md`; `study-plus` reads them from the loaded skill and keeps research, the graph, and the consistency review.
- The `study-draft` role is now `study-lecture`, named for the artifact it writes.
- A lecture file carries the concept number and a teaching date when taught, and no date while it is prepared. The Book labels an untaught lecture from the missing date.

### Fixed

- The browser client registers under the package name `dsh-nerd-mode`, so the host loads it again.

### Removed

- The `status` field in lecture frontmatter. New writes omit it. **Deprecated:** the parser accepts `status: draft` with no date through 0.7.x and refuses it from 0.8.0. It already refuses that marker beside a teaching date and refuses any other status value.

## [0.6.1] - 2026-11-20

### Added

- Six preparation roles (research, graph, draft, figure, proofread, consistency), each with a role file and one shared dispatch header.
- One `sources.md` source note per Course, written before the graph.
- A figure request for each figure a draft needs, and a figure role that draws every request.
- Proofreading that fixes typos, punctuation, term spelling, and format in place.
- A whole-Book consistency review that reports defects with file and line and writes nothing.
- Four fallbacks: no subagent tool, a failed agent, an agent without write access, and an occupied destination.
- Cost guards: no research on a Course that already has `graph.md`, no research on a graph change, and no draft agent for a Chapter with no missing draft.

### Changed

- A draft no longer draws the chapter figure. It emits a figure request, and the figure role draws every figure after the draft batch.
- The draft contract moved to `skills/study/references/draft.md`, and `study/SKILL.md` points there.

### Fixed

- The GitHub update check reads `github.com/<repo>/raw/<ref>`. `HEAD` now follows the default branch, so the block no longer offers a version that `pnpm add` cannot install.

## [0.6.0] - 2026-11-20

### Added

- A fade rule in the lecture standard: a complete worked example, a partial case with the target step blank, then a case with no help. Advanced lectures keep one example.
- Every lecture draft ends with an ungraded practice block: two to four exercises with a reasoned answer each. The items never feed the tracker and are never reused as a graded question.
- A chapter opener in the chapter's first section: why the chapter exists, what the reader can do at its end, and the section order.
- A coverage and alignment check before graph approval: each chapter scope states an outcome, each outcome has a concept, and each omitted topic gets one line of justification.
- A prediction prompt is allowed when its answer follows in the next sentence.

### Changed

- Recall Session is on by default. Settings shows `on`, and Restore defaults returns to on.
- A skipped prerequisite gets one recap line whether Recall Session is on or off. The toggle now controls only the retrieval question.
- A lecture stops when the reader can perform the outcome without help, not when the model judges the concept complete.
- Chapters and lectures state a performance at the top, not a topic label.
- Cross-references name the section, and one term and one symbol are kept across the whole book.

### Fixed

- A draft no longer promises to contain no answers. It carries ungraded practice, while graded items stay unseen.

## [0.5.2] - 2026-11-13

### Changed

- The About group reads the newest release from npm through the plugin's own host route. It no longer needs DSH Market.
- A GitHub install updates too: the check reads the official repository at the tracked ref, and the button re-resolves the spec. A pinned ref and a fork are not checked.
- The check reads both npm and the official GitHub repository. The higher version wins, and the update moves the install source to that channel.
- The update button installs by running `pnpm add dsh-nerd-mode@<version> --save-exact` in the profile, then asks for a DSH restart.
- A `github:` install that finds a newer npm release names npm in the confirmation, and the install switches the profile spec to npm. A `link:` install keeps the git note.

### Removed

- The restart button and the DSH Market capability, update, operation, and restart calls.

## [0.5.1] - 2026-11-12

### Changed

- The settings panel, the Study view, the Lectures pane, and the Study Sessions page share one visual scale: spacing at 4, 8, 12, 16, 24, and 32, controls 32px high, radii 6 and 10, text at 12, 13, and 15. Each group is a card on the theme surface, so a long form reads as separate blocks instead of one dense list.
- Every color still comes from the host theme tokens, so light and dark both follow the host. No hex value reaches the UI.
- The Study view and the Lectures pane follow the interface language. Their labels, empty states, failure lines, and slot names now have Chinese text.

### Fixed

- The settings group with question count and type aligns its title with its controls. The title no longer floats to the middle of the card.
- The English interface no longer shows a Chinese subtitle under the recall setting. It reads "Recall Session" in English and "课前回忆" in Chinese.

### Removed

- Four packages no file imported: `@astryxdesign/core`, `@astryxdesign/theme-neutral`, `@stylexjs/stylex`, and `@astryxdesign/cli`. The install no longer carries them.

## [0.5.0] - 2026-11-11

### Added

- A Study Sessions panel in the left sidebar, after Context Insights. It lists every conversation where Nerd Mode was switched on at least once, in three groups: In-depth, Quick, and Past. A row shows the conversation title, its workspace, and when it last changed. A click opens that conversation.
- The panel keeps its own record of past conversations in `~/.dsh/study-sessions-index.json`, so a conversation stays listed after it closes. The first scan of 201 conversations takes about 6 seconds, runs in chunks, and shows progress.
- The panel reads through a read-only route. It answers only GET, and it refuses a request with no session cookie (401) or a foreign host or origin (403).

### Changed

- Each group on the Study Sessions page folds from its heading, and a folded group keeps its count. In-depth and Quick start open, and Past starts closed with a mode chip on each row.
- The Study Sessions and Lectures pages share one row layout: an icon, the title, a metadata line, and the time at the right edge. In a narrow pane the time moves under the title.
- The Lectures page keeps the course picker in its header and lists only the courses that exist. The archived lectures fold shows its count and a chevron.

## [0.4.6] - 2026-11-05

### Fixed

- The book page shows its left chapter list, numbers each lecture as `1.1` in the list and the title, and scrolls the list on its own.
- A display formula written as `\[ ... \]` renders as math instead of literal brackets.

### Changed

- The Lectures page keeps its course list in view and opens a lecture in a tab.
- The `study` and `study-plus` descriptions start with the package version, so the loaded copy is visible.

## [0.4.5] - 2026-11-02

### Added

- An About group in the Nerd Mode settings section shows the installed and the newest npm version, and installs the newer release through DSH Market's update API.
- The settings page follows the DSH interface language: English and Chinese.

## [0.4.4] - 2026-11-02

### Removed

- The bundled `teach` skill. A `teach` workspace keeps its files: `MISSION.md`, `lessons/`, `reference/`, `learning-records/`, and `assets/` stay where the learner put them.

## [0.4.3] - 2026-11-01

### Changed

- The path item lists only Courses that exist, labels a single Course as the current Course, and keeps "one concept per session" in the question text instead of the option labels.
- A new Course from the path item asks for its name once. A name that matches an existing Course asks whether to continue it or use another name.
- A post-lecture multiple-choice question is one `question` call with four labeled options in shuffled positions. A typed answer that names an option counts as choosing it, a dismissed card re-asks once and never counts as a miss, and a host without the tool gets a numbered text list.

## [0.4.2] - 2026-11-01

### Fixed

- The graph approval shows the full table in the reply, not in the question text, so the card no longer prints raw table pipes.

## [0.4.1] - 2026-11-01

### Changed

- The opening question offers single choices for the goal, the background, and the path. Labels follow the learner's language, free input stays available, and a host without a choice tool gets a numbered text list.
- A brief from the upper layer is final, so `study` never asks again for a goal or a background that the brief leaves out.

## [0.4.0] - 2026-10-31

### Added

- Lectures dock page: a card lists every lecture saved in the workspace, marks read, unread, and archived rows, and opens a lecture in the preview.
- Opening calibration for each Course: one question round sets the teaching level, and every later lecture follows it.
- Checks for the prompt text and for every README image.

### Changed

- The record for one subject is now called a Course. Both READMEs, the glossary, and every panel label use the word, and an existing `study/<slug>/` folder is already a Course.
- The Study tab and the Lectures tab share one Course picker and show only the selected Course.
- `/study-plus <course>` settles the Course with no question, and the Course question never repeats in a conversation.
- `study` and `study-plus` teach at the calibrated level.
- READMEs gained a key features section and drawn figures for the mode choice, the two learning paths, and calibration.
- The tracker panel stays visible before settings arrive.

### Fixed

- Book builds stay offline.
- Lecture entry marks and archived rows use the right names.
- The plugin stays active when the dock is unavailable.

## [0.3.0] - 2026-10-30 (unpublished)

Tagged `v0.3.0` but never published. Its changes first shipped in `0.4.0`.

### Added

- Nerd Mode settings page: profile defaults for the Recall Session switch, the unseen question count, and the question type.
- Tracker status panel tab in the conversation view.
- Automated checks for the HTML book.

### Changed

- `study-plus` reads the profile defaults for the Recall Session and for unseen question slots.
- The tracker panel got a tighter hierarchy and spacing.
- Skill docs define each symbol where the reader first meets it.
- Docs moved into `docs/`, with specs and ADRs updated.
- Both READMEs open with a drawn portrait.

### Fixed

- Study settings apply when the skill starts inside a code step.

## [0.2.1] - 2026-10-27

### Fixed

- Nerd Mode failures show a toast with the reason instead of failing silently.

## [0.2.0] - 2026-10-27

### Added

- Nerd Mode switch: `/nerd-mode on` and `/nerd-mode off`, with a pill and an icon.
- Bundled skills `study`, `study-plus`, `diagram`, and `answer-me-with-html`.
- Chinese README with a language switcher.
- Repository metadata for the npm page.

### Changed

- Study mode is a per-session overlay instead of a preset.
- Package and repository renamed to `dsh-nerd-mode`.
- Both READMEs restructured: purpose first, each lesson explained before the file table, tighter prose.
