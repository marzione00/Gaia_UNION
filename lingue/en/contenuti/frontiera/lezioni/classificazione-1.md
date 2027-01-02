---
unit: classificazione-1
titolo: The Bayes rule and nearest neighbours
sottotitolo: Asking the neighbours, and the limit nobody beats
volume: Cogitastra, galaxy of data and AI
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## The problem {#problema}

::: problema Classification of an iris from its petals
You have the petals of a hundred irises: fifty *versicolor* and fifty *virginica*, each with length and width. You find a new flower, with a petal $5.0$ cm long and $1.7$ wide. To which species do you assign it?
:::

The answer is a category, and this changes the game. An error loses its size, because the species is right or wrong. What we learn is a **border**, which divides the plane of the petals into two zones.

## The idea in words {#idea}

::: idea Asking around
You arrive in a town where half the people say “roll” and the other half “bun”. To know which word is used in the street where you are, you ask the nearest houses and follow the majority. If you listen to one house only you may find a newcomer. If you listen to the whole town you get the same answer everywhere.
:::

The **nearest-neighbour** method does exactly this. It keeps all the examples in memory, measures the distances, counts the votes of the $k$ nearest. There is nothing else to learn.

The analogy has two limits.

- In a town everyone knows what “near” means. Between two flowers it depends on the units: measuring the widths in millimetres and the lengths in centimetres, almost only the widths count.
- In a street the neighbours are really near. With a hundred measurements for each case, even the nearest one is far away.

## The guided experiment {#esperimento}

::: previsione Choice of the number of neighbours
On the hundred petals, judging every flower with the other ninety-nine, which choice of $k$ makes the most mistakes?
( ) $k=1$, because it listens to one neighbour only.
( ) $k=5$, which is in between.
(x) $k=45$, because it listens to half the meadow.
( ) They all make the same mistakes, because the data are the same.
>>> esito
The mistakes are $7$ with one neighbour, $6$ from three to fifteen neighbours, $9$ with forty-five. In this meadow the choice weighs little, because the two species mix only along the border. In the laboratory's other collections the differences are much larger.
:::

::: laboratorio classifica
{"vista":"vicini","scelte":[{"nome":"petals","dati":"petali","k":1},{"nome":"moons","dati":"lune","k":1},{"nome":"rings","dati":"anelli","k":1},{"nome":"blobs","dati":"macchie","k":1}]}
---
Tap the plane to question a point. Then raise $k$ and watch the islands disappear from the border. With the rings, what happens when $k$ is very large?
:::

With the blobs, a single neighbour gets $16.9\%$ of the thousand new points wrong, fifteen get $11.9\%$ wrong. With the rings it pays to listen to few: one neighbour gets $1.1\%$ wrong, and with forty-five the answer becomes the same everywhere, wrong half the time.

## The formalism {#formalismo}

A case has measurements $x$ and a class $y$ among $1,\dots,K$. A classification rule assigns to every $x$ a class $f(x)$, and its risk is the probability of being wrong, $P(f(x)\ne y)$.

::: legge Optimality of the Bayes rule
If we knew the probabilities $p_c(x)=P(y=c\mid x)$, the rule that at every point chooses the most likely class would have the smallest risk of all: $R^*=1-E\big[\max_c\,p_c(x)\big]$. It is called the **Bayes** rule.
:::

$R^*$ is a floor. Where two species have identical petals, no method tells them apart, and the only remedy is to measure something else.

**The neighbours as an estimate.** Among the $k$ examples nearest to $x$, the share of those of class $c$ is an estimate of $p_c(x)$. The rule chooses the highest share.

