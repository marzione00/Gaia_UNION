---
unit: raggruppamento-3
titolo: Hierarchical and density-based methods
sottotitolo: Merging neighbours, or following the dense zones: groups of any shape
volume: Cogitastra, galaxy of data and AI
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## The problem {#problema}

::: problema Clusters of non-convex shape
You look at two crescents of points, one embraced by the other. For the eye the groups are two, and obvious. The means cut them with a line and send $26$ points out of $110$ to the wrong side. What does the eye see that the means ignore?
:::

It follows the neighbours. From one point it goes to the nearest, then to the next, and travels the whole crescent without ever jumping the gap. Two families of methods translate this idea: **merging trees** and **density**.

## The idea in words {#idea}

::: idea Islands when the tide goes out
Imagine an archipelago at high tide: many small islands. The water falls, and two neighbouring islands become one. Then others join, until a single land remains. Writing down at which level every union happens you have a complete history: you can choose the level afterwards, and see how many islands there were.
:::

Density looks at the same archipelago at a fixed level, and calls every emerged land a group. The isolated rocks stay without a group.

The analogy has two limits.

- The sea has a single level for all. Where islands are dense and where they are sparse we would need different levels.
- “How far apart are two islands” has several answers: between the nearest shores, between the farthest, on average.

## The guided experiment {#esperimento}

::: previsione Effect of two isolated points
Three compact groups of six points, plus two isolated points standing between two of them, like stones in a ford. We merge the groups measuring the distance between the **nearest** points. What happens?
( ) The three groups stay separate until the end.
(x) The two groups joined by the stones merge early, as if they were one.
( ) The two isolated points form a fourth stable group.
( ) The tree changes at every run.
>>> esito
They join at distance $0.95$, while the third group waits until $2.58$. Measuring instead between the farthest points, the same union happens at $3.89$ and the last at $5.03$: the groups look like three again.
:::

::: laboratorio raggruppa
{"vista":"dendro"}
---
Change the way of measuring the distance between groups and lower the cut. At which height does the tree have the longest vertical branches?
:::

::: laboratorio raggruppa
{"vista":"densita"}
---
Widen the radius until the crescents become two whole groups. Then see what two centres do with the same points.
:::

## The formalism {#formalismo}

**The merging tree.** We start with every point alone. At every step the two nearest groups are joined, and the distance is written down. After $n-1$ mergers one group remains. The drawing is called a **dendrogram**: the height of every node is the distance at which the merger happens.

::: lettura Three distances between groups
{"w":402,"h":190,"items":[{"t":"line","p":[60,50,318,44],"c":"force3","w":1.2,"parte":"m"},{"t":"line","p":[60,50,276,82],"c":"force3","w":1.2,"parte":"m"},{"t":"line","p":[60,50,340,118],"c":"force3","w":1.2,"parte":"m"},{"t":"line","p":[112,84,318,44],"c":"force3","w":1.2,"parte":"m"},{"t":"line","p":[112,84,276,82],"c":"force3","w":1.2,"parte":"m"},{"t":"line","p":[112,84,340,118],"c":"force3","w":1.2,"parte":"m"},{"t":"line","p":[70,124,318,44],"c":"force3","w":1.2,"parte":"m"},{"t":"line","p":[70,124,276,82],"c":"force3","w":1.2,"parte":"m"},{"t":"line","p":[70,124,340,118],"c":"force3","w":1.2,"parte":"m"},{"t":"line","p":[112,84,276,82],"c":"accent","w":4,"parte":"s"},{"t":"line","p":[60,50,340,118],"c":"ax","w":3,"dash":true,"parte":"c"},{"t":"circle","p":[60,50,7],"c":"force"},{"t":"circle","p":[112,84,7],"c":"force"},{"t":"circle","p":[70,124,7],"c":"force"},{"t":"circle","p":[318,44,7],"c":"force2"},{"t":"circle","p":[276,82,7],"c":"force2"},{"t":"circle","p":[340,118,7],"c":"force2"},{"t":"text","p":[34,92],"s":"A","size":20,"c":"force"},{"t":"text","p":[376,86],"s":"B","size":20,"c":"force2"},{"t":"text","p":[70,172],"s":"the nearest","size":15,"c":"accent","parte":"s"},{"t":"text","p":[196,172],"s":"the farthest","size":15,"c":"ax","parte":"c"},{"t":"text","p":[330,172],"s":"all the pairs","size":15,"c":"force3","parte":"m"}]}
---
Two groups of three points, nine pairs. The first two linkages listen to a single one, the third listens to them all.

