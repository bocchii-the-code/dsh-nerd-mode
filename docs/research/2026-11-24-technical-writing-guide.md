# Writing Technical Explanations

**Research brief · 2026-11-24 · for the author of the study skill**

A page fails when the reader can follow every step and still not know why the step exists. The reader memorizes a list, cannot reuse it, and blames their memory.

This guide gives six dimensions of the page, each aimed at that failure. Each section names its principle in the heading and gives concrete rules. It states the failure the rules prevent and shows a weak version beside a fixed one.

A cross-cutting section connects the rules to evidence on load, memory, motivation, and audience modeling. A later section records where the sources disagree. A one-page checklist turns the guide into a writing prompt.

This guide does not cover course sequencing, assessment design, or what to teach.

**How to use this.** Draft first, then revise once per dimension, in order. Copy the checklist into the prompt that generates a lecture. Check the sources table when a rule is challenged.

## 1. Motivation: state the problem before the machinery

- **Open with the failure, not the definition.** One or two sentences on what goes wrong without the idea give the reader a slot for it.
- **Give the mental model before the formalism.** Say where the model stops matching. An analogy that is never bounded teaches a false model.
- **Name the question the section answers, not the topic it covers.** "Why does the loss average over positions?" beats "Loss functions".
- **Put each equation after the sentence that states its job.** The reader should know what the equation must accomplish before meeting it.
- **Frame the problem, then demonstrate the path.** A novice who must invent the method spends working memory on search rather than on learning (Sweller 1988, Kirschner et al. 2006).
- **When prior knowledge is thin, give one short organizer.** Name the shape of the whole in a short paragraph before the detail (Ausubel 1960, Luiten et al. 1980).

**Failure mode.** The reader can follow every step and still not know why the step exists. Definitions arrive before there is a place to put them, and the section reads as a list of facts.

**Weak.**

> Definition 3.1. Let p be a distribution over the vocabulary V and q a model distribution. The cross-entropy is H(p, q) = −Σᵥ p(v) log q(v).

**Fixed.**

> A model that puts 0.9 on the word that actually appears pays 0.1 nats, the natural-log unit of cost. A model that puts 0.01 pays 4.6. Training minimizes that bill, averaged over the corpus:
>
> H(p, q) = −Σᵥ p(v) log q(v)
>
> where p is the observed distribution, q is the model's guess, and v ranges over the vocabulary. The log is there because independent guesses multiply, and costs should add.

## 2. Progressive disclosure: start with the smallest case

- **Start with one dimension, two classes, or one layer.** Say what the simplification keeps and what it drops.
- **Generalize by difference.** "The same update, with a vector in place of the scalar" tells the reader which step changes. A restart makes them relearn the shape.
- **Number the moves when there are more than two.** One claim per step (Rosenshine 2012).
- **Fade the support.** Give a full example, then a completion problem with the target step blank, then an unaided case (Sweller & Cooper 1985, Renkl & Atkinson 2003).
- **Move history, edge cases, and forward references off the main line.** Use a parenthetical, a one-line italic note, or a closing limits paragraph.
- **Promote an aside to its own section when it runs longer than the step it interrupts.** The reader's place in the argument is worth more than the aside's convenience.

**Failure mode.** The reader meets the general case first and cannot tell which part carries the idea. Or the reader meets every caveat at once and treats the caveats as the concept.

**Weak.**

> The general n-dimensional case with covariance Σ follows from the scalar case, and the reader should verify the details.

**Fixed.**

> One dimension first. In the scalar case the error shrinks by a fixed factor at each step. The n-dimensional case repeats the update with matrices in place of scalars, and nothing else changes (Section 4).

## 3. Structure: make the page carry the argument

- **Name each heading after the claim it settles, or the question it answers.** "The loss is a sum of per-token penalties" tells the reader what to expect. "Loss functions" does not.
- **Break a paragraph at four sentences or about sixty words.** Lead with the claim, then support it. The numbers are house heuristics, not findings. [unverified]
- **Use bullets when items are parallel.** Give each item a bold lead-in so the list can be scanned.
- **Use a table to compare three or more items.** State above the table what it shows, and keep it to five columns or fewer.
- **Display an equation when it is the object of discussion.** Put the where-line directly below, in reading order. Put one symbol per line when a definition needs a clause (Knuth et al. 1989, Halmos 1970).
- **Pair each abstract definition with a concrete instance.** A number, a diagram, or a three-line snippet. Keep the words next to the thing they describe (Fiorella & Mayer 2021).

