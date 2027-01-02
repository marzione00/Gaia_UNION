---
unit: alberi-ed-ensemble-1
titolo: Decision trees
sottotitolo: A model that reads like a series of questions
volume: Cogitastra, galaxy of data and AI
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## The problem {#problema}

::: problema Binary questions and number of cases
Somebody thinks of an object. You can ask twenty questions answered yes or no. If you choose well, twenty are enough to tell apart more than a million objects. Can we play the same game with a flower, a patient, a loan application?
:::

The result is a **decision tree**: we start from the root, every answer chooses a branch, and at the bottom there is a leaf with the conclusion. Its merit is that a person can read it, and say where they disagree.

## The idea in words {#idea}

::: idea Triage in the emergency room
At the entrance of an emergency room a nurse asks a few questions, always in order. Are they breathing? Conscious? Bleeding? Every answer decides the next question, and after three or four a colour is assigned. Nobody calculates a weighted sum of twenty measurements: clear questions are needed, one at a time.
:::

The analogy has two limits.

- The questions of triage were written by doctors with a reason. Those of a tree are chosen by a calculation, and may work on the data for the wrong reasons.
- Triage is stable. A tree grown on slightly different data may begin with another question.

## The guided experiment {#esperimento}

::: previsione Tree with a single split
To separate the hundred petals, the calculation chooses a single question: “is the width more than $1.75$ cm?”. How many flowers end up on the wrong side?
( ) About forty.
( ) About twenty.
(x) Six.
( ) None.
>>> esito
Five *virginica* with a narrow petal and one *versicolor* with a wide one. It is the same result as logistic regression with two measurements, obtained with a threshold one can remember by heart.
:::

::: laboratorio alberi
{"vista":"albero"}
---
Raise the number of questions in a row and look at the tree and the regions together. Tap a point to follow its path. When do extra questions stop being useful?
:::

With three questions in a row the errors on the flowers seen fall to two. Leaving out one flower at a time and rebuilding the tree, it gets nine wrong instead of the seven of the tree with a single question.

## The formalism {#formalismo}

::: lettura Decision tree
{"w":432,"h":204,"items":[{"t":"line","p":[132,34,90,92],"c":"muted","w":2},{"t":"line","p":[132,34,192,92],"c":"muted","w":2},{"t":"line","p":[90,92,54,150],"c":"muted","w":2},{"t":"line","p":[90,92,126,150],"c":"muted","w":2},{"t":"circle","p":[132,34,5],"c":"ax"},{"t":"circle","p":[90,92,5],"c":"ax"},{"t":"text","p":[132,20],"s":"width ≤ 1.75 ?","size":14.5,"c":"ax"},{"t":"text","p":[84,74],"s":"length","size":14.5,"c":"ax","a":"end"},{"t":"text","p":[78,92],"s":"≤ 4.95 ?","size":14.5,"c":"ax","a":"end"},{"t":"circle","p":[54,150,11],"c":"force","parte":"c"},{"t":"text","p":[54,180],"s":"47:1","size":14.5,"c":"force","parte":"c"},{"t":"circle","p":[126,150,11],"c":"force2","parte":"c"},{"t":"text","p":[126,180],"s":"2:4","size":14.5,"c":"force2","parte":"c"},{"t":"circle","p":[192,92,11],"c":"force2","parte":"c"},{"t":"text","p":[192,122],"s":"1:45","size":14.5,"c":"force2","parte":"c"},{"t":"rect","vuoto":true,"p":[252,99.5,83.9,76.5],"c":"force","r":1,"parte":"r"},{"t":"rect","vuoto":true,"p":[335.9,99.5,88.1,76.5],"c":"force2","r":1,"parte":"r"},{"t":"rect","vuoto":true,"p":[252,23.0,172,76.5],"c":"force2","r":1,"parte":"r"},{"t":"circle","p":[325.1,131.0,4],"c":"force"},{"t":"circle","p":[316.5,122.0,4],"c":"force"},{"t":"circle","p":[264.9,167.0,4],"c":"force"},{"t":"circle","p":[295.0,140.0,4],"c":"force"},{"t":"circle","p":[290.7,158.0,4],"c":"force"},{"t":"circle","p":[312.2,149.0,4],"c":"force"},{"t":"circle","p":[342.3,113.0,4],"c":"force"},{"t":"circle","p":[338.0,122.0,4],"c":"force2"},{"t":"circle","p":[363.8,131.0,4],"c":"force2"},{"t":"circle","p":[372.4,113.0,4],"c":"force2"},{"t":"circle","p":[381.0,32.0,4],"c":"force2"},{"t":"circle","p":[376.7,68.0,4],"c":"force2"},{"t":"circle","p":[363.8,95.0,4],"c":"force2"},{"t":"circle","p":[406.8,68.0,4],"c":"force2"},{"t":"circle","p":[342.3,41.0,4],"c":"force2"},{"t":"circle","p":[359.5,68.0,4],"c":"force2"},{"t":"circle","p":[329.4,95.0,4],"c":"force"},{"t":"circle","p":[333.7,95.0,4],"c":"force2"},{"t":"text","p":[338,196],"s":"length","size":14,"c":"muted"},{"t":"text","p":[338,14],"s":"width ↑","size":14,"c":"muted"}]}
---
Two questions and three leaves: the same tree drawn as a path and as a map. Under every leaf, how many *versicolor* and how many *virginica* it contains.