$$\parte{s}{d_{\min}}=\min_{a\in A,\,b\in B}d(a,b)\qquad \parte{c}{d_{\max}}=\max_{a\in A,\,b\in B}d(a,b)\qquad \parte{m}{\bar d}=\frac1{|A||B|}\sum_{a,b}d(a,b)$$

[s] single linkage : it follows shapes of every kind, and is fooled by bridges
[c] complete linkage : compact groups, of similar diameter
[m] average linkage : a middle way
:::

Cutting the tree at a height $h$ we obtain the groups. The number of groups is chosen afterwards, by looking: a long jump without mergers signals a natural division.

**The dense zones.** We fix a radius $\varepsilon$ and a number $m$. A point is **internal** if within $\varepsilon$ there are at least $m$ points, itself included. Two internal points at distance at most $\varepsilon$ are in the same group, and so on from neighbour to neighbour. Whoever is near an internal point without being one lies on the **edge**. All the others are **noise**.

::: legge Single linkage and connected parts
The groups of single linkage cut at height $\varepsilon$ are the connected parts of the graph that joins the points at distance at most $\varepsilon$. The density method with $m=2$ gives the same groups, with the lonely points called noise.
:::

Asking for $m$ neighbours serves to break the bridges: two stones in a ford have few neighbours, so they stop acting as a passage.

| | $k$-means | Tree | Density |
|---|---|---|---|
| chosen beforehand | $k$ | the distance between groups | $\varepsilon$ and $m$ |
| shape of the groups | round | depending on the linkage | any |
| isolated points | forced into a group | assigned, late | left out |
| work | $nk$ per round | $n^2$ distances | $n^2$, less with an index |

::: approfondimento Numerical taxonomy and DBSCAN
At the end of the fifties Robert Sokal, first with Charles Michener and then with Peter Sneath, proposed classifying living beings by counting the similarities and merging the most similar: average linkage was born there, for biology. Today's evolutionary trees use more refined methods, because species that change at different speeds fool the distances. The density method, DBSCAN, is of $1996$, the work of Martin Ester, Hans-Peter Kriegel, Jörg Sander and Xiaowei Xu. In $2014$ it received a prize for having stood the test of time: with geographical data, where groups have the shapes of rivers and roads, it is still among the first to try.
:::

## The proofs {#dimostrazione}

**Single linkage and connected parts.** We show that, once all the mergers with distance $\le h$ have been made, two points are in the same group if and only if a chain of points joins them with steps $\le h$.

If they are together, every merger has added a bridge between two points at distance $\le h$: travelling along the bridges we have the chain. Conversely, if the chain exists and the two were in different groups, one of its steps would connect two groups at distance $\le h$, and the merger would already have happened. $\square$

**The heights grow.** With the three linkages the distance between a group $C$ and the union $A\cup B$ is at least $\min\big(d(A,C),d(B,C)\big)$: it is the minimum, the maximum or a mean of the two values. Both were $\ge d(A,B)$, otherwise we would have merged earlier. So every merger happens higher than the previous one, or at the same height, and the tree is drawn without crossings. $\square$

## Worked examples {#esempi}

::: esempio Comparison of three linkage criteria
Merge $0,1,3,7,8$ with the three linkages. At which heights do the mergers happen?

**The first two steps** are the same: $\{0,1\}$ and $\{7,8\}$, at height $1$.

**Then $3$ joins $\{0,1\}$:** single $2$, complete $3$, average $2.5$.

**The last merger:** single $4$, complete $8$, average $\tfrac{7+8+6+7+4+5}6\approx 6.17$.

**The reading.** The groups are the same, the heights differ. The largest jump is always the last: two groups.
:::

