---
unit: grafi-e-alberi-4
titolo: Maps, networks, pages
sottotitolo: The fastest road, the links on which everything depends, and how the importance of a page is measured
volume: Numerantia, galaxy of mathematics
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## The problem {#problema}

::: problema Three roads or five
The navigator must take you from $A$ to $H$. There is a route of three roads that takes $25$ minutes, and one of five that takes $23$. Which does it suggest? And how can it be sure that among all the routes of the city there is no better one?
:::

Counting the roads is useless: what counts is the sum of the times. Trying all the routes is impossible, because in a real city there are too many. The algorithm that navigators have used for decades, with many refinements on top, fits in ten lines and **proves** its own answer while finding it. After the maps we shall look at two networks of another kind: those that must withstand failures and that of the pages of the web.

## The idea in words {#idea}

::: idea The nearest is already settled
Start from $A$ and look at the nodes reachable by one road. The nearest among these already has its final distance: to get there from another side we would first have to pass through a more distant node, and then add more time. Fix it, see whether passing through it is a good way to go elsewhere, and repeat.
:::

Imagine pouring water into $A$, with pipes as long as the travel times and water advancing one metre a minute. The nodes get wet in order of distance, and the instant at which a node gets wet is its distance from $A$. The algorithm jumps from one interesting instant to the next.

The analogy has two limits.

- Water goes everywhere, even far from the destination. Real navigators help the search with an estimate of the remaining distance, and neglect the hopeless directions.
- A pipe has a positive length. If an edge had a negative cost, a gain, the reasoning "whoever is nearest is settled" would collapse.

## The guided experiment {#esperimento}

::: previsione A traffic light on every road
In the city the fastest route from $A$ to $H$ takes $23$ minutes. A traffic light is added on **every** road, and every road takes two minutes more. Does the fastest route stay the same?
( ) Yes, because all the roads get worse in the same way.
(x) It may change.
( ) Yes, but it takes two minutes more.
>>> esito
The route of five roads loses ten minutes and reaches $33$, that of three loses six and reaches $31$. Adding the same amount to every edge punishes the routes with many edges. If instead every time **doubles**, all the sums double and the ranking stays as it was.
:::

::: laboratorio grafi
{"vista":"cammino","da":"A","a":"H","nodi":{"A":[2,50],"B":[26,10],"C":[26,92],"D":[48,50],"E":[62,4],"F":[62,98],"G":[80,42],"H":[98,84]},"archi":[["A","B",7],["A","C",3],["B","C",9],["B","D",4],["C","D",6],["C","F",14],["B","E",9],["D","E",5],["D","G",11],["D","F",7],["E","G",3],["F","G",4],["F","H",8],["G","H",6]],"scelte":[{"nome":"A normal day","da":"A","archi":[["A","B",7],["A","C",3],["B","C",9],["B","D",4],["C","D",6],["C","F",14],["B","E",9],["D","E",5],["D","G",11],["D","F",7],["E","G",3],["F","G",4],["F","H",8],["G","H",6]]},{"nome":"Road closed","da":"A","archi":[["A","B",7],["A","C",3],["B","C",9],["B","D",4],["C","D",6],["C","F",14],["B","E",9],["D","E",5],["D","G",11],["D","F",7],["F","G",4],["F","H",8],["G","H",6]]},{"nome":"With traffic lights","da":"A","archi":[["A","B",9],["A","C",5],["B","C",11],["B","D",6],["C","D",8],["C","F",16],["B","E",11],["D","E",7],["D","G",13],["D","F",9],["E","G",5],["F","G",6],["F","H",10],["G","H",8]]}]}
---
The number beside every node is the best time found so far. Move forward and follow $F$ and $G$: how many times does their number change, and when does it stop changing? Then try with road $EG$ closed and with the traffic lights. Touch another node to start from there.
:::

The number of $F$ goes down from $17$ to $16$, that of $G$ from $20$ to $17$. Once a node is fixed, its number stays still for ever. With the road closed we go through $F$ and lose a single minute: the network had an almost equally good spare.

## The formalism {#formalismo}

**Maps.** In a weighted graph the length of a path is the sum of the weights of its edges, and the distance $\delta(s,v)$ is the smallest possible length. **Dijkstra's algorithm** keeps for every node a provisional number $d(v)$.

