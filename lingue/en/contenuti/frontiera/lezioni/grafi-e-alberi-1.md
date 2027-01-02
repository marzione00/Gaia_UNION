---
unit: grafi-e-alberi-1
titolo: Graphs and Eulerian paths
sottotitolo: Drawing only who is connected to whom, and finding that it is enough to count each one's connections
volume: Numerantia, galaxy of mathematics
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## The problem {#problema}

::: problema Königsberg bridge problem
The city of Königsberg was divided by a river into four districts, joined by seven bridges. The inhabitants wondered whether a walk crossing **every bridge exactly once** was possible. Everybody tried, nobody succeeded. Was it bad luck, or did something prevent it?
:::

Trying all the walks takes patience and always leaves the doubt of having missed one. In 1735 Euler found an answer that can be read in a minute. He noticed that the length of the bridges, the shape of the islands and the direction of the streets were irrelevant. What counted was only which districts were joined, and by how many bridges. With all the rest thrown away, a drawing of four points and seven lines remains.

## The idea in words {#idea}

::: idea Points and lines
A **graph** is a set of points, the **nodes**, with some lines between them, the **edges**. The nodes are the things, the edges the links. Where the points are placed on the sheet and how the lines curve makes no difference: two drawings with the same links are the same graph.
:::

The map of an underground railway is a famous graph. The stations are neatly aligned, the distances are false, and yet the map answers the question "where do I change?" well, because it keeps the connections.

The analogy has two limits.

- The map roughly preserves north and south, and the centre is in the centre. In a graph position has no meaning, although a tidy drawing helps the eye.
- On the map two lines that cross usually exchange passengers. In a graph two edges that cross on the sheet remain strangers: one stops only at the nodes.

Once the idea is seen, graphs appear everywhere: atoms and bonds of a molecule, pages and references, people and friendships, tasks and precedences. When the link has a direction, as in a reference between pages, the edge becomes an arrow and the graph is called **directed**. When it has a cost or a length, a number is written beside it and the graph is called **weighted**.

## The guided experiment {#esperimento}

::: previsione Parity of the sum of the degrees
At a party there are nine people. Each says they shook hands with exactly five others. Is it possible?
( ) Yes, it just takes organisation.
(x) No, someone remembers wrongly.
( ) It depends on who already knew each other.
>>> esito
The handshakes told are $9\cdot5=45$. Every handshake is told twice, once for each hand, hence the total must be even. With five handshakes each, the people must be even in number. The count holds for every party, without knowing anything about who greeted whom.
:::

::: laboratorio grafi
{"vista":"tratto","scelte":[{"nome":"The seven bridges","nodi":{"A":[14,50],"B":[52,4],"C":[52,96],"D":[90,50]},"archi":[["A","B"],["A","B"],["A","C"],["A","C"],["A","D"],["B","D"],["C","D"]]},{"nome":"One more bridge","nodi":{"A":[14,50],"B":[52,4],"C":[52,96],"D":[90,50]},"archi":[["A","B"],["A","B"],["A","C"],["A","C"],["A","D"],["B","D"],["C","D"],["B","C"]]},{"nome":"The little house","nodi":{"P":[24,96],"Q":[76,96],"R":[76,40],"S":[24,40],"T":[50,2]},"archi":[["P","Q"],["Q","R"],["R","S"],["P","S"],["P","R"],["Q","S"],["S","T"],["R","T"]]}]}
---
The number beside every node counts its edges. Look at which are odd in the three drawings, then move the pencil forward. For the little house, first try on paper to draw it without lifting the pen, starting from the roof and then from a bottom corner.
:::

In Königsberg the odd nodes are four, and the pencil stays still. One more bridge between $B$ and $C$ leaves two, and the walk exists: it starts from one and ends in the other. The little house can be drawn only starting from the bottom corners. From the roof we get stuck, whatever road we take.

## The formalism {#formalismo}

::: definizione Degree
The **degree** of a node is the number of edges that arrive at it. It is written $\deg(v)$. A graph is **connected** if every node can be reached from every other by following the edges.
:::

