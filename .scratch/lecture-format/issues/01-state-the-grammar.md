# 01 State the lecture format grammar in the study skill

Status: resolved

## Scope

- `skills/study/SKILL.md`: the paragraph limit joins the writing standard, and the structural devices join the answer-format section.
- `test/prompt-consistency.test.mjs`: one rule-presence case in the shape of the existing `LECTURE_RULES` case.

## Acceptance

- Every rule sentence from the spec's Implementation Decisions appears in `skills/study/SKILL.md`.
- The new test case fails when any one rule sentence is deleted.
- No new file, no new skill, no version bump.

## Pointers

- Spec: `.scratch/lecture-format/spec.md`, Implementation Decisions and Testing Decisions.
- Withdrawn rule text kept for this moment: `.scratch/textbook-format/rules-draft.md`.

## Answer

The paragraph limit is in ## Teach accurately. The structural devices are in ## Format the answer, in lecture order. The opener's prerequisite line gives the concept number and never restates the concept. A skipped prerequisite keeps its one-line recap, so the old recap conflict resolves in favour of name-but-never-restate for the opener only.

The guard is FORMAT_RULES in test/prompt-consistency.test.mjs: one anchor per rule sentence, in the shape of the existing RULES table. A deleted rule sentence fails the test. The review found six rule clauses and three resolution sentences without an anchor, and all nine now have one.

Commit f22ca52, corrected by 4f9e3a4 and the review repair.
