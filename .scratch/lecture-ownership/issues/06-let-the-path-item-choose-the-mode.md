# 06 Let the path item choose the mode

Status: resolved
Type: task
Blocked by: 02

## Scope

- `assets/section.md`: the path item's first choice, "one complete answer in this conversation with no Course record", loads `study` alone. Say that it writes in chat, saves a file only when the learner names a path, dispatches one lecture agent when the host has a subagent tool, and dispatches no figure or proofread agent. Every Course choice loads `study-plus`.
- `skills/study/SKILL.md`: a section states the quick path rules, names the one role file `references/agents/lecture.md`, and says the guide draws its own figures in this mode.
- `skills/study-plus/SKILL.md`: the opening question routes a Course choice here. An explicit `/study-plus` keeps its current route.
- `test/prompt-consistency.test.mjs`: one anchor for the mode rule in `assets/section.md`, in the shape of the existing opening-question cases.

## Acceptance

- The path item alone decides the mode, and no second question is added.
- The quick path names exactly one role file.
- The tracked path still prepares every Chapter.
- `npm test` passes.

## Pointers

- Spec: `.scratch/lecture-ownership/spec.md`, Quick path.
- Opening question: `assets/section.md`, the routing-order paragraph.

## Answer

The path item chooses the mode in `assets/section.md`: the no-Course answer loads `study` alone, writes in chat, saves only at a named path, and dispatches one lecture agent. `study/SKILL.md` gains `## The quick path` with one role file and no figure or proofread agent. Prompt tests pin both anchors.

The review named the no-destination case: the dispatch names no path and returns the finished text, and the parent prints it in chat.