::: legge Handshaking lemma
Adding the degrees of all the nodes gives twice the number $m$ of edges: $\displaystyle\sum_v\deg(v)=2m$. Consequently the nodes of odd degree are always even in number.
:::

::: lettura From the map to the graph
{"w":420,"h":244,"items":[{"t":"rect","p":[8,10,192,44],"c":"body","parte":"n"},{"t":"poly","pts":[[8,10],[200,10],[200,54],[8,54]],"close":true,"c":"force2","w":1.8,"parte":"n"},{"t":"text","p":[32,38],"s":"B","c":"force2","size":17,"parte":"n"},{"t":"rect","p":[8,190,192,44],"c":"body","parte":"n"},{"t":"poly","pts":[[8,190],[200,190],[200,234],[8,234]],"close":true,"c":"force2","w":1.8,"parte":"n"},{"t":"text","p":[32,218],"s":"C","c":"force2","size":17,"parte":"n"},{"t":"rect","p":[28,96,84,52],"c":"body","parte":"n"},{"t":"poly","pts":[[28,96],[112,96],[112,148],[28,148]],"close":true,"c":"force2","w":1.8,"parte":"n"},{"t":"text","p":[70,128],"s":"A","c":"force2","size":17,"parte":"n"},{"t":"rect","p":[148,96,52,52],"c":"body","parte":"n"},{"t":"poly","pts":[[148,96],[200,96],[200,148],[148,148]],"close":true,"c":"force2","w":1.8,"parte":"n"},{"t":"text","p":[174,128],"s":"D","c":"force2","size":17,"parte":"n"},{"t":"line","p":[46,54,46,96],"c":"force","w":7,"parte":"a"},{"t":"line","p":[94,54,94,96],"c":"force","w":7,"parte":"a"},{"t":"line","p":[46,148,46,190],"c":"force","w":7,"parte":"a"},{"t":"line","p":[94,148,94,190],"c":"force","w":7,"parte":"a"},{"t":"line","p":[112,122,148,122],"c":"force","w":7,"parte":"a"},{"t":"line","p":[174,54,174,96],"c":"force","w":7,"parte":"a"},{"t":"line","p":[174,148,174,190],"c":"force","w":7,"parte":"a"},{"t":"poly","pts":[[250.0,122.0],[254.5,119.6],[258.8,117.1],[263.0,114.5],[267.0,111.7],[271.0,108.9],[274.7,106.0],[278.3,102.9],[281.8,99.7],[285.1,96.5],[288.3,93.1],[291.4,89.6],[294.3,85.9],[297.0,82.2],[299.7,78.4],[302.1,74.5],[304.5,70.4],[306.7,66.2],[308.7,62.0],[310.6,57.6],[312.4,53.1],[314.0,48.5],[315.5,43.8],[316.8,38.9],[318.0,34.0]],"c":"force","w":3,"parte":"a"},{"t":"poly","pts":[[250.0,122.0],[251.2,117.1],[252.5,112.2],[254.0,107.5],[255.6,102.9],[257.4,98.4],[259.3,94.0],[261.3,89.8],[263.5,85.6],[265.9,81.5],[268.3,77.6],[271.0,73.8],[273.7,70.1],[276.6,66.4],[279.7,62.9],[282.9,59.5],[286.2,56.3],[289.7,53.1],[293.3,50.0],[297.0,47.1],[301.0,44.3],[305.0,41.5],[309.2,38.9],[313.5,36.4],[318.0,34.0]],"c":"force","w":3,"parte":"a"},{"t":"poly","pts":[[250.0,122.0],[251.2,126.9],[252.5,131.8],[254.0,136.5],[255.6,141.1],[257.4,145.6],[259.3,150.0],[261.3,154.2],[263.5,158.4],[265.9,162.5],[268.3,166.4],[271.0,170.2],[273.7,173.9],[276.6,177.6],[279.7,181.1],[282.9,184.5],[286.2,187.7],[289.7,190.9],[293.3,194.0],[297.0,196.9],[301.0,199.7],[305.0,202.5],[309.2,205.1],[313.5,207.6],[318.0,210.0]],"c":"force","w":3,"parte":"a"},{"t":"poly","pts":[[250.0,122.0],[254.5,124.4],[258.8,126.9],[263.0,129.5],[267.0,132.3],[271.0,135.1],[274.7,138.0],[278.3,141.1],[281.8,144.3],[285.1,147.5],[288.3,150.9],[291.4,154.4],[294.3,158.1],[297.0,161.8],[299.7,165.6],[302.1,169.5],[304.5,173.6],[306.7,177.8],[308.7,182.0],[310.6,186.4],[312.4,190.9],[314.0,195.5],[315.5,200.2],[316.8,205.1],[318.0,210.0]],"c":"force","w":3,"parte":"a"},{"t":"line","p":[250,122,392,122],"c":"force","w":3,"parte":"a"},{"t":"line","p":[318,34,392,122],"c":"force","w":3,"parte":"a"},{"t":"line","p":[318,210,392,122],"c":"force","w":3,"parte":"a"},{"t":"circle","p":[250,122,17],"c":"body","parte":"n"},{"t":"poly","pts":[[267.0,122.0],[266.9,120.5],[266.7,119.0],[266.4,117.6],[266.0,116.2],[265.4,114.8],[264.7,113.5],[263.9,112.2],[263.0,111.1],[262.0,110.0],[260.9,109.0],[259.8,108.1],[258.5,107.3],[257.2,106.6],[255.8,106.0],[254.4,105.6],[253.0,105.3],[251.5,105.1],[250.0,105.0],[248.5,105.1],[247.0,105.3],[245.6,105.6],[244.2,106.0],[242.8,106.6],[241.5,107.3],[240.2,108.1],[239.1,109.0],[238.0,110.0],[237.0,111.1],[236.1,112.2],[235.3,113.5],[234.6,114.8],[234.0,116.2],[233.6,117.6],[233.3,119.0],[233.1,120.5],[233.0,122.0],[233.1,123.5],[233.3,125.0],[233.6,126.4],[234.0,127.8],[234.6,129.2],[235.3,130.5],[236.1,131.8],[237.0,132.9],[238.0,134.0],[239.1,135.0],[240.2,135.9],[241.5,136.7],[242.8,137.4],[244.2,138.0],[245.6,138.4],[247.0,138.7],[248.5,138.9],[250.0,139.0],[251.5,138.9],[253.0,138.7],[254.4,138.4],[255.8,138.0],[257.2,137.4],[258.5,136.7],[259.8,135.9],[260.9,135.0],[262.0,134.0],[263.0,132.9],[263.9,131.8],[264.7,130.5],[265.4,129.2],[266.0,127.8],[266.4,126.4],[266.7,125.0],[266.9,123.5],[267.0,122.0]],"close":true,"c":"force2","w":2.2,"parte":"n"},{"t":"text","p":[250,127.5],"s":"A","c":"force2","size":16,"parte":"n"},{"t":"circle","p":[318,34,17],"c":"body","parte":"n"},{"t":"poly","pts":[[335.0,34.0],[334.9,32.5],[334.7,31.0],[334.4,29.6],[334.0,28.2],[333.4,26.8],[332.7,25.5],[331.9,24.2],[331.0,23.1],[330.0,22.0],[328.9,21.0],[327.8,20.1],[326.5,19.3],[325.2,18.6],[323.8,18.0],[322.4,17.6],[321.0,17.3],[319.5,17.1],[318.0,17.0],[316.5,17.1],[315.0,17.3],[313.6,17.6],[312.2,18.0],[310.8,18.6],[309.5,19.3],[308.2,20.1],[307.1,21.0],[306.0,22.0],[305.0,23.1],[304.1,24.2],[303.3,25.5],[302.6,26.8],[302.0,28.2],[301.6,29.6],[301.3,31.0],[301.1,32.5],[301.0,34.0],[301.1,35.5],[301.3,37.0],[301.6,38.4],[302.0,39.8],[302.6,41.2],[303.3,42.5],[304.1,43.8],[305.0,44.9],[306.0,46.0],[307.1,47.0],[308.2,47.9],[309.5,48.7],[310.8,49.4],[312.2,50.0],[313.6,50.4],[315.0,50.7],[316.5,50.9],[318.0,51.0],[319.5,50.9],[321.0,50.7],[322.4,50.4],[323.8,50.0],[325.2,49.4],[326.5,48.7],[327.8,47.9],[328.9,47.0],[330.0,46.0],[331.0,44.9],[331.9,43.8],[332.7,42.5],[333.4,41.2],[334.0,39.8],[334.4,38.4],[334.7,37.0],[334.9,35.5],[335.0,34.0]],"close":true,"c":"force2","w":2.2,"parte":"n"},{"t":"text","p":[318,39.5],"s":"B","c":"force2","size":16,"parte":"n"},{"t":"circle","p":[318,210,17],"c":"body","parte":"n"},{"t":"poly","pts":[[335.0,210.0],[334.9,208.5],[334.7,207.0],[334.4,205.6],[334.0,204.2],[333.4,202.8],[332.7,201.5],[331.9,200.2],[331.0,199.1],[330.0,198.0],[328.9,197.0],[327.8,196.1],[326.5,195.3],[325.2,194.6],[323.8,194.0],[322.4,193.6],[321.0,193.3],[319.5,193.1],[318.0,193.0],[316.5,193.1],[315.0,193.3],[313.6,193.6],[312.2,194.0],[310.8,194.6],[309.5,195.3],[308.2,196.1],[307.1,197.0],[306.0,198.0],[305.0,199.1],[304.1,200.2],[303.3,201.5],[302.6,202.8],[302.0,204.2],[301.6,205.6],[301.3,207.0],[301.1,208.5],[301.0,210.0],[301.1,211.5],[301.3,213.0],[301.6,214.4],[302.0,215.8],[302.6,217.2],[303.3,218.5],[304.1,219.8],[305.0,220.9],[306.0,222.0],[307.1,223.0],[308.2,223.9],[309.5,224.7],[310.8,225.4],[312.2,226.0],[313.6,226.4],[315.0,226.7],[316.5,226.9],[318.0,227.0],[319.5,226.9],[321.0,226.7],[322.4,226.4],[323.8,226.0],[325.2,225.4],[326.5,224.7],[327.8,223.9],[328.9,223.0],[330.0,222.0],[331.0,220.9],[331.9,219.8],[332.7,218.5],[333.4,217.2],[334.0,215.8],[334.4,214.4],[334.7,213.0],[334.9,211.5],[335.0,210.0]],"close":true,"c":"force2","w":2.2,"parte":"n"},{"t":"text","p":[318,215.5],"s":"C","c":"force2","size":16,"parte":"n"},{"t":"circle","p":[392,122,17],"c":"body","parte":"n"},{"t":"poly","pts":[[409.0,122.0],[408.9,120.5],[408.7,119.0],[408.4,117.6],[408.0,116.2],[407.4,114.8],[406.7,113.5],[405.9,112.2],[405.0,111.1],[404.0,110.0],[402.9,109.0],[401.8,108.1],[400.5,107.3],[399.2,106.6],[397.8,106.0],[396.4,105.6],[395.0,105.3],[393.5,105.1],[392.0,105.0],[390.5,105.1],[389.0,105.3],[387.6,105.6],[386.2,106.0],[384.8,106.6],[383.5,107.3],[382.2,108.1],[381.1,109.0],[380.0,110.0],[379.0,111.1],[378.1,112.2],[377.3,113.5],[376.6,114.8],[376.0,116.2],[375.6,117.6],[375.3,119.0],[375.1,120.5],[375.0,122.0],[375.1,123.5],[375.3,125.0],[375.6,126.4],[376.0,127.8],[376.6,129.2],[377.3,130.5],[378.1,131.8],[379.0,132.9],[380.0,134.0],[381.1,135.0],[382.2,135.9],[383.5,136.7],[384.8,137.4],[386.2,138.0],[387.6,138.4],[389.0,138.7],[390.5,138.9],[392.0,139.0],[393.5,138.9],[395.0,138.7],[396.4,138.4],[397.8,138.0],[399.2,137.4],[400.5,136.7],[401.8,135.9],[402.9,135.0],[404.0,134.0],[405.0,132.9],[405.9,131.8],[406.7,130.5],[407.4,129.2],[408.0,127.8],[408.4,126.4],[408.7,125.0],[408.9,123.5],[409.0,122.0]],"close":true,"c":"force2","w":2.2,"parte":"n"},{"t":"text","p":[392,127.5],"s":"D","c":"force2","size":16,"parte":"n"},{"t":"text","p":[224,127],"s":"5","c":"force3","size":17,"parte":"g"},{"t":"text","p":[348,26],"s":"3","c":"force3","size":17,"parte":"g"},{"t":"text","p":[348,226],"s":"3","c":"force3","size":17,"parte":"g"},{"t":"text","p":[392,158],"s":"3","c":"force3","size":17,"parte":"g"}]}
---
$$\parte{g}{5+3+3+3}=2\cdot\parte{a}{7}\qquad\parte{n}{n=4}$$

