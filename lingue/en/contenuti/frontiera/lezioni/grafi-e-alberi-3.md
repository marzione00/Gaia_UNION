---
unit: grafi-e-alberi-3
titolo: Traversals, spanning trees, colourings
sottotitolo: Two ways of exploring a network, one of connecting it at the lowest cost, one of dividing it without conflicts
volume: Numerantia, galaxy of mathematics
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## The problem {#problema}

::: problema Exploration of a maze
You are in a maze in the dark, with a piece of chalk. You see only the corridor you are in and its junctions. How do you move to be sure of finding the exit, if there is one? And if you have many friends with you, willing to explore together, how do you organise yourselves to find the **nearest** exit?
:::

On the whole map the eye finds the road in an instant. A program is always inside the maze: it knows one node and the list of its neighbours. It needs a method that reaches everyone, avoids going round in circles, and sooner or later ends. The two ways of moving of the problem, alone and in a group, are the two most used algorithms on graphs. The other two of this lesson connect a network at the lowest cost and divide the nodes into groups without conflicts.

## The idea in words {#idea}

::: idea A list of places to see
Every visit keeps a list of nodes **discovered and still to be visited**. One is taken, marked, and its new neighbours are added. If we always take **the oldest** in the list, the exploration widens in circles: it is the **breadth-first** visit. If we take **the latest arrival**, we go to the end of one road and then turn back: it is the **depth-first** visit.
:::

A stone falls into a pond and the wave reaches the near points first, then the far ones. The breadth-first visit behaves like this: at time $1$ it touches the nodes at distance $1$, at time $2$ those at distance $2$.

The analogy has two limits.

- The wave advances in all directions at once. The algorithm visits one node at a time, and simulates the wave by keeping the nodes in a queue.
- The wave covers space. Here the distance is the number of edges, long or short as they may be. When lengths count another method is needed, that of the next lesson.

## The guided experiment {#esperimento}

::: previsione Colouring and exam timetables
A school has $200$ exams to schedule. Two exams with a student in common must be in different slots, and every exam is in conflict with at most four others. How many slots are **certainly** enough?
( ) $2$
( ) $4$
(x) $5$
( ) $50$
>>> esito
The exams are fixed one after the other, in any order. When an exam's turn comes, its conflicts occupy at most four slots, and among five there is always a free one. The total number of exams is irrelevant. Sometimes fewer are enough, and finding out how many fewer is a much harder question.
:::

::: laboratorio grafi
{"vista":"visita","da":"A","nodi":{"A":[2,50],"B":[26,10],"C":[26,92],"D":[48,50],"E":[62,4],"F":[62,98],"G":[80,42],"H":[98,84]},"scelte":[{"nome":"The town","da":"A","archi":[["A","B"],["A","C"],["B","C"],["B","D"],["C","D"],["C","F"],["B","E"],["D","E"],["D","G"],["D","F"],["E","G"],["F","G"],["F","H"],["G","H"]]},{"nome":"Two islands","da":"A","archi":[["A","B"],["A","C"],["B","C"],["B","D"],["C","D"],["E","F"],["E","G"],["F","H"],["G","H"]]}]}
---
Do the breadth-first visit and write down the order of the nodes, then the depth-first one. Which edges are used in the two cases, and how many are they? Touch $H$ to start from there: the numbers beside the nodes are the distances. Then move to the two islands.
:::

The two visits touch the same nodes and both use seven edges, a spanning tree each. The breadth-first tree is low and wide, the depth-first one long and thin. With two islands the visit stops when it has exhausted its own: it is the simplest way of knowing whether a network is connected.

::: laboratorio grafi
{"vista":"colori","scelte":[{"nome":"Six exams","ordine":"nome","nodi":{"A":[6,48],"B":[36,10],"C":[72,10],"D":[36,88],"E":[72,74],"F":[96,42]},"archi":[["A","B"],["A","D"],["B","D"],["B","C"],["D","E"],["B","E"],["C","E"],["C","F"],["E","F"]]},{"nome":"Three pairs","ordine":"nome","nodi":{"A":[14,2],"B":[86,2],"C":[14,50],"D":[86,50],"E":[14,98],"F":[86,98]},"archi":[["A","D"],["A","F"],["C","B"],["C","F"],["E","B"],["E","D"]]}]}
---
Every colour is a time slot. Proceed by name and count the colours, then start again from the most connected node. In the second drawing the nodes on the left are in conflict only with those on the right: how many colours would be needed, and how many does the procedure use?
:::

In the first graph the alphabetical order spends four colours, the one by degree three. In the second two would be enough, left and right, and the procedure uses three in both cases. Choosing well at every step can lead to a mediocre final result.

