# One writing standard in one file, with a revision checklist

Status: accepted, 2026-11-24. Amends [ADR 0028](0028-study-owns-lecture-preparation.md). Amended by [ADR 0030](0030-paragraph-types-and-the-ninety-word-cap.md), which adds a second file under `references/` and raises the paragraph limit.

Lecture preparation read two documents. The writing standard sat in `study/SKILL.md`, and the role contract sat in a sibling file that the parent pasted into the prompt. Two copies of the same rules lived for the length of a run, and only the copy on disk got edited later. The standard also stopped at mechanics. Nothing asked the writer to name the wrong answer the reader brings, and nothing checked prose after it was written.

Now `skills/study/SKILL.md` holds the writing standard, the six dimensions of a teaching explanation, the preparation header, and the three role contracts. One file remains under `references/`: `checklist.md`, six sections of yes-or-no questions. A dispatch prompt names a role, the inputs, and the path to `SKILL.md`. The child reads the file and follows its section. Proofread answers the checklist and reports the failures. `study` answers it before it reports a lecture, and on the quick path it dispatches one writing check.

ADR 0028 stands on three points: the Book brief, the removal of the `status` field, and the one-way dependency from `study-plus` to `study`. This record amends its dispatch arrangement only.

Alternatives. Keeping four role files was rejected: the pasted copy and the file drift, and a child that skips the shared file writes by the role alone. Pasting the role section out of `SKILL.md` was rejected: the parent must cut the section exactly, and a mis-cut fails silently. Merging the standard into `study-plus` was rejected: `study` teaches alone on the quick path and cannot load it. A separate checklist per role was rejected: two checklists drift, and both readers ask the same questions.

Consequences. `SKILL.md` grows to 28.4 KB, and every `study` request loads it, including the quick path and every tracked session that loads `study`. A child that does not read the file loses the preparation header, including the rail against writing `graph.md` and the report shape. The parent detects this from a report with no `Result:` line. One edit now reaches every reader. The paragraph limit becomes four sentences and sixty prose words, a house heuristic that no source measures.
