---
unit: analisi-delle-componenti-principali-4
titolo: Nonlinear dimensionality reduction
sottotitolo: Unrolling what is rolled up, and what a map can invent
volume: Cogitastra, galaxy of data and AI
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## The problem {#problema}

::: problema Non-linear manifolds
Roll up a strip of paper with a row of points on it. Whoever looks at the roll edge-on sees a spiral. The order along the strip is a single number per point, yet no shadow shows it: two points on neighbouring turns fall next to each other, even if on the paper they are far apart.
:::

Principal components look for straight axes. If the data lie on a curved surface inside a large space, we need methods that follow the surface. They return beautiful maps, which must be read with caution.

## The idea in words {#idea}

::: idea The distance of an ant
An ant walks on the rolled-up strip. For it two points on neighbouring turns are very far apart: it must travel the whole turn. If you ask it for the distances, and build a map that respects them, the strip unrolls by itself.
:::

The ant knows only the short steps, from one point to its neighbour. By adding them we obtain the long way.

The analogy has two limits.

- If the points are sparse, the ant jumps from one turn to the next without noticing, and the map breaks.
- A strip can be unrolled, a sphere cannot: for certain surfaces a faithful flat map is impossible.

## The guided experiment {#esperimento}

::: previsione Choice of the number of neighbours
Every point is joined to its nearest neighbours. With two neighbours the network is in separate pieces. With four the order along the strip is found perfectly. What happens with ten?
( ) It improves further.
( ) It stays perfect.
(x) It gets much worse: shortcuts appear between one turn and the next.
( ) The network falls to pieces again.
>>> esito
Between three and six neighbours the agreement with the true order is $1$. With seven it falls to $0.71$, with ten to $0.53$. The longest shadow stops at $0.61$. One wrong thread is enough to shorten all the ways.
:::

::: laboratorio componenti
{"vista":"striscia"}
---
Increase the number of neighbours one step at a time and look for the thread that ruins the map.
:::

## The formalism {#formalismo}

**From distances to positions.** Often we know only the distances: between cities, between genetic profiles, between opinions. The positions can be rebuilt, up to moving, turning or reflecting everything.

::: legge Distances and dot products
Let $d_{ij}$ be the distance between points $i$ and $j$, and let the points be centred. Then

$$b_{ij}=x_i\cdot x_j=-\tfrac12\Big(d_{ij}^2-\overline{d_{i\cdot}^2}-\overline{d_{\cdot j}^2}+\overline{d_{\cdot\cdot}^2}\Big),$$

where the bars are means over the row, over the column and over the whole table. The eigenvectors of $B$, multiplied by the square root of the eigenvalues, give the positions.
:::

This procedure is called **multidimensional scaling**. With ordinary distances it gives back principal components. With other distances it does new things.

**Unrolling.** The **Isomap** method has three steps: join every point to its $m$ neighbours; take as distance the shortest way on the network; apply the scaling to those distances.

**Keeping only the neighbours.** With very complex data respecting all the distances on a sheet is impossible. The **t-SNE** method asks for less: that neighbours stay neighbours.

