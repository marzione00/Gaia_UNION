---
unit: reti-bayesiane-2
titolo: Open paths and independence
sottotitolo: Reading the independences on the map
volume: Cogitastra, galaxy of data and AI
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## The problem {#problema}

::: problema Correlation produced by a selection
Among famous actors, the very handsome ones seem to act worse. Do beauty and talent exclude each other? In the population, as far as we know, they have no tie. Yet among the famous the tie is there, and it is negative. Where does it come from?
:::

It comes from how you chose whom to look at. One becomes famous through beauty **or** through talent. Looking only at the famous, whoever lacks one must have the other. A map with arrows lets us foresee these effects without calculating a single number.

## The idea in words {#idea}

::: idea Pipes and taps
Imagine that the arrows are pipes and that information is water. Along a **chain** or from a **common source** the water flows, until you know what is in the middle: knowing it closes the tap. Where two arrows **collide** the rule is reversed: the water is still, and the tap opens when you know the point of the collision, or something that descends from it.
:::

The analogy has two limits.

- The pipes say whether water **can** flow. How much flows depends on the numbers in the tables, and may be almost nothing.
- Water flows one way. Information goes both ways, whatever the direction of the arrows.

## The guided experiment {#esperimento}

::: previsione Dependence between causes with a common effect
In the garden, does knowing whether the sprinkler was on say something about the **road**? There are two paths: one goes through the grass, where two arrows collide; the other goes up to the clouds and down through the rain. You know the sky, and see the wet grass. Then…
( ) no information passes: the sky closes everything.
(x) it passes through the grass, which is now open.
( ) it passes through the clouds.
( ) it passes through both.
>>> esito
The known sky closes the path of the clouds. The known grass opens that of the collision. With the sky alone the two facts would be independent: one more clue has **created** a tie.
:::

::: laboratorio indizi
{"vista":"cammini"}
---
Choose two nodes and tap those to be known. Look for the smallest group of nodes that separates sprinkler and road.
:::

## The formalism {#formalismo}

The pieces from which every path is built are three.

| piece | drawing | without knowing $B$ | knowing $B$ |
|---|---|---|---|
| chain | $A\to B\to C$ | open | closed |
| common source | $A\leftarrow B\to C$ | open | closed |
| collision | $A\to B\leftarrow C$ | closed | open |

::: lettura What every piece promises
{"w":440,"h":190,"items":[{"t":"text","p":[66,47],"s":"chain","size":15,"c":"force","parte":"d"},{"t":"circle","p":[152,42,14],"c":"force","vuoto":true,"parte":"d"},{"t":"text","p":[152,48],"s":"A","size":16,"c":"ax","i":true,"parte":"d"},{"t":"circle","p":[218,42,14],"c":"accent","vuoto":true,"parte":"d"},{"t":"text","p":[218,48],"s":"B","size":16,"c":"ax","i":true,"parte":"d"},{"t":"circle","p":[284,42,14],"c":"force","vuoto":true,"parte":"d"},{"t":"text","p":[284,48],"s":"C","size":16,"c":"ax","i":true,"parte":"d"},{"t":"arrow","p":[169,42,201,42],"c":"force","w":2.4,"parte":"d"},{"t":"arrow","p":[235,42,267,42],"c":"force","w":2.4,"parte":"d"},{"t":"text","p":[318,47],"s":"B known: closed","size":15,"c":"force","a":"start","parte":"d"},{"t":"text","p":[66,109],"s":"common source","size":15,"c":"force","parte":"d"},{"t":"circle","p":[152,104,14],"c":"force","vuoto":true,"parte":"d"},{"t":"text","p":[152,110],"s":"A","size":16,"c":"ax","i":true,"parte":"d"},{"t":"circle","p":[218,104,14],"c":"accent","vuoto":true,"parte":"d"},{"t":"text","p":[218,110],"s":"B","size":16,"c":"ax","i":true,"parte":"d"},{"t":"circle","p":[284,104,14],"c":"force","vuoto":true,"parte":"d"},{"t":"text","p":[284,110],"s":"C","size":16,"c":"ax","i":true,"parte":"d"},{"t":"arrow","p":[201,104,169,104],"c":"force","w":2.4,"parte":"d"},{"t":"arrow","p":[235,104,267,104],"c":"force","w":2.4,"parte":"d"},{"t":"text","p":[318,109],"s":"B known: closed","size":15,"c":"force","a":"start","parte":"d"},{"t":"text","p":[66,171],"s":"collision","size":15,"c":"force2","parte":"s"},{"t":"circle","p":[152,166,14],"c":"force2","vuoto":true,"parte":"s"},{"t":"text","p":[152,172],"s":"A","size":16,"c":"ax","i":true,"parte":"s"},{"t":"circle","p":[218,166,14],"c":"accent","vuoto":true,"parte":"s"},{"t":"text","p":[218,172],"s":"B","size":16,"c":"ax","i":true,"parte":"s"},{"t":"circle","p":[284,166,14],"c":"force2","vuoto":true,"parte":"s"},{"t":"text","p":[284,172],"s":"C","size":16,"c":"ax","i":true,"parte":"s"},{"t":"arrow","p":[169,166,201,166],"c":"force2","w":2.4,"parte":"s"},{"t":"arrow","p":[267,166,235,166],"c":"force2","w":2.4,"parte":"s"},{"t":"text","p":[318,171],"s":"B known: open","size":15,"c":"force2","a":"start","parte":"s"}]}
---
The middle node decides whether anything passes between $A$ and $C$.