[n] $n=4$ : the districts become nodes, whatever shape they have
[a] $7$ : the bridges become edges; two bridges between the same districts remain two edges
[g] $5,3,3,3$ : the degrees, that is how many bridges leave each district
:::

Why are odd degrees a nuisance? During the walk, every time we enter a district we use a bridge, and to leave it we use another. Bridges are used up in pairs. If a district has an odd number of them, one remains unpaired: it serves for the departure or for the arrival. There is only one departure and one arrival.

::: legge Euler's theorem
In a connected graph there is a route using every edge exactly once if and only if the nodes of odd degree are $0$ or $2$.

- If they are $0$, the route returns to its starting point, which can be chosen freely.
- If they are $2$, the route starts in one of the two and ends in the other.
:::

The strength of the theorem lies in the disproportion between question and answer. The question concerns all possible walks, which in a large city outnumber the atoms of the universe. The answer asks us to count how many bridges each district has.

::: approfondimento Friendship paradox
Take a network of friendships and choose a person at random: they have on average $\bar d$ friends. Now choose a person, and look at one of their friends. On average that one has more. The reason is that whoever has many friends appears in many lists, whoever has few in few. Counting every person once for each friend, the mean becomes $\tfrac{\sum d^2}{\sum d}$, which exceeds $\tfrac{\sum d}{n}$ as soon as the degrees differ from one another. The sociologist Scott Feld described it in 1991. The effect has practical uses: to monitor an epidemic with few checks it is worth following the friends of people chosen at random, who are closer to the centre of the network and fall ill earlier.
:::

