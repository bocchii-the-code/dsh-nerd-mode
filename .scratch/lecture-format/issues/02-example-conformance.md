# 02 Bring the reference lecture to the grammar

Status: resolved
Blocked by: 01

## Scope

- `docs/examples/lecture-12-next-token-rewrite.md`: the full grammar.
- `docs/examples/diagrams/next-token-map.svg`: the locating figure.
- `test/prompt-consistency.test.mjs`: the example-conformance case.

## Acceptance

- The example passes every check the spec's Testing Decisions names: no footnote syntax, exactly one blockquote, no raw HTML tag, every image path resolves relative to the file, every table at five columns or fewer, no paragraph over three sentences, no line that is a single bold span.
- Every number, formula, and symbol definition stays as it is. Only apparatus and paragraph breaks change.
- The figure carries `Fig. 1` in the alt text, and the test resolves its path.

## Pointers

- Spec: `.scratch/lecture-format/spec.md`, Solution, Implementation Decisions, Testing Decisions.
- Executed demonstration of the shape: `.scratch/textbook-format/prototype-5.md`.
- Measured renderer limits: `.scratch/textbook-format/notes.md`, last three sections.

## Answer

The reference lecture now carries the four-part opener, the locating figure, nine numbered steps, five numbered tables, a summary list with the single blockquote, a key-terms table, and an ungraded practice block. Every footnote moved to an italic line under the block it qualifies. Every paragraph is three sentences and forty words or fewer. Every step heading names the claim it settles, every table opens with one sentence that states what it shows, and the three phrases the first pass reworded are back in their original words.

The guard is the example lecture follows the format case: no footnote, one blockquote run, no raw HTML, every image path resolves, every table at five columns or fewer, every prose paragraph within both limits, no bold-only line. The review found that this case checks 7 of the rules, not all 20: the comment now says so, and the case keeps its list.

The figure is docs/examples/diagrams/next-token-map.svg, and skills/diagram/scripts/check-svg.mjs reports no findings.

Commit a71ba36, corrected by 4f9e3a4 and the review repair.