1. $d(s)=0$ and $d(v)=\infty$ for the others. No node is fixed.
2. Among the open nodes choose the one with the smallest $d$ and fix it.
3. For every neighbour $w$ of it: if $d(v)+p(vw)<d(w)$, update $d(w)$ and note that we come from $v$.
4. Repeat while reachable nodes remain to be fixed.

::: legge Correctness of Dijkstra's algorithm
If all the weights are $\ge0$, at the moment a node is fixed $d(v)=\delta(s,v)$ holds. With a suitable structure for finding the minimum, the work is of the order of $(n+m)\log n$.
:::

**Networks that withstand.** An edge is **critical** if removing it splits the graph. A node is critical if the graph is split by removing the node with its edges. The critical edges are exactly those lying outside every cycle, because on a cycle the rest of the loop acts as a detour. In a tree all the edges are critical, in a ring none. This is why computer networks and power grids are designed in rings, paying for some extra links.

**Pages.** The web is a directed graph: the pages are nodes, the references arrows. Counting the references received measures importance badly, because anyone can create a thousand from useless pages. Larry Page and Sergey Brin, in 1998, proposed weighting them: a reference is worth as much as the importance of whoever makes it, divided by how many it makes.

::: definizione PageRank
In a network of $n$ pages, each with at least one reference, the importance $r_v$ satisfies

$$r_v=\frac{1-d}n+d\sum_{u\to v}\frac{r_u}{\ell_u},$$

where $\ell_u$ is the number of references leaving $u$, and $d$ is a number between $0$ and $1$, usually $0.85$. The sum of all the importances is $1$.
:::

