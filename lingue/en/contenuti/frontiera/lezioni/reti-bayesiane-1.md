---
unit: reti-bayesiane-1
titolo: Structure of a Bayesian network
sottotitolo: A few arrows and a few tables to reason about many uncertain things
volume: Cogitastra, galaxy of data and AI
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## The problem {#problema}

::: problema Alternative causes of an effect
You go out and find the grass wet. Did it rain, or did the sprinkler come on? Then you notice that the road is wet too, and rain becomes almost certain. And what do you now think about the sprinkler? Nobody has mentioned it, yet your opinion about it has changed.
:::

Five uncertain facts, each yes or no, have $32$ combinations. Writing the probability of each is possible. With forty facts there would be a trillion. We need a way of telling the world with few numbers, and of calculating how a clue spreads.

## The idea in words {#idea}

::: idea Who listens to whom
In a village rumours travel like this: the baker listens to the postman, the pharmacist listens to the baker and the doctor, and none of them listens to anyone else. To predict what the pharmacist will say it is enough to know what the baker and the doctor say: everything else passes through them. If you draw an arrow from whoever speaks to whoever listens, you have the map. Next to every person you write only how they react to those they listen to.
:::

The analogy has two limits.

- Rumours travel along the arrows. **Information** travels both ways: from the wet grass we go back up to the rain.
- An arrow says on whom a table depends. That it also points to a cause is a further claim, to be defended.

## The guided experiment {#esperimento}

::: previsione Explaining away
The grass is wet: the probability that it rained has risen from $34\%$ to $58\%$. Now somebody tells you that the sprinkler was on. The probability of rain…
( ) stays at $58\%$: sprinkler and rain do not touch.
( ) rises further.
(x) falls, well below $58\%$.
( ) becomes zero.
>>> esito
It falls to $20\%$. The sprinkler is enough to explain the grass, and rain loses its clue. We say that one cause **explains away** the other. No arrow joins them: what joins them is the common effect you have observed.
:::

::: laboratorio indizi
{"vista":"rete"}
---
Tap a fact to declare it true, then false, then unknown. See which others move, and by how much.
:::

## The formalism {#formalismo}

::: lettura Bayesian network
{"w":440,"h":178,"items":[{"t":"arrow","p":[130,42,62,69],"c":"muted","w":2.4,"parte":"c"},{"t":"arrow","p":[130,42,200,69],"c":"muted","w":2.4,"parte":"c"},{"t":"arrow","p":[62,102,110,133],"c":"accent","w":2.4,"parte":"t"},{"t":"arrow","p":[200,102,110,133],"c":"accent","w":2.4,"parte":"t"},{"t":"arrow","p":[200,102,238,133],"c":"muted","w":2.4,"parte":"c"},{"t":"rect","vuoto":true,"p":[87.0,11,86,30],"c":"force","r":8,"parte":"c"},{"t":"text","p":[130,31],"s":"clouds","size":14.5,"c":"force","parte":"c"},{"t":"rect","vuoto":true,"p":[19.0,71,86,30],"c":"force","r":8,"parte":"t"},{"t":"text","p":[62,91],"s":"sprinkler","size":14.5,"c":"force","parte":"t"},{"t":"rect","vuoto":true,"p":[157.0,71,86,30],"c":"force","r":8,"parte":"t"},{"t":"text","p":[200,91],"s":"rain","size":14.5,"c":"force","parte":"t"},{"t":"rect","vuoto":true,"p":[67.0,135,86,30],"c":"accent","r":8,"parte":"t"},{"t":"text","p":[110,155],"s":"grass","size":14.5,"c":"accent","parte":"t"},{"t":"rect","vuoto":true,"p":[195.0,135,86,30],"c":"force","r":8,"parte":"c"},{"t":"text","p":[238,155],"s":"road","size":14.5,"c":"force","parte":"c"},{"t":"text","p":[318,48],"s":"I  P","size":14.5,"c":"muted","parte":"t"},{"t":"text","p":[384,48],"s":"wet grass","size":13.5,"c":"muted","parte":"t"},{"t":"text","p":[318,74],"s":"0  0","size":14.5,"c":"ax","parte":"t"},{"t":"text","p":[384,74],"s":"0.02","size":15.5,"c":"accent","parte":"t"},{"t":"text","p":[318,100],"s":"0  1","size":14.5,"c":"ax","parte":"t"},{"t":"text","p":[384,100],"s":"0.90","size":15.5,"c":"accent","parte":"t"},{"t":"text","p":[318,126],"s":"1  0","size":14.5,"c":"ax","parte":"t"},{"t":"text","p":[384,126],"s":"0.85","size":15.5,"c":"accent","parte":"t"},{"t":"text","p":[318,152],"s":"1  1","size":14.5,"c":"ax","parte":"t"},{"t":"text","p":[384,152],"s":"0.98","size":15.5,"c":"accent","parte":"t"},{"t":"line","p":[296,56,432,56],"c":"muted","w":1.2,"parte":"t"}]}
---
A graph of arrows without cycles, with one variable per node, and for every node the probability of its values **given its parents**. Together they define