**Failure mode.** Walls of text hide the claim. The reader parses sentences but cannot rebuild the argument, and a second read costs more than the idea is worth.

**Weak.**

> Cross-entropy is defined as the negative log-likelihood of the true label under the model distribution, averaged over the dataset, and it is minimized by gradient descent, where the gradient is taken with respect to the parameters, which are updated with a learning rate.

**Fixed.**

> ### 3. The loss is a sum of per-token penalties
>
> Each observed token costs −log q(token). The corpus loss averages that cost:
>
> L(θ) = −(1/N) Σᵢ log q_θ(xᵢ)
>
> where N is the number of tokens and q_θ(xᵢ) is the probability the model assigns to the token observed at position i.
>
> Two tokens with probabilities 0.9 and 0.8 give L = 0.16.

## 4. Precision: one name for one thing

- **Define a symbol at first use.** Put the definition in the sentence or in the line above the first display. Give it a noun and a job.
- **Separate symbols with words.** Never open a sentence with a symbol (Knuth et al. 1989).
- **Keep one name per quantity and one quantity per name.** Do not rotate loss, penalty, and cost for the same number. Do not reuse x for an input and a parameter.
- **Keep notation stable across the chapter.** Same letter, same index convention, same typeface (Knuth et al. 1989).
- **Put given information first and the new point last.** The topic position orients the reader, and the stress position carries the emphasis (Gopen & Swan 1990).
- **State assumptions and bounds as sentences with comparisons.** "The error falls below 0.01 once n exceeds 10⁴" beats a bare inequality.

**Failure mode.** The reader loses track of which x is the input and which is the parameter, stops trusting the algebra, and cannot reuse the notation in the next chapter.

**Weak.**

> The loss J (also called the objective, or cost) is minimized with respect to θ, where L is used in some texts and E in others.

**Fixed.**

> The loss L(θ) is the average penalty per token. Training minimizes L over the parameters θ. The same symbol L appears in every chapter.

## 5. Counterfactual: name the wrong answer

- **State the misconception in the reader's words before you correct it.** A refutation text states the wrong idea, refutes it, then explains (Tippett 2010).
- **Give the case that separates the two answers.** Same input, two outputs, one number that decides.
- **Say where the trap sits.** "This fails when one class is rare" needs the rate or the example beside it.
- **Put the refutation where the reader would form the wrong idea.** Not in a closing caveat.
- **Describe the alternative at its strongest, then state its cost.** A strawman teaches nothing.
- **Keep one paragraph per misconception.** Separate "wrong" from "right but expensive". Most alternatives are the second.

**Failure mode.** The reader nods, keeps the old model, and applies the new method with the old assumptions. The error appears in the exercise, not in the reading.

**Weak.**

> Mean squared error is another common choice for classification.

**Fixed.**

> Accuracy looks like the natural score. It gives a model that says 0.51 on every example the same credit as a model that says 0.99 on the ones it gets right, because both cross the threshold. Log loss separates them: 0.67 against 0.01 per example. Accuracy scores decisions. Training needs a signal before the decision.

## 6. Prose: put the action in the verb

- **Delete announcements and restatements.** "In this section we will..." and "It is important to note that..." carry no content (Orwell 1946).
- **Put the action in the verb.** "We compute the gradient", not "a computation of the gradient is performed".
- **Keep the subject and the verb close.** Long insertions make the reader wait for the verb (Gopen & Swan 1990).
- **One idea per sentence.** Split at the second "and" or the third clause.
- **Prefer the concrete noun and the short word.** Cut intensifiers that do not change the claim (Orwell 1946).
- **Use "you" for the reader's actions and "we" for shared work.** Keep passive voice for the cases where the actor is unknown.

**Failure mode.** The prose sounds careful and says little. The reader spends attention on the sentences instead of the idea, and the argument loses force.

**Weak.**

