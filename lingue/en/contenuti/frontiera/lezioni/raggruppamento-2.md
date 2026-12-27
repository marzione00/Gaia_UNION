---
unit: raggruppamento-2
titolo: Two moves that repeat
sottotitolo: Assigning and moving: the algorithm of the means and that of the bells
volume: Cogitastra, galaxy of data and AI
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## The problem {#problema}

::: problema The chicken and the egg
If you knew the centres, assigning the points would be easy: each to the nearest. If you knew the groups, finding the centres would be easy: it is enough to take the means. Both are missing, and the possible divisions are too many to try. Where do we begin?
:::

From a wrong answer. We choose any centres at all, and use each of the two easy things to correct the other, in turn, until nothing changes any more.

## The idea in words {#idea}

::: idea Teachers and students
In a courtyard there are a hundred students and three teachers. Every student goes to the nearest teacher. Every teacher, seeing their group, moves to its centre. Now some students find themselves nearer to another teacher, and change. The teachers move again. After a few rounds everyone stands still.
:::

The analogy has two limits.

- Standing still means that no **single** move improves things. A completely different arrangement could be much better.
- A student halfway must choose. The second part of the lesson lets them belong a little to both.

## The guided experiment {#esperimento}

::: previsione Two hundred starts
Three well-separated groups, seventy-eight points. We start from three points drawn at random, two hundred times. How many times do we reach the right division?
( ) Always: the groups are obvious.
(x) A hundred and eighty times.
( ) About seventy times.
( ) Almost never.
>>> esito
In the other twenty two centres share one group and the third covers two: the inertia stops between $392$ and $438$, against $112.6$. Everything stands still, and the answer is wrong. Choosing starting centres far from each other, the failures fall to two.
:::

::: laboratorio raggruppa
{"vista":"miscuglio","valori":[1,1,1,1,1,1,1,1.1,1.1,1.1,1.2,1.2,1.2,1.2,1.2,1.3,1.3,1.3,1.3,1.3,1.3,1.3,1.3,1.3,1.3,1.3,1.3,1.3,1.4,1.4,1.4,1.4,1.4,1.4,1.4,1.4,1.5,1.5,1.5,1.5,1.5,1.5,1.5,1.5,1.5,1.5,1.5,1.5,1.6,1.6,1.6,1.6,1.7,1.7,1.8,1.8,1.8,1.8,1.8,1.8,1.8,1.8,1.8,1.8,1.8,1.8,1.9,1.9,1.9,1.9,1.9,2,2,2,2,2,2,2.1,2.1,2.1,2.1,2.1,2.1,2.2,2.2,2.2,2.3,2.3,2.3,2.3,2.3,2.3,2.3,2.3,2.4,2.4,2.4,2.5,2.5,2.5],"largo":0.1,"inizio":[1.2,2.2],"unita":"cm","guarda":1.7}
---
These are the widths of a hundred petals, without the name of the species. Advance the rounds and watch two bells separate by themselves.
:::

## The formalism {#formalismo}

**The $k$-means algorithm.** We start from $k$ centres. Then we alternate two moves:

1. **assign**: every point goes to the nearest centre;
2. **move**: every centre goes to the mean of its points.

We stop when no point changes group.

::: legge It always falls, and stops
Every move lowers the inertia or leaves it equal. The algorithm ends after a finite number of steps, at a point where neither move improves any more. That point may be far from the best.
:::

This is why we start again many times and keep the result with the lowest inertia. Sowing well helps too: the first centre is a random point, every other is drawn with probability proportional to the **squared distance** from the nearest centre already chosen.

**Belonging a little to all.** The **mixture** model imagines that every datum is born like this: a group $k$ is drawn with probability $\pi_k$, then a value from a bell with mean $\mu_k$ and deviation $s_k$.