## The proofs {#dimostrazione}

**The lemma.** Put two marks on every edge, one at each end. Counting by edges the marks are $2m$. Counting by nodes, there are $\deg(v)$ of them on node $v$. The two counts concern the same marks. If the odd nodes were odd in number, the sum of the degrees would be odd, and $2m$ is even. $\square$

**The condition is necessary.** Let a route using every edge once be given. Every passage through a node uses up two edges. A node different from the departure and the arrival therefore has even degree. At most two odd nodes remain. $\square$

**The condition is sufficient.** Let all the degrees be even. Start from a node and walk along new edges as long as possible. We stop only at the departure: in any other node, whoever has entered has used an odd number of edges, and at least one is left to go out. A tour has been closed. If edges are left over, the graph is connected, hence one of them touches the tour at a node $v$. The remaining edges still have even degrees: from $v$ a second tour is closed and inserted in the first at the passage through $v$. Repeat until the edges run out. If the odd nodes are two, add an edge between them, find the tour and then remove the edge: the tour opens into a route between the two. $\square$

## Worked examples {#esempi}

::: esempio Eulerian path on a figure
Five nodes: $P$ and $Q$ at the bottom, $S$ and $R$ above them, $T$ on the roof. Eight edges: the four sides, the two diagonals, the two slopes.