::: esempio Comparison of three methods on the crescents
On the laboratory's crescents single linkage separates the two shapes without an error, average and complete mix them. Density with $m=4$ gives two whole groups for a radius between $0.8$ and $1.0$. What happens outside that interval?

**Radius $0.3$.** Eleven little groups and $44$ points left out.

**Radius $1.05$.** The two crescents touch: a single group.

**The reading.** The good interval is narrow. It is found by drawing, for every point, the distance from the fourth neighbour in increasing order, and looking for the elbow.
:::

::: esempio Classification of the points in DBSCAN
Points $0,\,0.5,\,1,\,1.8,\,5$ with $\varepsilon=1$ and $m=3$. Classify them.

**The neighbourhoods.** $0$: $\{0,0.5,1\}$. $0.5$: $\{0,0.5,1\}$. $1$: $\{0,0.5,1,1.8\}$. $1.8$: $\{1,1.8\}$. $5$: only itself.

**The kinds.** Internal $0$, $0.5$, $1$. On the edge $1.8$, because it is near an internal point. Noise $5$.

**The reading.** A group of four points and an isolated one, without having said beforehand how many groups to look for.
:::

```python Following the neighbours
from math import cos, hypot, pi, sin
from random import Random

chance = Random(7)
P = []
for i in range(120):
    t = chance.uniform(0, pi)
    x, y = (cos(t), sin(t)) if i < 60 else (1 - cos(t), 0.5 - sin(t))
    P.append((x + chance.gauss(0, 0.06), y + chance.gauss(0, 0.06)))

def density(radius, m):
    near = [[j for j, q in enumerate(P) if hypot(p[0] - q[0], p[1] - q[1]) <= radius] for p in P]
    g, k = [None] * len(P), 0
    for i in range(len(P)):
        if g[i] is not None or len(near[i]) < m:
            continue
        queue, g[i] = [i], k
        while queue:
            u = queue.pop()
            if len(near[u]) >= m:
                for v in near[u]:
                    if g[v] is None:
                        g[v] = k
                        queue.append(v)
        k += 1
    return g, k

for radius in (0.1, 0.2, 0.3, 0.4, 0.6):
    g, k = density(radius, 4)
    pure = all(len({i < 60 for i in range(120) if g[i] == c}) == 1 for c in range(k))
    print(radius, "groups", k, "out", g.count(None), "shapes apart" if pure else "shapes mixed")
>>> uscita
0.1 groups 9 out 54 shapes apart
0.2 groups 6 out 3 shapes apart
0.3 groups 2 out 0 shapes apart
0.4 groups 2 out 0 shapes apart
0.6 groups 1 out 0 shapes mixed
```

As the radius grows the fragments join, the two crescents emerge, and in the end they merge into one.

## Common mistakes {#errori}

::: errore Distances read horizontally
In a dendrogram two leaves close on paper may be far apart in the data: every node can be turned without changing anything. What counts is the height at which their branches meet.
:::

::: errore Single radius for different densities
A dense group and a sparse one ask for different radii. With the small one the sparse group becomes noise, with the large one the dense group swallows its neighbours.
:::

::: errore Removal of the noise points
The points left out are often the most interesting: a strange transaction, a broken instrument, a new species. They should be looked at, before removing them.
:::

## Exercises {#esercizi}

::: esercizio Construction of a dendrogram [base]
Merge $1,2,6,9$ with single and complete linkage. Write the heights. With which cut do we have two groups, in the two cases?
>>> soluzione
**Single.** $\{1,2\}$ at $1$; $\{6,9\}$ at $3$; all at $4$. Cut between $3$ and $4$.
---
**Complete.** $1$; $3$; $8$. Cut between $3$ and $8$.
:::

::: esercizio Types of point as $m$ varies [base]
Points $0,1,2,3,7,8$ with $\varepsilon=1$. Classify them for $m=3$ and for $m=2$.
>>> soluzione
**With $m=3$.** Internal $1$ and $2$; edge $0$ and $3$; noise $7$ and $8$, which have two points each.
---
**With $m=2$.** All internal: groups $\{0,1,2,3\}$ and $\{7,8\}$.
:::

