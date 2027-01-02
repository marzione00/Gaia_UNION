---
unit: raggruppamento-1
titolo: Variability within and between clusters
sottotitolo: Learning without answers: dividing a cloud into compact parts
volume: Cogitastra, galaxy of data and AI
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## The problem {#problema}

::: problema Two classes of gamma-ray bursts
In the nineties a satellite recorded every day a flash of gamma rays from a different point of the sky. Nobody knew what they were. Placing the durations on a line two heaps appeared: the short flashes, below two seconds, and the long ones. Somebody had divided them before knowing **what** they were dividing.
:::

So far every datum had an answer beside it: the species, the price, the digit. Here the answers are missing, and we look for a structure. It is **unsupervised** learning. The first question is the hardest: what does “group” mean?

## The idea in words {#idea}

::: idea Three fountains for a square
In a square full of people you want to place three fountains. Everyone will go to the nearest. Where do you put them, so that the way walked by all is shortest? If people stand in three huddles, the answer is obvious: one fountain per huddle. By solving the problem of the fountains you have found the groups, without anyone pointing them out.
:::

A group, in this idea, is the clientele of a fountain.

The analogy has two limits.

- Fountains can always be placed, even if people are spread evenly. The method returns three groups to whoever asks for three.
- Two intertwined huddles, like two queues that cross, are badly divided by a fountain.

## The guided experiment {#esperimento}

::: previsione Splitting of a single cluster
A cloud of eighty points was born from a single centre. You ask the method for three groups. What does it answer?
( ) An error message: there are no groups.
( ) One large group and two empty ones.
(x) Three slices of similar size, with sharp edges.
( ) Three random groups, different at every trial.
>>> esito
The three slices are neat, convincing and meaningless. The sum of squares has fallen from $402$ to $166$: it would fall in any cloud. Whether the groups exist is another question, that of the fourth lesson.
:::

::: laboratorio raggruppa
{"vista":"medie"}
---
Take one step at a time: the points choose the nearest cross, then every cross goes to the centre of its points. Then try the cloud without groups.
:::

## The formalism {#formalismo}

::: lettura k-means
{"w":426,"h":194,"items":[{"t":"line","p":[60.4,64.0,40,50],"c":"force","w":2,"parte":"w"},{"t":"circle","p":[40,50,6],"c":"force"},{"t":"line","p":[60.4,64.0,72,34],"c":"force","w":2,"parte":"w"},{"t":"circle","p":[72,34,6],"c":"force"},{"t":"line","p":[60.4,64.0,96,62],"c":"force","w":2,"parte":"w"},{"t":"circle","p":[96,62,6],"c":"force"},{"t":"line","p":[60.4,64.0,60,82],"c":"force","w":2,"parte":"w"},{"t":"circle","p":[60,82,6],"c":"force"},{"t":"line","p":[60.4,64.0,34,92],"c":"force","w":2,"parte":"w"},{"t":"circle","p":[34,92,6],"c":"force"},{"t":"circle","p":[60.4,64.0,9],"c":"accent","parte":"c"},{"t":"line","p":[214.8,139.2,196,120],"c":"force2","w":2,"parte":"w"},{"t":"circle","p":[196,120,6],"c":"force2"},{"t":"line","p":[214.8,139.2,232,110],"c":"force2","w":2,"parte":"w"},{"t":"circle","p":[232,110,6],"c":"force2"},{"t":"line","p":[214.8,139.2,250,146],"c":"force2","w":2,"parte":"w"},{"t":"circle","p":[250,146,6],"c":"force2"},{"t":"line","p":[214.8,139.2,212,168],"c":"force2","w":2,"parte":"w"},{"t":"circle","p":[212,168,6],"c":"force2"},{"t":"line","p":[214.8,139.2,184,152],"c":"force2","w":2,"parte":"w"},{"t":"circle","p":[184,152,6],"c":"force2"},{"t":"circle","p":[214.8,139.2,9],"c":"accent","parte":"c"},{"t":"line","p":[339.2,58.0,318,40],"c":"force3","w":2,"parte":"w"},{"t":"circle","p":[318,40,6],"c":"force3"},{"t":"line","p":[339.2,58.0,352,30],"c":"force3","w":2,"parte":"w"},{"t":"circle","p":[352,30,6],"c":"force3"},{"t":"line","p":[339.2,58.0,376,62],"c":"force3","w":2,"parte":"w"},{"t":"circle","p":[376,62,6],"c":"force3"},{"t":"line","p":[339.2,58.0,340,84],"c":"force3","w":2,"parte":"w"},{"t":"circle","p":[340,84,6],"c":"force3"},{"t":"line","p":[339.2,58.0,310,74],"c":"force3","w":2,"parte":"w"},{"t":"circle","p":[310,74,6],"c":"force3"},{"t":"circle","p":[339.2,58.0,9],"c":"accent","parte":"c"},{"t":"text","p":[90,176],"s":"large circles: centres","size":15.5,"c":"accent","parte":"c"},{"t":"text","p":[346,176],"s":"threads: distances","size":15.5,"c":"ax","parte":"w"}]}
---
Given $n$ points and a number $k$, we look for the centres $c_1,\dots,c_k$ and the assignment $g(i)$ that minimise