$$\parte{d}{P(a,c\mid b)=P(a\mid b)\,P(c\mid b)}\qquad\parte{s}{P(a,c)=P(a)\,P(c)}$$

[d] chain and common source : knowing $B$ makes $A$ and $C$ independent
[s] collision : $A$ and $C$ are independent as long as $B$ stays unknown; knowing it ties them
:::

::: definizione Open path
Let $Z$ be the set of known nodes. A path between $X$ and $Y$, followed without regard for the direction of the arrows, is **open** if

- every chain and every common source along the path has its middle node **outside** $Z$;
- every collision has its middle node, or a descendant of it, **inside** $Z$.
:::

::: legge Separation and independence
If all the paths between $X$ and $Y$ are closed by $Z$, then $X$ and $Y$ are independent given $Z$, whatever the numbers in the tables.
:::

The converse holds almost always: if a path is open, for almost all choices of the numbers the dependence is there. Two effects may cancel by an exact coincidence.

**The blanket of a node.** Knowing its parents, its children, and the other parents of its children, a node is independent of all the rest of the network. Whoever wants to predict it can ignore the others.

**Indistinguishable maps.** $A\to B\to C$, $A\leftarrow B\leftarrow C$ and $A\leftarrow B\to C$ promise the same thing, $A$ and $C$ independent given $B$. No observed data distinguish them. Two maps are equivalent if they have the same links and the same collisions between nodes not joined to each other. It is the collision that leaves a fingerprint.

**Choosing what to hold fixed.** To compare as in an experiment we hold the common source fixed. Holding fixed the point of a collision does the opposite harm: it creates a tie that was not there.

::: approfondimento Berkson's paradox
In $1946$ the doctor and statistician Joseph Berkson observed that, among **hospital patients**, two unrelated diseases appear related. One enters hospital for one or for the other, so whoever is inside without the first is more likely to have the second. Every study made only on those who have passed through a filter runs the same risk: the people hired by a company, the articles published, those who answer a survey. The criterion for reading the independences on the map arrived forty years later, with Judea Pearl, Dan Geiger and Thomas Verma.
:::

## The proofs {#dimostrazione}

**The chain.** $P(a,b,c)=P(a)P(b\mid a)P(c\mid b)$. Dividing by $P(b)$: $P(a,c\mid b)=\tfrac{P(a)P(b\mid a)}{P(b)}P(c\mid b)=P(a\mid b)P(c\mid b)$. $\square$

**The common source.** $P(a,b,c)=P(b)P(a\mid b)P(c\mid b)$, and dividing by $P(b)$ we have the product at once. $\square$

**The collision.** $P(a,b,c)=P(a)P(c)P(b\mid a,c)$. Summing over $b$ the last factor gives $1$: $P(a,c)=P(a)P(c)$, independent. Given $b$ instead $P(a,c\mid b)=\tfrac{P(a)P(c)P(b\mid a,c)}{P(b)}$, which splits into a product only if $P(b\mid a,c)$ does. $\square$