::: definizione The two moves, softened
$$\parte{q}{q_{ik}}=\frac{\pi_k\,N(x_i;\mu_k,s_k)}{\sum_j\pi_j\,N(x_i;\mu_j,s_j)},\qquad \parte{m}{\mu_k=\frac{\sum_iq_{ik}x_i}{\sum_iq_{ik}}}$$

[q] appartenenza : membership : the probability that datum $i$ comes from bell $k$, by Bayes' theorem
[m] media pesata : weighted mean : every datum counts as much as it belongs; the same for $s_k^2$, and $\pi_k$ is the mean of the $q_{ik}$
:::

The algorithm is called **EM**, from *expectation* and *maximisation*. At every round the likelihood of the data rises or stays the same. It too may stop at a local maximum.

**A limiting case.** If all the bells have the same width $s$, and $s$ tends to zero, every membership becomes $0$ or $1$: $k$-means comes back.

| | $k$-means | Mixture of bells |
|---|---|---|
| every point belongs | to a single group | to all, with a share |
| groups | of the same width | wide and narrow, large and small |
| measure of success | inertia | likelihood |

::: approfondimento The crabs of Naples
In $1892$ the zoologist Walter Weldon measured a thousand crabs from the bay of Naples. One of the proportions had a lopsided histogram, and Weldon wondered whether they were two mixed races. Karl Pearson answered in $1894$ by separating two bells: he had to solve by hand an equation of the ninth degree. The algorithm of the means was written by Stuart Lloyd at Bell Labs in $1957$, to reduce a telephone signal to a few levels, and published only twenty-five years later. That of the bells received a name and a proof in $1977$, from Arthur Dempster, Nan Laird and Donald Rubin.
:::

## The proofs {#dimostrazione}

**The means fall.** With the centres fixed, sending every point to the nearest minimises every term of the inertia. With the groups fixed, the mean minimises the sum of every group. No move can raise it. The divisions of the points are finite in number and, with a fixed rule for ties, a division once left never comes back, so the process ends. $\square$

**The likelihood rises.** For every datum and every choice of shares $q_k\ge0$ with sum $1$, the concavity of the logarithm gives

$$\ln\sum_k\pi_kN_k=\ln\sum_kq_k\frac{\pi_kN_k}{q_k}\ \ge\ \sum_kq_k\ln\frac{\pi_kN_k}{q_k},$$

with equality when $\tfrac{\pi_kN_k}{q_k}$ is the same for all $k$, that is for the memberships of Bayes. The first move brings the right-hand side to touch the left. The second raises the right-hand side by changing $\pi,\mu,s$: the left, which lies above it, rises at least as much. $\square$

## Worked examples {#esempi}

::: esempio One round at a time
Data $1,2,3,10,11$, starting centres $1$ and $2$. Follow the algorithm and the inertia.

**First round.** Groups $\{1\}$ and $\{2,3,10,11\}$, inertia $0+0+1+64+81=146$. Centres $1$ and $6.5$: inertia $65$.

**Second round.** The $2$ and the $3$ move to the first: inertia $37.5$. Centres $2$ and $10.5$: inertia $2.5$.

**The reading.** $146$, $65$, $37.5$, $2.5$: it falls at every move, and at the third round nobody moves.
:::

::: esempio Standing still in the wrong place
Data $0,1,10,11,20,21$ and three centres at $0$, $1$, $15.5$. Does the algorithm move?

**The groups.** $\{0\}$, $\{1\}$, $\{10,11,20,21\}$, with mean $15.5$. Everything is already in place: inertia $2(5.5^2+4.5^2)=101$.

**The best division** has inertia $3\cdot0.5=1.5$.

**The reading.** To get there a centre would have to cross the gap, and every small step would make things worse.
:::

::: esempio A hundred petals without a name
From the widths of a hundred mixed petals the mixture finds two bells: share $50.2\%$, mean $1.327$, width $0.196$; share $49.8\%$, mean $2.028$, width $0.271$. What do the labels, kept hidden, say?