::: lettura Closeness to respect
{"w":420,"h":202,"items":[{"t":"line","p":[44,170,391.8,170],"c":"muted","w":1.4},{"t":"line","p":[44,170,44,25.3],"c":"muted","w":1.4},{"t":"poly","pts":[[44.0,36.0],[49.7,36.4],[55.3,37.6],[61.0,39.5],[66.7,42.2],[72.4,45.5],[78.0,49.5],[83.7,54.0],[89.4,59.0],[95.1,64.4],[100.7,70.1],[106.4,76.1],[112.1,82.2],[117.8,88.5],[123.4,94.7],[129.1,100.8],[134.8,106.9],[140.4,112.7],[146.1,118.3],[151.8,123.6],[157.5,128.6],[163.1,133.3],[168.8,137.7],[174.5,141.7],[180.2,145.3],[185.8,148.7],[191.5,151.6],[197.2,154.3],[202.9,156.6],[208.5,158.7],[214.2,160.5],[219.9,162.0],[225.5,163.4],[231.2,164.5],[236.9,165.5],[242.6,166.3],[248.2,167.0],[253.9,167.6],[259.6,168.1],[265.3,168.5],[270.9,168.8],[276.6,169.0],[282.3,169.2],[288.0,169.4],[293.6,169.5],[299.3,169.7],[305.0,169.7],[310.6,169.8],[316.3,169.8],[322.0,169.9],[327.7,169.9],[333.3,169.9],[339.0,170.0],[344.7,170.0],[350.4,170.0],[356.0,170.0],[361.7,170.0],[367.4,170.0],[373.1,170.0],[378.7,170.0],[384.4,170.0]],"c":"force","w":3.4,"parte":"p"},{"t":"poly","pts":[[44.0,36.0],[49.7,36.8],[55.3,39.1],[61.0,42.7],[66.7,47.5],[72.4,53.2],[78.0,59.4],[83.7,66.0],[89.4,72.6],[95.1,79.2],[100.7,85.6],[106.4,91.7],[112.1,97.4],[117.8,102.8],[123.4,107.7],[129.1,112.3],[134.8,116.5],[140.4,120.3],[146.1,123.9],[151.8,127.1],[157.5,130.0],[163.1,132.7],[168.8,135.1],[174.5,137.4],[180.2,139.4],[185.8,141.3],[191.5,143.1],[197.2,144.6],[202.9,146.1],[208.5,147.5],[214.2,148.7],[219.9,149.8],[225.5,150.9],[231.2,151.9],[236.9,152.8],[242.6,153.7],[248.2,154.5],[253.9,155.2],[259.6,155.9],[265.3,156.5],[270.9,157.1],[276.6,157.7],[282.3,158.2],[288.0,158.7],[293.6,159.2],[299.3,159.6],[305.0,160.0],[310.6,160.4],[316.3,160.8],[322.0,161.1],[327.7,161.5],[333.3,161.8],[339.0,162.1],[344.7,162.3],[350.4,162.6],[356.0,162.9],[361.7,163.1],[367.4,163.3],[373.1,163.5],[378.7,163.8],[384.4,164.0]],"c":"force2","w":3.4,"parte":"q"},{"t":"arrow","p":[176.8,143.2,192.0,143.2],"c":"accent","w":2.6,"parte":"c"},{"t":"arrow","p":[93.4,62.8,81.0,62.8],"c":"accent","w":2.6,"head":6,"parte":"c"},{"t":"text","p":[119.5,73.5],"s":"in the data","size":15.5,"c":"force","a":"start","parte":"p"},{"t":"text","p":[280.8,147.2],"s":"on the map","size":15.5,"c":"force2","a":"start","parte":"q"},{"t":"text","p":[199.4,113.7],"s":"the distant go farther","size":14.5,"c":"accent","a":"start","parte":"c"},{"t":"text","p":[212,194],"s":"distance","size":14,"c":"muted"}]}
---
The same closeness falls at different distances on the two curves: whoever is close in the data ends up slightly closer on the map, whoever is distant moves farther still.

$$\parte{p}{p_{j|i}\propto e^{-\frac{\lVert x_i-x_j\rVert^2}{2\sigma_i^2}}},\qquad \parte{q}{q_{ij}\propto\frac1{1+\lVert y_i-y_j\rVert^2}},\qquad \parte{c}{\min_y\ \sum_{i,j}p_{ij}\ln\frac{p_{ij}}{q_{ij}}}$$

[p] closeness in the data : a bell around every point; $\sigma_i$ adapts so that each has about the same number of neighbours
[q] closeness on the map : it falls more slowly, to leave room for distant points; $p_{ij}$ is the mean of the two directions
[c] excess surprise : it penalises heavily separating two neighbours, lightly bringing two distant points close
:::

**UMAP** is a faster relative, with a different justification and similar warnings.

| on the t-SNE map | can it be read? |
|---|---|
| two points stuck together | yes: they are close in the data too |
| the distance between two islands | almost never |
| the size of an island | no: every point has its own scale |
| the number of islands | to be checked with other values of the parameters |