## The formalism {#formalismo}

**Breadth-first visit** from a node $s$. We keep a **queue**: one enters at the back, leaves from the front.

1. Mark $s$ with distance $0$ and put it in the queue.
2. Take the first node $v$ out of the queue.
3. Every neighbour of $v$ still without a mark receives distance $d(v)+1$, remembers having come from $v$, and goes to the back.
4. Go back to step 2 until the queue is empty.

For the **depth-first visit** the queue is replaced by a **stack**, from which the last to enter leaves. The same effect is obtained with a function that visits a node and calls itself on every new neighbour.

::: lettura The waves of a breadth-first visit
{"w":420,"h":262,"items":[{"t":"rect","p":[14,12,64,220],"c":"body","parte":"d"},{"t":"text","p":[46,252],"s":"0","c":"force3","size":18,"parte":"d"},{"t":"rect","p":[118,12,64,220],"c":"body","parte":"d"},{"t":"text","p":[150,252],"s":"1","c":"force3","size":18,"parte":"d"},{"t":"rect","p":[230,12,64,220],"c":"body","parte":"d"},{"t":"text","p":[262,252],"s":"2","c":"force3","size":18,"parte":"d"},{"t":"rect","p":[342,12,64,220],"c":"body","parte":"d"},{"t":"text","p":[374,252],"s":"3","c":"force3","size":18,"parte":"d"},{"t":"line","p":[150.0,83.0,150.0,161.0],"c":"muted","w":1.8,"dash":true,"parte":"x"},{"t":"line","p":[165.2,170.4,246.8,129.6],"c":"muted","w":1.8,"dash":true,"parte":"x"},{"t":"line","p":[262.0,105.0,262.0,57.0],"c":"muted","w":1.8,"dash":true,"parte":"x"},{"t":"line","p":[262.0,139.0,262.0,187.0],"c":"muted","w":1.8,"dash":true,"parte":"x"},{"t":"line","p":[278.6,43.8,357.4,62.2],"c":"muted","w":1.8,"dash":true,"parte":"x"},{"t":"line","p":[272.7,190.8,363.3,79.2],"c":"muted","w":1.8,"dash":true,"parte":"x"},{"t":"line","p":[374.0,83.0,374.0,161.0],"c":"muted","w":1.8,"dash":true,"parte":"x"},{"t":"line","p":[61.0,113.9,135.0,74.1],"c":"force2","w":3.2,"parte":"t"},{"t":"line","p":[61.0,130.1,135.0,169.9],"c":"force2","w":3.2,"parte":"t"},{"t":"line","p":[165.2,73.6,246.8,114.4],"c":"force2","w":3.2,"parte":"t"},{"t":"line","p":[166.6,62.2,245.4,43.8],"c":"force2","w":3.2,"parte":"t"},{"t":"line","p":[166.6,181.8,245.4,200.2],"c":"force2","w":3.2,"parte":"t"},{"t":"line","p":[277.2,114.4,358.8,73.6],"c":"force2","w":3.2,"parte":"t"},{"t":"line","p":[278.6,200.2,357.4,181.8],"c":"force2","w":3.2,"parte":"t"},{"t":"circle","p":[46,122,17],"c":"body"},{"t":"poly","pts":[[63.0,122.0],[62.9,120.5],[62.7,119.0],[62.4,117.6],[62.0,116.2],[61.4,114.8],[60.7,113.5],[59.9,112.2],[59.0,111.1],[58.0,110.0],[56.9,109.0],[55.8,108.1],[54.5,107.3],[53.2,106.6],[51.8,106.0],[50.4,105.6],[49.0,105.3],[47.5,105.1],[46.0,105.0],[44.5,105.1],[43.0,105.3],[41.6,105.6],[40.2,106.0],[38.8,106.6],[37.5,107.3],[36.2,108.1],[35.1,109.0],[34.0,110.0],[33.0,111.1],[32.1,112.2],[31.3,113.5],[30.6,114.8],[30.0,116.2],[29.6,117.6],[29.3,119.0],[29.1,120.5],[29.0,122.0],[29.1,123.5],[29.3,125.0],[29.6,126.4],[30.0,127.8],[30.6,129.2],[31.3,130.5],[32.1,131.8],[33.0,132.9],[34.0,134.0],[35.1,135.0],[36.2,135.9],[37.5,136.7],[38.8,137.4],[40.2,138.0],[41.6,138.4],[43.0,138.7],[44.5,138.9],[46.0,139.0],[47.5,138.9],[49.0,138.7],[50.4,138.4],[51.8,138.0],[53.2,137.4],[54.5,136.7],[55.8,135.9],[56.9,135.0],[58.0,134.0],[59.0,132.9],[59.9,131.8],[60.7,130.5],[61.4,129.2],[62.0,127.8],[62.4,126.4],[62.7,125.0],[62.9,123.5],[63.0,122.0]],"close":true,"c":"force","w":2.2},{"t":"text","p":[46,127.5],"s":"A","c":"force","size":16},{"t":"circle","p":[150,66,17],"c":"body"},{"t":"poly","pts":[[167.0,66.0],[166.9,64.5],[166.7,63.0],[166.4,61.6],[166.0,60.2],[165.4,58.8],[164.7,57.5],[163.9,56.2],[163.0,55.1],[162.0,54.0],[160.9,53.0],[159.8,52.1],[158.5,51.3],[157.2,50.6],[155.8,50.0],[154.4,49.6],[153.0,49.3],[151.5,49.1],[150.0,49.0],[148.5,49.1],[147.0,49.3],[145.6,49.6],[144.2,50.0],[142.8,50.6],[141.5,51.3],[140.2,52.1],[139.1,53.0],[138.0,54.0],[137.0,55.1],[136.1,56.2],[135.3,57.5],[134.6,58.8],[134.0,60.2],[133.6,61.6],[133.3,63.0],[133.1,64.5],[133.0,66.0],[133.1,67.5],[133.3,69.0],[133.6,70.4],[134.0,71.8],[134.6,73.2],[135.3,74.5],[136.1,75.8],[137.0,76.9],[138.0,78.0],[139.1,79.0],[140.2,79.9],[141.5,80.7],[142.8,81.4],[144.2,82.0],[145.6,82.4],[147.0,82.7],[148.5,82.9],[150.0,83.0],[151.5,82.9],[153.0,82.7],[154.4,82.4],[155.8,82.0],[157.2,81.4],[158.5,80.7],[159.8,79.9],[160.9,79.0],[162.0,78.0],[163.0,76.9],[163.9,75.8],[164.7,74.5],[165.4,73.2],[166.0,71.8],[166.4,70.4],[166.7,69.0],[166.9,67.5],[167.0,66.0]],"close":true,"c":"force2","w":2.2},{"t":"text","p":[150,71.5],"s":"B","c":"force2","size":16},{"t":"circle","p":[150,178,17],"c":"body"},{"t":"poly","pts":[[167.0,178.0],[166.9,176.5],[166.7,175.0],[166.4,173.6],[166.0,172.2],[165.4,170.8],[164.7,169.5],[163.9,168.2],[163.0,167.1],[162.0,166.0],[160.9,165.0],[159.8,164.1],[158.5,163.3],[157.2,162.6],[155.8,162.0],[154.4,161.6],[153.0,161.3],[151.5,161.1],[150.0,161.0],[148.5,161.1],[147.0,161.3],[145.6,161.6],[144.2,162.0],[142.8,162.6],[141.5,163.3],[140.2,164.1],[139.1,165.0],[138.0,166.0],[137.0,167.1],[136.1,168.2],[135.3,169.5],[134.6,170.8],[134.0,172.2],[133.6,173.6],[133.3,175.0],[133.1,176.5],[133.0,178.0],[133.1,179.5],[133.3,181.0],[133.6,182.4],[134.0,183.8],[134.6,185.2],[135.3,186.5],[136.1,187.8],[137.0,188.9],[138.0,190.0],[139.1,191.0],[140.2,191.9],[141.5,192.7],[142.8,193.4],[144.2,194.0],[145.6,194.4],[147.0,194.7],[148.5,194.9],[150.0,195.0],[151.5,194.9],[153.0,194.7],[154.4,194.4],[155.8,194.0],[157.2,193.4],[158.5,192.7],[159.8,191.9],[160.9,191.0],[162.0,190.0],[163.0,188.9],[163.9,187.8],[164.7,186.5],[165.4,185.2],[166.0,183.8],[166.4,182.4],[166.7,181.0],[166.9,179.5],[167.0,178.0]],"close":true,"c":"force2","w":2.2},{"t":"text","p":[150,183.5],"s":"C","c":"force2","size":16},{"t":"circle","p":[262,122,17],"c":"body"},{"t":"poly","pts":[[279.0,122.0],[278.9,120.5],[278.7,119.0],[278.4,117.6],[278.0,116.2],[277.4,114.8],[276.7,113.5],[275.9,112.2],[275.0,111.1],[274.0,110.0],[272.9,109.0],[271.8,108.1],[270.5,107.3],[269.2,106.6],[267.8,106.0],[266.4,105.6],[265.0,105.3],[263.5,105.1],[262.0,105.0],[260.5,105.1],[259.0,105.3],[257.6,105.6],[256.2,106.0],[254.8,106.6],[253.5,107.3],[252.2,108.1],[251.1,109.0],[250.0,110.0],[249.0,111.1],[248.1,112.2],[247.3,113.5],[246.6,114.8],[246.0,116.2],[245.6,117.6],[245.3,119.0],[245.1,120.5],[245.0,122.0],[245.1,123.5],[245.3,125.0],[245.6,126.4],[246.0,127.8],[246.6,129.2],[247.3,130.5],[248.1,131.8],[249.0,132.9],[250.0,134.0],[251.1,135.0],[252.2,135.9],[253.5,136.7],[254.8,137.4],[256.2,138.0],[257.6,138.4],[259.0,138.7],[260.5,138.9],[262.0,139.0],[263.5,138.9],[265.0,138.7],[266.4,138.4],[267.8,138.0],[269.2,137.4],[270.5,136.7],[271.8,135.9],[272.9,135.0],[274.0,134.0],[275.0,132.9],[275.9,131.8],[276.7,130.5],[277.4,129.2],[278.0,127.8],[278.4,126.4],[278.7,125.0],[278.9,123.5],[279.0,122.0]],"close":true,"c":"force2","w":2.2},{"t":"text","p":[262,127.5],"s":"D","c":"force2","size":16},{"t":"circle","p":[262,40,17],"c":"body"},{"t":"poly","pts":[[279.0,40.0],[278.9,38.5],[278.7,37.0],[278.4,35.6],[278.0,34.2],[277.4,32.8],[276.7,31.5],[275.9,30.2],[275.0,29.1],[274.0,28.0],[272.9,27.0],[271.8,26.1],[270.5,25.3],[269.2,24.6],[267.8,24.0],[266.4,23.6],[265.0,23.3],[263.5,23.1],[262.0,23.0],[260.5,23.1],[259.0,23.3],[257.6,23.6],[256.2,24.0],[254.8,24.6],[253.5,25.3],[252.2,26.1],[251.1,27.0],[250.0,28.0],[249.0,29.1],[248.1,30.2],[247.3,31.5],[246.6,32.8],[246.0,34.2],[245.6,35.6],[245.3,37.0],[245.1,38.5],[245.0,40.0],[245.1,41.5],[245.3,43.0],[245.6,44.4],[246.0,45.8],[246.6,47.2],[247.3,48.5],[248.1,49.8],[249.0,50.9],[250.0,52.0],[251.1,53.0],[252.2,53.9],[253.5,54.7],[254.8,55.4],[256.2,56.0],[257.6,56.4],[259.0,56.7],[260.5,56.9],[262.0,57.0],[263.5,56.9],[265.0,56.7],[266.4,56.4],[267.8,56.0],[269.2,55.4],[270.5,54.7],[271.8,53.9],[272.9,53.0],[274.0,52.0],[275.0,50.9],[275.9,49.8],[276.7,48.5],[277.4,47.2],[278.0,45.8],[278.4,44.4],[278.7,43.0],[278.9,41.5],[279.0,40.0]],"close":true,"c":"force2","w":2.2},{"t":"text","p":[262,45.5],"s":"E","c":"force2","size":16},{"t":"circle","p":[262,204,17],"c":"body"},{"t":"poly","pts":[[279.0,204.0],[278.9,202.5],[278.7,201.0],[278.4,199.6],[278.0,198.2],[277.4,196.8],[276.7,195.5],[275.9,194.2],[275.0,193.1],[274.0,192.0],[272.9,191.0],[271.8,190.1],[270.5,189.3],[269.2,188.6],[267.8,188.0],[266.4,187.6],[265.0,187.3],[263.5,187.1],[262.0,187.0],[260.5,187.1],[259.0,187.3],[257.6,187.6],[256.2,188.0],[254.8,188.6],[253.5,189.3],[252.2,190.1],[251.1,191.0],[250.0,192.0],[249.0,193.1],[248.1,194.2],[247.3,195.5],[246.6,196.8],[246.0,198.2],[245.6,199.6],[245.3,201.0],[245.1,202.5],[245.0,204.0],[245.1,205.5],[245.3,207.0],[245.6,208.4],[246.0,209.8],[246.6,211.2],[247.3,212.5],[248.1,213.8],[249.0,214.9],[250.0,216.0],[251.1,217.0],[252.2,217.9],[253.5,218.7],[254.8,219.4],[256.2,220.0],[257.6,220.4],[259.0,220.7],[260.5,220.9],[262.0,221.0],[263.5,220.9],[265.0,220.7],[266.4,220.4],[267.8,220.0],[269.2,219.4],[270.5,218.7],[271.8,217.9],[272.9,217.0],[274.0,216.0],[275.0,214.9],[275.9,213.8],[276.7,212.5],[277.4,211.2],[278.0,209.8],[278.4,208.4],[278.7,207.0],[278.9,205.5],[279.0,204.0]],"close":true,"c":"force2","w":2.2},{"t":"text","p":[262,209.5],"s":"F","c":"force2","size":16},{"t":"circle","p":[374,66,17],"c":"body"},{"t":"poly","pts":[[391.0,66.0],[390.9,64.5],[390.7,63.0],[390.4,61.6],[390.0,60.2],[389.4,58.8],[388.7,57.5],[387.9,56.2],[387.0,55.1],[386.0,54.0],[384.9,53.0],[383.8,52.1],[382.5,51.3],[381.2,50.6],[379.8,50.0],[378.4,49.6],[377.0,49.3],[375.5,49.1],[374.0,49.0],[372.5,49.1],[371.0,49.3],[369.6,49.6],[368.2,50.0],[366.8,50.6],[365.5,51.3],[364.2,52.1],[363.1,53.0],[362.0,54.0],[361.0,55.1],[360.1,56.2],[359.3,57.5],[358.6,58.8],[358.0,60.2],[357.6,61.6],[357.3,63.0],[357.1,64.5],[357.0,66.0],[357.1,67.5],[357.3,69.0],[357.6,70.4],[358.0,71.8],[358.6,73.2],[359.3,74.5],[360.1,75.8],[361.0,76.9],[362.0,78.0],[363.1,79.0],[364.2,79.9],[365.5,80.7],[366.8,81.4],[368.2,82.0],[369.6,82.4],[371.0,82.7],[372.5,82.9],[374.0,83.0],[375.5,82.9],[377.0,82.7],[378.4,82.4],[379.8,82.0],[381.2,81.4],[382.5,80.7],[383.8,79.9],[384.9,79.0],[386.0,78.0],[387.0,76.9],[387.9,75.8],[388.7,74.5],[389.4,73.2],[390.0,71.8],[390.4,70.4],[390.7,69.0],[390.9,67.5],[391.0,66.0]],"close":true,"c":"force2","w":2.2},{"t":"text","p":[374,71.5],"s":"G","c":"force2","size":16},{"t":"circle","p":[374,178,17],"c":"body"},{"t":"poly","pts":[[391.0,178.0],[390.9,176.5],[390.7,175.0],[390.4,173.6],[390.0,172.2],[389.4,170.8],[388.7,169.5],[387.9,168.2],[387.0,167.1],[386.0,166.0],[384.9,165.0],[383.8,164.1],[382.5,163.3],[381.2,162.6],[379.8,162.0],[378.4,161.6],[377.0,161.3],[375.5,161.1],[374.0,161.0],[372.5,161.1],[371.0,161.3],[369.6,161.6],[368.2,162.0],[366.8,162.6],[365.5,163.3],[364.2,164.1],[363.1,165.0],[362.0,166.0],[361.0,167.1],[360.1,168.2],[359.3,169.5],[358.6,170.8],[358.0,172.2],[357.6,173.6],[357.3,175.0],[357.1,176.5],[357.0,178.0],[357.1,179.5],[357.3,181.0],[357.6,182.4],[358.0,183.8],[358.6,185.2],[359.3,186.5],[360.1,187.8],[361.0,188.9],[362.0,190.0],[363.1,191.0],[364.2,191.9],[365.5,192.7],[366.8,193.4],[368.2,194.0],[369.6,194.4],[371.0,194.7],[372.5,194.9],[374.0,195.0],[375.5,194.9],[377.0,194.7],[378.4,194.4],[379.8,194.0],[381.2,193.4],[382.5,192.7],[383.8,191.9],[384.9,191.0],[386.0,190.0],[387.0,188.9],[387.9,187.8],[388.7,186.5],[389.4,185.2],[390.0,183.8],[390.4,182.4],[390.7,181.0],[390.9,179.5],[391.0,178.0]],"close":true,"c":"force2","w":2.2},{"t":"text","p":[374,183.5],"s":"H","c":"force2","size":16}]}
---
$$|\,d(v)-d(w)\,|\le1\;\text{ for every edge }vw\qquad\parte{t}{n-1=7}$$