**The degrees.** $P$ and $Q$ have $3$, $R$ and $S$ have $4$, $T$ has $2$. The sum is $16=2\cdot8$: the count of the edges is right.

**The answer.** Two odd nodes: we start from $P$ and end in $Q$, or vice versa.

**A route.** $P\,Q\,R\,P\,S\,R\,T\,S\,Q$. It uses $PQ,QR,RP,PS,SR,RT,TS,SQ$: eight edges, all different.
:::

::: esempio Chinese postman problem
The streets of a neighbourhood form the little house above. The snowplough must go along all of them and return to the depot at $T$. How many streets does it travel at least?

**The perfect tour is missing.** To return to the start all the degrees must be even, and $P$, $Q$ are odd.

**The remedy.** Going along a street again is equivalent to doubling an edge. Doubling $PQ$ the two odd degrees become $4$, and all are even.

**The answer.** Nine passages for eight streets. With fewer it is impossible, because some repetition is needed. It is the postman problem: with many odd nodes we look for the pairing that makes us repeat the least road.
:::

The program checks the degrees, builds the route by inserting one tour inside another, and counts by trial how many routes the little house has.

```python Degrees, routes, friends
import random
from collections import Counter

def degrees(edges):
    return Counter(v for a in edges for v in a)

def route(edges):
    odd = sorted(v for v, g in degrees(edges).items() if g % 2)
    if len(odd) > 2:
        return odd, None
    free, stack, way = list(edges), [(odd or [edges[0][0]])[0]], []
    while stack:
        v = stack[-1]
        edge = next((a for a in free if v in a), None)
        if edge:
            free.remove(edge)
            stack.append(edge[1] if edge[0] == v else edge[0])
        else:
            way.append(stack.pop())
    return odd, "".join(way)

def how_many(v, free):
    if not free:
        return 1
    return sum(how_many(a[1] if a[0] == v else a[0], free[:i] + free[i + 1:])
               for i, a in enumerate(free) if v in a)

house = "PQ QR RS PS PR QS ST RT".split()
print("Königsberg", *route("AB AB AC AC AD BD CD".split()))
print("house", *route(house))
print({v: how_many(v, house) for v in "PQRST"})

random.seed(8)
network = [(0, 1)]
for v in range(2, 2000):
    network += [(v, random.choice(random.choice(network))) for _ in range(2)]
g = degrees(network)
print(round(sum(g.values()) / len(g), 2), round(sum(d * d for d in g.values()) / sum(g.values()), 2))
>>> uscita
Königsberg ['A', 'B', 'C', 'D'] None
house ['P', 'Q'] QSTRPSRQP
{'P': 44, 'Q': 44, 'R': 0, 'S': 0, 'T': 0}
4.0 12.11
```