The general law is obtained by composing these three cases along the paths; the complete proof is in Pearl's book quoted at the end.

## Worked examples {#esempi}

::: esempio Paths between sprinkler and road
In the network $N\to I$, $N\to P$, $I\to E\leftarrow P$, $P\to S$, which nodes separate $I$ from $S$?

**The paths.** $I\,E\,P\,S$, with a collision at $E$; $I\,N\,P\,S$, with a source at $N$ and a chain at $P$.

**The choices.** The first is already closed, provided $E$ stays unknown. The second is closed with $N$ or with $P$. So $\{N\}$ or $\{P\}$ are enough.

**If the grass is seen** the first opens, and we need $P$: it lies on both paths.
:::

::: esempio Dependence conditional on fame
Beauty and talent are independent, each present in $10\%$ of people. One becomes famous by having at least one of the two. How many famous handsome people have talent? And among the famous who are not handsome?

**The famous.** $0.1+0.1-0.01=19\%$. Among them talent is at $\tfrac{0.10}{0.19}\approx 53\%$.

**The handsome:** $10\%$. **The others:** $100\%$.

**The reading.** Fame is the point of the collision. Whoever looks only at the famous has already opened the tap.
:::

::: esempio Markov blanket
You want to predict whether it rained and may question all the other nodes of the garden. Which are really needed?

**The blanket of $P$.** Parent $N$, children $E$ and $S$, other parent of $E$: $I$. Here they are all.

**The blanket of $S$.** Only $P$: for the road the other three are superfluous.

**The reading.** The same map answers for every node, without redoing an analysis of the data.
:::

```python Opening and closing paths
parents = {"N": "", "I": "N", "P": "N", "E": "IP", "S": "P"}
children = {n: [m for m in parents if n in parents[m]] for n in parents}

def descendants(n):
    return {n}.union(*(descendants(m) for m in children[n]))

def paths(a, b, way=()):
    way = way + (a,)
    if a == b:
        yield way
        return
    for v in children[a] + list(parents[a]):
        if v not in way:
            yield from paths(v, b, way)

def is_open(way, known):
    for a, m, c in zip(way, way[1:], way[2:]):
        if a in parents[m] and c in parents[m]:
            if not descendants(m) & known:
                return False
        elif m in known:
            return False
    return True

for a, b, known in (("I", "S", ""), ("I", "S", "N"), ("I", "S", "NE"), ("I", "S", "P"), ("I", "P", "N"), ("N", "E", "IP")):
    open_ones = ["".join(c) for c in paths(a, b) if is_open(c, set(known))]
    print(a, b, f"| {known:3}", open_ones or "independent")
>>> uscita
I S |     ['INPS']
I S | N   independent
I S | NE  ['IEPS']
I S | P   independent
I P | N   independent
N E | IP  independent
```

No probability appears in the program. The independences are all in the drawing, and hold for every choice of the numbers in the tables.

## Common mistakes {#errori}

::: errore Separation attributed to every conditioning
One more node may close one path and open another. Adding columns to a model “to be safe” may create the tie we wanted to avoid.
:::

::: errore Descendants of a collider
To open a collision an indirect clue is enough: a phone call from the neighbour who heard the alarm ties the intruder to the storm, even if you did not hear the alarm yourself.
:::

::: errore Conditioning on the outcome
To study whether a diet is good for the heart, comparing only the survivors after ten years holds fixed an effect of the diet and of many other causes.
:::

## Exercises {#esercizi}

::: esercizio Recognition of the three elementary patterns [base]
For every triple say which piece it is, and whether knowing the middle node opens or closes: smoking, tar in the lungs, tumour; heat, ice creams sold and drownings (heat in the middle); identical twin A, gene, twin B; no petrol, car stopped, flat battery.
>>> soluzione
**The first three.** Chain, closes. Common source, closes. Common source, closes.
---
**The last.** Collision, opens: if the car is stopped and there is petrol, the battery becomes suspect.
:::