[d] $0,1,2,3$ : the layers: the nodes at the same distance from $A$
[t] $7$ : the edges of the tree, those that discovered a new node
[x] $vw$ : the other edges, which stay inside a layer or join two consecutive layers
:::

::: legge Correctness of traversals
- Both visits touch all and only the nodes reachable from $s$, with work proportional to $n+m$.
- In the breadth-first visit $d(v)$ is the distance of $v$ from $s$, and going back along the "whom I came from" we read a shortest path.
:::

**Connecting at the lowest cost.** In a weighted graph we look for the spanning tree with the smallest sum of weights. Joseph Kruskal's algorithm sorts the edges from the cheapest, then examines them one at a time: it takes those that join two separate groups, discards those that would close a cycle.

::: definizione Colouring
A **colouring** assigns a colour to every node so that two adjacent nodes have different colours. The smallest possible number of colours is the **chromatic number** $\chi(G)$.
:::

::: legge Spanning trees and greedy colouring
- Kruskal's algorithm finds a spanning tree of minimum cost.
- Colouring the nodes in any order, each with the first free colour, $\Delta+1$ colours are enough, where $\Delta$ is the maximum degree.
:::

Procedures of this kind are called **greedy**: at every step they take what looks best and do not think again. For the minimum tree greed always gives the best result. For colours it gives only an acceptable result. Telling the two cases apart requires a proof.