$$\parte{w}{W}=\sum_{i=1}^n\big\lVert x_i-\parte{c}{c_{g(i)}}\big\rVert^2$$

In the drawing $k=3$: three groups of five points, each tied to its own centre by a thread.
[w] inertia : the sum of the squared distances from one's own centre; small if the groups are compact
[c] centre : the mean of the points of the group, which usually coincides with none of them
:::

With the centres fixed, every point goes to the nearest. With the groups fixed, the best centre is their **mean**: it is the value that minimises the sum of squares, as in least squares. The two conditions together give the method of the next lesson.

::: legge Decomposition of the total dispersion
The total dispersion divides into two parts:

$$\sum_i\lVert x_i-\bar x\rVert^2=\sum_i\lVert x_i-c_{g(i)}\rVert^2+\sum_mn_m\lVert c_m-\bar x\rVert^2.$$

Making the groups compact is equivalent to moving the centres apart.
:::

It is the same identity as in the analysis of variance. There the groups were given and we asked whether the means differ. Here they are chosen on purpose so that they differ, so that test applied to groups found this way would always give a sensational, and wrong, result.

**What is taken for granted.** Round groups, of similar width, separated by straight borders: the border between two centres is the line halfway. And comparable measurements, because distances mix them.

**What it is for.** Three very different uses bear the same name. We can look for a real structure, as in the flashes. We can summarise: ten thousand points become twenty centres, and we work on those. We can prepare another method, for example by looking for neighbours only inside the right group. In the first case the groups must be defended with other evidence, in the other two it is enough that they are useful to whoever employs them.

| | Classification | Clustering |
|---|---|---|
| the data | with the answer | without |
| we look for | a rule | a structure |
| we check | on new cases | with the agreement between trials, and with those who know the field |

::: approfondimento Origin of gamma-ray bursts
In $1993$ Chryssa Kouveliotou and her colleagues showed, on a few hundred flashes, that the durations form two families divided at about two seconds. The group came before the explanation. A few years later the long flashes were associated with the collapse of massive stars. For the short ones we waited until $17$ August $2017$: a signal of gravitational waves revealed two neutron stars merging, and less than two seconds later a short flash arrived. A clustering is a hypothesis: it holds when somebody, with other measurements, confirms it.
:::

## The proofs {#dimostrazione}

**The mean is the best centre.** For a group of $m$ points with mean $\bar x$ and any point $c$,

$$\sum_i\lVert x_i-c\rVert^2=\sum_i\lVert x_i-\bar x\rVert^2+m\lVert\bar x-c\rVert^2,$$

because $\sum_i(x_i-\bar x)=0$ cancels the cross term. The minimum is at $c=\bar x$. $\square$

**The division of the dispersion.** We apply the same formula to every group, with $c$ equal to the overall mean, and add over the groups. $\square$

**Straight borders.** $\lVert x-a\rVert^2\le\lVert x-b\rVert^2$ is equivalent to $2(b-a)\cdot x\le\lVert b\rVert^2-\lVert a\rVert^2$: the terms $\lVert x\rVert^2$ cancel, and a half-space remains. The region of every centre is an intersection of half-spaces, so it is convex. $\square$