::: approfondimento Isomap and LLE
In December $2000$ the journal *Science* published in the same issue two ways of unrolling a surface: Isomap, by Joshua Tenenbaum, Vin de Silva and John Langford, and a method by Sam Roweis and Lawrence Saul that asks every point to remain the same mixture of its neighbours. In $2008$ Laurens van der Maaten and Geoffrey Hinton presented t-SNE, whose maps of coloured islands are everywhere today, above all in biology. They are so convincing that many articles have had to list the wrong readings. With badly chosen parameters, sharp islands spring up even from a single cloud.
:::

## The proofs {#dimostrazione}

**From distances to products.** With centred points, $d_{ij}^2=\lVert x_i\rVert^2+\lVert x_j\rVert^2-2x_i\cdot x_j$. Let $s=\tfrac1n\sum_i\lVert x_i\rVert^2$. Averaging over $j$, and using $\sum_jx_j=0$,

$$\overline{d_{i\cdot}^2}=\lVert x_i\rVert^2+s,\qquad \overline{d_{\cdot j}^2}=\lVert x_j\rVert^2+s,\qquad \overline{d_{\cdot\cdot}^2}=2s.$$

So $d_{ij}^2-\overline{d_{i\cdot}^2}-\overline{d_{\cdot j}^2}+\overline{d_{\cdot\cdot}^2}=-2x_i\cdot x_j$. $\square$

**The positions.** $B=XX^{\mathsf T}$ is symmetric with eigenvalues $\ge0$: $B=\sum_k\mu_ka_ka_k^{\mathsf T}$. The coordinates $\sqrt{\mu_k}\,a_{ik}$ have the same dot products, hence the same distances. They are the scores of the principal components, because $XX^{\mathsf T}$ and $X^{\mathsf T}X$ have the same non-zero eigenvalues. $\square$

**Why the sheet is not enough.** In $p$ dimensions we can place $p+1$ points all at the same distance. On the plane at most three: a fourth point at the same distance from the first three would have to be at the centre of their triangle, which is nearer than the side. A flat map of ten equidistant points must lie about some distance. $\square$

## Worked examples {#esempi}

::: esempio Positions from the distances
The distances between three villages are $2$, $3$ and $5$. Rebuild the positions with the method.

**The squares.** Rows $(0,4,25)$, $(4,0,9)$, $(25,9,0)$: means $\tfrac{29}3$, $\tfrac{13}3$, $\tfrac{34}3$, overall mean $\tfrac{76}9$.

**The diagonal of $B$.** $b_{11}=\tfrac{29}3-\tfrac{38}9=\tfrac{49}9$, $b_{22}=\tfrac19$, $b_{33}=\tfrac{64}9$: positions of length $\tfrac73$, $\tfrac13$, $\tfrac83$.

**The signs.** $-\tfrac73$, $-\tfrac13$, $\tfrac83$ give the right distances: it is the road with the villages at $0$, $2$, $5$, centred at $\tfrac73$.
:::

::: esempio Euclidean and geodesic distance
A hundred points on a semicircle of radius $1$. How far apart are the ends in a straight line and along the network of neighbours? What does Isomap return?

**The distances.** In a straight line $2$. Along the network about $\pi\approx 3.14$: the sum of $99$ very short chords.

**The map.** A segment $3.14$ long, with the points in the right order: the arc straightened.

**The reading.** The longest shadow would have given a segment $2$ long, with the points crowded at the ends.
:::

::: esempio Size of the islands in t-SNE
A t-SNE map shows two islands of the same size. In the data the first has deviation $1$, the second $10$. Is there an error?

**The reason.** The width $\sigma_i$ adapts to every point so that it has, for example, thirty neighbours. A dense group and a sparse one end up with equal closeness, so with equal islands.

**The reading.** The size of an island does not say how varied the group is. To know it we go back to the data.
:::