$$\parte{c}{P(x_1,\dots,x_n)}=\prod_{i=1}^n\parte{t}{P(x_i\mid\text{parents of }x_i)}$$

The drawing shows the garden network, with the table of the grass lit up beside its two parents, sprinkler and rain.
[c] full table : the probability of every combination, from which any answer follows
[t] local table : a few rows, one for every combination of the parents alone
:::

For the garden: clouds $N$, sprinkler $I$, rain $P$, wet grass $E$, wet road $S$.

$$P(N,I,P,E,S)=P(N)\,P(I\mid N)\,P(P\mid N)\,P(E\mid I,P)\,P(S\mid P).$$

| node | parents | probability of yes |
|---|---|---|
| $N$, clouds | none | $0.40$ |
| $I$, sprinkler | $N$ | clear $0.45$; clouds $0.10$ |
| $P$, rain | $N$ | clear $0.10$; clouds $0.70$ |
| $E$, grass | $I$, $P$ | neither $0.02$; rain only $0.90$; sprinkler only $0.85$; both $0.98$ |
| $S$, road | $P$ | dry $0.05$; rain $0.92$ |

**How much is saved.** They are $11$ numbers instead of $31$. With $n$ two-valued variables and at most $k$ parents $n\,2^k$ numbers are enough instead of $2^n-1$: with forty variables and three parents, $320$ instead of a million million.

::: legge Local Markov property
Given its parents, every variable is independent of all those that do not descend from it. This is the **local Markov property**.
:::

It is the **absent** arrows that contain the information. Between clouds and road the arrow is missing, because knowing whether it rained the sky is silent about the road.

**Answering a question.** $P(P\mid E)=\tfrac{P(P,E)}{P(E)}$, and above and below we sum the full table over the variables the question does not mention.

| knowing that | rain | sprinkler |
|---|---|---|
| nothing | $34\%$ | $31\%$ |
| the grass is wet | $58\%$ | $51\%$ |
| grass and road are wet | $96\%$ | $20\%$ |
| the grass is wet and the sprinkler was on | $20\%$ | certain |

**Where the arrows and the numbers come from.** The arrows are usually asked of those who know the field, starting from the causes and going down to the effects. The numbers are estimated from data by counting: among the days with clouds, on how many it rained. If a combination has never been seen we add one imaginary case for every answer, so that no box stays at zero. There are also methods that look for the arrows in the data, and find at most a family of equivalent maps.

::: approfondimento Sewall Wright and Judea Pearl
In $1920$ the geneticist Sewall Wright drew arrows between the causes of the spots in the coat of guinea pigs, and calculated how much passed along each. Statisticians distrusted arrows for half a century. In the eighties Judea Pearl was looking for a way of making computers reason with uncertain facts: the programs of the time used rules with “certainty factors” added by hand, which counted the same clue twice. His networks, called Bayesian in $1985$, solved the problem with probability alone. One of the first uses was the diagnosis of diseases of the lymph nodes, at the level of specialists.
:::

## The proofs {#dimostrazione}

**From the promise to the product.** We order the variables so that parents come first. It is always true that $P(x_1,\dots,x_n)=\prod_iP(x_i\mid x_1,\dots,x_{i-1})$. Among the preceding variables there are the parents of $x_i$, and none descends from it. By the promise, given the parents, the others can be removed. $\square$

**The product really is a probability.** The factors are positive. Summing over the last variable, which is a parent of none, its factor sums to $1$ and disappears; we repeat with the last but one, down to the first. The total is $1$. $\square$

## Worked examples {#esempi}

