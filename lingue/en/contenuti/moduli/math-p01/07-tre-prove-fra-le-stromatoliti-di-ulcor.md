---
id: m07
titolo: Three proofs among the Ulcor stromatolites
sottotitolo: Along a shore of domes built layer upon layer by mats of micro-organisms, three proofs that separate what works from what nobody can improve; the minimum number of moves of the towers of Hanoi, the number of leaves of a decision tree and an invariant that decides which configurations can be reached
tipo: dimostrazione
livello: approfondisci
minuti: 40
luogo: raro:stromatoliti
concetti: towers of Hanoi and optimality; principle of induction; strong induction; decision tree and lower bound; invariant; necessary condition and sufficient condition
fonti: Matematica di base, course book, advanced topic P01 “Ragionamento, conteggio e infinito”, paragraphs “Una dimostrazione che accompagna il successore”, with the sub-paragraph “Una regola ricorsiva può contenere un’intera famiglia”, “Un’impossibilità che si legge attraverso un invariante” and “Trovare un numero con poche domande”
---
## A shore built in layers {#riva}

Along the shore, at the Crustae Ulcor, stand twenty-eight domes of layered rock in a line, the highest of them 1.6 m, some partly under water. They were built, over very long times, by mats of micro-organisms that grow towards the light, hold back the grains of sediment and make carbonate settle, one very thin layer after another. Adelmo Sabbatini, who at the outpost studies the organisms able to live in salt water, watches over these domes: on Earth the most conspicuous stromatolites still growing today are found in very salty lagoons, where few animals disturb them.

Cesira Bellincioni has brought the class of the colony {{colonia}} here for three proofs. Taoni observes that the domes grow like a proof by induction, one layer on top of the previous one. Cesira answers that today she will need another idea: proving that a procedure is the best possible, that is that no other procedure can do better.

## First proof: nobody moves the tower faster {#hanoi}

The recursive procedure of the towers of Hanoi moves $n$ discs with $2^n-1$ moves. Taoni asks whether a cleverer procedure could use fewer.

**Statement.** Let $M_n$ be the minimum number of moves with which any procedure carries a tower of $n$ discs from one peg to another, respecting the rules. Then $M_n=2^n-1$.

**Proof.** We argue by induction on the number of discs. For $n=0$ no move is needed, and $M_0=0=2^0-1$. Let $n\ge1$, and consider any procedure that carries the tower from peg $A$ to peg $C$. The largest disc must move at least once. Before its first move, say from a peg $X$ to a peg $Y$, the other $n-1$ discs must all be on the third peg, because none of them can be under the large disc or on the peg where the large disc is about to arrive. Carrying them there from $A$ requires at least $M_{n-1}$ moves. After the last move of the large disc, the $n-1$ discs are all on the free peg, different from the two involved in that move, and they have to reach $C$: at least $M_{n-1}$ moves are needed again. The two stretches are disjoint, because between them there is at least one move of the large disc. So $M_n\ge2M_{n-1}+1$, and by the induction hypothesis $M_n\ge2(2^{n-1}-1)+1=2^n-1$. The recursive procedure uses exactly $2^n-1$ moves, so $M_n=2^n-1$.

Cesira stresses that the proof separates two questions that are often confused: finding a procedure that works and proving that no other can do better, with respect to a measure chosen beforehand, here the number of moves. The second proof leaves aside the single procedures, which are infinite, and uses a constraint that all of them must respect, imposed by the largest disc.

## Second proof: the leaves of a tree {#albero}

At the outpost the class used a fact: with $k$ questions with a yes or no answer at most $2^k$ cases are distinguished. Cesira asks for a proof of it.

**Statement.** A tree in which every inner node has at most two children, and in which every path from the root to a leaf crosses at most $k$ inner nodes, has at most $2^k$ leaves. Consequently, every procedure that identifies one object among $N$ with yes or no questions requires, in the worst case, at least $\lceil\log_2N\rceil$ questions.