**The truth.** Fifty *versicolor* with mean $1.326$ and deviation $0.196$; fifty *virginica* with $2.026$ and $0.272$.

**A petal of $1.7$ cm.** It belongs to the first by $32\%$. Assigning every flower to the prevailing bell we get six species out of a hundred wrong.

**The reading.** Six errors, as many as the rule that knew the names. With the lengths, which overlap more, the same method gets ten to twenty wrong depending on the start.
:::

```python Two bells from a heap
from math import exp, log, pi, sqrt

count = {1.0: 7, 1.1: 3, 1.2: 5, 1.3: 13, 1.4: 8, 1.5: 12, 1.6: 4, 1.7: 2,
          1.8: 12, 1.9: 5, 2.0: 6, 2.1: 6, 2.2: 3, 2.3: 8, 2.4: 3, 2.5: 3}
C = [(0.5, 1.2, 0.3), (0.5, 2.2, 0.3)]

def heights(x):
    return [p * exp(-((x - m) / s) ** 2 / 2) / (s * sqrt(2 * pi)) for p, m, s in C]

for round in range(201):
    if round in (0, 1, 5, 20, 50, 200):
        v = sum(n * log(sum(heights(x))) for x, n in count.items())
        print(f"{round:3} {v:8.3f}", *(f"({p:.3f} {m:.3f} {s:.3f})" for p, m, s in C))
    q = {x: [h / sum(heights(x)) for h in heights(x)] for x in count}
    new = []
    for k in (0, 1):
        n = sum(c * q[x][k] for x, c in count.items())
        m = sum(c * q[x][k] * x for x, c in count.items()) / n
        w = sum(c * q[x][k] * (x - m) ** 2 for x, c in count.items()) / n
        new.append((n / 100, m, sqrt(w)))
    C = new
>>> uscita
  0  -66.361 (0.500 1.200 0.300) (0.500 2.200 0.300)
  1  -48.196 (0.541 1.356 0.221) (0.459 2.054 0.262)
  5  -48.048 (0.531 1.345 0.209) (0.469 2.051 0.258)
 20  -47.970 (0.509 1.331 0.199) (0.491 2.034 0.267)
 50  -47.966 (0.502 1.327 0.196) (0.498 2.028 0.270)
200  -47.966 (0.502 1.327 0.196) (0.498 2.028 0.271)
```

The likelihood rises at every round, quickly at first and then very slowly. It is the character of EM: near the goal it takes tiny steps, and it pays to be a little patient before declaring that it has arrived.

## Common mistakes {#errori}

::: errore Starting only once
A result that stands still looks final. Without other starts there is no clue that a better one exists. Many programs do ten on their own: it must be checked.
:::

::: errore Letting a bell close on a single point
If a bell ends up on a single datum, by narrowing it makes the likelihood as large as we like. We impose a minimum width, or discard that start.
:::

::: errore Reading the membership as certainty about the group
$q=0.99$ means: if the groups are these two, the datum almost certainly comes from the first. That there are just two groups remains an assumption of the model.
:::

## Exercises {#esercizi}

::: esercizio Two rounds by hand [base]
Data $2,4,6,20,24$, starting centres $2$ and $4$. Follow the algorithm to the end.
>>> soluzione
**First round.** $\{2\}$ and $\{4,6,20,24\}$: centres $2$ and $13.5$.
---
**Second round.** The $4$ and the $6$ are nearer to the first: centres $4$ and $22$. **Third round.** No change; inertia $8+8=16$.
:::

::: esercizio Whom it belongs to [base]
Two bells of width $1$ and equal weight, with means $0$ and $4$. Find the membership in the first of $x=1$, $x=2$, $x=3$.
>>> soluzione
**At one.** The ratio between the heights is $e^{-\frac12}/e^{-\frac92}=e^4\approx 54.6$: membership $\tfrac{54.6}{55.6}\approx 0.982$.
---
**The others.** At $2$, halfway, $0.5$. At $3$, by symmetry, $0.018$.
:::

