# Lecture preparation moves to the teaching skill

Status: ready-for-agent

## Problem Statement

A learner who chooses tracked study expects one Book. Today the Chapters are written in parallel by agents that draw their rules from the teaching skill but live in the tracked skill. The agents reach across skill folders, so an install that separates the two skills breaks lecture writing, and the tracked skill carries a role file that is only a pointer.

Two further problems show up in the Book. Chapters written in parallel share no canonical vocabulary, so one idea can appear under two names and one symbol can mean two quantities. And a prepared lecture is marked by a frontmatter field that repeats what the teaching date already says.

A learner who wants one answer, not a Course, has no way to express that until a skill is already loaded.

## Solution

The teaching skill owns lecture preparation: the lecture contract, the dispatch header, and the lecture, figure, and proofread roles. The tracked skill loads it, passes one Book brief, and dispatches one lecture agent per Chapter. A child reads a file beside its own skill and never another skill's folder.

The Book brief lives with the graph and holds one term per Concept, one symbol per quantity, each Chapter's outcome, and the neighbouring rows. Every Chapter writer receives it verbatim, so parallel work shares one vocabulary.

A saved lecture carries its Concept number and a teaching date when taught. It carries no date while it is only prepared, and the Book labels it from that absence. The status field disappears.

The opening question already offers a path choice. That choice decides the mode: one complete answer loads the teaching skill alone, and a Course loads the tracked skill. The quick path writes in chat, saves only on request, and dispatches one lecture agent.

## User Stories

1. As a learner, I want the quick-or-tracked choice before either skill loads, so that I do not get a Course when I wanted one answer.
2. As a learner, I want a quick lecture saved only when I ask for a path, so that my workspace does not fill with files I never wanted.
3. As a learner, I want a tracked Course's Chapters prepared in parallel, so that I do not wait for each Chapter in turn.
4. As a learner, I want every Chapter to use one term per idea, so that the Book reads as one work.
5. As a learner, I want one symbol to mean one quantity across the Book, so that I can follow a derivation from Chapter to Chapter.
6. As a learner, I want the Book to show which Chapters are prepared but not yet taught, so that I know what I have covered.
7. As a learner, I want a prepared Chapter to become a taught Chapter in the same file, so that my edits and the teaching date stay together.
8. As a learner with an existing Course, I want the old lecture files to keep building, so that an upgrade does not break my Book.
9. As a learner on a host without a subagent tool, I want the same preparation to run serially, so that the feature does not depend on a tool I lack.
10. As a learner, I want one Chapter's agent to fail without stopping the others, so that a partial batch still teaches.
11. As a lecture agent, I want the writing rules beside my own skill, so that I never need another skill's folder.
12. As a lecture agent, I want the Book brief in my prompt, so that I do not invent a competing term or symbol.
13. As a proofread agent, I want the contract's frontmatter shape, so that I can tell a defect from a deliberate choice.
14. As a figure agent, I want every figure request from the batch, so that no lecture points at a missing image.
15. As a consistency reviewer, I want every lecture path in book order, so that I can catch contradictions across Chapters.
16. As a maintainer, I want one copy of the dispatch header, so that a rule change reaches every role at once.
17. As a maintainer, I want one copy of the lecture contract, so that parallel Chapters cannot follow different rules.
18. As a maintainer, I want the writing roles in the skill that owns the standard, so that the dependency stays one way.
19. As a maintainer, I want the tracked skill to read the header from the teaching skill, so that the reverse dependency never appears.
20. As a maintainer, I want both skill descriptions to carry the package version, so that the catalog shows which copy loaded.
21. As an upgrading user, I want a changelog entry that names the format change and its removal date, so that I know what to expect.
22. As an upgrading user, I want a clear error when I write the removed marker after the compatibility window, so that I can fix the file.

## Implementation Decisions

