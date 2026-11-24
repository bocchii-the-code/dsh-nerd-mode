# 03 State the six dimensions in the standard

Status: resolved
Blocked by: 02

## Scope

- `skills/study/SKILL.md`: one new section, `## Write for the reader`, directly after `## Teach accurately`. Six subsections in this order: `### Motivation`, `### Disclosure`, `### Structure`, `### Precision`, `### Counterfactual`, `### Prose`.
- Each subsection holds its rules as sentences. Where `## Teach accurately` already states a rule, amend that sentence in place and do not repeat it in the new section. The amended sentences are: headings name the claim or the question, parallel list items carry a bold lead-in, and a table compares three or more items.
- The four new rules get one sentence each:
  - Name the wrong answer the reader is likely to hold, and give the case that separates it from the right one.
  - When a later case generalizes an earlier one, say what changes and keep the rest identical.
  - Put known information first and the new point last.
  - Never open a sentence with a symbol.
- `skills/study/SKILL.md`: the paragraph rule changes to "Keep a teaching paragraph to four sentences and sixty prose words or fewer." The one-sentence exception and the inline-math word count stay as they are.
- `test/prompt-consistency.test.mjs`: the paragraph anchor in `FORMAT_RULES` takes the new sentence. The example-lecture case relaxes to `sentences <= 4` and `words <= 60`.
- `test/prompt-consistency.test.mjs`: six anchors join `FORMAT_RULES`, one per new dimension rule above. Each anchor matches the sentence verbatim.
- No change to `docs/examples/lecture-12-next-token-rewrite.md`. Its paragraphs sit within the old limit, so the relaxed case passes unchanged.

## Acceptance

- `## Write for the reader` holds six subsections in the stated order, and no rule sentence in it repeats a sentence from `## Teach accurately`.
- The four new rules appear once each, as sentences, and each has a test anchor.
- The paragraph rule reads four sentences and sixty prose words, and the example case asserts the same numbers.
- `docs/examples/lecture-12-next-token-rewrite.md` is byte-identical to its state before this commit.
- `npm run check` passes.

## Pointers

- Spec: `.scratch/writing-standard/spec.md`, Implementation Decisions bullets 3, 5, 6 and 7, and Testing Decisions.
- Source: `docs/research/2026-11-24-technical-writing-guide.md`, sections 1 to 6.
- Current rule text: `skills/study/SKILL.md` lines 18 to 38.
- Anchors: `test/prompt-consistency.test.mjs` lines 153 to 193 and 285 to 286.

## Answer

`## Write for the reader` holds six subsections in the stated order. Seven existing sentences were amended instead of repeated: the smallest case, the table of three or more, bounds as comparisons, the action in the verb, announcements in the delete list, headings named for the claim, and one letter per quantity. Six anchors join `FORMAT_RULES`. The paragraph rule is four sentences and sixty words, and the example case asserts the same numbers without touching the example.

One conflict was resolved in favor of the existing rule. The guide puts the where-line below a display formula, and the standard puts the definition line above it. The standard keeps its placement, so the Structure subsection carries one rule instead of two.

Resolved after review: the definition line now sits directly below the display formula, as the guide states. `SKILL.md` and `checklist.md` changed, and the reference lecture did not, because its symbol table defines every symbol before the first formula. The rule gains a `FORMAT_RULES` anchor so it cannot revert silently.

Commit 4ac5a91, corrected by b97fd30.
