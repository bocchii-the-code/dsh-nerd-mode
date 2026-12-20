---
status: draft
concept: 11
---

# Cross-entropy at one prefix

You can compute one prefix's loss by hand from two lists, and say how far the model's number sits above the floor the data sets.

This section exists because every later number in the course is built from it. The training loss, perplexity, and the KL gap all restate the per-position loss defined here.

Sections 1 and 2 build the number. Sections 3 and 4 read it. Section 5 catches a slip that costs marks.

Prerequisite: concept 10, softmax. It supplies the probabilities this section takes as given.

![Figure 1. Where this section sits: softmax supplies the probabilities, this section turns them into one number, and perplexity is the exponential of that number](diagrams/section-map.svg)

## 1. The data for one prefix

A prefix is a question, and every place it appears asks that question again. Here the prefix is "The", and the corpus asks it four times.

```text
The cat sat on the mat
The cat drank the milk
The cat slept all day
The mat was by the door
```

Three answers are "cat". One is "mat". That count is the whole of the data at this prefix, and it is the only thing the loss is measured against.

*Source: `docs/examples/lecture-12-next-token-rewrite.md`, section 5.*

The model never sees this list as a list. It sees the prefix and returns one probability for every token in the vocabulary. The data picks out two of those tokens. Every other token carries count zero, and its probability still shapes the two that do not.

## 2. The loss at one position

Feed the prefix to the model and read one number: the probability of the answer that really came next. Write that probability p(v | C), with C the prefix and v the answer.

![Figure 2. One position: the prefix passes through the model to a distribution, and the target token's probability sets the loss](diagrams/prefix-loss.svg)

The four steps in Figure 2 are one position. A prefix with four positions runs them four times, once per answer.

**Step 1: score one answer.** The model gives "cat" probability 0.40 after "The". The loss for one such position is the negative log of that probability:

$$
\ell_{\text{cat}} = -\ln 0.40 = 0.9163
$$

**Step 2: score the other answer.** The model gives "mat" 0.20, so its positions cost more:

$$
\ell_{\text{mat}} = -\ln 0.20 = 1.6094
$$

**Step 3: notice what halving does.** The second answer's probability is half the first, and its loss is 0.6931 higher, which is ln 2. A halved probability adds a fixed amount, because a log turns a product into a sum.

Table 1 collects the two distinct answers. The frequency q(v) is the count divided by four, so it says how often the corpus asks for each one:

| token | count | $q(v)$ | $p(v \mid C)$ | $-\ln p$ |
|---|---:|---:|---:|---:|
| cat | 3 | 0.75 | 0.40 | 0.9163 |
| mat | 1 | 0.25 | 0.20 | 1.6094 |

*All values are rounded to four decimals. The gap in section 4 uses full precision, so subtracting the two printed values gives 0.5273 instead of 0.5272.*

## 3. One number for the prefix

Two routes reach the same total. The first averages the four positions. The second pools the two answers and weights each one by its frequency from Table 1.

$$
\frac{3(0.9163) + 1(1.6094)}{4} = 1.0896
$$

$$
0.75(0.9163) + 0.25(1.6094) = 1.0896
$$

The two lines regroup the same four positions. Dividing by four turns three of them into the weight 0.75 and one into the weight 0.25.

## 4. What the number means

If the model matched the data, each answer's probability would equal its frequency. The loss would fall to a value that depends on the data alone:

$$
H(q) = -0.75 \ln 0.75 - 0.25 \ln 0.25 = 0.5623
$$

This value is the entropy of the answer distribution at this prefix. The model's 1.0896 sits 0.5272 nats above it. That gap is the part training can remove. No model goes below the floor, because the floor comes from the data, not from the fit.

## 5. A slip to avoid

Equal weight for the two answers looks fair and is wrong. This line averages the two rows of Table 1 and ignores how often each one occurs:

$$
\frac{0.9163 + 1.6094}{2} = 1.2629
$$

The prefix asked for "cat" three times, so "cat" carries three quarters of the weight. The unweighted mean counts it once, as if the corpus held one of each.

## Summary

- The data at one prefix is a count over the answers that follow it.
- One position's loss is the negative log of the probability the model gave the true answer.
- Averaging over positions and weighting by frequency reach the same number.
- The data sets a floor at its entropy, and training removes only the gap above it.
- Equal weights for unequal counts is the standard mistake.

## Key terms

| term | meaning |
|---|---|
| prefix | the tokens before a position |
| next-step probability | the model's probability for one answer, written $p(v \mid C)$ |
| cross-entropy | the frequency-weighted average of the negative log probability |
| entropy floor | the loss a model reaches when its probabilities match the data |
| nat | the unit of a loss built on natural logarithms |

---

## Practice (ungraded)

This block is ungraded. No answer here is scored, and no item here appears in the session questions.

### 1. Recall: one answer only

The prefix "The keys" appears twice, and "are" follows both times. The model gives "are" probability 0.70. What is this prefix's loss?

**Answer.** The loss is −ln 0.70 = 0.3567 nats. With one distinct answer, its frequency is 1, so the pooling route gives a single term at full weight. Both routes collapse to the same number, which is why a prefix with one answer is a poor test of the two routes.

### 2. Apply: a confident model on the common answer

The model raises p(cat) to 0.60 and drops p(mat) to 0.05. Does this prefix's loss fall?

**Answer.** It does not. The pooled loss is 0.75 × 0.5108 + 0.25 × 2.9957 = 0.3831 + 0.7489 = 1.132, above the earlier 1.0896. The common answer improved and the rare answer was crushed. The log charges more for the crush than it refunds for the improvement.