::: esempio Joint probability of a configuration
How probable is: clouds, sprinkler off, rain, wet grass, wet road?

**The product.** $0.40\cdot0.90\cdot0.70\cdot0.90\cdot0.92\approx 0.209$.

**The reading.** One row out of $32$ takes a fifth of the probability. Every factor comes from a different table, and can be discussed on its own.
:::

::: esempio Alarm with two causes
An alarm rings with probability $0.95$ if there is an intruder, $0.20$ if there is a storm, $0.97$ with both, $0.002$ without. Intruders: $2\%$ of nights. Storms: $10\%$. The alarm rings. How probable is the intruder? And if you hear thunder?

**The four nights with the alarm.** Both: $0.02\cdot0.1\cdot0.97=0.00194$. Intruder only: $0.01710$. Storm only: $0.01960$. Neither: $0.00176$. Total $0.0404$.

**The intruder.** $\tfrac{0.01904}{0.0404}\approx 47\%$.

**With thunder.** $\tfrac{0.00194}{0.00194+0.0196}\approx 9\%$. The storm has explained the alarm.
:::

::: esempio Arrow orientation and number of parameters
The same story of the alarm, with the two phone calls from the neighbours, can be drawn starting from the effects: first the calls, then the alarm, then intruder and storm. How many numbers are needed?

**From the causes.** Intruder $1$, storm $1$, alarm $4$, two calls $2+2$: ten.

**From the effects.** First call $1$, second $2$, alarm $4$, intruder given the alarm $2$, storm given alarm and intruder $4$: thirteen.

**The reading.** The two maps give the same answers. Following the causes the arrows are fewer, and the numbers easier to estimate.
:::

```python Summing the full table
from itertools import product

network = [  # node, parents, probability of yes
    ("N", "", {(): 0.4}),
    ("I", "N", {(0,): 0.45, (1,): 0.1}),
    ("P", "N", {(0,): 0.1, (1,): 0.7}),
    ("E", "IP", {(0, 0): 0.02, (0, 1): 0.9, (1, 0): 0.85, (1, 1): 0.98}),
    ("S", "P", {(0,): 0.05, (1,): 0.92}),
]

def joint(v):
    t = 1
    for node, parents, table in network:
        p = table[tuple(v[g] for g in parents)]
        t *= p if v[node] else 1 - p
    return t

def ask(node, **clues):
    yes, total = 0, 0
    for c in product((0, 1), repeat=5):
        v = dict(zip("NIPES", c))
        if all(v[k] == x for k, x in clues.items()):
            t = joint(v)
            total += t
            yes += t * v[node]
    return yes / total

for clues in ({}, {"E": 1}, {"E": 1, "S": 1}, {"E": 1, "S": 0}, {"E": 1, "I": 1}):
    print(f"{str(clues):18}", *(f"{n} {ask(n, **clues):.3f}" for n in "NIP"))
>>> uscita
{}                 N 0.400 I 0.310 P 0.340
{'E': 1}           N 0.498 I 0.506 P 0.580
{'E': 1, 'S': 1}   N 0.790 I 0.204 P 0.962
{'E': 1, 'S': 0}   N 0.135 I 0.882 P 0.104
{'E': 1, 'I': 1}   N 0.139 I 1.000 P 0.199
```

Every question is answered by summing the rows of the full table. It works with five nodes. With forty we need the methods of the third lesson.

## Common mistakes {#errori}

::: errore Dependent evidence multiplied
Wet grass and wet road are two clues of the same rain. Treating them as strangers would give $0.54\cdot0.35\approx 0.19$ instead of $0.30$: together they happen much more often.
:::

::: errore Arrows read as causes
A network derived from data describes dependencies. Turning an arrow the answers may stay identical. To say what would happen by **intervening** we must know that the arrows are causes.
:::

::: errore Zero probability in a table
A $0$ says “impossible”, and no clue will ever raise it. If the event is only very rare we write a small number.
:::

## Exercises {#esercizi}

::: esercizio Number of parameters of a network [base]
A network has eight two-valued variables: two without parents, four with one parent, two with three parents. How many numbers are needed? And for a single table?
>>> soluzione
**The network.** $2\cdot1+4\cdot2+2\cdot8=26$.
---
**The single table.** $2^8-1=255$.
:::