> In this section, we will take a look at how the gradient of the loss is computed, and it is important to note that the derivation relies on the chain rule.

**Fixed.**

> The chain rule gives the gradient in three steps.

## The dimensions rest on four findings

Each finding below ends with its practical consequence.

### Load sets the design budget

Working memory is small. Schemas are how experts escape its limit. Sweller (1988) identified schemas as the main factor that distinguishes experts from novices. He found that conventional problem solving is a poor route to acquiring them.

Kirschner, Sweller, and Clark (2006) concluded that minimally guided instruction is less effective and less efficient than guided instruction. The practical rules follow: one new idea at a time, worked examples before unaided problems, words next to their diagram, and decoration removed (Fiorella & Mayer 2021).

The mechanism is inferred, not measured. The instructional effects are measured better than the construct. Treat load as a design constraint, not as a number to compute.

### Retrieval beats rereading

Retrieval changes memory more than rereading does. Roediger and Karpicke (2006) found that students who took tests retained more on a delayed test than students who restudied, even though the restudy group was more confident.

Dunlosky et al. (2013) reviewed ten techniques and reported that rereading and highlighting do not reliably improve performance, while practice testing does. Cepeda et al. (2006) found that the best spacing gap grows with the delay before the test.

A page is not a practice schedule, but it can start one. End each section with a question the reader answers from memory. A summary supports recognition. A question supports recall.

### Motivation has four conditions

Keller's (1987) ARCS model names four conditions: attention, relevance, confidence, and satisfaction. The page can supply all four:

- Attention comes from a problem the reader recognizes.
- Relevance comes from what the idea buys.
- Confidence comes from a worked example the reader can finish.
- Satisfaction comes from a check the reader can run.

Merrill (2002) reached the same conclusion from instructional design. Learning is promoted when the reader solves a real problem, activates prior knowledge, sees a demonstration, applies the idea, and integrates it. The problem frame in Dimension 1 is not decoration. It is the first of Merrill's five conditions.

### Experts misjudge novices

The more you know, the harder it is to see what the page assumes. Hinds (1999) found that experts' estimates of novice completion times were biased by their knowledge. Nathan and Petrosino (2003) found that preservice teachers with more mathematics education were more likely to treat symbolic fluency as a prerequisite for word problems.

Three practices follow. Write the prerequisite line and name the concept it refers to. Define terms a newcomer would not know, including terms the house style usually assumes. Test the draft on someone who lacks the background.

One practice does not follow. Do not produce "visual" and "verbal" versions for different readers. Pashler et al. (2008) found no adequate evidence that matching instruction to a preferred learning style improves learning.

## Four conflicts, four resolutions

### Start with a worked example, then fade it

Worked examples and desirable difficulties pull in opposite directions. Worked examples reduce load and beat problem solving for novices (Sweller & Cooper 1985, Renkl & Atkinson 2003). Desirable difficulties say that conditions which slow the rate of apparent learning can improve long-term retention and transfer (Bjork & Bjork 2011). Retrieval practice points the same way (Roediger & Karpicke 2006).

Bjork and Bjork state the boundary condition themselves. A difficulty is desirable only when the reader has the background to meet it. Without that background, the same difficulty is undesirable.

The expertise reversal effect explains the boundary. Support that helps a novice can lose its benefit, and even reverse, for a reader who already has the schema (Kalyuga et al. 2003).

The resolution is a sequence, not a choice. Start with a full example, move to a completion problem, then to an unaided case. Delete the scaffold as accuracy rises.

Within one chapter, the reader is usually a novice at the start and less of one at the end. Let the chapter follow that arc.

### Segment the structure, cut the decoration

Segmenting says to break material into parts the reader controls (Mayer & Fiorella 2021). Coherence says to exclude interesting but irrelevant material (Fiorella & Mayer 2021). A rich story can satisfy segmenting while violating coherence.

The two principles act on different variables. Segmenting acts on structure. Coherence acts on content. Break the explanation at conceptual boundaries, and cut material that does not carry the mechanism.

Harp and Mayer (1998) showed the cost of decoration. Adding interesting but irrelevant details reduced recall of main ideas and reduced transfer. Adding signals or objectives did not remove the damage, and placing the details early made it worse.