::: lettura Four pages and their references
{"w":420,"h":244,"items":[{"t":"arrow","p":[108.8,102.9,182.3,60.1],"c":"force2","w":2.8,"parte":"u"},{"t":"text","p":[138,68],"s":"½","c":"force2","size":16,"parte":"u"},{"t":"arrow","p":[114.0,113.0,302.0,113.0],"c":"force2","w":2.8,"parte":"u"},{"t":"text","p":[208,100],"s":"½","c":"force2","size":16,"parte":"u"},{"t":"arrow","p":[234.2,58.1,307.7,100.9],"c":"force2","w":2.8,"parte":"u"},{"t":"text","p":[279,66],"s":"1","c":"force2","size":16,"parte":"u"},{"t":"arrow","p":[311.6,141.8,237.3,187.3],"c":"force2","w":2.8,"parte":"u"},{"t":"text","p":[282,187],"s":"½","c":"force2","size":16,"parte":"u"},{"t":"arrow","p":[306.0,131.0,118.0,131.0],"c":"force","w":2.8,"parte":"i"},{"t":"text","p":[212,153],"s":"½","c":"force","size":16,"parte":"i"},{"t":"arrow","p":[186.1,189.4,111.8,143.9],"c":"force","w":2.8,"parte":"i"},{"t":"text","p":[141,189],"s":"1","c":"force","size":16,"parte":"i"},{"t":"circle","p":[76,122,38],"c":"body","parte":"c"},{"t":"poly","pts":[[114.0,122.0],[113.9,118.7],[113.4,115.4],[112.7,112.2],[111.7,109.0],[110.4,105.9],[108.9,103.0],[107.1,100.2],[105.1,97.6],[102.9,95.1],[100.4,92.9],[97.8,90.9],[95.0,89.1],[92.1,87.6],[89.0,86.3],[85.8,85.3],[82.6,84.6],[79.3,84.1],[76.0,84.0],[72.7,84.1],[69.4,84.6],[66.2,85.3],[63.0,86.3],[59.9,87.6],[57.0,89.1],[54.2,90.9],[51.6,92.9],[49.1,95.1],[46.9,97.6],[44.9,100.2],[43.1,103.0],[41.6,105.9],[40.3,109.0],[39.3,112.2],[38.6,115.4],[38.1,118.7],[38.0,122.0],[38.1,125.3],[38.6,128.6],[39.3,131.8],[40.3,135.0],[41.6,138.1],[43.1,141.0],[44.9,143.8],[46.9,146.4],[49.1,148.9],[51.6,151.1],[54.2,153.1],[57.0,154.9],[59.9,156.4],[63.0,157.7],[66.2,158.7],[69.4,159.4],[72.7,159.9],[76.0,160.0],[79.3,159.9],[82.6,159.4],[85.8,158.7],[89.0,157.7],[92.1,156.4],[95.0,154.9],[97.8,153.1],[100.4,151.1],[102.9,148.9],[105.1,146.4],[107.1,143.8],[108.9,141.0],[110.4,138.1],[111.7,135.0],[112.7,131.8],[113.4,128.6],[113.9,125.3],[114.0,122.0]],"close":true,"c":"force3","w":2.4,"parte":"c"},{"t":"text","p":[76,120],"s":"A","c":"force3","size":18,"parte":"c"},{"t":"text","p":[76,138],"s":"32%","c":"force3","size":14,"parte":"c"},{"t":"circle","p":[210,44,28],"c":"body"},{"t":"poly","pts":[[238.0,44.0],[237.9,41.6],[237.6,39.1],[237.0,36.8],[236.3,34.4],[235.4,32.2],[234.2,30.0],[232.9,27.9],[231.4,26.0],[229.8,24.2],[228.0,22.6],[226.1,21.1],[224.0,19.8],[221.8,18.6],[219.6,17.7],[217.2,17.0],[214.9,16.4],[212.4,16.1],[210.0,16.0],[207.6,16.1],[205.1,16.4],[202.8,17.0],[200.4,17.7],[198.2,18.6],[196.0,19.8],[193.9,21.1],[192.0,22.6],[190.2,24.2],[188.6,26.0],[187.1,27.9],[185.8,30.0],[184.6,32.2],[183.7,34.4],[183.0,36.8],[182.4,39.1],[182.1,41.6],[182.0,44.0],[182.1,46.4],[182.4,48.9],[183.0,51.2],[183.7,53.6],[184.6,55.8],[185.8,58.0],[187.1,60.1],[188.6,62.0],[190.2,63.8],[192.0,65.4],[193.9,66.9],[196.0,68.2],[198.2,69.4],[200.4,70.3],[202.8,71.0],[205.1,71.6],[207.6,71.9],[210.0,72.0],[212.4,71.9],[214.9,71.6],[217.2,71.0],[219.6,70.3],[221.8,69.4],[224.0,68.2],[226.1,66.9],[228.0,65.4],[229.8,63.8],[231.4,62.0],[232.9,60.1],[234.2,58.0],[235.4,55.8],[236.3,53.6],[237.0,51.2],[237.6,48.9],[237.9,46.4],[238.0,44.0]],"close":true,"c":"ax","w":2.4},{"t":"text","p":[210,42],"s":"B","c":"ax","size":18},{"t":"text","p":[210,60],"s":"18%","c":"ax","size":14},{"t":"circle","p":[344,122,38],"c":"body"},{"t":"poly","pts":[[382.0,122.0],[381.9,118.7],[381.4,115.4],[380.7,112.2],[379.7,109.0],[378.4,105.9],[376.9,103.0],[375.1,100.2],[373.1,97.6],[370.9,95.1],[368.4,92.9],[365.8,90.9],[363.0,89.1],[360.1,87.6],[357.0,86.3],[353.8,85.3],[350.6,84.6],[347.3,84.1],[344.0,84.0],[340.7,84.1],[337.4,84.6],[334.2,85.3],[331.0,86.3],[327.9,87.6],[325.0,89.1],[322.2,90.9],[319.6,92.9],[317.1,95.1],[314.9,97.6],[312.9,100.2],[311.1,103.0],[309.6,105.9],[308.3,109.0],[307.3,112.2],[306.6,115.4],[306.1,118.7],[306.0,122.0],[306.1,125.3],[306.6,128.6],[307.3,131.8],[308.3,135.0],[309.6,138.1],[311.1,141.0],[312.9,143.8],[314.9,146.4],[317.1,148.9],[319.6,151.1],[322.2,153.1],[325.0,154.9],[327.9,156.4],[331.0,157.7],[334.2,158.7],[337.4,159.4],[340.7,159.9],[344.0,160.0],[347.3,159.9],[350.6,159.4],[353.8,158.7],[357.0,157.7],[360.1,156.4],[363.0,154.9],[365.8,153.1],[368.4,151.1],[370.9,148.9],[373.1,146.4],[375.1,143.8],[376.9,141.0],[378.4,138.1],[379.7,135.0],[380.7,131.8],[381.4,128.6],[381.9,125.3],[382.0,122.0]],"close":true,"c":"ax","w":2.4},{"t":"text","p":[344,120],"s":"C","c":"ax","size":18},{"t":"text","p":[344,138],"s":"32%","c":"ax","size":14},{"t":"circle","p":[210,204,28],"c":"body"},{"t":"poly","pts":[[238.0,204.0],[237.9,201.6],[237.6,199.1],[237.0,196.8],[236.3,194.4],[235.4,192.2],[234.2,190.0],[232.9,187.9],[231.4,186.0],[229.8,184.2],[228.0,182.6],[226.1,181.1],[224.0,179.8],[221.8,178.6],[219.6,177.7],[217.2,177.0],[214.9,176.4],[212.4,176.1],[210.0,176.0],[207.6,176.1],[205.1,176.4],[202.8,177.0],[200.4,177.7],[198.2,178.6],[196.0,179.8],[193.9,181.1],[192.0,182.6],[190.2,184.2],[188.6,186.0],[187.1,187.9],[185.8,190.0],[184.6,192.2],[183.7,194.4],[183.0,196.8],[182.4,199.1],[182.1,201.6],[182.0,204.0],[182.1,206.4],[182.4,208.9],[183.0,211.2],[183.7,213.6],[184.6,215.8],[185.8,218.0],[187.1,220.1],[188.6,222.0],[190.2,223.8],[192.0,225.4],[193.9,226.9],[196.0,228.2],[198.2,229.4],[200.4,230.3],[202.8,231.0],[205.1,231.6],[207.6,231.9],[210.0,232.0],[212.4,231.9],[214.9,231.6],[217.2,231.0],[219.6,230.3],[221.8,229.4],[224.0,228.2],[226.1,226.9],[228.0,225.4],[229.8,223.8],[231.4,222.0],[232.9,220.1],[234.2,218.0],[235.4,215.8],[236.3,213.6],[237.0,211.2],[237.6,208.9],[237.9,206.4],[238.0,204.0]],"close":true,"c":"ax","w":2.4},{"t":"text","p":[210,202],"s":"D","c":"ax","size":18},{"t":"text","p":[210,220],"s":"18%","c":"ax","size":14}]}
---
$$\parte{c}{r_A}=\frac{1-d}4+d\left(\parte{i}{\frac{r_C}2+r_D}\right)$$