A visit also settles other questions. If during the breadth-first visit an edge joins two nodes of the same layer, the graph has an odd cycle, hence it cannot be divided into two teams. In a directed graph without loops, the depth-first visit gives an **order of the jobs** in which every task comes after those it depends on: it is what a program that installs packages does.

::: approfondimento Four colour theorem
In 1852 Francis Guthrie, colouring a map of the English counties, noticed that four colours were always enough for two bordering counties to be different. A map is a planar graph: every region a node, every border an edge. Proving that four colours are enough for **every** map took more than a century and many wrong proofs. In 1976 Kenneth Appel and Wolfgang Haken reduced the problem to almost two thousand configurations and had them checked by a computer, for over a thousand hours. It was the first great theorem with a part that nobody had read, and it opened a discussion on what a proof is. In 2005 Georges Gonthier wrote a version verified line by line by a program, the assistant Coq. That five are enough is instead proved in one page.
:::

## The proofs {#dimostrazione}

**Breadth-first finds the distances.** The nodes leave the queue in order of distance, from the smallest to the largest. Indeed whoever enters has a distance one more than whoever is leaving, and all those already in the queue have one or the other. Suppose that for some node the assigned number is wrong, and take the closest to $s$ among these, $w$, with true distance $k$. Its predecessor $v$ on a shortest path has true distance $k-1$ and the right number. When $v$ leaves the queue, $w$ receives $k$, or had already received it from a node that left earlier, hence with a number at most $k$. A number smaller than the true distance is impossible, because it describes a path that exists. $\square$