The little house can be drawn in $88$ ways, half from each bottom corner. The last line simulates a network of two thousand people, in which newcomers more easily befriend those already popular: the mean number of friends of friends is many times that of friends.

## Common mistakes {#errori}

::: errore Drawing confused with structure
A square with its diagonals and a triangle with a point in the centre look like different figures. They have four nodes, all joined to one another: they are the same graph. Before comparing two graphs, write the list of the edges.
:::

::: errore Eulerian paths and Hamiltonian paths
Passing once over every **bridge** is decided by counting degrees. Passing once through every **district** is another question, called Hamilton's problem, and for that nobody knows an equally simple criterion. Two almost identical questions may have very distant difficulties.
:::

::: errore Neglected connectedness
Two separate triangles have all even degrees, and yet the pencil cannot jump from one to the other. The condition on the degrees holds when the edges all lie in a single part.
:::

## Exercises {#esercizi}

::: esercizio Number of edges from the degrees [base]
In a group of $12$ people each has exactly $5$ friends in the group. How many friendships are there? In a tournament with $8$ teams in which all play once against all, how many matches are played?
>>> soluzione
**The group.** The sum of the degrees is $60$, the edges $30$.
---
**The tournament.** Every node has degree $7$: $\tfrac{8\cdot7}2=28$, which is also $\binom82$.
:::

::: esercizio Existence of Eulerian paths from the degrees [base]
Four connected drawings have these degrees: a) $4,4,4,4,4$; b) $3,3,3,3$; c) $2,3,4,3,2$; d) $1,2,3,3,3$. Which can be traced without lifting the pen? In which do we return to the starting point? Is any impossible as a graph?
>>> soluzione
**a)** All even: it can be traced and we return to the start. It is the five-pointed star inside the pentagon.
---
**b)** Four odd: impossible to trace. It is the square with its diagonals.
---
**c)** Two odd: it can be traced, from one node of degree $3$ to the other.
---
**d)** The sum is $12$, even, hence the lemma allows it. The odd ones are four, $1,3,3,3$: the pen is lifted.
:::