$$f(x)=\sum_{m=1}^{M}\parte{c}{c_m}\,\parte{r}{[x\in R_m]}$$

[c] answer of the leaf : the most frequent class among its data, or their mean if we predict a number
[r] region : the rectangle of the points that give the same answers, and so reach the same leaf
:::

Every internal node asks “$x_j\le s$?”. Such a question cuts the space with a plane perpendicular to an axis, so the leaves are rectangles, or boxes with more measurements. Together they cover the whole space without overlapping.

**How large it is.** With $d$ questions in a row there are at most $2^d$ leaves. To isolate $M$ objects we need at least $\log_2M$: twenty questions are enough for $2^{20}=1\,048\,576$. A tree on real data is usually unbalanced, with long branches where the classes mix.

::: legge Invariance under increasing transformations
If a measurement $x_j$ is replaced by $g(x_j)$, where $g$ is increasing, the tree we obtain divides the data in the same way. Centimetres or inches, values or logarithms give the same tree.
:::

**When to stop.** Asking questions without end we arrive at leaves with a single example, and the error on the data seen goes to zero. Stopping early is risky, because a useless question may prepare an excellent one. It is better to grow a large tree and then **prune** it. A price $\alpha$ is given to every leaf, and we look for the subtree that minimises

$$\text{errors}(T)+\alpha\,|T|,$$

where $|T|$ is the number of leaves. As $\alpha$ grows we obtain a row of smaller and smaller trees, one inside the other. Which one to keep is decided by cross-validation.

| questions in a row | leaves | errors on those seen | errors leaving one out |
|---|---|---|---|
| $1$ | $2$ | $6$ | $7$ |
| $2$ | $4$ | $4$ | $8$ |
| $3$ | $6$ | $2$ | $9$ |
| without limit | $7$ | $1$ | $9$ |

One error remains even without a limit: two flowers with the same measurements belong to different species, and no question separates them.

::: approfondimento Origin of CART trees
In $1984$ Leo Breiman, Jerome Friedman, Richard Olshen and Charles Stone published the book that gave the method its shape, *Classification and Regression Trees*. It opens with a hospital in San Diego, where nineteen measurements were collected in the first twenty-four hours for every patient with a heart attack. The tree uses three: the lowest blood pressure recorded, the age, a sign in the rhythm of the heart. With those it separates the high-risk patients. The idea was older: already in $1963$ James Morgan and John Sonquist were dividing families this way in social surveys.
:::

## The proofs {#dimostrazione}

**There are at most $2^d$ leaves.** With $d=0$ there is a single leaf. One more question in a row replaces every leaf with two at most, so the bound doubles. $\square$

**The units.** A threshold between two consecutive values $a<b$ sends to one side the data with $x_j\le a$. If $g$ is increasing, $x_j\le a$ is equivalent to $g(x_j)\le g(a)$: the possible divisions of the data are the same, and any criterion based on the counts chooses the same one. $\square$

**The price of a branch.** Let $T_t$ be the branch under node $t$, with $|T_t|$ leaves, and let $R(t)$ be the error if the branch becomes a leaf. Keeping it costs $R(T_t)+\alpha|T_t|$, cutting it $R(t)+\alpha$. Cutting pays when

$$\alpha\ \ge\ g(t)=\frac{R(t)-R(T_t)}{|T_t|-1}.$$

