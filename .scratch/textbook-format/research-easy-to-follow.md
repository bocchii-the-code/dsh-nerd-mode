# 讲义可读性：证据与可用规则

目标：在“内容已经写对”的前提下，找出还能让单概念讲义更好读、更完整、更可访问的规则。只收能在正文里执行的规则，不收排版（字号、行宽由渲染器决定）。

本轮补齐了上一版缺的一手文献：Mayer 的效果量、美国教育部实践指南的分级证据、W3C 认知无障碍指南的原文条款。上一版列为“未验证”的几条现在有出处，其中一条与现有规则直接冲突。

## 新增规则（技能里目前没有）

| 规则 | 来源与证据 | 成本 | 现有覆盖 |
|---|---|---|---|
| 使用这个概念之前，先把它的组成部分逐个命名并说明作用 | Mayer 2002, IX 节, p.128：三项比较中训练前置者迁移成绩更好，中位效果量 d = 1.39 | 一段 | 部分。现有规则只要求符号首次出现时定义，另有“不加先修回顾”的铁律，见冲突一节 |
| 提一个 why 或 how 的问题，并在下一段给出示范答案 | IES 2007 建议 7，证据等级 Strong（十余项实验） | 一段 | 允许但不要求。现有规则只禁止没有答案的反问 |
| 讲完具体实例后，逐项说明实例的哪一部分对应抽象形式的哪一部分 | IES 2007 建议 4，证据等级 Moderate | 一句 | 部分。现有规则只要求“从一个具体实例开始”，没要求把对应关系说出来 |
| 一句一个要点；不把从句套进从句；步骤逐条分开，连“显然”的也写出来 | W3C COGA 4.4.5、4.4.3、4.4.9 的 What to Do 原文 | 零，只改句子 | 部分。现有规则管到“一段一个主张”，没有下沉到句子和步骤 |
| 用一般现在时、主动语态，直接称呼读者 | W3C COGA 4.4.2 What to Do：“In English, this is usually the present tense and active voice.” | 改写句子 | 部分。现有一条只说“读者执行时不用被动” |
| 承载论点的数字旁给一个非数字替代：比较、实例或量级 | W3C COGA 4.4.13（读写障碍与计算障碍读者） | 半句 | 部分。现有一条只要求界值写成文字比较、三个以上数字做表 |

## 已被证据支持、且技能已经写对的部分

这些不需要新增规则，列出来是为了知道哪些现有规则不能删。

- **删掉无关材料。** Mayer 2002 的 coherence effect：11 项比较，删掉无关文字、图片、声音后迁移成绩更好，中位效果量 d = 1.11 到 1.66。现有“删掉只起装饰作用的旁白、脚注、反问”有强证据撑腰。
- **图配一句说明。** IES 2007 建议 3，Moderate。现有“图旁放一句说明其要点的图注”一致。
- **示例与练习交错。** IES 2007 建议 2，Moderate：交替出示解法与待解题。现有“完整例子、留空一步、无辅助”三遍渐隐正是这个结构。
- **问题必须紧跟答案。** IES 2007 建议 7，Strong。现有规则允许预测题、禁止无答案反问，与证据不冲突。
- **间隔学习与检索测验。** IES 2007 建议 1（Moderate）与 5b（Strong）。这属于 study-plus 的会话设计，不在讲义文本层。

## 一处直接冲突

**「不加先修回顾，任何等级都不加」对上前置训练。**

Mayer 的前置训练效果（d = 1.39）说的是：在学习者接触整体材料之前，先教它各个部件的名称和特征。这与“回顾上一课”不是一回事。裁定：允许、且要求对本概念的部件做前置命名；仍然禁止复述更早的概念。规则改写为“先命名本概念的部件，再使用它们；不复述先前概念”。

其余三条旧冲突的裁定不变：冗余效应支持“正文一个事实只讲一次”，章末收束句可以复述结论但不重新论证。自我解释与深层问题都被“问题必须紧跟答案”这条吸收，不需要新规则。渐隐只在 beginner 和 standard 用，advanced 保持一例。

## 排除

- Segmenting（分段自定节奏）：2002 年这一章没有这一节，我只在检索摘要里见到，按“没打开就不算”的要求排除。若要收，需要另找 2003 年以后的原始文献。
- Redundancy（旁白重复）、Modality、Spatial/Temporal Contiguity：需要音频或图文并置，纯文本用不上。
- 可读性公式当门槛：WCAG 自己写明“是否写得足够清楚”找不到可测的判定方式，只能用阅读等级间接衡量，且应由合格教师评估。
- 任务列表、图标、彩色标记：渲染器支持，但属于装饰，与上表的 coherence 证据相反。

## 建议加进技能文件的六条

1. Name the parts of this concept before you use them, and say what each part does. Do not restate an earlier concept.
2. Ask one why or how question, and answer it in the next paragraph.
3. After the concrete instance, say which part of it maps to which part of the abstract form.
4. Put one point in each sentence, keep no clause inside a clause, and put one step on each line.
5. Write in the present tense and the active voice, and address the reader.
6. Beside a number that carries the argument, give a comparison or a concrete instance instead of a second number.

第 1 条要同时改掉现有的“不加先修回顾”那句，否则两条规则互相打架。

## 局限

- Mayer 的数据来自带旁白的动画，不是纯文本。把 coherence 与 signaling 外推到文字，是类比，不是同一实验。signaling 的证据本身也弱：两项比较，d = 0.60，原文称“moderate level of initial support”。
- IES 指南针对 K-12 与大学课堂的整门课，不是一次读一篇讲义。Moderate 与 Strong 是专家组对该建议的判断等级，不是单个效果量。
- COGA 是工作组注记，明确说“遵守它不与 WCAG 一致挂钩”，属于建议不是标准。WCAG 2.2 的阅读等级条款是 AAA，最高级别，多数产品不承诺。
- 六条里没有一条在本仓库的讲义上做过对照实验。本地证据只有两份原型。

## 来源

- Mayer, R. E. (2002). Multimedia learning. In *The Psychology of Learning and Motivation*, Vol. 41, pp. 85–139. Elsevier. PDF: https://www.jsu.edu/online/faculty/MULTIMEDIA%20LEARNING%20by%20Richard%20E.%20Mayer.pdf（已下载并提取正文，读了 III、VI、IX、X 节）
- Pashler, H., Bain, P., Bottge, B., Graesser, A., Koedinger, K., McDaniel, M., & Metcalfe, J. (2007). *Organizing Instruction and Study to Improve Student Learning* (NCER 2007-2004). U.S. Department of Education, IES. https://ies.ed.gov/ncee/wwc/Docs/PracticeGuide/20072004.pdf（已下载并提取，读了建议 1–7 的正文与证据等级）
- W3C. *Making Content Usable for People with Cognitive and Learning Disabilities*. Working Group Note, 2021-04-29. https://www.w3.org/TR/coga-usable/（已读设计模式 4.4.2、4.4.3、4.4.5、4.4.9、4.4.12、4.4.13 的 What to Do 原文）
- W3C. *Understanding Success Criterion 3.1.5: Reading Level*. WCAG 2.2. https://www.w3.org/WAI/WCAG22/Understanding/reading-level.html（已读）
- GSA. *Plain language guide series*. digital.gov. https://digital.gov/guides/plain-language（已读，枢纽页，无具体规则，不计入证据）

共打开 4 个可引用来源。
