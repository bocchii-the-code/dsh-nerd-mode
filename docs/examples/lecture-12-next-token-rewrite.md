# The Next-Token Prediction Objective

You can write a corpus's training loss by hand from one model's probabilities, and say why predicting one token at a time trains structure that spans a whole sentence.

The rest of the course builds on one number: the average penalty the model pays on the next token at every position. This lecture derives that number and states what it can certify.

Three parts carry it: the corpus, the per-position penalty, and the average over positions.

- Steps 1 and 2 set up the job and the probability of a whole sequence.
- Steps 3 and 4 state the corpus mean NLL and grade one corpus by hand.
- Step 5 attaches the same number to cross-entropy at one prefix.
- Steps 6 and 7 read the loss three ways and explain its reach across a sentence.
- Steps 8 and 9 compare the recipe with masked prediction and name its limits.

Prerequisite: concept 11.

![Figure 1. Where this lecture sits: cross-entropy at one prefix supplies the per-position loss, this lecture averages it over the corpus, and perplexity exponentiates that average](diagrams/next-token-map.svg)

Figure 1 places this lecture between the loss at one prefix and the perplexity that exponentiates the mean.

## 1. One move scores every position

The model has one move. Given the tokens so far, assign a probability to every vocabulary token for the next position. Do that at every position in the corpus, then score each guess against the token that really appeared.

A corpus behaves like a deck of flashcards. The front is a prefix, meaning the tokens before some position. The back is the token that really came next.

```text
front: "The cat sat"          back: <EOS>
front: "The cat sat on the"   back: mat
front: ""                     back: The        (the first token has an empty prefix)
```

Training does one thing: lower the penalty on the backs of all the cards at once. The model never sees a whole document as one object, so the only signal it gets is the penalty at each filled card. That is why a single pass over a text yields one training signal per position rather than one per document.

A common guess is that the model predicts a whole sentence and receives one grade for it. Run both pictures on the same four tokens and the guess fails at a measurable place: a sentence grade weights "The" and "sat" alike regardless of how surprising each was, while a per-position average lets the cheap and expensive guesses cancel. The two pictures disagree on which tokens the model works hardest to fix, and only the second matches what the trainer reports.

The deck analogy breaks in one place. Real flashcards are independent questions. These cards all come from running sentences, and one shared model answers all of them.

Improving one answer changes millions of others. Every card shares the same weights, so a change that helps one prefix moves the scores at every other prefix.

## 2. The step probabilities multiply into the whole-text probability

The link from one token to a whole text is the hinge of the concept, so it gets the first formula. Table 1 lists the symbols the lecture runs on from here.