**Proof.** By induction on $k$. With $k=0$ the tree is a single leaf, and $1=2^0$. If the statement holds for $k$, a tree of depth at most $k+1$ is a single leaf, or a root with one or two subtrees, each of depth at most $k$ and therefore with at most $2^k$ leaves: in all at most $2\cdot2^k=2^{k+1}$. A procedure that always ends within $k$ questions is a tree of depth at most $k$, and each leaf indicates a single object. If the objects are $N$, at least $N$ leaves are needed, so $2^k\ge N$, that is $k\ge\log_2N$, and since $k$ is an integer, $k\ge\lceil\log_2N\rceil$.

Taoni asks whether the limit is always reached. Cesira proves it with strong induction. With a single object no question is needed. With $N\ge2$ objects we ask in which of two groups, of $\lceil N/2\rceil$ and $\lfloor N/2\rfloor$ objects, the one sought is; by hypothesis, the larger group requires at most $\lceil\log_2\lceil N/2\rceil\rceil$ questions, and one plus this number makes $\lceil\log_2N\rceil$. The lower bound and the procedure coincide: the halving search is optimal.

## Third proof: a product that does not change {#invariante}

To watch over the domes Adelmo uses a protocol with small flags. Every dome has a flag with a green side and a red one, and at the start of the season they are all green. At each visit Adelmo examines two domes, chosen as he likes, and turns their two flags over. Taoni asks whether, sooner or later, one could arrive at having a single red flag.

**Statement.** Let $+1$ be associated with green and $-1$ with red. With moves that change the sign of exactly two elements, starting from twenty-eight $+1$ exactly the configurations with an even number of $-1$ are reached. In particular, a configuration with a single $-1$ is unreachable.

**Proof.** The product of the twenty-eight numbers is initially $+1$. A move multiplies two factors by $-1$, so it multiplies the product by $(-1)^2=1$: the product does not change. It is an invariant. A configuration with a single $-1$ has product $-1$, and is therefore unreachable. The same holds for every configuration with an odd number of $-1$, because the product is $-1$ exactly when the $-1$ are odd in number. Conversely, a configuration with an even number of $-1$ is reached: the domes with a red flag are grouped in twos, and each pair is turned over with one move.

Cesira asks the class to note the structure of the proof. The invariant gives a necessary condition: a reachable configuration must have product $+1$. On its own it does not prove that every configuration with product $+1$ is reachable. This is why the second part is needed, which builds the moves. Only the two parts together give the equivalence: reachable if and only if the number of $-1$ is even.

## What remains {#bilancio}

The three proofs have the same form. A procedure proves that a result can be obtained at a certain cost; an argument that holds for all procedures proves that none can cost less. The largest disc constrains every strategy of the towers of Hanoi, the count of the leaves constrains every sequence of questions, the product of the signs constrains every sequence of moves. Proofs by induction build the limit one level at a time, as the domes grow one layer at a time, and an invariant gives a necessary condition, which an explicit construction may make sufficient too.

## Check questions {#controllo}

::: esercizio The disc that moves only once [avanzato]
In the optimal procedure for $n$ discs, how many times does the largest disc move? And the smallest disc?
>>> soluzione
The largest moves once. The smallest moves in every subproblem: $2^{n-1}$ times, because the procedure for $n$ discs contains twice the one for $n-1$ and the smallest disc, with a single disc, moves once.
:::

::: esercizio Questions for a hundred objects [avanzato]
Using the second proof, prove that six questions are not enough to identify one object among 100, and describe the first three questions of a procedure that uses seven.
>>> soluzione
Six questions give at most $2^6=64<100$ leaves. With seven we halve: first 50 and 50, then 25 and 25, then 13 and 12, and so on; $\lceil\log_2100\rceil=7$.
:::

::: esercizio Flags in threes [avanzato]
If each move turned over exactly three flags, what would be an invariant? Starting from twenty-eight green flags can we arrive at having them all red?
>>> soluzione
A move multiplies the product by $(-1)^3=-1$: after $m$ moves the product is $(-1)^m$, and this link is the invariant. Twenty-eight red flags have product $+1$, so they require an even number of moves, a condition that can be respected. A construction: with four flags, the four moves that turn over each of the four possible triples turn every flag over three times, and make them all red. Repeating with seven groups of four uses 28 moves.
:::