This is why a minimal story can beat a rich one. Richness that is not causal adds load without adding structure. A story that carries the mechanism is content, and it stays.

### Keep the signpost, cut the announcement

Metadiscourse is how writers guide readers through a text and signal their stance (Hyland 2005). Signaling improves learning when it marks what matters (Fiorella & Mayer 2021). Economy says to cut words that do no work (Orwell 1946).

The tension is real but narrow. A sentence earns its place when it changes what the reader expects next or saves a search. "Section 4 generalizes this to matrices" does both. "In this section, we will explore the fascinating topic of..." does neither.

The test is deletion. Remove the sentence and reread the paragraph. If the reader loses the map, restore it. If nothing is lost, leave it deleted.

Structural markers such as headings and numbered steps carry most of the signposting. The prose rarely needs to announce structure a second time.

### Frame the problem, keep the path

Merrill (2002) says instruction should start from a real problem. Sweller (1988) and Kirschner et al. (2006) say unguided problem solving fails. The claims conflict only if "problem first" means "solution last".

The resolution is to separate the frame from the path. The problem supplies the goal and the relevance. The worked example supplies the method.

A novice gets both. A blank page gives neither.

## The one-page checklist

Copy this into the prompt. Each line is a yes or no check.

**Motivation**

- [ ] The first hundred words name a problem the reader recognizes.
- [ ] The first equation appears after its purpose.
- [ ] The analogy is bounded, and the bound is stated.
- [ ] The section heading names a question or a claim.

**Disclosure**

- [ ] The first case is the smallest one that shows the mechanism.
- [ ] The first worked case fits on one screen. [unverified]
- [ ] Each later case says what changed from the previous one.
- [ ] Steps are numbered when there are more than two.
- [ ] The example fades: full, completion, unaided.
- [ ] History and edge cases sit off the main line.
- [ ] Asides sit off the main line and carry nothing the page needs.

**Structure**

- [ ] Every explanatory heading states a claim, and artifact headings name their artifact.
- [ ] No paragraph runs past four sentences.
- [ ] Parallel items are bullets with bold lead-ins.
- [ ] Each table compares three or more items, states its point above, and carries a number when there is more than one.
- [ ] Every display equation has a where-line in reading order.
- [ ] Every abstract definition has a concrete instance nearby.

**Precision**

- [ ] Every symbol is defined at first use with a noun and a job.
- [ ] No sentence opens with a symbol.
- [ ] One name per quantity, and one quantity per name.
- [ ] Notation is stable across the chapter.
- [ ] Given information comes first, and the new point comes last.
- [ ] Assumptions and bounds are stated as comparisons.

**Counterfactual**

- [ ] Each section names one wrong answer the reader is likely to hold.
- [ ] The refutation gives a case that separates the answers.
- [ ] The trap is placed where the reader would fall into it.
- [ ] The alternative is described at its strongest.

**Prose**

- [ ] No sentence announces what the section will do.
- [ ] Every action sits in a verb.
- [ ] Subject and verb stay close.
- [ ] One idea per sentence.
- [ ] No restatement of the previous paragraph.
- [ ] "You" for the reader, "we" for shared work.

**Whole page**

- [ ] The summary is a list of claims, not a second explanation.
- [ ] The practice block asks for recall, not recognition.
- [ ] A reader who lacks the background can name the prerequisite.
- [ ] Nothing on the page exists only to decorate.

## Sources

The table lists every claim the rules rest on, with its source and the kind of evidence. Strength labels name the kind of evidence, not a grade. `meta-analysis` pools results across studies. `controlled study` reports experiments with comparison conditions.

`practitioner standard` is a research synthesis, handbook chapter, or teaching manual for practitioners. `style guide` is an editorial standard with no empirical claim of its own. `[unverified]` marks a working rule or a wording that no source measures.