**Kruskal finds the minimum.** Call good a set of edges contained in some minimum tree. The empty set is good. Let $S$ be good, contained in the minimum tree $T$, and let $e$ be the next edge taken. If $e$ is in $T$, all is well. Otherwise $T+e$ has a cycle. Edge $e$ joins two separate groups of $S$, hence in the cycle there is another edge $f$ of $T$ leaving the first group. That edge was still available, therefore it costs at least as much as $e$. The swap $T+e-f$ is a tree, costs at most as much as $T$, and contains $S$ with $e$: the new set is good too. In the end the set is a whole tree, hence minimum. $\square$

**The colours.** When a node's turn comes, its neighbours already coloured are at most $\Delta$. Among $\Delta+1$ colours at least one is free. $\square$

## Worked examples {#esempi}

::: esempio Breadth-first search with the queue
The town of the laboratory has the edges $AB,AC,BC,BD,BE$, $CD,CF,DE,DF,DG$, $EG,FG,FH,GH$. Breadth-first visit from $A$, with ties in alphabetical order.

| Leaves | Enter | Queue | Distance of the new |
| --- | --- | --- | --- |
| $A$ | $B,C$ | $B,C$ | $1$ |
| $B$ | $D,E$ | $C,D,E$ | $2$ |
| $C$ | $F$ | $D,E,F$ | $2$ |
| $D$ | $G$ | $E,F,G$ | $3$ |
| $E$ | none | $F,G$ | |
| $F$ | $H$ | $G,H$ | $3$ |

