# 05 Run a writing check after the guide writes alone

Status: resolved
Blocked by: 04

## Scope

- `skills/study/SKILL.md`: new section `## The writing check`, after `## Files and figures`. It states three things. The pass reads `references/checklist.md` against one lecture or one Chapter batch. It writes nothing and changes no learner state. It reports each failed line as `path:line - defect`, the way the proofread role reports a judgment call.
- `skills/study/SKILL.md`: the quick path paragraph keeps its sentence "Dispatch no figure agent and no proofread agent." Add one sentence directly after it: "Dispatch one writing check when the host has a subagent tool, and print its report before the lecture." Nothing asks the learner first.
- `GLOSSARY.md`: new term **Writing check**, in the shape of its neighbours, with one definition and one _Avoid_ line. The **Proofread** entry gains one clause: it answers the revision checklist.
- `test/prompt-consistency.test.mjs`: one assertion that the quick-path paragraph names the writing check. The existing assertion on the figure and proofread sentence stays and must keep matching.

## Acceptance

- The new section states what the pass reads, that it writes nothing, and how it reports.
- The quick path dispatches the pass without asking, and adds no second pass.
- The glossary term defines a read-only review pass and names no file path, because a glossary entry is language, not a file map.
- The existing assertion `/Dispatch no figure agent and no proofread agent/` still matches the quick-path paragraph.
- `npm run check` passes.

## Pointers

- Spec: `.scratch/writing-standard/spec.md`, Implementation Decisions bullets 11 to 13 and 15.
- Current quick-path paragraph: `skills/study/SKILL.md` line 16.
- Glossary shape: `GLOSSARY.md`, the Proofread and Consistency review entries.

## Answer

`## The writing check` defines a read-only pass over one lecture or one Chapter batch. The quick path dispatches one when the host has a subagent tool and prints the report before the lecture. The sentence about the figure and proofread agents stays, so its assertion still matches. `GLOSSARY.md` gains **Writing check**, and the Proofread entry names the checklist.

Commit 7d331bd.