::: lettura The vote of the neighbours
{"w":424,"h":196,"items":[{"t":"circle","vuoto":true,"p":[132,100,60],"c":"accent","parte":"q"},{"t":"circle","vuoto":true,"p":[28,140,6],"c":"force"},{"t":"circle","vuoto":true,"p":[40,64,6],"c":"force"},{"t":"circle","vuoto":true,"p":[62,34,6],"c":"force"},{"t":"circle","vuoto":true,"p":[58,166,6],"c":"force"},{"t":"circle","vuoto":true,"p":[224,70,6],"c":"force2"},{"t":"circle","vuoto":true,"p":[236,134,6],"c":"force2"},{"t":"circle","vuoto":true,"p":[210,162,6],"c":"force2"},{"t":"circle","vuoto":true,"p":[202,38,6],"c":"force2"},{"t":"circle","vuoto":true,"p":[118,20,6],"c":"force"},{"t":"circle","vuoto":true,"p":[244,96,6],"c":"force2"},{"t":"line","p":[132,100,98,122],"c":"muted","w":1.2,"parte":"q"},{"t":"circle","p":[98,122,7],"c":"force","parte":"u"},{"t":"line","p":[132,100,144,60],"c":"muted","w":1.2,"parte":"q"},{"t":"circle","p":[144,60,7],"c":"force","parte":"u"},{"t":"line","p":[132,100,172,114],"c":"muted","w":1.2,"parte":"q"},{"t":"circle","p":[172,114,7],"c":"force2","parte":"u"},{"t":"line","p":[132,100,114,70],"c":"muted","w":1.2,"parte":"q"},{"t":"circle","p":[114,70,7],"c":"force","parte":"u"},{"t":"line","p":[132,100,162,140],"c":"muted","w":1.2,"parte":"q"},{"t":"circle","p":[162,140,7],"c":"force2","parte":"u"},{"t":"line","p":[132,100,86,92],"c":"muted","w":1.2,"parte":"q"},{"t":"circle","p":[86,92,7],"c":"force","parte":"u"},{"t":"line","p":[132,100,138,134],"c":"muted","w":1.2,"parte":"q"},{"t":"circle","p":[138,134,7],"c":"force2","parte":"u"},{"t":"circle","p":[132,100,5],"c":"accent"},{"t":"text","p":[330,66],"s":"4 / 7","size":24,"c":"force","parte":"u"},{"t":"text","p":[330,88],"s":"votes for the first","size":15,"c":"force","parte":"u"},{"t":"text","p":[330,134],"s":"3 / 7","size":24,"c":"force2","parte":"u"},{"t":"text","p":[330,156],"s":"votes for the second","size":15,"c":"force2","parte":"u"}]}
---
Seven neighbours: four votes for the first class, three for the second. The first wins.

$$\hat p_c(x)=\parte{q}{\frac1k\sum_{i\in N_k(x)}}\parte{u}{[y_i=c]},\qquad \hat f(x)=\arg\max_c\hat p_c(x)$$

[q] mean over the neighbours : $N_k(x)$ is the set of the $k$ examples nearest to $x$
[u] vote : it is $1$ if the example is of class $c$, otherwise $0$
:::

The knob is $k$. Few neighbours: high variance, jagged border. Many neighbours: high bias, a border that is smooth and partly erased. With two classes an odd $k$ is convenient, because it avoids ties.

::: legge Risk of the nearest neighbour
When the examples become infinitely many, the risk of the rule with a single neighbour tends to a value $R_1$ with $R^*\le R_1\le 2R^*(1-R^*)$ in the case of two classes.
:::

**Distance is a choice.** Before measuring we bring every column to the same scale, dividing it by its deviation. Useless columns add random distance and confuse the neighbours: here, unlike in regression, no coefficient can switch them off.

**Loneliness in many dimensions.** To find $1\%$ of the examples, scattered in a cube, we need a small cube whose side is $1\%$ of the side in one dimension, $10\%$ in two, $63\%$ in ten, $95\%$ in a hundred. A neighbourhood that occupies almost the whole space has stopped being a neighbourhood.

::: approfondimento Anderson's and Fisher's data
The measurements of the irises were collected by the botanist Edgar Anderson, partly on the Gaspé Peninsula, in Canada. In $1936$ Ronald Fisher used them to show how to combine several measurements into one that separates the groups. Since then almost every course and every program has used them as a first example. Anderson was studying a botanist's question: *versicolor* might have been born from the cross of *virginica* with another species, and its petals of intermediate size were a clue.
:::

## The proofs {#dimostrazione}

**The Bayes rule.** For fixed $x$, whoever chooses class $c$ is wrong with probability $1-p_c(x)$. The smallest value is obtained with the class of highest probability. What is best at every point is best on average. $\square$