[c] $r_A$ : the importance of $A$, about $32\%$
[i] $\tfrac{r_C}2+r_D$ : what it receives: $C$ divides its own between two references, $D$ gives it all
[u] $\tfrac12,1$ : the shares of the other references: those leaving a page always add up to $1$
:::

Behind the formula there is an absent-minded surfer. From every page, with probability $d$ they follow a random reference; with probability $1-d$ they tire and jump to any page. After a long time, $r_v$ is the probability of finding them on $v$. With matrices the definition says that $\vect r$ is an eigenvector: the same idea as vibrations and populations, applied to billions of pages.

::: approfondimento Small worlds
In the nineteen-sixties the psychologist Stanley Milgram entrusted some letters to people chosen in the Midwest, with the rule of passing them only to acquaintances, up to a stockbroker in Boston. Fewer than a third of the letters arrived, with five or six steps on average: from there come the "six degrees of separation". In 2011 a study of $721$ million users of a social network found a mean distance of $4.74$. The rough count is encouraging: with a hundred acquaintances each, in five steps we reach $100^5=10^{10}$ people. In reality a person's acquaintances know one another, and the steps are wasted. Duncan Watts and Steven Strogatz showed in 1998 that very few distant links, added to an entirely local network, are enough to make the distances collapse. The same structure makes news and epidemics fast.
:::

## The proofs {#dimostrazione}

