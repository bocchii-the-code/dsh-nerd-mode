# One writing standard in one file, with a revision checklist

Status: ready-for-agent

## Problem Statement

A lecture can follow every rule and still fail its reader. The standard covers mechanics: paragraph length, symbols, tables, figures, headings, and the order of the apparatus. It says little about why a step exists, what the reader already believes, and which answer the reader will reach for and get wrong.

Three failures follow.

The rules sit in two places. `study/SKILL.md` holds the standard. Four files under `references/agents/` hold the contracts. A lecture child receives its role file pasted into the prompt and must find the standard by following a path. When it skips the path, it writes by a file that talks about destinations, report lines, and frontmatter.

Nothing inspects the prose. Proofread fixes spelling and format in place. The consistency review reads across Chapters. A lecture that buries its claim in the third paragraph, defines a term before the reader has a problem for it, and never names the wrong answer passes both.

The dispatch prompt is the third failure. `study-plus` builds it from the header, the role file verbatim, and the inputs. Two copies of the rules then exist for the length of the run: the one in the prompt and the one in the file. Only the file gets edited later.

## Solution

One file holds every writing rule. One checklist holds the review.

`study/SKILL.md` becomes the single document: the standard, the six dimensions of a teaching explanation, the preparation header, and the three role contracts. `references/` keeps one file, `checklist.md`, and `references/agents/` is deleted.

A dispatch prompt names a role, gives the inputs, and names `SKILL.md`. The child reads the file and follows its section. No role text is pasted, so no second copy can go stale.

The checklist turns the six dimensions into yes-or-no questions. Proofread answers them and reports each failure. `study` answers them before it reports a finished lecture, and on the quick path it dispatches one writing check.

## User Stories

1. As a learner, I want the first lines to name a problem I recognize, so that the idea has somewhere to sit.
2. As a learner, I want each step to say why it exists before it says how it works, so that I can tell the necessary moves from the incidental ones.
3. As a learner, I want the smallest case first, so that I can see the mechanism before the general form.
4. As a learner meeting a general case after a small one, I want to be told what changed, so that I do not relearn the shape.
5. As a learner, I want each heading to state the claim it settles, so that the headings alone carry the argument.
6. As a learner, I want one name per quantity, so that I can trust the algebra.
7. As a learner, I want known information first and the new point last, so that each sentence starts where I am.
8. As a learner, I want the wrong answer named before it is corrected, so that I notice I held it.
9. As a learner, I want the case that separates the right answer from the wrong one, so that the correction sticks.
10. As a learner, I want a paragraph of four sentences at most, so that I can hold one idea at a time.
11. As a learner, I want the practice block to ask me to produce an answer before I read one, so that the reading turns into recall.
12. As the guide writing a lecture, I want every writing rule in the file I already read, so that I do not have to find a second file.
13. As the lecture subagent, I want one path that holds both the standard and my role, so that one read covers the job.
14. As the proofreader, I want a checklist that states defects as questions, so that I can report a miss without deciding the fix.
15. As the maintainer, I want one file per rule set and one checklist per review, so that an edit reaches every reader.
16. As the maintainer, I want a test that fails when a rule, a dimension, or a role section disappears, so that the consolidation survives later edits.

## Implementation Decisions