**A single neighbour.** With infinitely many examples the neighbour is practically at the same point $x$, and its class is drawn with the same probabilities $p$ and $1-p$, independently. We are wrong when the two classes differ: $2p(1-p)$. Let $r=\min(p,1-p)$ be the Bayes risk at $x$. Then $2p(1-p)=2r(1-r)$.

Taking the mean over $x$: $R_1=2E[r]-2E[r^2]$. Since $E[r^2]\ge E[r]^2$, we have $R_1\le 2R^*(1-R^*)$. Moreover $2r(1-r)\ge r$, because $r\le\tfrac12$, so $R_1\ge R^*$. $\square$

## Worked examples {#esempi}

::: esempio Vote of five neighbours
The new flower has petal $(5.0,\,1.7)$. The nearest example is a *versicolor* with the same measurements. Then come four examples at equal distance: a *versicolor* $(5.1,\,1.6)$ and three *virginica*, two with $(4.9,\,1.8)$ and one with $(5.1,\,1.8)$. What changes listening to one neighbour or five?

**One neighbour.** The distance from the first is zero: *versicolor*.

**Five neighbours.** The other four are at $\sqrt{0.1^2+0.1^2}\approx 0.14$: three votes to two for *virginica*.

**The reading.** That first flower is a *versicolor* with the petals of a *virginica*. A single neighbour trusts an exception.
:::

::: esempio Dependence on the units of measurement
Three houses: A has $100$ m² and $2$ bathrooms, B has $103$ and $2$, C has $101$ and $5$. Which is the most similar to A?

**As they are.** $AB=3$ and $AC=\sqrt{1+9}\approx 3.2$: almost level.

**On the same scale.** If the deviation of the areas is $30$ m² and that of the bathrooms $0.8$, then $AB=0.10$ and $AC=\sqrt{0.03^2+3.75^2}\approx 3.75$.

**The reading.** Three square metres are a trifle, three more bathrooms are another house. Only the second measure knows it.
:::

::: esempio Bayes error of two normal classes
Two groups of equal size have a normal measurement with deviation $1$ and means $0$ and $1.8$. What is the best rule, and how much does it err?

**The border.** The two densities are equal halfway: $x=0.9$.

**The error.** $P(Z>0.9)\approx 0.184$ for both groups.

**The reading.** A machine that with this measurement alone declares $10\%$ of errors has made a mistake in counting them.
:::

```python The floor and the neighbours
from random import Random

chance = Random(5)

def draw(n):
    c = [chance.randrange(2) for _ in range(n)]
    return sorted((chance.gauss(1.8 * v, 1), v) for v in c)

examples, new = draw(400), draw(2000)

def error(rule):
    return sum(rule(x) != c for x, c in new) / len(new)

def neighbours(k):
    def rule(x):
        p = sorted(examples, key=lambda e: abs(e[0] - x))[:k]
        return int(2 * sum(c for _, c in p) > k)
    return rule

print("Bayes      ", f"{error(lambda x: int(x > 0.9)):.3f}")
for k in (1, 5, 25, 101):
    print(f"k = {k:<7}", f"{error(neighbours(k)):.3f}")
>>> uscita
Bayes       0.196
k = 1       0.254
k = 5       0.209
k = 25      0.198
k = 101     0.194
```

Even with the truth in hand we err almost one time in five. A single neighbour pays more, and stays below twice the floor. With many neighbours we reach it, give or take the luck of the two thousand cases.

## Common mistakes {#errori}

::: errore Variables with inhomogeneous units
A column in grams and one in kilograms weigh differently in the distance, and the column with the larger numbers decides alone. Before measuring we divide every column by its deviation, calculated only on the data we learn from.
:::

::: errore Error on seen data with one neighbour
With $k=1$ it is always zero, because every example finds itself. We judge excluding the point, or with data set aside.
:::

::: errore Irreducible error ignored
If two cases with the same measurements belong to different classes, one of the two answers will be wrong. We can measure something else, or accept the floor.
:::

## Exercises {#esercizi}

::: esercizio Classification as $k$ varies [base]
The distances from the new case and the classes are: $0.2$ A; $0.5$ B; $0.6$ B; $0.9$ A; $1.1$ A. What does the rule answer with $k=1$, $3$, $5$? What are the shares of A?
>>> soluzione
**One.** A, with share $1$.
---
**Three.** B, with a share of A equal to $\tfrac13$. **Five.** A, with share $\tfrac35$.
:::