**Dijkstra.** The number $d(v)$ is always the length of a real path, hence $d(v)\ge\delta(s,v)$. We show by induction that for every fixed node equality holds. Let $v$ be the next to be fixed, and consider any path from $s$ to $v$. It starts at a fixed node and ends at an open one: let $xy$ be the first edge leaving the fixed ones. By hypothesis $d(x)=\delta(s,x)$, and when $x$ was fixed $y$ was updated, hence $d(y)$ is at most the length of the path up to $y$. The rest of the path has length $\ge0$, and $v$ was chosen because it has the smallest $d$. The whole path is at least $d(y)\ge d(v)$ long. No path beats $d(v)$. $\square$

**PageRank exists and is unique.** Let $F(\vect r)$ be the right-hand side of the definition, and measure the distance between two vectors by $\|\vect r-\vect q\|=\sum_v|r_v-q_v|$. Every page redistributes its own difference without increasing it, hence $\|F(\vect r)-F(\vect q)\|\le d\,\|\vect r-\vect q\|$. If there were two solutions, their distance $D$ would satisfy $D\le dD$ with $d<1$, that is $D=0$. Starting from any vector with sum $1$ and applying $F$ several times, two successive iterations get closer and closer, like the terms of a geometric series of ratio $d$: the sequence converges to a solution, and after $k$ rounds the error is at most $2d^k$. $\square$

## Worked examples {#esempi}

::: esempio The navigator's table
Town of the laboratory, from $A$ to $H$. Every row fixes a node; only the numbers that change are written.

| Fixed | Updates | Open afterwards |
| --- | --- | --- |
| $A\;0$ | $B\,7$, $C\,3$ | $C\,3$, $B\,7$ |
| $C\;3$ | $D\,9$, $F\,17$ | $B\,7$, $D\,9$, $F\,17$ |
| $B\;7$ | $E\,16$ | $D\,9$, $E\,16$, $F\,17$ |
| $D\;9$ | $E\,14$, $F\,16$, $G\,20$ | $E\,14$, $F\,16$, $G\,20$ |
| $E\;14$ | $G\,17$ | $F\,16$, $G\,17$ |
| $F\;16$ | $H\,24$ | $G\,17$, $H\,24$ |
| $G\;17$ | $H\,23$ | $H\,23$ |

**The route.** Go back from $H$: it came from $G$, which came from $E$, then $D$, $C$, $A$. Five roads, $3+6+5+3+6=23$.

**The gift.** The same table contains the best routes from $A$ to all the other nodes.
:::

::: esempio Where the network splits
Six offices: $1,2,3$ connected in a ring, $4,5,6$ connected in a ring, and a single cable between $3$ and $4$.

**The critical edges.** One, $34$: it is the only one outside the cycles.

**The critical nodes.** $3$ and $4$: without $3$ offices $1$ and $2$ are isolated from the others.

**The remedy.** A cable between $1$ and $6$. Now $34$ lies on the cycle $1\,3\,4\,6$, and removing any node the others stay joined. A cable between $3$ and $5$ would have saved the edge and left node $3$ critical.
:::

::: esempio Importance with pen and paper
The four pages of the reading, with $d=1$: $A$ refers to $B$ and $C$, $B$ to $C$, $C$ to $A$ and $D$, $D$ to $A$.

**The equations.** $r_B=\tfrac{r_A}2$, $\;r_D=\tfrac{r_C}2$, $\;r_C=\tfrac{r_A}2+r_B=r_A$, $\;r_A=\tfrac{r_C}2+r_D=r_C$.

**The sum.** $r_A\left(1+\tfrac12+1+\tfrac12\right)=1$, hence $r_A=r_C=\tfrac13$, $r_B=r_D=\tfrac16$.

**With $d=0.85$.** $r_A=r_C=\tfrac{37}{114}\approx0.325$ and $r_B=r_D=\tfrac{10}{57}\approx0.175$: the random jumps bring the pages a little closer to one another.
:::

The program looks for the routes in the three situations of the laboratory, then lets the absent-minded surfer go round until the numbers settle.

