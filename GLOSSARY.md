# Study Plus

A dsh skill that runs a study session against a durable, dated record of what one learner has produced.

## Language

**study** (小课):
The no-grading guide. Teaches one concept or one task in steps, stops once at a fork, and keeps no learner record. It owns the teaching and lecture-writing standard, the lecture contract, and the lecture, figure, and proofread roles. It writes lecture files when `study-plus` passes an approved graph, one destination per Concept, and the Book brief. It may draw an SVG figure on its own when a picture helps.
_Avoid_: quick class, mini lesson, tutorial, study mode

**study-plus** (大课):
The recorded learning skill. Organizes one Course as a Book of Chapters and Sections, teaches and assesses one concept at a time, and keeps the learner model and saved teaching material. It loads `study` for the writing standard and passes the Book brief and the Chapter inputs. It owns research, the graph, the consistency review, and the Book.
_Avoid_: study, lesson, mentor, tutor

**Nerd Mode**:
The switched-on state of one conversation. It sets teaching as the default posture and the guide as the default answer shape. It is neither a preset nor a skill. Toggled from the composer bar, or with `/nerd-mode on|off`.
_Avoid_: study mode (the former name), tutor mode, mode preset

**Recall Session / 课前回忆**:
A pre-teaching activity within a `study-plus` session. The learner answers one question about a recently taught relevant concept, then receives ungraded feedback and a brief recap. The answer is not evidence and does not change the learner model or session log. It does not control the one-line recap of a skipped prerequisite.
_Avoid_: recall step, retrieval quiz

**Fork**:
A point in a guided explanation where more than one route changes the result. The guide stops, states the choice, and asks one question. No rubric, no grade.
_Avoid_: checkpoint, quiz, test

**Course** (课程):
The record for one subject: its concept graph, one state per concept, its Concept cycle log, its lectures, and its figures. One conversation works inside one Course at a time.
_Avoid_: topic, class, semester, module

**Book**:
The chapter and section organization of one Course. It follows the learner's textbook when one is provided, and otherwise follows a proposed grouping. A Book can be rendered as one HTML page.
_Avoid_: syllabus, curriculum

**Chapter**:
A group of related Sections inside a Book. The source's chapter structure sets the grouping and order when the learner provides one.
_Avoid_: unit, module, block

**Section**:
The place of exactly one concept in a Book. Section order inside a Chapter is reading order. A Section is an organizing slot, not a lecture.
_Avoid_: lesson, file, page

**Book order**:
The reading order of Sections, chapter by chapter. It is independent of the order in which study-plus teaches.
_Avoid_: graph order

**Learning order**:
The order of the concept table, where every Concept follows its prerequisites. It supports a recommendation. It never restricts what the learner may select.
_Avoid_: book order, syllabus order, required path

**Concept**:
A named idea with a one-line definition and prerequisite links. It maps to exactly one Section, and learner state attaches to it.
_Avoid_: topic, subject, card, item