**The path.** $H$ came from $F$, $F$ from $C$, $C$ from $A$: three edges, $A\,C\,F\,H$.
:::

::: esempio Minimum-cost spanning tree
Costs: $AB\,4$, $AD\,2$, $BD\,1$, $BC\,5$, $DE\,8$, $BE\,6$, $CE\,2$, $CF\,6$, $EF\,3$.

**In order of cost.** $BD\,1$ is taken. $AD\,2$ and $CE\,2$ are taken. $EF\,3$ is taken. The groups are now $\{A,B,D\}$ and $\{C,E,F\}$.

**A discard.** $AB\,4$ joins two nodes of the same group: it is discarded.

**The last.** $BC\,5$ joins the two groups. Five edges for six nodes, cost $1+2+2+3+5=13$.
:::

::: esempio Chromatic number of a conflict graph
Conflicts: $AB,AC,AD,BC,BE,CF,DE,DG,EG,FG$. How many slots are needed?

**From below.** $A,B,C$ are in conflict two by two: at least $3$ are needed.

**From above.** In order: $A\,1$, $B\,2$, $C\,3$, $D\,2$, $E\,1$, $F\,1$, $G\,3$. Three are enough.

**The answer.** $\chi=3$. The greedy procedure alone says "at most three"; the triangle says "at least three". Both are needed.
:::

