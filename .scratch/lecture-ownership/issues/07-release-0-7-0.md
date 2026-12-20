# 07 Release 0.7.0

Status: resolved
Type: task
Blocked by: 02, 03, 04, 05, 06

## Scope

- `package.json`: 0.6.1 becomes 0.7.0.
- `skills/study/SKILL.md` and `skills/study-plus/SKILL.md` descriptions: `[v0.7.0]`.
- `CHANGELOG.md`: `## [0.7.0] - 2026-11-24`, one entry with Added, Changed, and Removed. The deprecation note says the legacy `status: draft` marker is accepted through 0.7.x and refused from 0.8.0.
- Commit `docs/adr/0028-study-owns-lecture-preparation.md` with the code.
- `README.md` and `README.zh.md`: change a sentence only when it names the old role or the old field.

## Acceptance

- `npm run check` passes.
- The changelog test finds 0.7.0 first, and the order stays descending.
- Both descriptions carry the package version.
- The deprecation note names the removal release.

## Pointers

- Spec: `.scratch/lecture-ownership/spec.md`, Release.
- Publishing rules: `docs/releasing.md`.

## Answer

0.7.0, both description markers, one changelog entry with a deprecation note that names 0.8.0, and the ADR committed with the code. `npm run check` passes: 208 tests.