**Concept cycle**:
The recall, teaching, assessment, teach-back, and recording for one Concept. One conversation can contain more than one Concept cycle.
_Avoid_: session (when referring to one Concept's teaching and assessment)

**Concept graph**:
The set of concepts for one Course, their prerequisite links, and their Chapter and Section placement. It is also called the chapter graph when it carries that placement.
_Avoid_: syllabus, curriculum, outline

**Calibration** (开课校准):
The one-time question round for a new Course. It asks for the learning goal, the learner's prior exposure, and the concepts the learner already knows well enough to skip. The opening question may already answer the first two. It runs after graph approval and before any tracker file is written. It is not evidence and changes no learner state.
_Avoid_: onboarding, interview, survey

**Opening question** (开课提问):
The single question round before either learning skill loads, for a learning request with no explicit command. It asks for the goal, the prior exposure, and the path as single choices, in that order. Option labels follow the learner's language, and free input stays available. The prior-exposure options run from least to most exposure, and the highest one that applies is the answer. A tracked Course carries its answers into calibration and does not ask them again.
_Avoid_: calibration, onboarding, interview

**Teaching level** (教学深度):
A self-reported pitch for one Course, with three values: `beginner`, `standard`, and `advanced`. It sets both step size and explanation detail. It says nothing about mastery, never changes a state, and never counts as evidence.
_Avoid_: learner level, proficiency, difficulty

**Teaching brief**:
The three `graph.md` lines passed verbatim to `study`: `Goal`, `Background`, and `Teaching level`. It is context for writing a lecture, not a record of what the learner knows.
_Avoid_: learner profile, learner model, settings

**Book brief**:
The shared writing context for one Book, held as a section of `graph.md`: one term per concept, one symbol per quantity, each Chapter's outcome, and the rows of its neighbours. The parent passes it verbatim to every Chapter writer, so parallel Chapters use one vocabulary. It is not evidence and not learner state.
_Avoid_: style guide, prompt, glossary

**Source note** (调研笔记):
The research output for one Course, saved as `study/<course>/sources.md`. It lists sourced points per Chapter and names where each load-bearing claim comes from. It is working material, is never evidence, and never appears in the Book.
_Avoid_: research file, bibliography, reading list

**Learner model**:
A durable record of what one learner has demonstrated, one state per concept, used to decide what to teach next.
_Avoid_: learner profile, memory, progress tracker

**Tracker**:
The working record for one Course: its concept graph, concept states, and Concept cycle log. study-plus owns it.
_Avoid_: database, progress file

**Evidence**:
A produced answer or a graded teach-back. Evidence is the only thing that changes what the learner model says the learner knows.
_Avoid_: signal, observation, impression

**Signal**:
Something the tutor infers from the conversation, such as confusion or a wrong mental model. A signal may trigger a check and never changes state on its own.
_Avoid_: evidence, assessment, score

**State**:
The status of one concept in the learner model, dated when evidence exists. The states are `new`, `in_process`, `shaky`, `fluent`, and `skipped`.
_Avoid_: score, level

**Correct**:
An answer whose conclusion holds and whose stated steps are each valid. The route may differ from the one the tutor expected.
_Avoid_: right, matching, expected

**Question slot**:
One planned unseen question in a `study-plus` assessment. Hints, re-asks, and similar questions belong to the same slot and do not increase the configured count.
_Avoid_: question attempt

**Miss**:
An answer whose idea is wrong. Only a miss counts against the record.
_Avoid_: mistake, error, slip

**Gap**:
Something missing from an answer that is otherwise right. The tutor names it and corrects it, and it never counts as a miss.

**Defer**:
The learner declines to answer a question, usually for time. It is neither evidence nor a miss, and the concept stays `in_process`.
_Avoid_: skip (that word belongs to a concept the learner dropped)

**Fluent**:
At least two-thirds of the configured unseen-question slots answered correctly, plus a graded teach-back, inside one session. With zero slots, a passed teach-back is sufficient. Says nothing about retention.
_Avoid_: mastered, verified, known, understood

**Shaky**:
A concept that has evidence of failure, or one that was fluent and then corrected.

**Skipped**:
A concept the learner dropped at graph approval, or later on their own word. No evidence, no date, never `fluent`. A lecture that depends on it opens with a recap.
_Avoid_: known, assumed, mastered, done

**in_process**:
A concept that was taught and received no verdict. It satisfies no prerequisite and is not evidence.
_Avoid_: in progress, in-progress, taught, unfinished

**Recommended concept**:
A Concept whose prerequisites are all `fluent` or `skipped` and which is itself neither `fluent` nor `skipped`. It is a suggestion, not a limit on what the learner may choose.
_Avoid_: ready, next topic, backlog

**Veto**:
The learner overriding the chosen concept. A run of vetoes is a signal that the learning order is wrong.

**Practice block**:
A short set of exercises, each with a reasoned answer, at the end of a lecture. It is ungraded, is never reused as a graded question, and never counts as evidence.
_Avoid_: exercise set, homework, quiz

**Proofread** (逐篇校对):
A review pass over one written file. It fixes typos, punctuation, term spelling, and format in place, answers the revision checklist, and reports judgment calls such as incomplete coverage, a prerequisite conflict, or a missing example. It changes no learner state.
_Avoid_: spell check, edit pass, QA

**Writing check**:
A read-only pass over one lecture or one Chapter batch. It answers the revision checklist and reports each failed line with its file and line. It writes nothing, fixes nothing, and changes no learner state.
_Avoid_: review, audit, quality gate

**Consistency review** (跨章审校):
A read-only pass over the whole Book after per-file proofreading. It looks for prerequisite-order contradictions, repeated examples, term drift, and claims that conflict across Chapters. It reports defects and writes nothing.
_Avoid_: global check, final review, cross-check

**Archive**:
The folder `lectures/archive/` inside a Course. It holds the lecture file of a Concept that a graph change removed. The HTML Book never includes it.
_Avoid_: trash, backup

**Lecture**:
The teaching explanation for one Concept, prepared before a Concept cycle or delivered during one. It is not a Book, a Chapter, a Section, or a file. A saved Markdown copy records the explanation. It carries the teaching date once the Concept is taught, and no date while the material is only prepared.
_Avoid_: draft (as a file kind), lesson, chapter, section, content dump

**Lecture body**:
The teaching part of a lecture: the numbered steps and the closing summary. The four-part opener and the locating figure sit before it. The key-terms table and the practice block sit after it.
_Avoid_: body text, main content

**Lecture library** (讲义库):
The read-only list of saved lecture copies for one Course. It exists to find teaching material. It is not a Book, not a Tracker, and not evidence that a Concept was taught.
_Avoid_: notes panel, docs browser, file manager

**Paragraph type**:
One of six jobs a teaching paragraph does: name a failure the idea prevents, give the order of a mechanism, apply an abstract form to one instance, kill a wrong answer, state where a claim stops, or hand off to the next step. A paragraph that fits no type states a fact and stops, so it owes its neighbours a reason, an instance, or a limit. It is a writing aid, not a section of a lecture, and a section need not contain all six.
_Avoid_: paragraph template, section type, writing mode

**Depth**:
The seventh section of the revision checklist. It gives each teaching paragraph one type and reports a paragraph that states a fact where the concept needed an argument. It judges one concept lecture or one Chapter batch, and it skips a task answer. It is not a grade and changes no learner state.
_Avoid_: quality score, readability score, rubric

**Figure**:
One SVG image that shows one idea, used in a lesson or lecture.
_Avoid_: chart, picture

**Figure request** (图单):
A list a lecture writer emits for one Chapter. Each entry names the figure file, what the figure shows, and the data points it plots. The figure agent renders every entry to `diagrams/` and reports the paths. It is a work order, not lecture text.
_Avoid_: figure list, image spec, chart plan

**Symbol definition** (符号定义):
The line directly above a display formula that gives each symbol the formula introduces a noun and a role. A symbol gets one definition, at the place the reader first meets it, and later formulas reuse it.
_Avoid_: notation, legend

**Symbol table** (符号表):
A table at the head of a lecture that lists only the symbols several formulas share. It is a lookup aid, not a definition.
_Avoid_: glossary, notation table

**Study Sessions** (学习会话):
The global panel that lists every conversation where Nerd Mode was switched on at least once, split into In-depth, Quick, and Past. It is a session index, not a Course record, and it shows no learner progress.
_Avoid_: Course Status, study list, history panel, study tab

**Release**:
The commit that sets the package version, adds its changelog section, and updates both skill descriptions. It is not a publish. A release can sit unpublished.
_Avoid_: version bump, cut

**Publish**:
The upload of one version to the npm registry. A published version cannot be replaced.
_Avoid_: release, deploy, ship

**Tag** (`v<version>`):
The git ref that starts a publish. Only an administrator creates one, and it must point at a commit on `main`.
_Avoid_: release tag, label