```python Unrolling a spiral
from math import cos, hypot, pi, sin, sqrt

n = 80
P = []
for i in range(n):
    a = 3 * pi * sqrt(0.06 + 0.94 * i / (n - 1))
    r = 0.5 + a / (2 * pi)
    P.append((r * cos(a), r * sin(a)))

def first_axis(D):
    Q = [[d * d for d in r] for r in D]
    m = [sum(r) / n for r in Q]
    t = sum(m) / n
    B = [[(m[i] + m[j] - Q[i][j] - t) / 2 for j in range(n)] for i in range(n)]
    v = [i - n / 2 + (i % 3) for i in range(n)]
    for _ in range(300):
        w = [sum(a * b for a, b in zip(r, v)) for r in B]
        l = sqrt(sum(c * c for c in w))
        v = [c / l for c in w]
    return v

def agreement(v):
    order = sorted(range(n), key=lambda i: v[i])
    place = {i: k for k, i in enumerate(order)}
    return abs(1 - 6 * sum((place[i] - i) ** 2 for i in range(n)) / (n * (n * n - 1)))

straight = [[hypot(p[0] - q[0], p[1] - q[1]) for q in P] for p in P]
print("shadow", f"{agreement(first_axis(straight)):.3f}")
for m in (1, 2, 4, 6, 8, 12):
    D = [[0 if i == j else 1e9 for j in range(n)] for i in range(n)]
    for i in range(n):
        for j in sorted(range(n), key=lambda j: straight[i][j])[1:m + 1]:
            D[i][j] = D[j][i] = straight[i][j]
    for k in range(n):
        for i in range(n):
            for j in range(n):
                D[i][j] = min(D[i][j], D[i][k] + D[k][j])
    if max(max(r) for r in D) >= 1e9:
        print(m, "network in pieces")
    else:
        print(m, f"{agreement(first_axis(D)):.3f} {max(max(r) for r in D):.2f}")
>>> uscita
shadow 0.606
1 1.000 10.26
2 1.000 10.26
4 1.000 10.23
6 0.731 6.45
8 0.646 6.14
12 0.472 5.04
```

The last column is the longest way on the network. When the shortcuts appear it collapses, and the order is lost.

## Common mistakes {#errori}

::: errore Distances between islands interpreted
In a t-SNE map two neighbouring islands may be very distant groups. The method takes care of neighbours, and settles the islands where there is room.
:::

::: errore Clustering performed on the map
The map has already distorted the densities. Groups are looked for in the data, or in the first components, and the map serves to show them.
:::

::: errore Single map presented
The result depends on the starting point and on the number of neighbours. If a shape disappears when these numbers change, it belonged to the map.
:::

## Exercises {#esercizi}

::: esercizio Multidimensional scaling of two points [base]
Two points are $d$ apart. Build the table $B$ and find the positions.
>>> soluzione
**The table.** Every row mean is $\tfrac{d^2}2$, like the overall mean: $b_{11}=b_{22}=\tfrac{d^2}4$, $b_{12}=-\tfrac{d^2}4$.
---
**The positions.** $-\tfrac d2$ and $\tfrac d2$.
:::

::: esercizio Geodesic distances on a graph [base]
Five points are joined like this: $A$–$B$ of length $1$, $B$–$C$ of length $2$, $C$–$D$ of length $1$, $D$–$E$ of length $2$. Find the distance between $A$ and $E$. What does it become if we add a thread $A$–$D$ of length $1.5$? What happens to the map?
>>> soluzione
**Without the thread.** $1+2+1+2=6$.
---
**With the thread.** $1.5+2=3.5$. The chain closes into a ring with a tail: on a line the order is lost.
:::

::: esercizio Perplexity [medio]
In t-SNE we fix the *perplexity*, $2^H$, where $H$ is the entropy in bits of the $p_{j|i}$. What is it if point $i$ looks at $k$ neighbours equally? And if it gives $\tfrac12$ to one and $\tfrac18$ to four others?
>>> soluzione
**Equally.** $H=\log_2k$, perplexity $k$: it is an effective number of neighbours.
---
**Unequal.** $H=\tfrac12\cdot1+4\cdot\tfrac18\cdot3=2$: perplexity $4$, fewer than the five looked at.
:::

