# Lecture format grammar

Status: ready-for-agent

## Problem Statement

A learner moving from one lecture to the next cannot predict the shape of what they get. One lecture arrives as five numbered sections with two tables and a figure; the next arrives as nine unbroken paragraphs with no heading at all. The differences are not driven by the concept. They are driven by whichever writing habit the guide reached for that turn.

Three concrete failures follow.

The reference example lecture itself broke the standard it demonstrates. It opened with a question instead of a line stating what the reader can do, and it carried a footnote. Footnotes render in the chat view but not in the generated Book page: the page prints the marker and the definition line as source text, so a rereading learner sees `[^1]` and a trailing sentence where a note should be.

Nothing in a lecture tells the reader where to stop and review. A section ends, the next heading begins, and the only summary is at the very end, if there is one.

Four rendering limits remain undiscovered until a lecture is already written. Raw HTML, callout syntax, and Mermaid diagrams appear as source text in the chat view. A link to another lecture file becomes a clickable file chip in chat and a dead link in the Book page. Tables of four or more columns scroll horizontally.

## Solution

One format grammar, stated once in the `study` skill document, demonstrated by the reference example lecture, and held in place by the existing prompt-consistency test.

Every lecture and every lecture draft carries the same apparatus in the same order: a four-part opener, a locating figure, numbered sections named after their claim, numbered figures and tables referenced by number, a closing summary with one takeaway line, a key-terms table, and a practice block set off by a horizontal rule. Provenance and caveats sit in one italic line directly under the block they qualify, never in a footnote. Paragraphs hold three sentences or fewer.

The grammar uses only Markdown the reader's app renders on both surfaces. It adds no syntax, and it removes three devices that break.

## User Stories

1. As a learner opening a lecture, I want the first line to state what I will be able to do, so that I can decide whether to read it now.
2. As a learner, I want to know why the concept exists before the detail arrives, so that the detail has somewhere to sit.
3. As a learner, I want the order of the sections stated up front, so that I can jump to the part I need.
4. As a learner who lacks the prerequisite, I want one line naming it, so that I know what to read first without leaving the page.
5. As a learner scanning a long lecture, I want numbered headings named after their claim, so that the headings alone tell the story.
6. As a learner, I want a figure that places this concept among its neighbours, so that I know what it depends on and what depends on it.
7. As a learner comparing values, I want numeric columns right-aligned, so that I can compare digits down a column.
8. As a learner, I want each table introduced by one sentence saying what is compared, so that I know why I am looking at it.
9. As a learner reading prose that refers to a figure, I want it named by number, so that I can find it after scrolling.
10. As a learner finishing a lecture, I want a short summary of its claims, so that I can review without rereading.
11. As a learner meeting an unfamiliar term, I want a key-terms list at the end, so that I can look it up in one place.
12. As a learner opening the practice block, I want it separated from the explanation, so that I know the reading is over.
13. As a learner, I want each practice item labelled by the skill it trains, so that I can pick the kind I need.
14. As a learner who wants the source of a claim, I want one provenance line under it, so that the body stays linear.
15. As a learner rereading in the Book, I want provenance lines to stay readable text, so that the page is not corrupted by markup it cannot render.
16. As a learner on a narrow window, I want tables that do not need horizontal scrolling, so that I can read one row at a time.
17. As a learner following a derivation, I want one action per step, so that I do not have to hold two moves at once.
18. As a learner, I want the unit and the log base at the first computed number, so that I do not have to infer them two sections later.
19. As a learner, I want a symbol to keep one name and one form, so that I do not read p(cat) as a different quantity from p(cat | C).
20. As a learner with a cognitive disability, I want short paragraphs and one point per sentence, so that I can decode the text without losing the thread.
21. As the guide writing a lecture, I want the format rules in one place, so that I do not invent a shape on each turn.
22. As the guide, I want to know which Markdown the reader's app cannot render, so that I never ship text that appears as source.
23. As the draft subagent, I want the same grammar as a taught lecture, so that drafts and lectures read alike.
24. As the proofreader, I want a definite list of mechanical format defects, so that I can fix them without rewriting sentences.
25. As a maintainer, I want a test that fails when a rule disappears or the example drifts, so that the contract survives later edits.
26. As a maintainer, I want the rules phrased as checkable statements, so that I can extend the test without rereading the skill.

## Implementation Decisions