Raising $\alpha$ from zero, the first branch to fall is the one with the smallest $g(t)$. We recalculate and go on: here is the row of trees, found without trying all the subtrees. $\square$

## Worked examples {#esempi}

::: esempio Reading a decision tree
First question: width $\le1.75$? If yes: length $\le4.95$? If yes, *versicolor* ($47$ out of $48$); if no, *virginica* ($4$ out of $6$). If the first answer is no: *virginica* ($45$ out of $46$). What does it say about $(5.0,\,1.7)$ and $(4.5,\,1.5)$?

**The first.** Narrow, long: *virginica*, with a small, mixed leaf. The confidence is $\tfrac46\approx 67\%$.

**The second.** Narrow, short: *versicolor*, $98\%$.

**The reading.** The shares of a leaf are its probabilities. With six examples they are worth little, and it is well to say so.
:::

::: esempio Pruning of a tree
The tree without limits has seven leaves and one error. Removing the branches one at a time we go to $6$ leaves with $1$ error, $3$ with $4$, $2$ with $6$, $1$ with $50$. At what prices do the passages happen?

**The calculation.** $\tfrac{1-1}{1}=0$; $\tfrac{4-1}{6-3}=1$; $\tfrac{6-4}{1}=2$; $\tfrac{50-6}{1}=44$.

**The reading.** Between $2$ and $44$ the tree with one question always wins. Such a wide interval signals that the first question matters and the others little.
:::

::: esempio Oblique boundary approximated by steps
In the unit square the class is “high” if $x+y>1$. How much area does a tree with one question get wrong? And with $k$ equal vertical strips, each with its own threshold on $y$?

**One question.** $x\le\tfrac12$: two triangles of area $\tfrac18$ remain, in all $\tfrac14$.

**The strips.** In each, $\tfrac1k$ wide, the threshold in the middle leaves two small triangles of base and height $\tfrac1{2k}$: in all $k\cdot2\cdot\tfrac1{8k^2}=\tfrac1{4k}$.

**The reading.** To halve the error we need twice as many leaves. With the column $x+y$ a single question is enough.
:::

```python A tree written as pairs
tree = ("width", 1.75,
          ("length", 4.95, "versicolor", "virginica"),
          "virginica")

def answer(node, flower):
    while isinstance(node, tuple):
        measure, threshold, yes, no = node
        node = yes if flower[measure] <= threshold else no
    return node

def rules(node, so_far=()):
    if not isinstance(node, tuple):
        print("; ".join(so_far), "->", node)
        return
    measure, threshold, yes, no = node
    rules(yes, so_far + (f"{measure} <= {threshold}",))
    rules(no, so_far + (f"{measure} > {threshold}",))

rules(tree)
for l, w in ((5.0, 1.7), (4.5, 1.5), (4.8, 1.8)):
    print(l, w, answer(tree, {"length": l, "width": w}))
>>> uscita
width <= 1.75; length <= 4.95 -> versicolor
width <= 1.75; length > 4.95 -> virginica
width > 1.75 -> virginica
5.0 1.7 virginica
4.5 1.5 versicolor
4.8 1.8 virginica
```

Every leaf translates into a rule “if, and if, then”. It is the reason why a small tree can be discussed with whoever knows the problem.

## Common mistakes {#errori}

::: errore First split read as a cause
The question at the top is the one that best divides these data. It may be the reflection of another quantity nobody has measured, and changing its value may leave everything as before.
:::

::: errore Excluded variable believed irrelevant
If two measurements say almost the same thing, the tree uses one and the other disappears. Removing the first, the second takes its place and the result changes little.
:::

::: errore Zero error on the training data
A tree without limits almost always reaches zero errors on the data it grew on, even if the classes were assigned at random. That number describes its memory.
:::

## Exercises {#esercizi}

::: esercizio Classification with a tree [base]
A tree asks: temperature $>38$? If no, “home”. If yes: cough? If yes “visit”, if no “tests”. How many regions are there? What is said to someone with $38.5$ and no cough, and to someone with $37$ and a cough?
>>> soluzione
**The regions** are three, as many as the leaves.
---
**The answers.** “Tests” to the first. “Home” to the second: about the cough, below $38$ degrees, the tree does not ask.
:::