- `skills/study/SKILL.md` is the only place a writing rule lives. The four files under `skills/study/references/agents/` are deleted. `skills/study/references/` keeps one file, `checklist.md`.
- `SKILL.md` keeps its current order, then adds the new material. The outline becomes: the quick path, the standard, the six dimensions, the level rules, the answer format, the lecture pointer, the preparation header, the lecture role, the figure role, the proofread role, files and figures, the writing check.
- The six dimensions get one section of their own with one subsection per dimension. The existing standard keeps the rules it states, and a rule that repeats a dimension sentence is amended rather than repeated.
- A dispatch prompt carries the role name, the inputs, and the path to `SKILL.md`. Its first line tells the child to read that file and follow the named section and the preparation header. The parent copies no role text and no header block.
- Four rules are new: name the wrong answer the reader is likely to hold and give the case that separates it; say what changes when a small case generalizes; put known information first and the new point last; never open a sentence with a symbol. Three are amended: headings name the claim or the question, parallel list items carry a bold lead-in, and a table compares three or more items.
- The paragraph rule becomes four sentences at most and sixty prose words at most. An inline math span still counts as one word. The one-sentence exceptions stay. The number is a house heuristic: the research guide marks it unverified, and this spec records that instead of presenting it as measured.
- The symbol definition line sits directly below the first display formula that uses the symbol, in the formula's reading order. The reference lecture needs no change, because its symbol table defines every symbol before the first formula.
- No section-end recall question is added. The practice block carries retrieval: an ungraded item with a reasoned answer asks the reader to produce before checking, which ADR 0026 already fixes. The ban on a question with no immediate answer stands.
- `references/checklist.md` holds six sections, one per dimension, in this order: motivation, disclosure, structure, precision, counterfactual, prose. Each line is a `- [ ]` question with a yes or no answer. The file repeats no rule text.
- The proofread section keeps its authority. It fixes form in place and reports content. It answers the checklist and reports every failed line under `Judge`, with file and line. It fixes a failed line only when the fix is mechanical.
- The writing check is a read-only pass over one lecture or one Chapter batch. It answers the checklist and reports failures with file and line. It writes nothing and changes no learner state.
- On the quick path, `study` dispatches one writing check when the host has a subagent tool, without asking. It prints the report, then the lecture. The line "Dispatch no figure agent and no proofread agent" is amended to match: no figure agent, no proofread agent, one writing check.
- In a tracked session the proofread step answers the checklist, and `study-plus` gains no new role. The consistency review stays the last pass.
- `study-plus/SKILL.md` points at `SKILL.md` by section name in the session flow and in the roles table. The header line says the header lives in `study`'s `SKILL.md`, and the parent copies its block from there when it needs the block outside a dispatch.
- `GLOSSARY.md` gains one term, **Writing check**: a read-only pass over one lecture or one Chapter batch that answers the revision checklist and reports defects. The **Proofread** entry gains one clause naming the checklist. The checklist file needs no glossary entry because it is a file, not a domain concept.
- The version marker stays `[v0.7.0]` in both skill descriptions. The release groups the bump with a tag.

## Testing Decisions

A good test asserts text a reader can observe: which sentence appears, how many, and whether a referenced file exists. It does not snapshot a whole file, because prose changes and a snapshot fails for the wrong reason.

The seam is the existing prompt-consistency test. No new test file is added.

- The two layout cases change. `the writing roles and the header live in the study skill` asserts three things: `SKILL.md` holds the lecture, figure, proofread, and header sections; `skills/study/references/agents/` holds no file; `skills/study/references/checklist.md` exists.
- `the header and the contract have one copy` asserts exactly one file contains `**Preparation role.**`, exactly one file contains the lecture frontmatter shape, and no file under `skills/study/` is named `lecture.md` or `dispatch-header.md`.
- The paragraph anchor in `FORMAT_RULES` changes to the new sentence. The example-lecture case relaxes to four sentences and sixty words. The example needs no rewrite, because its paragraphs already sit within the old limit.
- Six `FORMAT_RULES` anchors join the table, one per new dimension rule, and one more guards the where-line placement. A deleted rule sentence fails the case, the way the existing anchors do.
- One new case walks `checklist.md` and asserts six `##` headings in the fixed order and at least three `- [ ]` lines under each.
- Two facts are checked as text: `SKILL.md` names `references/checklist.md`, and the quick-path paragraph names the writing check.

## Out of Scope

- The one-screen limit for the first worked case. The guide marks it unverified and nothing measures it.
- Bruner's spiral wording. The guide took it from a book record, and no readable page is available.
- A new preparation role in `study-plus`. The proofread step covers the tracked path.
- The version bump and the changelog entry. The release convention groups both with a tag.
- App typography, the Book renderer, the Chapter and Section data model, and the client panels.
- Re-deriving the sources in the research guide. This change moves the guide's rules. It does not re-audit the citations.

## Further Notes

- The cost of one file. `SKILL.md` grows from 14.2 KB to 28.4 KB. `study` loads it on every request, and `study-plus` loads `study` at the start of every session. This is the accepted price of one authoritative copy. It is the first thing to revisit if the context cost bites.
- The risk of a child that does not read. A dispatch prompt no longer carries the header, so a child that skips `SKILL.md` loses the rail against writing `graph.md` and loses the report shape. The parent can detect it: a report with no `Result:` line came from a child that did not read. No mechanism is added. The spec records the risk.
- Two rules are adopted against their evidence label. The paragraph limits are marked unverified in the guide. The counterfactual dimension rests on a practitioner synthesis, not a controlled study. Both are house rules, and the standard says so where it matters.
- One rule is rejected against the guide. The guide asks for a recall question at the end of each section. The practice block already asks the reader to produce, and a second unanswered question would contradict a tested rule. ADR 0026 fixes the reasoned answer, so the conflict is real and resolved in favor of the practice block.
- The research brief is `docs/research/2026-11-24-technical-writing-guide.md`. Its six dimensions, four resolutions, and checklist are the source for this spec. Section numbers here follow that brief.
