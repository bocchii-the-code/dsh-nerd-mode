# 02 Point `study-plus` at the `study` copies

Status: resolved
Type: task
Blocked by: 01

## Scope

- `skills/study-plus/SKILL.md` opening: `study` owns the teaching standard, the lecture contract, the dispatch header, and the lecture, figure, and proofread roles. This skill reads them from the loaded `study` skill, never from a copy in its own folder.
- Section 3: `study-draft` becomes `study-lecture`. Each dispatch names the role file under `study`'s `references/agents/`. Destinations and the report shape do not change.
- Section 9: keep three rows (research, graph, consistency) and replace the other three rows with one sentence that names the `study` role files. Replace "### The header block" and its quoted block with a pointer to `study`'s `references/dispatch-header.md`. Rewrite the base-directory rule for the read path.
- Keep the fallbacks and the cost guards unchanged.

## Acceptance

- `skills/study-plus` holds no copy of the header and no lecture, figure, or proofread role file.
- Every dispatch instruction names a file under `skills/study/references/`.
- No sentence tells a child to read across skill folders.
- `grep -rn "study-draft" skills assets` returns nothing.

## Pointers

- Spec: `.scratch/lecture-ownership/spec.md`, Dispatch and Naming.
- Ticket 01 for the new paths.

## Answer

`study-plus/SKILL.md` names `study` as the owner of the header, the contract, and the three writing roles. Section 3 dispatches `study-lecture` from `study`'s role file. Section 9 keeps three local roles and points at `study`'s header. The quoted header block is gone. `grep -rn study-draft skills assets` returns nothing.