- **Ownership.** The teaching skill owns the teaching standard, the lecture contract, the shared dispatch header, and the lecture, figure, and proofread roles. The tracked skill owns research, the graph, the consistency review, the Course record, and the Book. The dependency is one way: the tracked skill reads the teaching skill, never the reverse.
- **Dispatch.** The tracked skill loads the teaching skill before preparation. The parent agent writes every dispatch prompt from the header, the role file, and the run's inputs. It dispatches one lecture agent per Chapter, and the host caps nesting at one level, so a child never dispatches.
- **Child access.** A lecture or proofread child reads the contract as a sibling file inside its own skill. It never reads a path in another skill's folder. A host without a subagent tool runs the same steps serially in the parent.
- **Book brief.** The brief is a section of the approved graph file. It holds one canonical term per Concept, one symbol per quantity, each Chapter's outcome, and the rows of each Chapter's neighbours. The parent writes it at graph approval, passes it verbatim in every Chapter dispatch, and rewrites it when the graph changes. An empty symbol table is valid when no lecture exists yet.
- **Lecture format.** One term, Lecture, covers prepared and taught material. A lecture file carries the Concept number and an optional teaching date. A present date means taught. A missing date means prepared and untaught. No status field exists. Any other frontmatter key keeps its current rule.
- **Compatibility.** The parser accepts the legacy prepared marker for one release and treats it as untaught material with no date. It rejects the legacy marker when a teaching date is also present, and rejects any other status value. New writes omit the field. The release after this one refuses the legacy marker.
- **Book label.** The Book decides the label from the missing date. It keeps the current visual label for untaught material and adds no new field to the page data.
- **Quick path.** The opening question's path item chooses the mode. The teaching skill alone writes the lecture in chat and saves a file only when the learner gives a path. In that mode it dispatches one lecture agent and no figure or proofread agent, and it draws its own figures when needed.
- **Naming.** The lecture role is named for the artifact, and its contract keeps the same name. The figure and proofread role names do not change. The tracked skill's three remaining roles keep their names.
- **Release.** The change ships as the next minor version, with one changelog section, a deprecation note for the legacy marker, and both skill description markers updated in the same commit. The decision is recorded in ADR 0028, which supersedes ADR 0027.

## Testing Decisions

A good test asserts external behavior: the parsed Book model and the rendered page. It does not assert a private helper, a file's prose, or the order of keys. A test for prose asserts only that a named anchor exists in every copy that must carry it, which is the pattern the prompt consistency test already uses.

Three existing seams carry the change.

- **The Book parser.** A pure function turns a graph and a set of lecture files into the Book model. Tests cover a taught lecture with a date, a prepared lecture with no date, a legacy prepared lecture, a legacy marker with a date, an unknown status value, and a file with neither field. Prior art: the existing frontmatter and mapping tests in the Book test file.
- **The Book builder.** The command line entry point renders a Book from a Course directory. Tests cover a Book with mixed taught and prepared Chapters, the label on an untaught Chapter, and a malformed file that fails with a clear error. Prior art: the existing render, backup, and archive tests.
- **The prompt consistency check.** A text-level test reads every file that states a rule. It gains checks that the three writing roles and the header exist in the teaching skill, that the contract is named once, that no writing role points into the tracked skill's folder, and that both skill descriptions carry the package version. Prior art: the existing level-policy and rule-anchor checks.

No test asserts what a model does with a prompt. The dispatch behavior is verified by running one real tracked session after the change, not in the suite.

## Out of Scope

- Rewriting the content of the dispatch header or the teaching standard.
- Moving research, the graph, or the consistency review out of the tracked skill.
- Removing the legacy marker inside this release; that is the release after this one.
- A visual redesign of the Book page or its label.
- Migrating existing Courses on disk beyond what the parser accepts.
- Changing the opening question's wording or its other items.

## Further Notes

ADR 0028 records the ownership move, the brief, and the format change. The glossary already carries the one-term rule and the Book brief entry.

The working tree holds uncommitted work that overlaps this change, so the implementation starts from a clean commit.

The legacy acceptance is a scheduled cost. Its removal needs its own changelog entry and a test that the old marker fails, so the window does not silently extend.
