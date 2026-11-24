# 05 State the lecture format without a status field

Status: resolved
Type: task
Blocked by: 01

## Scope

- `skills/study/references/lecture.md` Frontmatter: `concept` is required and `date` is optional. No `status`. A present date means taught. A missing date means prepared. New writes omit the status line.
- `skills/study-plus/SKILL.md`: section 3 step 3 drops the `status: draft` check and checks the Concept number and the missing date. Section 5 keeps "date and concept, no status". Section 8 replaces the two frontmatter blocks with one and states the legacy rule.
- `docs/specs/2026-10-28-study-plus-v3.md`, the paragraph that lists the accepted shapes: restate them and name the legacy window.
- `docs/examples/lecture-12-next-token-rewrite.md`: drop `status: draft` and keep `concept`.
- `GLOSSARY.md`: the Lecture entry covers prepared and taught. Remove any surviving status wording.
- `skills/study/SKILL.md`: the draft section becomes the lecture section and states the missing-date rule.

## Acceptance

- One frontmatter shape is documented for both prepared and taught material.
- Every remaining `status: draft` in a skill file sits inside the legacy sentence, and none tells a writer to produce it.
- The worked example parses under the new rule. Build it with `node skills/study-plus/scripts/build-book.mjs` once 04 lands, or by the parser call in the test file before that.
- `npm test` passes.

## Pointers

- Spec: `.scratch/lecture-ownership/spec.md`, Lecture format, Compatibility, Book label.
- Parser behavior: ticket 04.

## Answer

One frontmatter shape covers prepared and taught material: `concept` required, `date` optional. The legacy sentence is the only remaining `status: draft` in the skill files. Spec v3, the contract, and the Section 8 format follow it. The reference example carries no frontmatter, so it needed no edit.