::: esercizio Risk of the Bayes rule [base]
In one zone of the plane $P(\text{virginica}\mid x)=0.85$. What does the best rule answer, and with what probability is it wrong? And a rule with a single neighbour and infinitely many examples?
>>> soluzione
**The best.** It answers *virginica* and is wrong with probability $0.15$.
---
**One neighbour.** $2\cdot0.85\cdot0.15=0.255$, less than twice $0.15$.
:::

::: esercizio Curse of dimensionality [medio]
The examples fill uniformly a cube of side $1$ in $d$ dimensions. What is the side of the small cube that contains a tenth of them, for $d=1,2,5,20$?
>>> soluzione
**The formula.** $\ell^d=0.1$, so $\ell=0.1^{1/d}$.
---
**The values.** $0.10$, $0.32$, $0.63$, $0.89$.
:::

::: esercizio Optimal rule with unequal costs [medio]
Taking a poisonous mushroom for a good one costs $100$, throwing away a good one costs $1$. At one point $P(\text{poisonous})=p$. For which $p$ does it pay to throw it away?
>>> soluzione
**The two expected costs.** Keeping it costs $100p$, throwing it away $1-p$.
---
**The comparison.** We throw it away if $1-p<100p$, that is $p>\tfrac1{101}\approx 0.0099$. The most likely class may be the wrong answer to give.
:::

::: esercizio Consistency of the nearest neighbours [avanzato]
Explain why, to approach the floor with infinitely many examples, we need both $k\to\infty$ and $\tfrac kn\to0$. What goes wrong if one is missing?
>>> soluzione
**The variance.** The share $\hat p_c$ is a mean of $k$ votes, with variance about $\tfrac{p_c(1-p_c)}k$: it vanishes only if $k\to\infty$.
---
**The bias.** The neighbours must be near $x$: the neighbourhood contains a fraction $\tfrac kn$ of the examples, and shrinks only if that fraction tends to zero.
---
**If the first is missing** we stay at the risk $R_1$ of few neighbours. **If the second is missing** we average over a wide zone, and the border shifts.
:::

## Did you get it? {#domande}

::: domanda Irregular boundary with one neighbour
With $k=1$ the plane shows small islands of one colour inside the zone of the other. What are they?
( ) Zones in which that class is really more likely. | A single example is not enough to say so.
(x) Single unusual examples, each with its small territory. | Raising $k$, their vote is covered by the others.
( ) Calculation errors in the distances. | The distances are exact: it is the rule that follows the exceptions too.
:::

::: domanda Effect of an irrelevant variable
You add a column of random numbers to the two measurements of the petals, on the same scale. What happens to the neighbours?
( ) They improve, because there are more measurements. | What counts is the measurements that speak of the species.
( ) Nothing, because the column contains no information. | The method has no way of noticing.
(x) They change: two almost equal flowers may turn out to be far apart, and the errors grow. | The distance adds up all the columns, useful or not.
:::

::: domanda Error below the Bayes limit
In a problem $R^*=0.12$. A rule obtains $9\%$ of errors on a hundred cases never seen. How do you explain it?
( ) There is certainly an information leak. | With a hundred cases chance is enough, because the standard error is about $3\%$.
(x) It is compatible with chance. | $0.09$ is one standard error away from $0.12$.
( ) The rule is better than the Bayes rule. | By definition none is.
:::

## Summary and links {#sintesi}

::: sintesi What to take away
- To classify is to draw a border; the best rule chooses at every point the most likely class.
- The nearest-neighbour method estimates those probabilities with the votes of the $k$ nearest examples.
- Few neighbours follow the exceptions, too many erase the border.
- Distance depends on the units, and in many dimensions everyone is far away.
:::

**Before this lesson**: [Bias, variance, noise](unit:impostazione-e-validazione-2); [Bayesian classification and decision thresholds](unit:probabilita-e-teorema-di-bayes-4).

**After this lesson**: [Logistic regression](unit:classificazione-2).

**Further reading**: T. Cover, P. Hart, “Nearest Neighbor Pattern Classification”, *IEEE Transactions on Information Theory*, 1967; G. James, D. Witten, T. Hastie, R. Tibshirani, *An Introduction to Statistical Learning*, chapter 2.
