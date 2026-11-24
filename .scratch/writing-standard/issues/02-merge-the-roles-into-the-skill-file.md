# 02 Merge the roles into the skill file

Status: resolved
Blocked by: 01

## Scope

- `skills/study/SKILL.md`: receive the bodies of `references/agents/lecture.md`, `figure.md`, `proofread.md`, and `dispatch-header.md` as four top-level sections, in this order, after `## Write lectures`: `## The preparation header`, `## The lecture role`, `## The figure role`, `## The proofread role`.
- Demote every heading inside a moved role body by one level, so `## Frontmatter` becomes `### Frontmatter`. The role bodies keep their wording. This issue moves text and changes no rule.
- Replace every self-reference in the moved text. `${CLAUDE_SKILL_DIR}/SKILL.md` becomes "the standard above". `${CLAUDE_SKILL_DIR}/references/agents/lecture.md` becomes "the lecture role in this file". The proofread body stops pointing at a sibling file.
- Delete `skills/study/references/agents/` and its four files.
- `skills/study/SKILL.md`: the quick path and `## Write lectures` stop naming deleted paths and name the sections instead.
- `skills/study-plus/SKILL.md`: steps 2, 5, 6, and 7, the six-role table, the paragraph that says "the role file verbatim", and the header line all point at a section of `study`'s `SKILL.md`. The dispatch prompt carries the role name, the inputs, and the path to `SKILL.md`, and its first line tells the child to read that file and follow the named section and the preparation header.
- `test/prompt-consistency.test.mjs`: the two layout cases in this commit.
  - `the writing roles and the header live in the study skill` asserts `SKILL.md` holds the four sections, asserts no file exists under `skills/study/references/agents/`, and asserts `skills/study/references/checklist.md` exists. The checklist file lands in issue 04, so this case asserts its path only after 04. Assert the deleted folder and the four sections here, and leave the checklist assertion to 04.
  - `the header and the contract have one copy` asserts one file holds `**Preparation role.**`, one file holds the lecture frontmatter shape, and no file under `skills/study/` is named `lecture.md` or `dispatch-header.md`. Drop the case that reads `references/agents/${name}.md`.

## Acceptance

- `skills/study/references/agents/` does not exist.
- `SKILL.md` holds the four sections, and each moved body sits under its section at one level deeper.
- No sentence in either skill names a deleted path. `git grep -n "references/agents" -- . ":!.scratch" ":!docs/adr"` returns nothing.
- The header keeps its blockquote and its report block unchanged.
- `npm run check` passes.

## Pointers

- Spec: `.scratch/writing-standard/spec.md`, Implementation Decisions, bullets 1 to 4 and 12 to 14.
- Current consumers: `skills/study/SKILL.md` lines 14, 16, 88; `skills/study-plus/SKILL.md` lines 87, 90, 91, 267, 278, 284; `test/prompt-consistency.test.mjs` lines 307 to 320 and 338 to 339.
- ADR: `docs/adr/0029-one-writing-standard-in-one-file.md`, written in issue 01.

## Answer

The four role files are gone. `SKILL.md` holds `## The preparation header`, `## The lecture role`, `## The figure role`, and `## The proofread role`, with every inner heading one level deeper. Both skill files point at sections. The two layout cases assert the new shape: one file holds the header, no file is named `lecture.md` or `dispatch-header.md`, and the role folder is absent. `git grep` finds no stale path outside `.scratch` and `docs/adr`.

Commit 3f1c269.
