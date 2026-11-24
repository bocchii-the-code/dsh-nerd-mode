# 01 Move the lecture contract and the writing roles into `study`

Status: resolved
Type: task
Blocked by: none

## Scope

- New `skills/study/references/lecture.md`, moved from `skills/study/references/draft.md`. Retitle it Lecture. Keep the contract content. The frontmatter change lands in 05.
- New `skills/study/references/dispatch-header.md`, holding the header block that `skills/study-plus/SKILL.md` carries under "### The header block", verbatim.
- New `skills/study/references/agents/lecture.md`, from `skills/study-plus/references/agents/draft.md`. It names the sibling contract as `${CLAUDE_SKILL_DIR}/../lecture.md` and the writing standard as `${CLAUDE_SKILL_DIR}/../../SKILL.md`.
- Move `figure.md` and `proofread.md` to `skills/study/references/agents/`. Fix every skill path they use, so each path stays inside `skills/study/`.
- Delete `skills/study/references/draft.md` and the three moved role files from `skills/study-plus/references/agents/`.
- `skills/study/SKILL.md`: the ownership paragraph names the contract, the header, and the lecture, figure, and proofread roles. Keep the sentence that `study` never loads `study-plus`.

## Acceptance

- No file under `skills/study/references/` names `study-plus` or climbs out of the skill folder. Check: `grep -rn "study-plus" skills/study/references` and `grep -rn "\.\./study/" skills/study` both return nothing.
- The header block exists once in the repository.
- `lecture.md` is the only contract, and `draft.md` is gone.
- `skills/study-plus/references/agents/` holds only `research.md`, `graph.md`, and `consistency.md`.

## Pointers

- Spec: `.scratch/lecture-ownership/spec.md`, Ownership and Child access.
- Decision: `docs/adr/0028-study-owns-lecture-preparation.md`.
- Current header: `skills/study-plus/SKILL.md`, section 9.

## Answer

Moved `draft.md` to `references/lecture.md`, added `references/dispatch-header.md`, and moved the lecture, figure, and proofread role files to `references/agents/` under `study`. The proofread role reads `../lecture.md`, and the lecture role reads `../lecture.md` plus `../../SKILL.md`. `study/SKILL.md` names the contract, the header, and the three roles. Ticket 02 removed the duplicate header. Checked: no `study-plus` mention and no `../study/` path under `skills/study/references`.

Review follow-up: the contract and the header also live under eferences/agents/, so one folder holds every preparation file. The role files resolve them from the skill root.

Second review follow-up: the lecture role and the contract are one file, eferences/agents/lecture.md. The proofread role reads the same file, and lecture-contract.md is gone.