The program leaves a maze with the breadth-first visit, connects the six towns, and tries all the possible orders for colouring the three pairs.

```python Queue, groups, colours
from collections import Counter, deque
from itertools import permutations

maze = ["#########", "#A..#...#", "###.#.#.#", "#.....#.#", "#.###.#.#", "#...#..B#", "#########"]
place = {c: (r, k) for r, row in enumerate(maze) for k, c in enumerate(row) if c in "AB"}
queue, origin = deque([place["A"]]), {place["A"]: None}
while queue:
    r, k = queue.popleft()
    for v in ((r + 1, k), (r - 1, k), (r, k + 1), (r, k - 1)):
        if maze[v[0]][v[1]] != "#" and v not in origin:
            origin[v] = (r, k)
            queue.append(v)
way, v = [], origin[place["B"]]
while origin[v]:
    way.append(v)
    v = origin[v]
for r, row in enumerate(maze):
    print("".join("o" if (r, k) in way else c for k, c in enumerate(row)))
print("steps:", len(way) + 1)

costs = {"AB": 4, "AD": 2, "BD": 1, "BC": 5, "DE": 8, "BE": 6, "CE": 2, "CF": 6, "EF": 3}
group, taken = {v: v for v in "ABCDEF"}, []
for a, b in sorted(costs, key=costs.get):
    if group[a] != group[b]:
        taken.append(a + b)
        old = group[a]
        group = {v: group[b] if g == old else g for v, g in group.items()}
print(*taken, sum(costs[a] for a in taken))

conflicts = {"A": "DF", "B": "CE", "C": "BF", "D": "AE", "E": "BD", "F": "AC"}
def colours(order):
    c = {}
    for v in order:
        c[v] = min(set(range(6)) - {c.get(u) for u in conflicts[v]})
    return max(c.values()) + 1
print(Counter(map(colours, permutations("ABCDEF"))))
>>> uscita
#########
#Aoo#...#
###o#.#.#
#..ooo#.#
#.###o#.#
#...#ooB#
#########
steps: 10
BD AD CE EF BC 13
Counter({2: 480, 3: 240})
```

Out of $720$ orders, $480$ reach the two indispensable colours and $240$ waste one. The right order always exists; finding it is the hard part.

## Common mistakes {#errori}

::: errore Nodes marked when leaving the queue
A node must be marked **when it enters**. If we wait for it to leave, meanwhile other neighbours put it back in the queue, and in a dense graph the queue fills with copies.
:::

::: errore Breadth-first search on weighted edges
Breadth-first minimises the number of edges. If every edge has a different time, three motorways can beat a single track.
:::

::: errore Optimality attributed to the greedy choice
For the minimum tree the swap argument works. For colours, for change in coins, for a knapsack to be filled, the best step now can cost dearly later.
:::

## Exercises {#esercizi}

::: esercizio Distances from a given node [base]
In the graph of the six towns, ignoring the costs, do the breadth-first visit starting from $F$. Write the order and the distances.
>>> soluzione
**First layer.** The neighbours of $F$ are $C$ and $E$: distance $1$.
---
**Second layer.** From $C$ we discover $B$, from $E$ we discover $D$: distance $2$.
---
**Third layer.** From $B$ we discover $A$: distance $3$. The order is $F,C,E,B,D,A$.
:::

::: esercizio Kruskal's algorithm [base]
Connect five nodes with the costs $AB\,3$, $AC\,1$, $BC\,2$, $BD\,5$, $CD\,6$, $CE\,7$, $DE\,4$. Which edge is discarded, and how much is spent?
>>> soluzione
**In order.** $AC\,1$, $BC\,2$ taken. $AB\,3$ would close the triangle: discarded. $DE\,4$ taken. $BD\,5$ joins the two groups: taken.
---
**The cost.** $1+2+4+5=12$. The last two edges are left unexamined, because four edges are enough for five nodes.
:::

