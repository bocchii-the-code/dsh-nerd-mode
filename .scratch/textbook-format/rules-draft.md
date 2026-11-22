# 候选规则：待研究定稿后落入 SKILL.md

这两块曾写进 `skills/study/SKILL.md`，按要求撤回，原文保存在这里。定稿后原样粘回：第一块放在 `## Teach at the given level` 之后，第二块追加到 `## Format the answer` 末尾。

## Write plainly

- Keep one clause per sentence. Split the sentence where two actions meet.
- Put one action on each line of a procedure, with one verb per line.
- Beside a number that carries the argument, give one comparison or one concrete instance.
- Write the actor as the subject, and keep the verb in the simple present.
- Name the step the text leaves implicit, in one clause.

## Format the answer（追加项）

- Give a concept lecture with four or more moves one numbered H2 per move, named after its claim.
- Close the teaching body with one blockquote takeaway line. A chapter carries one such line, not one per section.
- Put a source, a qualification, or a rounding caveat in one italic line directly after the thing it qualifies. Never use a footnote: the assembled book page prints it as source text.
- Keep a table to five columns or fewer. Right-align a numeric column, lead the table with one sentence that states what is compared, and put no display math and no line break inside a cell.
- Set two to five parallel literal lines as a text fence, not as a list.
- Mark a derivation step with a bold run-in at the start of its paragraph. Never set a whole bold line as a heading.
- Separate the practice block from the lecture with a horizontal rule and an H2.
- Never write raw HTML, callout syntax, or Mermaid, and never link to another lecture file. The chat renderer prints the first three as text, and the book page leaves the link dead.

## 待研究决定的两点

- 五条句子级规则目前只有 W3C 工作组的指导级证据，没有实验数据。研究补齐原始文献后再定措辞。
- 格式八条里，只有“斜体行代替脚注”和“禁用 HTML、提示块、Mermaid、文件链接”来自实测。其余靠渲染器能力和原型观察，没有外部证据，属于设计决定而非研究结论。
