---
status: draft
concept: 11
---
# Cross-entropy at one prefix

You can compute one prefix's loss by hand from two lists, and say how far the model's number sits above the floor the data sets.

Every later number in the course builds on this one. The training loss, perplexity, and the KL gap all build on the per-position loss defined here.

Three parts carry the section: the prefix, the target, and the model's probability for the target.

- Section 1 collects the data.
- Section 2 defines the loss.
- Sections 3 and 4 read the number.
- Section 5 catches a slip.

Prerequisite: concept 10, softmax. It supplies the probabilities this section takes as given.

![Figure 1. Where this section sits: softmax supplies the probabilities, this section turns them into one number, and perplexity is the exponential of that number](diagrams/section-map.svg)

## 1. The data for one prefix

A prefix is a question. Every place it appears asks that question again. Here the prefix is "The", and the corpus asks it four times.

```text
The cat sat on the mat
The cat drank the milk
The cat slept all day
The mat was by the door
```

Three answers are "cat". One is "mat". That count is the whole of the data at this prefix.

The loss measures this count and nothing else.

*Source: `docs/examples/lecture-12-next-token-rewrite.md`, section 5.*

The model never sees this list. It sees the prefix and returns one probability for every token in the vocabulary.

The data picks out two of those tokens. Every other token carries count zero, and its probability still shapes the two that do.

## 2. The loss at one position

Feed the prefix to the model. Read one number: the probability of the answer that really came next. Write it p(v | C), with C the prefix and v the answer.

![Figure 2. One position: the prefix passes through the model to a distribution, and the target token's probability sets the loss](diagrams/prefix-loss.svg)

The four steps in Figure 2 are one position. A prefix with four positions runs them four times.

**Step 1: score one answer.** The model gives "cat" 0.40 after "The". The loss for that position is the negative log of that probability, with ln the natural logarithm:

$$
\ell_{\text{cat}} = -\ln 0.40 = 0.9163 \ \text{nats}

$$

**Step 2: score the other answer.** The model gives "mat" 0.20. Its positions cost more:

$$
\ell_{\text{mat}} = -\ln 0.20 = 1.6094

$$

**Step 3: compare the two losses.** The second probability is half the first. Its loss is 0.6931 higher, and 0.6931 is ln 2. A halved probability adds a fixed amount, because a log turns a product into a sum.

Table 1 collects the two answers. The frequency q(v) is the count divided by four, so it says how often the corpus asks for each one:


| token | count | $q(v)$ | $p(v \mid C)$ | $-\ln p$ |
| ------- | ------: | -------: | --------------: | ---------: |
| cat   |     3 |   0.75 |          0.40 |   0.9163 |
| mat   |     1 |   0.25 |          0.20 |   1.6094 |

*All values are rounded to four decimals. The gap in section 4 uses full precision, so subtracting the two printed values gives 0.5273 instead of 0.5272.*

## 3. One number for the prefix

Why do two different routes reach one number? The four positions and the two answers hold the same arithmetic, regrouped.

**First route: average the four positions.** Each position enters with the same weight:

$$
\frac{3(0.9163) + 1(1.6094)}{4} = 1.0896

$$

**Second route: pool the two answers by frequency.** Each answer enters with its count as weight:

$$
0.75(0.9163) + 0.25(1.6094) = 1.0896

$$

The mapping is exact. Three positions of cost 0.9163 divide by four into the weight 0.75.

One position of cost 1.6094 divides into 0.25. The second line is the first line with each count replaced by its frequency.

## 4. What the number means

If the model matched the data, each probability would equal its frequency. The loss would fall to a value that the data alone sets:

$$
H(q) = -0.75 \ln 0.75 - 0.25 \ln 0.25 = 0.5623

$$

This value is the entropy of the answers at this prefix. The model's 1.0896 is 1.94 times the floor. Every nat of the 0.5272 gap above the floor is the part training can remove.

No model goes below the floor, because the data sets the floor, not the fit.

## 5. A slip to avoid

Equal weight for two answers looks fair. It is wrong. This line averages the two rows of Table 1 and ignores how often each one occurs:

$$
\frac{0.9163 + 1.6094}{2} = 1.2629

$$

The prefix asked for "cat" three times, so "cat" carries three quarters of the weight. The unweighted mean counts it once, as if the corpus held one of each.

## Summary

- The data at one prefix is a count over the answers that follow it.
- One position's loss is the negative log of the true answer's probability.
- Averaging over positions and weighting by frequency reach one number.
- Equal weights for unequal counts is the standard mistake.

> Takeaway: the loss at a prefix is the frequency-weighted average of each answer's negative log probability, and training can lower it only to the entropy of the data.

## Key terms


| term                  | meaning                                                        |
| ----------------------- | ---------------------------------------------------------------- |
| prefix                | the tokens before a position                                   |
| next-step probability | the model's probability for one answer, written $p(v \mid C)$  |
| cross-entropy         | the frequency-weighted average of the negative log probability |
| entropy floor         | the loss a model reaches when its probabilities match the data |
| nat                   | the unit of a loss built on natural logarithms                 |

---

## Practice (ungraded)

This block is ungraded. No answer here is scored, and no item here appears in the session questions.

### 1. Recall: one answer only

The prefix "The keys" appears twice, and "are" follows both times. The model gives "are" probability 0.70. What is this prefix's loss?

**Answer.** The loss is −ln 0.70 = 0.3567 nats. With one distinct answer, its frequency is 1, so the pooling route gives a single term at full weight.

Both routes collapse to the same number, which is why a prefix with one answer is a poor test of the two routes.

### 2. Apply: a confident model on the common answer

The model raises p(cat | C) to 0.60 and drops p(mat | C) to 0.05. Does this prefix's loss fall?

**Answer.** It does not. The pooled loss is 0.75 × 0.5108 + 0.25 × 2.9957 = 0.3831 + 0.7489 = 1.132, above the earlier 1.0896.

The common answer improved and the rare answer was crushed. The log charges more for the crush than it refunds for the improvement.
