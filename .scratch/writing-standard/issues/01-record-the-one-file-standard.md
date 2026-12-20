# 01 Record the one-file writing standard

Status: resolved

## Scope

- New `docs/adr/0029-one-writing-standard-in-one-file.md`.
- Status line: accepted, dated the day the change lands. It amends ADR 0028 and supersedes nothing.

## Acceptance

- The record states the problem, the decision, the alternatives, and the consequences, in the shape of the neighbouring records.
- It amends one thing in ADR 0028: the parent pastes the role file verbatim. It names what stands: the Book brief, the removal of the `status` field, and the one-way dependency from `study-plus` to `study`.
- The alternatives name at least three rejected shapes: keeping four role files, pasting a role section from `SKILL.md`, and merging the standard into `study-plus` instead.
- The consequences name the growth of `SKILL.md` to about 25 KB and the loss of the pasted header as a rail.
- No existing ADR file is edited. A record is a record.

## Pointers

- Spec: `.scratch/writing-standard/spec.md`, Implementation Decisions and Further Notes.
- Precedent: `docs/adr/0028-study-owns-lecture-preparation.md`, which amends 0027 in the same way.

## Answer

The record is `docs/adr/0029-one-writing-standard-in-one-file.md`. It amends the dispatch paragraph of 0028 and names the three points of 0028 that stand. It rejects four alternatives and states the 28.4 KB cost.

Commit e5f57a9.