::: esercizio Bridges needed for an Eulerian path [medio]
The mayor wants to build as few bridges as possible. How many are needed for the walk to exist? How many so that one can also return home? And if he wanted to demolish one instead?
>>> soluzione
**For the walk.** One. A new bridge between any two districts makes those two even, and two odd ones remain.
---
**To return home.** Two, on disjoint pairs: for example $BC$ and $AD$. The degrees become $6,4,4,4$.
---
**By demolishing.** Removing a bridge also changes the parity of two districts: any one will do, and the city remains connected.
:::

::: esercizio Nodes with the same degree [medio]
Prove that in every group of at least two people there are two with the same number of friends in the group.
>>> soluzione
**The possible values.** With $n$ people the degree goes from $0$ to $n-1$: they are $n$ values, as many as the people. The pigeonhole principle alone stops here.
---
**Two incompatible values.** If someone has $n-1$ friends, they are a friend of everybody, and nobody has $0$. The values $0$ and $n-1$ exclude each other.
---
**The conclusion.** The values present are at most $n-1$ for $n$ people: two coincide. $\square$
:::

::: esercizio Closed chain of domino tiles [avanzato]
Dominoes carry two numbers from $0$ to $6$, and all the pairs are there, doubles included: they are $28$. Can they all be placed in a line respecting the rule that neighbouring numbers are equal? And after removing all the tiles with a $6$?
>>> soluzione
**The translation.** The numbers are nodes, the tiles edges. A line is a route that uses every edge once. The doubles are edges that return to the same node and count two in the degree.
---
**From $0$ to $6$.** Every number is joined to the other six: degree $6+2=8$, even. The line exists, and closes into a ring.
---
**From $0$ to $5$.** Degree $5+2=7$ for all six nodes: too many odd ones, the complete line is impossible.
---
**How many can be placed.** Removing one tile fixes two nodes. Two are enough, for example $0$–$1$ and $2$–$3$, to leave only two odd ones: $21-2=19$ tiles in a line.
:::

## Did you get it? {#domande}

::: domanda Impossible degree sequences
Which of these lists of degrees is impossible for any graph?
(x) $1,2,2,3,3$ | The sum is $11$, odd, and it should be twice the edges.
( ) $2,2,2,2$ | It is a square.
( ) $1,1,1,3$ | It is a star with three rays.
:::

::: domanda Eulerian circuit of a road network
A lorry must travel along every street once and return to the depot. The network is connected. What must hold?
( ) At least four streets arrive at every junction. | Even a ring of streets, with two at each junction, works perfectly.
(x) An even number of streets arrives at every junction. | Every time we enter we must be able to leave.
( ) The junctions with an odd number of streets are exactly two. | In that case the route exists, and ends far from the start.
:::

::: domanda Mean degree of the neighbours
Why do a person's friends have on average more friends than that person?
( ) Because everybody underestimates their own popularity. | The phenomenon is in the numbers, before any impression.
( ) Because networks grow over time. | It happens in a static network too.
(x) Because whoever has many friends appears in many lists of friends. | Counting by friendships, nodes of high degree weigh more.
:::

## Summary and links {#sintesi}

::: sintesi What to take away
- A graph keeps the links and forgets shapes, distances and positions.
- The sum of the degrees is twice the edges: the odd nodes are always even in number.
- A route along all the edges exists, in a connected graph, when the odd nodes are $0$ or $2$.
- Counting by nodes and counting by friendships gives different means.
:::

**Before this lesson**: [Sets and operations](unit:insiemi-e-relazioni-1), [Inclusion and exclusion](unit:combinatoria-3).

**After this lesson**: [Degrees, paths, trees](unit:grafi-e-alberi-2).

**Further reading**: R. Trudeau, *Introduction to Graph Theory*; A.-L. Barabási, *Linked: The New Science of Networks*.