::: esercizio The moving step [medio]
Data $0$, $2$, $4$ with memberships in the first bell $1$, $\tfrac12$, $0$. Find the new weights, means and variances of the two bells.
>>> soluzione
**The first.** Sum of the shares $1.5$: weight $\tfrac12$, mean $\tfrac{0+1}{1.5}\approx 0.667$, variance $\tfrac{0.444+0.889}{1.5}\approx 0.889$.
---
**The second**, by symmetry: weight $\tfrac12$, mean $3.333$, variance $0.889$.
:::

::: esercizio Sowing far apart [medio]
Points $0$, $1$, $10$, $11$. The first centre is $0$. With sowing proportional to the squared distance, what is the probability that the second is $10$ or $11$? And choosing at random among the other three?
>>> soluzione
**The squares.** $1$, $100$, $121$: probability $\tfrac{221}{222}\approx 99.5\%$.
---
**At random.** $\tfrac23$. With many groups the difference grows, because many lucky choices in a row are needed.
:::

::: esercizio From the bells to the means [avanzato]
Two bells have weights $\pi_1,\pi_2$ and the same width $s$. Write the membership of $x$ in the first as a logistic function, and show that for $s\to0$ it becomes $1$ if $x$ is nearer to $\mu_1$. What role do the weights have, in the limit?
>>> soluzione
**The logistic.** $q=\sigma(z)$ with $z=\ln\tfrac{\pi_1}{\pi_2}+\tfrac{(x-\mu_2)^2-(x-\mu_1)^2}{2s^2}$.
---
**The limit.** If $x$ is nearer to $\mu_1$ the second term is positive and grows without end: $z\to\infty$, $q\to1$. Otherwise $q\to0$.
---
**The weights** stay in the finite term, which disappears in the limit. It is the reason why $k$-means tends to make groups of similar width, however populated they are.
:::

## Did you get it? {#domande}

::: domanda An inertia that rises
Your program prints the inertia after every move: $120$, $95$, $97$, $90$. What do you think?
( ) It is fine: in the end it fell. | Every single move has a guarantee, and one has violated it.
( ) The method is escaping from a local minimum. | The two moves never leave local minima.
(x) There is an error in the program. | Neither of the two moves can raise the inertia. It is a free check.
:::

::: domanda Two starts, two results
Two starts give inertias $100$ and $103$ with very different groups. What do you conclude?
( ) That the method has a programming fault. | Stopping at different minima is part of its nature.
( ) That the one with $100$ is the truth. | It is the best for the inertia, by a whisker.
(x) That the data do not pin the groups down well. | Two almost equivalent and different answers are a warning about the structure.
:::

::: domanda Groups of different width
A large wide group stands next to a small narrow one. Which method tells them apart better?
( ) Neither: we need to know the names. | The petals show the opposite.
(x) The mixture of bells. | Every bell has its own width and its own weight.
( ) $k$-means. | The border falls halfway between the centres, and cuts the wide group.
:::

## Summary and links {#sintesi}

::: sintesi What to take away
- Assigning and moving, in turn: every move lowers the inertia.
- We stop at a local minimum; many starts are needed, better if far from each other.
- With the bells every datum belongs a little to all, and the likelihood rises at every round.
- $k$-means is the limit of equal, very narrow bells.
:::

**Before this lesson**: [Groups nobody has named](unit:raggruppamento-1); [Trees, tables, ratios](unit:probabilita-e-teorema-di-bayes-3).

**After this lesson**: [Trees and density](unit:raggruppamento-3).

**Further reading**: S. P. Lloyd, “Least Squares Quantization in PCM”, *IEEE Transactions on Information Theory*, 1982; T. Hastie, R. Tibshirani, J. Friedman, *The Elements of Statistical Learning*, chapters 8 and 14.