::: esercizio Inference from the tables [base]
From the garden tables calculate $P(I)$, $P(P)$ and $P(N\mid P)$.
>>> soluzione
**The first two.** $0.6\cdot0.45+0.4\cdot0.1=0.31$; $0.6\cdot0.1+0.4\cdot0.7=0.34$.
---
**The third.** $\tfrac{0.28}{0.34}\approx 0.82$.
:::

::: esercizio Inference from effect to cause [medio]
The road is wet. Calculate $P(P\mid S)$ and then $P(N\mid S)$, using the fact that the road depends only on the rain.
>>> soluzione
**The rain.** $P(S)=0.34\cdot0.92+0.66\cdot0.05=0.3458$, so $\tfrac{0.3128}{0.3458}\approx 0.905$.
---
**The sky.** Given whether it rained, the road becomes superfluous: $0.905\cdot0.824+0.095\cdot P(N\mid\bar P)$, with $P(N\mid\bar P)=\tfrac{0.12}{0.66}\approx 0.182$. In all $0.762$.
:::

::: esercizio Dependence induced by a common effect [medio]
You toss two fair coins. A bell rings if they are equal. Draw the network, with its tables. What do you know about the first coin if you hear the bell? And if you then see the second?
>>> soluzione
**The network.** Two nodes without parents, with $\tfrac12$, and the bell with both as parents: it rings with probability $1$ if equal, $0$ otherwise.
---
**The bell** alone leaves the first as it was: still $\tfrac12$.
---
**With the second** the first is determined. Two independent causes become tied when their effect is known.
:::

::: esercizio Conditions for explaining away [avanzato]
Two independent causes $A$ and $B$, with probabilities $a$ and $b$, and an effect certain if at least one is present, impossible otherwise. Show that, once the effect is observed, knowing $B$ brings $A$ back to its initial probability. What happens instead if the effect requires both?
>>> soluzione
**With the effect observed.** $P(A\mid E)=\tfrac{a}{a+b-ab}>a$.
---
**Knowing $B$ too.** With $B$ present the effect is certain, so observing it is useless: $P(A\mid E,B)=P(A\mid B)=a$. The clue has been spent entirely.
---
**If both are needed.** The effect implies $A$: the probability is $1$ before and after. Explaining away depends on how the causes combine: with causes that help each other, finding one may even strengthen the other.
:::

## Did you get it? {#domande}

::: domanda Meaning of a missing arrow
In the garden map there is no arrow from “sprinkler” to “wet road”. What does whoever drew it claim?
( ) That sprinkler and road are independent. | They are tied through the clouds: people water when it is clear.
( ) That nobody has measured the tie yet. | An absence in the map is a claim, and can be contradicted with data.
(x) That, knowing whether it rained, the sprinkler says nothing new about the road. | It is the promise: given the parents, the rest that does not descend becomes superfluous.
:::

::: domanda Conditional independence of two symptoms
Fever and cough are both effects of flu, and nothing else ties them. You already know the patient has flu. You discover they have a fever. Does the cough become more probable?
( ) Yes, symptoms go together. | They go together as long as the disease is unknown.
( ) Yes, but slightly. | In this map by nothing.
(x) No: the fever spoke of the cough only through the flu. | Knowing the common cause, the tie is broken.
:::

::: domanda Origin of the parameter saving
Why can a network describe forty variables with a few hundred numbers?
( ) Because the improbable combinations are thrown away. | All the combinations have their probability, calculated from the product.
(x) Because each depends directly on a few others. | If each depended on all, the table of the last would have $2^{39}$ rows.
( ) Because the numbers are rounded. | Rounding does not change how many are needed.
:::

## Summary and links {#sintesi}

::: sintesi What to take away
- A Bayesian network is a graph of arrows with a small table per node.
- The product of the tables gives the probability of every combination, and from there every answer.
- The absent arrows promise independences; it is they that save numbers.
- Once an effect is observed, a cause found takes strength away from the others.
:::

**Before this lesson**: [Trees, tables, likelihood ratios](unit:probabilita-e-teorema-di-bayes-3); [Degrees, paths, trees](unit:grafi-e-alberi-2).

**After this lesson**: [Open paths and independence](unit:reti-bayesiane-2).

**Further reading**: J. Pearl, *Probabilistic Reasoning in Intelligent Systems*, 1988; D. Koller, N. Friedman, *Probabilistic Graphical Models*, 2009.