::: esercizio Asymmetry of the Kullback-Leibler divergence [medio]
In the sum $\sum p\ln\tfrac pq$ compare two errors: two neighbours, $p=0.1$, placed far apart, $q=0.001$; two distant points, $p=0.001$, placed close, $q=0.1$. What follows for the maps?
>>> soluzione
**The first.** $0.1\ln100\approx 0.46$. **The second.** $0.001\ln0.01\approx-0.005$.
---
**The consequence.** Separating neighbours costs a hundred times more. The method takes care of the local structure, and promises little about the global one.
:::

::: esercizio Non-Euclidean distances on a ring [avanzato]
Four points on a ring have distances along the ring $1$ between neighbours and $2$ between opposites. Build $B$ and find its eigenvalues. What does the negative one mean?
>>> soluzione
**The table.** The squares of every row are $0,1,4,1$, with mean $\tfrac32$: $b=\tfrac12\big(\tfrac32-d^2\big)$, that is $\tfrac34$ on the diagonal, $\tfrac14$ between neighbours, $-\tfrac54$ between opposites.
---
**The eigenvalues.** On $(1,1,1,1)$: $\tfrac34+\tfrac12-\tfrac54=0$. On $(1,0,-1,0)$ and $(0,1,0,-1)$: $\tfrac34+\tfrac54=2$. On $(1,-1,1,-1)$: $\tfrac34-\tfrac12-\tfrac54=-1$.
---
**The minus sign.** A negative sum of squares: no ordinary space, of any dimension, contains four points with those distances. The best map, with the two positive eigenvalues, is a square of diagonal $2$ and side $\sqrt2$: the neighbours have ended up too far apart.
:::

## Did you get it? {#domande}

::: domanda First method for new data
You have a hundred measurements for each of ten thousand cases and want to get an idea. Which is the first drawing?
(x) The first two or three principal components. | They are straight, repeat identically, and distances can be read. Curved maps come later.
( ) A t-SNE map. | It shows islands, and with nothing to check them we do not know which are real.
( ) A hundred histograms. | Useful for finding errors in the data, and silent on the ties between measurements.
:::

::: domanda Projection of a new case
You have a t-SNE map of a thousand cases. Case one thousand and one arrives. Where does it go?
(x) The method is silent: it has found a thousand positions, without a rule for the others. | We redo the map, which may change, or use a method that learns a function.
( ) In the centre of the map. | No reason puts it there.
( ) In the place given by the same weights. | Principal components have weights. Here every point was moved on its own.
:::

::: domanda Apparent structures in random data
You take a thousand points of a single bell in fifty dimensions and make a t-SNE map with two effective neighbours. What do you probably see?
( ) A round cloud. | It happens with a reasonable number of neighbours, a few dozen.
( ) A line. | Nothing pushes the points along a line.
(x) Many small clumps, without meaning. | Every point holds on to its two neighbours, and the map crumbles.
:::

## Summary and links {#sintesi}

::: sintesi What to take away
- From distances we rebuild positions; with ordinary ones we find principal components again.
- Using the way along the neighbours a rolled-up surface is unrolled, if the neighbours are chosen well.
- t-SNE and UMAP keep neighbours close; distances between islands and sizes should be ignored.
- A shape that disappears when the parameters change belonged to the map.
:::

**Before this lesson**: [Choice of the number of components](unit:analisi-delle-componenti-principali-3); [Traversals, spanning trees, colourings](unit:grafi-e-alberi-3).

**After this lesson**: [Structure of a Bayesian network](unit:reti-bayesiane-1).

**Further reading**: J. B. Tenenbaum, V. de Silva, J. C. Langford, “A Global Geometric Framework for Nonlinear Dimensionality Reduction”, *Science*, 2000; L. van der Maaten, G. Hinton, “Visualizing Data Using t-SNE”, *Journal of Machine Learning Research*, 2008.