```python Routes and importance
import heapq

roads = {"AB": 7, "AC": 3, "BC": 9, "BD": 4, "CD": 6, "CF": 14, "BE": 9,
          "DE": 5, "DG": 11, "DF": 7, "EG": 3, "FG": 4, "FH": 8, "GH": 6}

def dijkstra(roads, start, goal):
    open_nodes, fixed = [(0, start)], set()
    while open_nodes:
        d, way = heapq.heappop(open_nodes)
        v = way[-1]
        if v == goal:
            return d, way
        if v in fixed:
            continue
        fixed.add(v)
        for s, minutes in roads.items():
            if v in s:
                heapq.heappush(open_nodes, (d + minutes, way + s.replace(v, "")))

print("normal", *dijkstra(roads, "A", "H"))
print("EG closed", *dijkstra({s: m for s, m in roads.items() if s != "EG"}, "A", "H"))
print("lights", *dijkstra({s: m + 2 for s, m in roads.items()}, "A", "H"))

links = {"A": "BC", "B": "C", "C": "AD", "D": "A"}
def importance(d, threshold=1e-6):
    n, r, rounds = len(links), {v: float(v == "B") for v in links}, 0
    while True:
        q = {v: (1 - d) / n + d * sum(r[u] / len(x) for u, x in links.items() if v in x) for v in r}
        rounds += 1
        if sum(abs(q[v] - r[v]) for v in r) < threshold:
            return rounds, {v: round(x, 3) for v, x in q.items()}
        r = q
for d in (0.5, 0.85, 1):
    print(d, *importance(d))
>>> uscita
normal 23 ACDEGH
EG closed 24 ACDFH
lights 31 ACFH
0.5 16 {'A': 0.3, 'B': 0.2, 'C': 0.3, 'D': 0.2}
0.85 30 {'A': 0.325, 'B': 0.175, 'C': 0.325, 'D': 0.175}
1 45 {'A': 0.333, 'B': 0.167, 'C': 0.333, 'D': 0.167}
```

The surfer always starts from $B$, and the start disappears from the result. With a smaller $d$ it is forgotten sooner, and the pages resemble one another more: $0.85$ is a compromise between speed and the ability to distinguish.

## Common mistakes {#errori}

::: errore Using Dijkstra with negative weights
Directed edges $A\to B$ of cost $2$, $A\to C$ of cost $3$, $C\to B$ of cost $-2$. The algorithm fixes $B$ at $2$, while going through $C$ it costs $1$. With gains along the road other methods are needed, such as that of Bellman and Ford, which rechecks all the edges several times.
:::

::: errore Confusing minimum tree and shortest paths
The minimum-cost tree minimises the total cost of the network. Inside that tree the road between two nodes may be much longer than necessary. They are two questions, and two algorithms.
:::

::: errore Believing that many references make an important page
A reference from an authoritative page that makes few is worth more than a hundred references from pages nobody visits. PageRank moreover measures how much a page is cited: whether it tells the truth is another matter.
:::

## Exercises {#esercizi}

::: esercizio A navigator by hand [base]
Roads: $AB\,4$, $AC\,1$, $CB\,2$, $BD\,5$, $CD\,8$. Find with Dijkstra the distances from $A$ and the best route to $D$. How many times does the number of $B$ change?
>>> soluzione
**Fix $A$.** $B\,4$, $C\,1$.
---
**Fix $C$ at $1$.** $B$ goes down to $3$, $D$ becomes $9$.
---
**Fix $B$ at $3$.** $D$ goes down to $8$, and is fixed.
---
**The route.** $A\,C\,B\,D$, of length $8$. The number of $B$ goes from $\infty$ to $4$ to $3$: two changes.
:::

::: esercizio The indispensable cable [base]
A network has the cables $AB,BC,CA,CD,DE,EF,FD$. Which cables are critical, and which nodes? Add a single cable so that no node is critical any more.
>>> soluzione
**The cables.** Only $CD$, outside the two triangles.
---
**The nodes.** $C$ and $D$.
---
**The new cable.** One between $\{A,B\}$ and $\{E,F\}$, for example $BE$. Without $C$ we go through $BE$, and likewise without $D$.
:::

::: esercizio Three pages [medio]
$A$ refers to $B$ and to $C$, $B$ refers to $C$, $C$ refers to $A$. Calculate the importance with $d=1$. $B$ and $A$ receive one reference each: why is $A$ more important?
>>> soluzione
**The equations.** $r_B=\tfrac{r_A}2$, $r_C=\tfrac{r_A}2+r_B=r_A$, $r_A=r_C$.
---
**The sum.** $r_A+\tfrac{r_A}2+r_A=1$: $r_A=r_C=\tfrac25$, $r_B=\tfrac15$.
---
**The reason.** $A$ receives all the importance of $C$, $B$ only half of that of $A$.
:::