::: esercizio Bipartition of a conflict graph [medio]
Six people, and the pairs that quarrel: $12,23,34,14,45,56,36$. Can two teams be formed without internal quarrels? Use a breadth-first visit from $1$. What changes if $1$ and $3$ quarrel too?
>>> soluzione
**The layers.** $\{1\}$, $\{2,4\}$, $\{3,5\}$, $\{6\}$.
---
**The teams.** Even layers $\{1,3,5\}$, odd layers $\{2,4,6\}$. No quarrel falls inside a layer: it can be done.
---
**With one more quarrel.** $1,2,3$ quarrel two by two, a cycle of three: two teams are impossible, three are needed.
:::

::: esercizio Prim's algorithm [medio]
Robert Prim's algorithm builds the minimum tree like a spreading stain: it starts from a node and adds each time the cheapest edge leaving the stain. Apply it to the six towns starting from $A$ and compare with the example. Why does the result have the same cost?
>>> soluzione
**The steps.** From $A$: $AD\,2$. From $\{A,D\}$: $DB\,1$. From $\{A,B,D\}$ the cheapest is $BC\,5$, against $BE\,6$ and $DE\,8$. Then $CE\,2$, finally $EF\,3$.
---
**The comparison.** The same five edges, in another order: $13$.
---
**The reason.** Here too every edge is the cheapest among those that separate the stain from the rest, and the swap argument is repeated identically. Two minimum trees have by definition the same cost. $\square$
:::

::: esercizio Worst case of greedy colouring [avanzato]
A graph has $k$ nodes $a_1,\dots,a_k$ and $k$ nodes $b_1,\dots,b_k$; $a_i$ and $b_j$ are adjacent when $i\neq j$, the others never. How many colours are needed? How many does greed use in the order $a_1,b_1,a_2,b_2,\dots$? Finally prove that in every graph there is an order for which greed uses exactly $\chi(G)$ colours.
>>> soluzione
**How many are needed.** The graph is bipartite: $2$ colours, one for the $a$s and one for the $b$s, if $k\ge2$.
---
**How many it uses.** By induction pair $i$ receives colour $i$. Indeed $a_i$ is adjacent to $b_1,\dots,b_{i-1}$, which have the colours from $1$ to $i-1$, and takes $i$. The same holds for $b_i$. In all $k$ colours.
---
**The good order.** Take a colouring with $\chi$ colours and list first all the nodes of colour $1$, then those of colour $2$, and so on.
---
**It works.** By induction greed gives a node of group $j$ a colour at most $j$: among the nodes already coloured, its neighbours are in the previous groups, because in its own group it has none, and they use colours at most $j-1$. $\square$
:::

## Did you get it? {#domande}

::: domanda Choice between queue and stack
In a game we look for the solution with fewest moves. Which visit is best?
(x) Breadth-first: the first time the solution is reached is with the fewest moves. | The nodes leave the queue in order of distance.
( ) Depth-first: it goes further in less time. | It finds a solution, often a very long one.
( ) Either: they visit the same nodes. | They visit them in different orders, and the order decides the length of the path found.
:::

::: domanda Expensive edge and graph cuts
Can the most expensive edge of a network be in the minimum-cost tree?
( ) Never: Kruskal takes the cheapest ones. | It takes the cheapest among the useful ones, and the last useful one may be the dearest.
(x) Yes, when it is the only one connecting a part of the network. | Without it the network splits, whatever the price.
( ) Yes, if the costs are all different. | With different costs the minimum tree is unique, and may leave it out.
:::

::: domanda Upper bound on the chromatic number
The greedy procedure colours a graph with $6$ colours. What do we know about the chromatic number?
( ) It is $6$. | Another order might use fewer.
(x) It is at most $6$. | A colouring exhibited gives a bound from above; for the one from below another argument is needed.
( ) It is at least $6$. | To say so we would need, for example, six nodes all adjacent to one another.
:::

## Summary and links {#sintesi}

::: sintesi What to take away
- Queue: breadth-first, distances in number of edges. Stack: depth-first, roads to the end.
- A visit costs $n+m$ steps and also says whether the graph is connected or bipartite.
- Kruskal: the edges from the cheapest, skipping whoever closes a cycle. The result is the minimum.
- Greedy colouring guarantees $\Delta+1$ colours; the minimum may be much lower.
:::

**Before this lesson**: [Degrees, paths, trees](unit:grafi-e-alberi-2), [Strong induction and the least element principle](unit:induzione-e-ricorrenze-2).

**After this lesson**: [Shortest paths, networks, PageRank](unit:grafi-e-alberi-4).

**Further reading**: T. Cormen, C. Leiserson, R. Rivest and C. Stein, *Introduction to Algorithms*, the part on graphs; R. Wilson, *Four Colors Suffice*.