## Worked examples {#esempi}

::: esempio Minimum inertia for four data
Divide $1$, $2$, $9$, $10$ into two groups with the lowest inertia. What is the total dispersion, and how much of it do the groups explain?

**The groups.** $\{1,2\}$ and $\{9,10\}$, centres $1.5$ and $9.5$: inertia $4\cdot0.25=1$.

**The total.** Mean $5.5$: $20.25+12.25+12.25+20.25=65$. Between the groups: $2\cdot16+2\cdot16=64$.

**The reading.** $65=1+64$: the groups tell $98\%$ of the dispersion.
:::

::: esempio Effect of the units of measurement
Four people: $(1.60\,\text{m},\,50\,\text{kg})$, $(1.90,\,52)$, $(1.61,\,70)$, $(1.89,\,71)$. Which are the two groups? And if the height is in centimetres?

**In metres.** The heights differ by $0.3$, the weights by $20$: weight decides. Groups: the first two, the last two.

**In centimetres.** Differences of $30$ against $20$: height decides. Groups: short and tall.

**The reading.** The groups depend on a choice of units. This is why measurements are divided by their standard deviation, or we say clearly why one counts more.
:::

::: esempio Colour quantisation
A photograph uses three bytes per pixel. You group the colours into $16$ and write, for every pixel, the number of its group. How much is saved, with a million pixels?

**Before.** $24$ million bits.

**After.** Four bits per pixel, $4$ million, plus the palette of $16\cdot24=384$ bits: one sixth.

**The reading.** Here it matters little whether the groups “exist”. The inertia is the colour error, and the groups are a tool.
:::

```python All the divisions, and the good one
from itertools import combinations

points = [(1, 1), (2, 1), (1.5, 2), (6, 5), (7, 5.5), (6.5, 6.5), (7.5, 6)]

def mean(group):
    return tuple(sum(c) / len(group) for c in zip(*group))

def inertia(group):
    m = mean(group)
    return sum((x - m[0]) ** 2 + (y - m[1]) ** 2 for x, y in group)

trials = []
first, others = points[0], points[1:]
for how_many in range(len(others)):
    for chosen in combinations(others, how_many):
        a = [first, *chosen]
        b = [p for p in others if p not in chosen]
        trials.append((inertia(a) + inertia(b), a, b))
trials.sort()
print(len(trials), "divisions;", f"total {inertia(points):.2f}")
for w, a, b in trials[:3]:
    print(f"{w:6.2f}", len(a), len(b))
a, b = trials[0][1:]
print("centres", *(tuple(round(v, 2) for v in mean(g)) for g in (a, b)))
>>> uscita
63 divisions; total 84.36
  3.67 3 4
 27.44 4 3
 36.30 2 5
centres (1.5, 1.33) (6.75, 5.75)
```

Seven points can be divided into two groups in $63$ ways, and all can be tried. With the laboratory's seventy-eight points and three groups there are about $10^{36}$ ways: we need a method that avoids them.

## Common mistakes {#errori}

::: errore Clusters accepted without checking
The method always returns $k$. Before giving them a name we check whether they reappear with other data, and whether they differ in measurements the method has not seen.
:::

::: errore Non-standardised variables
Income in euros and age in years: the groups will be income bands. Every measurement enters with the weight its units give it.
:::

::: errore Categorical codes treated as numbers
If “red” is $1$, “green” $2$ and “blue” $3$, the mean of red and blue is green. Categories need distances designed for them.
:::

## Exercises {#esercizi}

::: esercizio Centre and inertia of two clusters [base]
Find centre and inertia of the group $\{2,4,9\}$ and of the group $\{(0,0),(4,0),(2,3)\}$.
>>> soluzione
**The first.** Centre $5$; inertia $9+1+16=26$.
---
**The second.** Centre $(2,1)$; squared distances $5$, $5$, $4$: inertia $14$.
:::

::: esercizio Assignment to the nearest centre [base]
With centres $(1,1)$ and $(5,3)$ assign $(2,3)$, $(3,2)$, $(4,1)$. Find the equation of the border.
>>> soluzione
**The squared distances.** $(2,3)$: $5$ and $9$, to the first. $(3,2)$: $5$ and $5$, on the border. $(4,1)$: $9$ and $5$, to the second.
---
**The border.** $2(4,2)\cdot x=34-2$, that is $2x+y=8$.
:::