::: esercizio The most reliable route [medio]
Every link works with a certain probability, independent of the others: $AB\;0.9$, $BD\;0.9$, $AC\;0.99$, $CD\;0.8$, $AD\;0.75$. Which route from $A$ to $D$ has the highest probability? How can Dijkstra, which adds and looks for the minimum, be used?
>>> soluzione
**By hand.** $ABD$: $0.81$. $ACD$: $0.792$. $AD$: $0.75$. $ABD$ wins.
---
**The translation.** The logarithm turns products into sums. Give every edge the weight $-\log p$.
---
**The weights are allowed.** With $0<p\le1$ we have $-\log p\ge0$, and the smallest sum corresponds to the largest product.
:::

::: esercizio A link farm [avanzato]
In a network of $n$ pages someone creates $k$ fake ones. Each refers only to page $X$, and $X$ refers only to them. Nobody else cites these pages. Calculate $r_X$ and compare it with the mean importance $\tfrac1n$ when $k=100$ and $d=0.85$. How does a search engine defend itself?
>>> soluzione
**A fake page.** It receives from $X$ one part in $k$: $f=\tfrac{1-d}n+\tfrac{d\,r_X}k$.
---
**Page $X$.** It receives everything from each: $r_X=\tfrac{1-d}n+dkf=\tfrac{(1-d)(1+dk)}n+d^2r_X$.
---
**The solution.** $r_X=\dfrac{(1-d)(1+dk)}{n(1-d^2)}=\dfrac{1+dk}{n(1+d)}$.
---
**The number.** $\tfrac{1+85}{1.85}\approx46$ times the mean, without any outsider ever having cited it.
---
**The defence.** The random jumps are directed to a list of trusted pages instead of to any page: whoever is far from those receives almost nothing. Today's engines also use hundreds of other signals.
:::

## Did you get it? {#domande}

::: domanda When breadth-first is enough
In which case do the breadth-first visit and Dijkstra's algorithm certainly give the same distances?
(x) When all the edges weigh $1$. | The sum of the weights coincides with the number of edges.
( ) When the graph is connected. | With different weights the distances change even in a connected graph.
( ) When the weights are all positive. | It is the condition for Dijkstra to work; breadth-first ignores the weights.
:::

::: domanda A fixed node
In Dijkstra, why does the number of a fixed node stay still?
( ) Because all its neighbours have already been fixed. | Usually some are still open.
( ) Because the algorithm stops looking at it, although it could be improved. | Improving it is impossible, and the proof guarantees it.
(x) Because every other road goes through an open node, which is at least as far. | With non-negative weights the rest of the road can only add.
:::

::: domanda Two references
A page receives a reference from $P$, importance $0.10$ with two outgoing references, and one from $Q$, importance $0.20$ with a hundred outgoing references. Which counts more?
( ) That of $Q$, which is more important. | Its importance is divided by a hundred: $0.002$.
(x) That of $P$. | $\tfrac{0.10}2=0.05$, twenty-five times the other.
( ) They count equally: it is one reference each. | PageRank weighs the references, and here the weights are very different.
:::

## Summary and links {#sintesi}

::: sintesi What to take away
- Dijkstra: fix the nearest open node, update its neighbours. It holds with non-negative weights.
- An edge is critical when no cycle contains it: the cycles are the spare capacity of the network.
- PageRank: a reference is worth the importance of whoever makes it, divided by how many it makes.
- First choose what to minimise, then the algorithm.
:::

**Before this lesson**: [Visiting, connecting, colouring](unit:grafi-e-alberi-3), [Circuits, programs, puzzles](unit:logica-4).

**After this lesson**: [Vibrations, inertia, clouds of data](unit:teorema-spettrale-e-forme-quadratiche-4), [Passwords, card hands, networks](unit:combinatoria-4).

**Further reading**: J. Kleinberg and É. Tardos, *Algorithm Design*; A. Langville and C. Meyer, *Google's PageRank and Beyond*.