| Symbol | Name | Job |
|---|---|---|
| $\theta$ | parameters | the trainable weights; all probabilities depend on them |
| $V$ | vocabulary | the set of token IDs, size $K$ (8 in the course's toy set) |
| $x_{1:T}$ | a document | a sequence of $T$ token IDs from $V$ |
| $x_{<t}$ | prefix | the tokens before position $t$: $(x_1,\dots,x_{t-1})$; empty for $t=1$ |
| $p_\theta(x_t \mid x_{<t})$ | next-step probability | the model's probability for the token at position $t$ given the prefix |
| $L(\theta; x)$ | sequence likelihood | the probability the parameters give the whole observed document |

An autoregressive model regresses each position on the previous ones. It defines the probability of a whole sequence as a product of next-step probabilities:

$$
L(\theta; x) \;=\; p_\theta(x_{1:T}) \;=\; \prod_{t=1}^{T} p_\theta(x_t \mid x_{<t})
$$

In plain English: the probability of the text is the probability you gave the first word, times the probability you gave the second word given the first, and so on to the end.

The chain rule of probability makes this factorization legitimate. It is also how the architecture is built: the model has no object that represents a whole text, so it wires together one conditional per position and multiplies them, and that product is the whole-text probability by construction rather than by approximation. A model that scored only whole texts would need a separate distribution per length, and nothing learned at one length would reach another.

So the one-step objective is not a weaker stand-in for modeling whole texts. By construction, it is a factorization of the whole-text model, and every position contributes its own training card.

*Source: Lec2_Opt_Lifecycle2.pdf, "From token losses to sequence likelihood".*

## 3. The number the trainer minimizes: corpus mean NLL

**Must know.** A proof question on the quiz asks for this derivation. Lectures 3 to 7 assume this loss is the $F$ being minimized.

Bring back the deck. Document $j = 1$ is our carried object, "The cat sat $\langle$EOS$\rangle$", with $T_1 = 4$ target tokens. The first token is predicted from an empty prefix, and $\langle$EOS$\rangle$ marks the end.

**Step 1: score one prediction.** The per-token loss at position $t$ is the NLL of the observed token:

$$
\ell_t(\theta; x) \;:=\; -\log p_\theta(x_t \mid x_{<t})
$$

**Step 2: turn a product into a sum.** Maximizing the sequence likelihood equals minimizing its negative log. The log of a product is the sum of the logs:

$$
-\log L(\theta;x) \;=\; \sum_{t=1}^{T} \ell_t(\theta; x)
$$

**Step 3: extend to a corpus.** Take a corpus $S$ of $n$ documents and treat the documents as independent observations. That is an assumption, and the course states it as one.

Document $j$ has $T_j$ targets, and $M := \sum_{j=1}^n T_j$ counts all target tokens:

$$
f_S(\theta) \;=\; \frac{1}{M}\sum_{j=1}^{n}\sum_{t=1}^{T_j} \ell_t(\theta; x^j)
$$

**Step 4: divide rather than sum.** $M$ is a positive constant, so dividing by it cannot move the minimum. Scaling a function stretches its graph without moving where it bottoms out.

Minimizing $f_S$ therefore chooses the same $\theta$ as maximizing the corpus likelihood, and it buys a unit that survives comparison: nats per token.

In one sentence, no symbols: average the penalty of every next-token guess over the whole corpus, one guess per position, shared weights everywhere.

This is where the flashcard analogy pays. The sum over $(j,t)$ is exactly "every card gets graded, and the report is the average grade."

## 4. Four positions of one document average to 0.6578 nats per token

At its current $\theta$, the model assigns these next-step probabilities to the four positions of document 1: $0.6, 0.3, 0.5, 0.8$. I computed the losses with the shell.

Table 2 collects the four positions. Each loss is the negative log of its probability.

| Position | Prefix | Target | $p_\theta$ | Loss $\ell_t = -\ln p_\theta$ |
|---:|---|---|---:|---:|
| 1 | (empty) | The | 0.60 | 0.5108 |
| 2 | "The" | cat | 0.30 | 1.2040 |
| 3 | "The cat" | sat | 0.50 | 0.6931 |
| 4 | "The cat sat" | $\langle$EOS$\rangle$ | 0.80 | 0.2231 |

$$
f_{S}(\theta) = \frac{0.5108 + 1.2040 + 0.6931 + 0.2231}{4} = 0.6578 \ \text{nats per token}
$$

Two readings. Position 4 is the confident guess: $\langle$EOS$\rangle$ after a complete sentence, probability 0.8, cost 0.2231 nats. Position 2 is the shaky guess: probability 0.3 on "cat", cost 1.2040 nats.

The second position costs about 5.4 times more than the fourth. That ratio is not a detail of these four numbers: the loss is a negative logarithm, so a probability that halves adds a fixed $\ln 2$ rather than doubling the cost. A model can therefore cut this document's average by a large margin through one weak position, which is why the mean over positions is the number training watches.

Every number is the log of a probability, so the average compares across positions, documents, and corpora. The unit cancels document length, so a four-token toy and a billion-token corpus report on one scale.

## 5. Where cross-entropy attaches: one prefix at a time

**Question.** How is this the same loss as the cross-entropy I already learned?

Do not sum over the corpus position by position. First pool the cards that ask the same question.

Fix one prefix $C$, say "The". It appears in four observed training examples. The next tokens are cat, cat, cat, mat.

Table 3 pools those four cards. The frequency $q(v)$ is each answer's count divided by four.

| token | count | $q(v)$ | $p(v \mid C)$ | $-\ln p$ |
|---|---:|---:|---:|---:|
| cat | 3 | 0.75 | 0.40 | 0.9163 |
| mat | 1 | 0.25 | 0.20 | 1.6094 |

The model spends the remaining 0.40 of its mass on tokens that never follow this prefix. Those terms have $q = 0$, so they add nothing to the loss.

*They still shrink $p(\text{cat})$ and $p(\text{mat})$, because the probabilities sum to one.*

Average the four per-token losses:

$$
\frac{3(0.9163) + 1(1.6094)}{4} = 1.0896 \ \text{nats}
$$

Pooling by answer gives the same number:

$$
-\!\sum_v q(v)\,\log p(v) \;=\; \mathbb{H}\big(q, p(\cdot|C)\big) \;=\; 1.0896
$$

The left side groups individual NLLs. The middle is the cross-entropy definition from #11. Two bookkeeping routes reach one quantity: averaging card by card, or pooling by answer. The equality holds because both routes weight each answer by how often it appears, so regrouping the terms cannot change the total.

**What it implies.** Suppose the model matched the data frequencies exactly. The loss would stop at the entropy $\mathbb{H}(q) = 0.5623$.

The current gap of $0.5272$ nats is exactly $\mathrm{KL}(q\,\|\,p)$. Training on the corpus mean NLL pushes each prefix's cross-entropy toward its data entropy.

## 6. The mean, the sum, and perplexity are one number in three units

Three bookkeeping forms describe the same model fit. They differ in unit and in what they resemble.

Table 4 compares them by unit, floor, and the picture each one suggests.

| Form | What it is | Unit | Floor (best possible) | What it resembles |
|---|---|---|---|---|
| $-\log L(\theta; x)$ | per-document NLL: a sum of $\ell_t$ | nats per document | $\mathbb H$ of that document's true distribution | the total weight of one bag |
| $f_S(\theta)$ | corpus mean token NLL (the training loss) | nats per token | $\mathbb H$ of the data, on average unreachable | average weight per item |
| $\mathrm{PPL} := e^{f_S(\theta)}$ | perplexity: exp of the mean loss | effective number of choices | $e^{\mathbb H}$ | how torn the model's certainty is |

**Optional: why it comes up.** Papers report LM quality as PPL, and the transformation is one line.

For the graded document above, $f_S = 0.6578$ nats per token, so $\mathrm{PPL} = e^{0.6578} = 1.93$. On average the model splits its certainty as if hesitating between about two equally plausible tokens.

Uniform prediction over the whole toy vocabulary gives $p = 1/K$ per token, so PPL $= K$ exactly. Here that is 8, the sanity-check ceiling of random guessing.

Sum versus mean: the product of probabilities shrinks with text length. The mean NLL and the PPL stay comparable across documents, because each divides out the number of tokens that produced it.

That comparability has a cost, which matters when you report a number from a paper. Neither the mean nor the PPL tells you how a single position behaved, and a model can lower its average while getting one frequent prefix badly wrong. Read the reported figure as a property of the corpus it was computed on, not of any one guess inside it.

*Source: Lec2, "Perplexity (PPL)".*

## 7. The one-step target rewards long-range dependence

The target is one step away. The input is the entire prefix. Two cards show the difference:

```text
prefix: The keys to the cabinet   target: are    (plural subject governs the verb)
prefix: The key to the cabinets   target: is     (singular subject governs the verb)
```

The verb agrees with the subject three words back, not with the nearest noun "cabinet". To lower the loss on these two cards, the model must learn relations across the whole context.

The one-step target rewards long-range dependence. A model that only counted the nearest word would miss the agreement in both cards.

*Source: Lec2, "The next token can depend on distant words", citing Linzen, Dupoux & Goldberg 2016.*

Every card feeds the same $\theta$. "The keys to the cabinet are", "The dogs near the house are" and "The key to the cabinets is" all pull the same weights.

That is why one small model absorbs millions of questions. Each question is a different prefix rather than a separate model, so the weights learn one conditional distribution and reuse it.

## 8. Masked prediction keeps the score and breaks the factorization

Two families supply targets from raw text. Table 5 compares them before the quiz names either.

| | GPT-style next-token | BERT-style masked prediction |
|---|---|---|
| What the model sees | only tokens before the target | the whole input, with a token blanked ($\tilde x$) |
| Where the target comes from | the token that actually came next, at every position | the original value of the hidden token, e.g. $\ell_2 = -\log p_\theta(2 \mid \tilde x)$ |
| What it enforces | a probability model of whole sequences (Section 2) | a probability for each position given both sides |
| Downstream use | generate by sampling, one token per step | add a task classifier and fine-tune |

**Optional: why it comes up.** Lecture 2 uses the contrast to place "next-token" among text-only objectives.

The masked variant breaks the autoregressive factorization by design, because it predicts one position from both sides.

So it is not a model of sequences in the Section 2 sense. Its per-position loss still uses the same $-\log$ scoring.

*Source: BERT (Devlin et al. 2019).*

## 9. A low training loss certifies only the training text

After training reaches a low loss, you know one thing: on training text, the model gives per-token NLL averaging $f_S(\theta)$.

You do not know what loss it would reach on text it never saw. Training loss and test loss can separate widely, and that gap is concept #13, the next one on your path.

Two further cautions, stated precisely.

First, during training the prefix is always true text, never the model's own earlier guesses. The model consumes its own output only at generation time, and that difference is where the guarantee ends: a model can score well on true prefixes and still drift when it feeds on itself, because one wrong token becomes context for the next.

Second, the floor $\mathbb{H}(q)$ is an average property of the data distribution. Text is not a die with fixed probabilities per prefix, so a perfect-model floor is a useful picture that no finite model attains. Both cautions bound the claim in the same direction: the reported loss certifies the training text and nothing beyond it.

## Summary

- The model assigns a probability to every vocabulary token at every position, and the observed token's probability sets that position's loss.
- The corpus mean NLL averages those per-position losses over every target token in the corpus.
- Pooling one prefix's cards gives the same number as cross-entropy, and the gap above the data entropy is what training can remove.
- Perplexity is the exponential of the mean loss, so it stays comparable across documents.
- A low training loss certifies only the text the model trained on.

> Takeaway: next-token training maximizes whole-text likelihood one position at a time, and the corpus mean NLL it reports certifies only the text it trained on.

## Key terms

Table 6 collects the terms this lecture defines, in its own words.

| term | meaning |
|---|---|
| prefix | the tokens before a position, written $x_{<t}$ |
| next-step probability | the model's probability for one token given the prefix, written $p_\theta(x_t \mid x_{<t})$ |
| negative log-likelihood | the penalty for one observed token, written $-\ln p_\theta(x_t \mid x_{<t})$ |
| corpus mean NLL | the average per-token loss over every target token in the corpus |
| perplexity | the exponential of the corpus mean NLL, read as an effective number of choices |

---

## Practice (ungraded)

This block is ungraded. No answer here is scored, and no item here appears in the session questions.

### Recall: one number from one probability

A prefix appears twice in the corpus, and the model gives the observed token probability 0.70 both times. What is the loss at that prefix?

**Answer.** The loss is $-\ln 0.70 = 0.3567$ nats. With one distinct answer, its frequency is 1, so the pooling route gives a single term at full weight.

### Apply: a doubled probability

Position 2 of document 1 has probability 0.30 on "cat". Raise it to 0.60. Does that position's loss halve?

**Answer.** It does not. The loss falls from $-\ln 0.30 = 1.2040$ to $-\ln 0.60 = 0.5108$.

The drop is 0.6931, which is $\ln 2$, so a doubled probability removes a fixed amount rather than a fixed fraction.

### Derive: pooling is averaging

Show that the pooled loss at prefix $C$ equals the average of its four per-token losses.

**Answer.** Three of the four positions cost 0.9163 and one costs 1.6094.

$$
\frac{3(0.9163) + 1(1.6094)}{4} = 1.0896
$$

The frequency $q(v)$ is each count divided by four, so pooling with $q$ as weight is the same average regrouped.