::: esercizio Minimum number of questions [base]
How many yes-or-no questions are needed, at least, to tell apart $100$ objects? And the words of a dictionary with $60\,000$ entries? With how many leaves does a tree with eight questions in a row stop?
>>> soluzione
**A hundred.** $2^6=64<100\le128=2^7$: seven.
---
**The dictionary.** $2^{15}=32\,768$ and $2^{16}=65\,536$: sixteen. **Eight questions.** At most $256$ leaves.
:::

::: esercizio Cost complexity of a branch [medio]
A node with $30$ errors, if it becomes a leaf, has under it a branch with $4$ leaves and $18$ errors. Another has $12$ as a leaf, and a branch with $2$ leaves and $9$ errors. Which is pruned first? At what price do both fall?
>>> soluzione
**The prices.** $\tfrac{30-18}{3}=4$ and $\tfrac{12-9}{1}=3$.
---
**The order.** First the second, at $\alpha=3$. From $\alpha=4$ on both fall.
:::

::: esercizio Regression tree [medio]
Five houses have areas $50$, $60$, $80$, $120$, $150$ square metres and prices $100$, $110$, $150$, $240$, $260$ thousand euros. With a single question, which threshold makes the sum of squared deviations inside the two leaves smallest: $70$ or $100$? What does the tree answer for a house of $300$ square metres?
>>> soluzione
**Seventy.** Means $105$ and $216.7$: deviations $50$ and $6866.7$, in all about $6917$.
---
**One hundred.** Means $120$ and $250$: deviations $1400$ and $200$, in all $1600$. One hundred wins.
---
**Three hundred metres.** The tree answers $250$, as for a house of $121$: outside the data its prediction is flat.
:::

::: esercizio Number of leaves for random classes [avanzato]
You have $n$ points, all with different values of the first measurement, and classes assigned at random. Show that there is a tree without errors with at most $n$ leaves, and that the number of questions in a row can be reduced to $\lceil\log_2n\rceil$. How many different divisions can the first question choose, with $p$ measurements?
>>> soluzione
**Without errors.** We sort the points and put a threshold between every pair of neighbours: $n-1$ questions, $n$ leaves with one point each.
---
**In a few questions.** We always cut in half. After $d$ questions at most $\lceil n/2^d\rceil$ points remain in every region, a single one when $2^d\ge n$.
---
**The first questions.** Every measurement with all different values offers $n-1$ divisions: at most $p(n-1)$.
:::

## Did you get it? {#domande}

::: domanda Invariance to units
Before growing a tree, a colleague divides every measurement by its standard deviation. What changes?
( ) The tree improves, because the measurements become comparable. | It happens with neighbours. Here every question concerns a single measurement.
( ) The first question, which moves to the largest measurement. | The choice depends on the counts of the classes, and those stay.
(x) The numbers written in the questions; the divisions of the data stay the same. | Only the order of the values counts.
:::

::: domanda Instability of a tree
You remove ten data out of a hundred, rebuild the tree and the first question is different. What has probably happened?
( ) There is an error in the program. | With different data a different result is legitimate.
(x) Two questions were worth almost the same, and few data decided between them. | It is the typical instability of trees: here width and length gain $0.390$ and $0.374$.
( ) The ten data removed were wrong. | Any ten data are enough, if the race is close.
:::

::: domanda Leaf with a single datum
A leaf contains a single datum, of class A. For a new case that falls into it the tree declares “A, at $100\%$”. How do you read it?
(x) As a hypothesis resting on a single case. | This is why we prune, or ask for a minimum number of data per leaf.
( ) As a certainty, because there are no others in the leaf. | A single example cannot show how often the class changes around there.
( ) As an error: a leaf with one datum cannot answer. | It answers, and may even be right. What is missing is a measure of trust.
:::

## Summary and links {#sintesi}

::: sintesi What to take away
- A decision tree is a row of yes-or-no questions; every leaf is a rectangle with an answer.
- The orders of the values count: the units of measurement are irrelevant.
- Left to grow it learns by heart. We prune it by giving every leaf a price, chosen by validation.
- It is readable and unstable: a few different data may change the first question.
:::

**Before this lesson**: [Cross-validation](unit:impostazione-e-validazione-3); [The Bayes rule and nearest neighbours](unit:classificazione-1).

**After this lesson**: [Splitting criteria](unit:alberi-ed-ensemble-2).

**Further reading**: L. Breiman, J. Friedman, R. Olshen, C. Stone, *Classification and Regression Trees*, 1984; G. James, D. Witten, T. Hastie, R. Tibshirani, *An Introduction to Statistical Learning*, chapter 8.
