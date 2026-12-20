# Paragraph types

A lecture is hard to follow when a paragraph states a fact the reader cannot use. The reader follows every sentence and still cannot say why the step exists.

Six paragraph types carry the parts of an argument that a statement of fact leaves out. Read this file before you write the first teaching paragraph, and give each paragraph one type.

Every model below teaches next-token prediction, the concept of `docs/examples/lecture-12-next-token-rewrite.md`. Read the two together so the fragments and the full lecture show one subject.

## Why it exists

Use it when the reader is about to meet a definition and has no place to put it.

A model that scores only whole texts has no way to learn from one. Each text arrives as a fresh example with no shared weights, so nothing learned on one reaches the next. Next-token prediction removes that waste: it asks the same question at every position, and every answer moves the same numbers.

It supplies the failure that gives the concept a slot in the reader's head.

## How it works

Use it when the concept is a mechanism with ordered parts, and the reader must be able to run it.

At each position the model reads the tokens so far and places one probability on every token in the vocabulary. The probability it gave the token that actually appeared becomes that position's score, and the negative log of that probability becomes the cost. Training lowers the cost, which raises the probability, and the same weights serve every position.

It supplies the order of the moves and the job of each one.

## One worked instance

Use it directly after an abstract form, so the reader can map one concrete case onto it.

Take the document "The cat sat" followed by the end marker, four positions in all. At position 2 the prefix is "The" and the observed token is "cat", so a probability of 0.30 on "cat" sets the cost at 1.2040 nats. The four costs average to 0.6578 nats per token, which is the corpus mean for this one document. A corpus of a billion tokens reports on the same scale, because the unit divides out the length.

It supplies the correspondence between each part of the form and each part of the instance.

## The wrong answer it kills

Use it where the reader would form a plausible but wrong picture, before the next section leans on the right one.

A common guess is that the model predicts a whole sentence and then receives one grade for the sentence. Run both pictures on one document and the guess fails at a measurable place: a whole-sentence average weights a long sentence more, while a per-position average weights every position the same. That difference decides which quantity a reported loss names.

It supplies the separating case, so the reader abandons the guess instead of holding both pictures.

## Where it stops

Use it at the end of a claim that carries a bound, a condition, or a range of validity.

The average holds only on the text the model trained on. Training loss and held-out loss can separate widely once the model meets text it never saw, and that gap is the subject of the next concept. A perfect-model floor of the data entropy is a picture no finite model reaches, because text carries no fixed probability per prefix.

It supplies the condition under which the claim fails, as a comparison rather than a hedge.

## How it hands off

Use it to close a step and open the next, so the reader knows what is now given.

Every position now carries a cost, and the corpus average combines them into one number. What remains is to read that number in three units. The sum, the mean, and the perplexity answer different questions about the same fit, and the next section keeps them apart.

It supplies the state the next step starts from, so the reader does not rebuild it.

## What to do with a paragraph that fits no type

A paragraph that fits no type states a fact and stops. Give it the reason, the instance, or the limit that its neighbours need, or delete it.

Do not force every type into every section. A short section may honestly need two. A section that needs none is a list, and a list belongs in a table.