::: esercizio Chaining effect [medio]
A hundred points on a line, at distance $1$ from each other. At what height, with single and with complete linkage, is the whole chain joined? What does each see, if the chain joins two compact clouds?
>>> soluzione
**Single.** Everything merges at height $1$. **Complete.** The last merger is at $99$.
---
**The clouds.** Single linkage sees a single thing, clouds and chain together. Complete linkage breaks the chain into pieces and keeps the clouds distinct.
:::

::: esercizio Lance-Williams update formula [medio]
After merging $A$ and $B$, show that the average distance between $A\cup B$ and $C$ is $\tfrac{|A|\,\bar d(A,C)+|B|\,\bar d(B,C)}{|A|+|B|}$. Why does this formula save a lot of work?
>>> soluzione
**The calculation.** The sum of the distances between $A\cup B$ and $C$ is $|A||C|\bar d(A,C)+|B||C|\bar d(B,C)$. We divide by $(|A|+|B|)|C|$.
---
**The saving.** The distances between the points are calculated once. Then every merger updates one row of the table.
:::

::: esercizio Independence of the order of the data [avanzato]
In the density method show that the groups of internal points depend only on $\varepsilon$ and $m$, while an edge point may change group according to the order in which the data are read. Build an example on a line.
>>> soluzione
**The internal ones.** Being internal depends on the distances. The groups of internal points are the connected parts of the graph that joins them at distance $\le\varepsilon$: no order appears there.
---
**The edge.** An edge point may be near internal points of two groups, and the first to arrive takes it.
---
**The example.** $\varepsilon=1$, $m=4$: points $0,\,0.2,\,0.4,\,0.6,\,1.6,\,2.6,\,2.8,\,3.0,\,3.2$. The point $1.6$ has three neighbours counting itself, so it lies on the edge, at distance $1$ from $0.6$ and from $2.6$, which are internal points of different groups.
:::

## Did you get it? {#domande}

::: domanda Recognition of the absence of clusters
Which method can answer “there are no groups here, only scattered points”?
( ) $k$-means. | It always returns $k$ groups, even in a uniform cloud.
( ) The tree, cut at any height. | It puts every point in a group, perhaps alone, and it is up to the viewer to decide.
(x) Density. | If no point has enough neighbours, all are noise.
:::

::: domanda Cutting level of a dendrogram
In a dendrogram the mergers happen at $0.4$, $0.5$, $0.6$, $0.7$, $3.1$. How many groups does it suggest?
( ) Five, as many as the mergers. | The mergers are always one fewer than the points.
( ) One, because in the end everything merges. | It happens in every tree. What counts is at what price.
(x) Two: between $0.7$ and $3.1$ nothing happens. | Cutting in that gap a single merger is missing.
:::

::: domanda Choice of the method for geographical data
You want to find the villages from the position of the houses. The villages follow valleys and coasts, and there are isolated farmhouses. Where do you begin?
( ) From single linkage, and nothing else. | A few farmhouses in a row are enough to join two villages.
(x) From density. | Any shape, unknown number, isolated points to leave out: it is its ground.
( ) From $k$-means, with a large $k$. | A village along a valley would be cut into slices, and every farmhouse assigned.
:::

## Summary and links {#sintesi}

::: sintesi What to take away
- The tree merges the nearest groups and remembers at what distance; the cut is chosen afterwards.
- Single linkage follows any shape and falls for bridges; complete wants compact groups.
- Density calls a dense zone a group, and leaves out the isolated points.
- Every method contains a definition of group: we choose by looking at the shape of the data.
:::

**Before this lesson**: [The k-means algorithm and mixture models](unit:raggruppamento-2).

**After this lesson**: [Choice of the number of clusters](unit:raggruppamento-4).

**Further reading**: M. Ester, H.-P. Kriegel, J. Sander, X. Xu, “A Density-Based Algorithm for Discovering Clusters”, *KDD*, 1996; T. Hastie, R. Tibshirani, J. Friedman, *The Elements of Statistical Learning*, chapter 14.