- The rules live in the `study` skill document, in two places. Sentence- and paragraph-level limits join the writing standard. Structural devices join the answer-format section. No new skill file is created.
- A lecture with four or more moves numbers its headings, one per move, each named after the claim it settles. The saved copy starts at H1, so its steps are H2. A renderer that nests the file under a Section shifts every level together.
- The order fixes the apparatus only. The number and content of the teaching sections follow the concept, so the rule against a fixed section template still holds.
- The opener has four parts in order: what the reader can do, why the concept exists, the order of the sections, and one line naming the prerequisite. The prerequisite line gives the concept number and never restates the concept. A skipped prerequisite still opens with its one-line recap, which ADR 0025 makes unconditional. The locating figure follows the opener. The three-part chapter opener that exists today keeps its definition for multi-chapter answers.
- Exhibits are numbered as Figure N and Table N, and prose refers to them by number rather than by position.
- The lecture body carries exactly one blockquote. It sits at the end of the summary and states the lecture's claim. The per-section takeaway is removed; the summary list carries the review function instead.
- A source, a qualification, or a rounding caveat is one italic line directly under the block it qualifies. Footnotes are banned outright, on the measured ground in Further Notes.
- The practice block is separated by a horizontal rule and an H2. Each item is an H3 whose title begins with Recall, Apply, or Derive. The block is ungraded and no answer in it is required, so its presence does not impose practice.
- A derivation step opens with a bold run-in. A whole bold line is never a heading.
- Tables stay at five columns or fewer. Numeric columns are right-aligned, every table opens with one sentence that states what it shows, and no cell holds display math or a line break. Five is the hard limit, not a target: the measured note below says a table of four or more columns scrolls sideways on the book page, so the skill advises fewer.
- Four devices are banned because they render as source or fail silently: raw HTML, callout syntax, Mermaid, and links to another lecture file. Footnotes join them.
- A paragraph holds three sentences or fewer and forty prose words or fewer. Inline mathematics counts as one word, so a worked calculation does not consume the budget.
- The vocabulary follows the domain glossary, which now defines Lecture body as the numbered steps and closing summary, after the locating figure and before the key-terms table. The rules apply to every Lecture and every Lecture draft. A Section remains an organizing slot, not a file.
- No change is made to the tracker files, the concept graph, the Book page, or any panel.
- The form is encoded by a prototype, and the opener is the decision-rich part of it:

```text
<one line: what the reader can do after this lecture>

<one short paragraph: why this concept exists>

<one line: the parts that carry it>

- <section 1 purpose>
- <section 2 purpose>
- <section 3 purpose>

<one line: the prerequisite, named by concept number>

![Figure 1. <where this concept sits>](diagrams/<name>.svg)
```

- The reference example lecture is updated to the grammar, so it stays the executable demonstration rather than a counter-example.

## Testing Decisions

A good test checks text a reader can observe: which constructs appear, how many, and whether referenced files exist. It does not snapshot a whole lecture, because prose changes constantly and a snapshot would fail for the wrong reason.

The seam is the existing prompt-consistency test. No new test file is added. Two kinds of case join it.

Rule presence. The test asserts that each rule sentence still appears in the `study` skill document. Prior art is the lecture-rules table already in that test, which fails when a writing rule is deleted.

Example conformance. The test walks the reference example lecture and asserts: no footnote syntax, exactly one blockquote, no raw HTML tag, every image path resolves relative to the file, every table at five columns or fewer, no paragraph over three sentences, and no line that is a single bold span.

Both cases read files from disk and assert on plain text, the same way the existing cases do. No fixture is added beyond the example lecture.

## Out of Scope

- The six sentence-level rules from the readability research: one clause per sentence, present tense and active voice, a non-numeric alternative beside a number, naming the implicit step, and the two worked-into-format ones. They have separate evidence and are deferred.
- App typography: font size, line width, colour, and spacing belong to the host renderer.
- Any change to the Chapter and Section data model. A lecture reads like a chapter but keeps the Section identity.
- The Book page renderer and its upstream dependency version.
- Automating the rules inside the client panel.
- The version bump and changelog entry, which the release convention groups with a tag.

## Further Notes

Two accepted decisions bound this change. The teach-to-complete decision already holds that a lecture is what the learner rereads and must stand on its own with no length cap, which is why the key-terms table sits after the lecture body without extending it. The Book, Chapter, and Section decision keeps one concept in one Section and rejects making a Chapter a single lecture file, so this grammar adds apparatus to the file and moves no data.

Measured renderer behaviour, taken on the installed Book builder version 0.5.5 and the shipped web bundle. Tables, math, fenced code, blockquotes, images, and horizontal rules render on both surfaces. Footnotes do not: the Book page prints `[^1]` and its definition line as source text. A link to a `.md` file keeps its href in the Book page, where it is dead. A table of four or more columns scrolls sideways, and inside a blockquote it is squeezed instead. Raw HTML appears as source in chat.

One existing rule conflicts with the researched evidence. The writing standard forbids a prerequisite recap at every teaching level, while the pre-training evidence favours naming a concept's parts before the reader meets them. The resolution this grammar adopts: name the parts of the current concept, and never restate an earlier one.

The repository is currently in a transitional state. The reference example lecture already follows the grammar while the skill document does not state it, because the skill edit was reverted pending this spec. This change closes that gap in both directions: the skill gains the rules, and the example is brought to them.

The prototype series that produced this grammar sits beside this spec: four successive versions of the same lecture, each isolating one change, ending with a version whose only difference from its predecessor is whitespace and one list conversion.
