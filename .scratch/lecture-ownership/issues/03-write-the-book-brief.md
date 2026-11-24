# 03 Write the Book brief at graph approval

Status: resolved
Type: task
Blocked by: 01

## Scope

- `skills/study-plus/SKILL.md` section 2: after approval, write `## Book brief` into `graph.md` before the first dispatch. A graph change rewrites it. It holds one term per Concept, one symbol per quantity, each Chapter's outcome, and every Concept's prerequisite row.
- Section 8 graph format: add the `## Book brief` shape with four parts: `### Terms`, `### Symbols`, `### Chapter outcomes`, `### Neighbours`. An empty symbol table is valid: one header row and no data row.
- Section 3: every Chapter dispatch passes the brief verbatim, before the Chapter's own rows.
- `skills/study/references/lecture.md` Inputs: the Book brief, verbatim, sets the vocabulary for the lecture.

## Acceptance

- The brief shape is documented once, in the graph format.
- The dispatch rule says verbatim and names the brief.
- The contract lists the brief as an input.
- No `brief.md` is created. ADR 0028 rejects a separate file.
- A graph with no symbols still passes the parser.

## Pointers

- Spec: `.scratch/lecture-ownership/spec.md`, Book brief.
- Decision: `docs/adr/0028-study-owns-lecture-preparation.md`, paragraph two.

## Answer

`## Book brief` is documented once, in the graph format, with Terms, Symbols, Chapter outcomes, and Neighbours. It is written at graph approval and rewritten on a graph change. Section 3 passes it verbatim in every Chapter dispatch, and the lecture contract lists it as an input. A header-only Symbols table is allowed.

The review added one step: a symbol a lecture introduces gets its row in the brief before the next dispatch, so an empty table has a fill path.