| Claim | Source | Link | Evidence strength |
|---|---|---|---|
| Schemas are the main factor that distinguishes experts from novices, and problem solving is a poor route to them | Sweller 1988, Cognitive Science | [doi.org/10.1207/s15516709cog1202_4](https://doi.org/10.1207/s15516709cog1202_4) | controlled study |
| Worked examples cost less study time and improve later similar problems | Sweller & Cooper 1985, Cognition and Instruction | [doi.org/10.1207/s1532690xci0201_3](https://doi.org/10.1207/s1532690xci0201_3) | controlled study |
| Fading from examples to problems eases the transition | Renkl & Atkinson 2003, Educational Psychologist | [doi.org/10.1207/S15326985EP3801_3](https://doi.org/10.1207/S15326985EP3801_3) | practitioner standard |
| Support that helps novices can lose its benefit or reverse for experts | Kalyuga et al. 2003, Educational Psychologist | [doi.org/10.1207/S15326985EP3801_4](https://doi.org/10.1207/S15326985EP3801_4) | controlled study |
| Minimally guided instruction is less effective and less efficient than guided instruction | Kirschner, Sweller & Clark 2006, Educational Psychologist | [doi.org/10.1207/s15326985ep4102_1](https://doi.org/10.1207/s15326985ep4102_1) | practitioner standard |
| Cognitive load theory frames instruction around working memory limits | Sweller, Ayres & Kalyuga 2011, Springer | [doi.org/10.1007/978-1-4419-8126-4](https://doi.org/10.1007/978-1-4419-8126-4) | practitioner standard |
| Advance organizers aid learning and retention of unfamiliar verbal material | Ausubel 1960, Journal of Educational Psychology | [doi.org/10.1037/h0046669](https://doi.org/10.1037/h0046669) | controlled study |
| Across 135 studies, advance organizers had a positive effect on learning and retention | Luiten, Ames & Ackerson 1980, AERJ | [doi.org/10.3102/00028312017002211](https://doi.org/10.3102/00028312017002211) | meta-analysis |
| Instruction works through problem, activation, demonstration, application, and integration | Merrill 2002, ETR&D | [doi.org/10.1007/BF02505024](https://doi.org/10.1007/BF02505024) | practitioner standard |
| Motivation rests on attention, relevance, confidence, and satisfaction | Keller 1987, Journal of Instructional Development | [doi.org/10.1007/BF02905780](https://doi.org/10.1007/BF02905780) | practitioner standard |
| Coherence, signaling, redundancy, and contiguity principles reduce extraneous load | Fiorella & Mayer 2021, Cambridge Handbook of Multimedia Learning | [doi.org/10.1017/9781108894333.019](https://doi.org/10.1017/9781108894333.019) | practitioner standard |
| Segmenting and pre-training principles manage essential processing | Mayer & Fiorella 2021, Cambridge Handbook of Multimedia Learning | [doi.org/10.1017/9781108894333.025](https://doi.org/10.1017/9781108894333.025) | practitioner standard |
| Redundant material interferes with learning rather than helping it | Kalyuga & Sweller 2021, Cambridge Handbook of Multimedia Learning | [doi.org/10.1017/9781108894333.021](https://doi.org/10.1017/9781108894333.021) | practitioner standard |
| Interesting but irrelevant details reduce recall of main ideas and transfer | Harp & Mayer 1998, Journal of Educational Psychology | [doi.org/10.1037/0022-0663.90.3.414](https://doi.org/10.1037/0022-0663.90.3.414) | controlled study |
| Ideas should be revisited at increasing depth across a curriculum [unverified] | Bruner 1960, The Process of Education | [archive.org record](https://archive.org/details/processofeducati0000brun) | practitioner standard |
| Given information belongs in the topic position and emphasis in the stress position | Gopen & Swan 1990, American Scientist | [georgegopen.com](https://georgegopen.com/scientific-writing-articles) | style guide |
| Symbols in one formula need words between them, and a sentence should not open with a symbol | Knuth, Larrabee & Roberts 1989, Mathematical Writing | [JMLR PDF](https://jmlr.csail.mit.edu/reviewing-papers/knuth_mathematical_writing.pdf) | style guide |
| Writing mathematics is communicating an idea, and organization comes before prose | Halmos 1970, L'Enseignement Mathématique | [PDF](https://www.di.ens.fr/~bouillar/Stages/Halmos-How-To-Write.pdf) | style guide |
| Plain language has governing principles and guidelines for documents readers can use | ISO 24495-1:2023 | [iso.org](https://www.iso.org/standard/78907.html) | style guide |
| Documentation divides into tutorials, how-to guides, reference, and explanation | Diátaxis (Procida) | [diataxis.fr/map](https://diataxis.fr/map/) | style guide |
| Technical documentation should be clear and consistent | Google Developer Documentation Style Guide | [developers.google.com/style](https://developers.google.com/style) | style guide |
| Make every word matter, and treat terminology as part of style | Microsoft Writing Style Guide | [learn.microsoft.com](https://learn.microsoft.com/en-us/style-guide/welcome/) | style guide |
| Refutation texts repair misconceptions by naming and refuting the wrong idea | Tippett 2010, IJSME | [doi.org/10.1007/s10763-010-9203-x](https://doi.org/10.1007/s10763-010-9203-x) | practitioner standard |
| Conceptual-change interventions work best when they produce conceptual conflict | Guzzetti et al. 1993, Reading Research Quarterly | [eric.ed.gov EJ462258](https://eric.ed.gov/?id=EJ462258) | meta-analysis |
| Conditions that slow apparent learning can improve long-term retention, but only when the reader has the background to meet them | Bjork & Bjork 2011, in Psychology and the Real World | [UCLA PDF](https://bjorklab.psych.ucla.edu/wp-content/uploads/sites/13/2016/11/Making-Things-Hard-on-Yourself-but-in-a-Good-Way-20111.pdf) | practitioner standard |
| Experts mispredict how long novices take to complete tasks | Hinds 1999, Journal of Experimental Psychology: Applied | [doi.org/10.1037/1076-898X.5.2.205](https://doi.org/10.1037/1076-898X.5.2.205) | controlled study |
| More subject expertise predicts misjudging what novices find hard | Nathan & Petrosino 2003, AERJ | [doi.org/10.3102/00028312040004905](https://doi.org/10.3102/00028312040004905) | controlled study |
| Testing beats restudying on delayed retention tests | Roediger & Karpicke 2006, Psychological Science | [doi.org/10.1111/j.1467-9280.2006.01693.x](https://doi.org/10.1111/j.1467-9280.2006.01693.x) | controlled study |
| The best spacing gap grows with the retention interval | Cepeda et al. 2006, Psychological Bulletin | [doi.org/10.1037/0033-2909.132.3.354](https://doi.org/10.1037/0033-2909.132.3.354) | meta-analysis |
| Rereading and highlighting do not reliably help, while practice testing does | Dunlosky et al. 2013, PSPI | [doi.org/10.1177/1529100612453266](https://doi.org/10.1177/1529100612453266) | practitioner standard |
| No adequate evidence supports matching instruction to a learning style | Pashler et al. 2008, PSPI | [doi.org/10.1111/j.1539-6053.2009.01038.x](https://doi.org/10.1111/j.1539-6053.2009.01038.x) | practitioner standard |
| Small steps, models, and guided practice are core instructional principles | Rosenshine 2012, American Educator | [aft.org](https://www.aft.org/ae/spring2012/rosenshine) | practitioner standard |
| A course redesign with worked examples and less split attention cut exam failure by 34 percent | Wilson 2019, Teaching Tech Together | [teachtogether.tech](https://teachtogether.tech/en/index.html) | practitioner standard |
| Start from desired results and the evidence that shows them | Wiggins & McTighe, Understanding by Design | [ascd.org](https://www.ascd.org/books/understanding-by-design-expanded-2nd-edition) | practitioner standard |
| Metadiscourse guides readers through a text and signals the writer's stance | Hyland 2005, Metadiscourse | [bloomsbury.com](https://www.bloomsbury.com/us/metadiscourse-9780826476111/) | practitioner standard |
| Cut words, prefer the active voice, and avoid stale figures of speech | Orwell 1946, Politics and the English Language | [orwellfoundation.com](https://orwellfoundation.com/the-orwell-foundation/orwell/essays-and-other-works/politics-and-the-english-language/) | style guide |

Three items carry `[unverified]`: the one-screen limit, the four-sentence and sixty-word paragraph limits, and Bruner's wording, which this guide took from the book record because the archive copy was borrow-only.
