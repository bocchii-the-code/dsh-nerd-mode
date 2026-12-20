# 04 Write the revision checklist

Status: resolved
Blocked by: 03

## Scope

- New `skills/study/references/checklist.md`. Six `##` sections, in the order the standard uses: motivation, disclosure, structure, precision, counterfactual, prose. Each line is `- [ ]` and asks a yes-or-no question a reader of a draft can answer. The file repeats no rule text and names no file.
- Each section carries at least three lines. The lines follow the brief's one-page checklist, with the paragraph limit at four sentences and sixty words, and with the one-screen limit left out.
- `skills/study/SKILL.md`: `## The proofread role` gains the checklist. The proofreader answers it, reports every failed line under `Judge` with file and line, and fixes a failed line only when the fix is mechanical. Its existing authority is unchanged: form in place, content by report.
- `skills/study/SKILL.md`: `## The lecture role` names the checklist as the pass to run before the lecture reports.
- `test/prompt-consistency.test.mjs`: one new case walks `checklist.md` and asserts six `##` headings in the fixed order and at least three `- [ ]` lines under each.
- `test/prompt-consistency.test.mjs`: the layout case from issue 02 gains the assertion that `skills/study/references/checklist.md` exists.

## Acceptance

- `checklist.md` sits in `skills/study/references/` as the only file there.
- No checklist line restates a rule sentence from `SKILL.md`. A line asks a question. The standard states the rule.
- The proofread section names the checklist and keeps its ban on rewriting for style.
- The new test case fails when a section heading is renamed, removed, or reordered, and when a section drops below three lines.
- `npm run check` passes.

## Pointers

- Spec: `.scratch/writing-standard/spec.md`, Implementation Decisions bullets 8 to 10.
- Source checklist: `docs/research/2026-11-24-technical-writing-guide.md`, the one-page checklist.
- Authority to preserve: `GLOSSARY.md`, the Proofread entry.

## Answer

`skills/study/references/checklist.md` is the only file under `references/`. It holds six sections in the standard order, four or five questions each, and no rule text. The proofread role answers it and reports a failed line under `Judge`, fixing only a mechanical defect. The lecture role answers it before it reports. One new case asserts six headings in order and at least three questions under each, and it fails when a heading is renamed or reordered.

Commit 3f6fb3b.