::: esercizio Inertia from the pairwise distances [medio]
Show that the inertia of a group of $m$ points is $\tfrac1m\sum_{i<j}\lVert x_i-x_j\rVert^2$. Check it on $\{2,4,9\}$. What is it useful for?
>>> soluzione
**The calculation.** $\sum_{i,j}\lVert x_i-x_j\rVert^2=2m\sum_i\lVert x_i-\bar x\rVert^2$, because expanding around $\bar x$ the cross terms vanish. The ordered pairs are twice those with $i<j$.
---
**The check.** $\tfrac{4+49+25}3=26$.
---
**The use.** The distances between the data are enough: we can cluster with a kernel, without coordinates.
:::

::: esercizio Number of divisions into two clusters [medio]
In how many ways can $n$ points be divided into two non-empty groups? How many are there for $n=10$ and for $n=40$? At a billion trials per second, how long does the second case take?
>>> soluzione
**The count.** Every point chooses a side, the two sides can be swapped, the empty side is removed: $2^{n-1}-1$.
---
**The numbers.** $511$; $2^{39}-1\approx5.5\cdot10^{11}$, about nine minutes. With $n=70$ it would take almost twenty thousand years.
:::

::: esercizio Contiguous clusters in one dimension [avanzato]
The data are numbers. Show that the best division into two groups is always “those below a threshold, those above”. How many trials are enough? Find the best division of $1,2,3,8,20$.
>>> soluzione
**The reason.** In the best division every point is with the nearest centre, otherwise moving it the inertia would fall. With two centres on a line the border is their midpoint.
---
**The trials.** With the data sorted, there are $n-1$ thresholds.
---
**The example.** $\{1,2,3,8\}\,|\,\{20\}$: centre $3.5$, inertia $6.25+2.25+0.25+20.25=29$. $\{1,2,3\}\,|\,\{8,20\}$: $2+72=74$. The first wins, with $20$ alone.
:::

## Did you get it? {#domande}

::: domanda Test on the variable used for clustering
You divide the customers into two groups with $k$-means on their spending, then with a test ask whether the mean spending differs between the groups. The test says yes, with probability $10^{-30}$. What have you learned?
(x) Nothing: the groups were chosen so that spending would differ. | We check with a measurement the clustering has not used.
( ) That the two groups really exist. | It would happen by dividing any cloud in two.
( ) That more groups are needed. | The test is silent on this too.
:::

::: domanda Non-convex clusters
Two groups have the shape of two interlocking crescents. What do $2$-means do?
( ) They separate them: they are two obvious groups. | For the eye. The method knows only the distance from two centres.
(x) They cut the figure with a line, mixing the two shapes. | The borders are always straight and the regions convex.
( ) They return a single group. | With $k=2$ they return two.
:::

::: domanda Centre without a corresponding datum
Clustering families, a centre has $1.7$ children. Is there an error?
(x) No: the centre is a mean, and summarises the group without belonging to it. | If we need a real case we choose the most central member.
( ) Yes, it must be rounded at every step. | That way we would lose the guarantee that the inertia falls.
( ) Yes, children are whole numbers. | The data are whole, their means may not be.
:::

## Summary and links {#sintesi}

::: sintesi What to take away
- Clustering is looking for a structure when the answers are missing.
- $k$-means minimises the sum of the squared distances from one's own centre.
- It assumes round groups, straight borders, measurements on the same scale.
- It always returns $k$ groups: that they exist must be shown by other evidence.
:::

**Before this lesson**: [The Bayes rule and nearest neighbours](unit:classificazione-1); [Variability between and within groups](unit:anova-e-test-non-parametrici-1).

**After this lesson**: [The k-means algorithm and mixture models](unit:raggruppamento-2).

**Further reading**: G. James, D. Witten, T. Hastie, R. Tibshirani, *An Introduction to Statistical Learning*, chapter 12; C. Kouveliotou and others, “Identification of Two Classes of Gamma-Ray Bursts”, *Astrophysical Journal Letters*, 1993.