::: esercizio Independences read from a network [base]
$A\to B\to D$, $A\to C\to D$, $D\to E$. Are $B$ and $C$ independent knowing nothing? Given $A$? Given $A$ and $E$?
>>> soluzione
**Nothing.** No: the path through $A$ is open.
---
**Given $A$.** Yes: that one is closed, and at $D$ there is a collision.
---
**Given $A$ and $E$.** No: $E$ descends from $D$ and opens the collision.
:::

::: esercizio Negative correlation after a selection [medio]
Mathematics and literature are independent, each with score $0$ or $1$ in equal parts. A university admits those with a sum of at least $1$. Find, among those admitted, the probability of being good at literature for those good at mathematics and for those who are not. What is the correlation?
>>> soluzione
**Those admitted.** $(1,0)$, $(0,1)$, $(1,1)$, one third each.
---
**The probabilities.** Good at mathematics: $\tfrac12$. The others: $1$.
---
**The correlation.** Mean $\tfrac23$ for each, mean product $\tfrac13$: covariance $\tfrac13-\tfrac49=-\tfrac19$, variances $\tfrac29$, correlation $-\tfrac12$.
:::

::: esercizio Equivalent networks [medio]
Which of these maps on three nodes promise the same independences: $A\to B\to C$; $A\leftarrow B\to C$; $A\to B\leftarrow C$; $A\leftarrow B\leftarrow C$? What should we observe to recognise the different one?
>>> soluzione
**The three alike.** First, second and fourth: $A$ and $C$ independent given $B$, tied without it.
---
**The different one.** The collision: $A$ and $C$ independent on their own, tied given $B$. Observed data are enough, if there are enough of them.
:::

::: esercizio Sufficiency of the Markov blanket [avanzato]
Show, using the product of the tables, that the probability of a node $X$ given **all** the others depends only on parents, children and other parents of the children. Why is this precious for drawing one node at a time at random?
>>> soluzione
**The product.** $P(x\mid\text{rest})$ is proportional to the product of all the tables, seen as a function of $x$. The tables in which $x$ does not appear are constants and cancel.
---
**Who remains.** The table of $X$, which contains its parents, and those of the children, which contain the children and their other parents.
---
**The merit.** To redraw a node we look at a few tables, even in a network with thousands of nodes.
:::

## Did you get it? {#domande}

::: domanda Control for a common effect
You are studying the effect of education on income. You also have the neighbourhood where the person lives **today**, chosen according to income and culture. Do you hold it fixed in the comparison?
( ) It makes no difference. | Comparing people from the same neighbourhood changes the answer, and by a lot.
(x) No: it is an effect of both, and holding it fixed creates an artificial tie. | It is a point of collision.
( ) Yes: the more things are held fixed, the better. | It depends on where they are on the map.
:::

::: domanda Blocking of a path
You know the sky. Does discovering that the sprinkler was off change your opinion about the rain?
( ) Yes, it makes it less probable. | No open path carries that information.
(x) No, if you have not looked at the grass. | The common source is known and the collision is closed.
( ) Yes, it makes it more probable. | It happens without knowing the sky: a sprinkler off suggests clouds.
:::

::: domanda Open path and numerical dependence
On the map a path between two nodes is open. What can we conclude?
( ) That one is the cause of the other. | The path may pass through a common source.
( ) That the tie is strong. | The map says whether it may be there, and the tables say how much.
(x) That a tie is possible, and usually there. | The full guarantee holds the other way: all closed, hence independent.
:::

## Summary and links {#sintesi}

::: sintesi What to take away
- Every path is made of chains, common sources and collisions.
- Knowing the middle node closes the first two and opens the third.
- If all the paths are closed there is independence, whatever the numbers.
- Choosing whom to look at may create ties: every filter is an observed collision.
:::

**Before this lesson**: [Structure of a Bayesian network](unit:reti-bayesiane-1); [Correlation, causation, confounding](unit:variabili-congiunte-4).

**After this lesson**: [Exact calculation and random sampling](unit:reti-bayesiane-3).

**Further reading**: J. Pearl, *Probabilistic Reasoning in Intelligent Systems*, 1988; J. Pearl, M. Glymour, N. P. Jewell, *Causal Inference in Statistics: A Primer*, 2016.
