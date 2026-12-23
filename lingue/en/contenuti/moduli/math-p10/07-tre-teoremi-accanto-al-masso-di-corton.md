---
id: m07
titolo: Three theorems beside the Corton boulder
sottotitolo: Three complete proofs, with the statement separate from the proof; the existence and uniqueness of the potentials with values fixed at the boundary, the principle by which the solution makes the dissipated power smallest with its consequence for effective resistance, the certificates that establish the value of a game and indifference on the support
tipo: dimostrazione
livello: approfondisci
minuti: 50
luogo: raro:masso
concetti: harmonic functions and the maximum principle; potentials fixed at the boundary and effective resistance; Dirichlet energy and dissipated power; duality in linear programming; indifference on the support and dominance; minimax theorem and value of the game
fonti: Matematica di base, course book, advanced topic P10 “Reti, conservazione e strategie”, paragraphs “Potenziali fissati al bordo”, “Il potenziale come minimo di una somma di quadrati” and “Il simplesso e i due problemi lineari”
---
## An equilibrium that can be proved {#masso}

The Corton boulder weighs about 525 tonnes and is balanced on a pedestal that the sand-laden wind has worn away lower down, where the grains bounce most often. It stays still as long as the vertical through its centre of gravity falls within its support; with a gravity {{gRel|2}} times that of the Earth its weight is about 4050 kilonewtons, but the condition of equilibrium does not depend on the value of gravity. Rosalinda Sanfelice has chosen this place for the last lesson on proofs, because the boulder illustrates well the difference between observing an equilibrium and proving it. In the previous modules the class of the colony {{colonia}} has seen three results checked on numerical examples. Here it proves them in general, each time separating the statement from the proof.

Throughout the module a network is a finite connected graph with conductances $c_{ij}=c_{ji}>0$ on the edges; the vertices are divided into a boundary set $B$, which contains at least one vertex, and a set of interior vertices $I$. The Laplacian matrix is $L$, with $(Lu)_i=\sum_jc_{ij}(u_i-u_j)$.

## First proof: a single potential for every boundary {#unicita}

**Statement.** Let real values $b_k$ be assigned at the boundary vertices. Then there is one and only one vector $u$ with $u_k=b_k$ for every $k\in B$ and $(Lu)_i=0$ for every $i\in I$. Moreover every component of $u$ is between the smallest and the largest of the values $b_k$.

**Proof.** We begin from the maximum principle. Let $w$ be a vector with $(Lw)_i=0$ for every interior vertex, and let $M$ be its maximum value. If the maximum is reached at an interior vertex $i$, the equation $w_i=\sum_j(c_{ij}/d_i)w_j$ expresses $w_i$ as a mean of its neighbours with positive weights and sum one; since no neighbour exceeds $M$, the mean is $M$ only if all the neighbours are $M$. Every interior neighbour in its turn has all its neighbours equal to $M$, and so on along the paths. The graph is connected and contains at least one boundary vertex, so a path from $i$ reaches the boundary, and the value $M$ is taken at a boundary vertex. In every case the maximum of $w$ is reached on the boundary; with the same argument applied to $-w$, the minimum too.

Uniqueness follows at once. If $u$ and $u'$ are two solutions with the same values at the boundary, the difference $w=u-u'$ satisfies $(Lw)_i=0$ at the interior vertices and is zero on the boundary. Its maximum and its minimum, reached on the boundary, are zero, so $w=0$.

For existence we write the interior equations separating the unknowns from the data: $L_{II}u_I=-L_{IB}b$, where $L_{II}$ is the block of the Laplacian with interior rows and columns. It is enough to show that $L_{II}$ is invertible. If $L_{II}z=0$ for an interior vector $z$, the vector $w$ that is $z$ at the interior vertices and zero on the boundary satisfies $(Lw)_i=(L_{II}z)_i=0$ at the interior vertices, because the boundary terms are multiplied by zero. By the uniqueness just proved, $w=0$, so $z=0$: the null space of $L_{II}$ is trivial and the matrix is invertible. The solution exists. The last statement is the maximum principle applied to the solution itself. $\square$

Corradino Scarpellini asks where the condition that the boundary be non-empty came in. Rosalinda points to the step of the path: without a boundary vertex that can be reached, the maximum could stay in the interior, and indeed every constant would solve the equations. If the graph had a part separated from the whole boundary, on that part any constant could be added, and uniqueness would fall.

## Second proof: the least power {#minimo}

**Statement.** Let $u$ be the solution of the first proof and let $E(x)=\frac12\sum_{\{i,j\}}c_{ij}(x_i-x_j)^2$ for every vector $x$. Then, among all the vectors $x$ with $x_k=b_k$ on the boundary, $u$ is the only one that makes $E$ smallest. Consequently, if in a network with two boundary vertices $A$ and $B$ the conductance of an edge is increased or an edge is added, the effective resistance between $A$ and $B$ does not increase.

**Proof.** Every admissible vector is written $x=u+z$ with $z_k=0$ on the boundary. Since $E(x)=\frac12x^TLx$ and $L$ is symmetric,
$$E(u+z)=E(u)+z^TLu+\tfrac12z^TLz.$$
The mixed term is $\sum_iz_i(Lu)_i$. At the interior vertices $(Lu)_i=0$, on the boundary $z_i=0$, so every term is zero. The last term is $E(z)$, a sum of squares with positive weights, which is greater than or equal to zero and vanishes only if $z$ is constant along every edge; since the graph is connected and $z$ is zero on the boundary, this happens only for $z=0$. So $E(x)\ge E(u)$, with equality only for $x=u$.

For the consequence, we fix $b_A=1$ and $b_B=0$. The current that enters at $A$ is $(Lu)_A$, and the power supplied by the generator is $1\cdot(Lu)_A=u^TLu=2E(u)$, because $(Lu)_i=0$ at the interior vertices and $u_B=0$. On the other hand the current with one volt applied is the reciprocal of the effective resistance. Therefore
$$\frac1{R^{\mathrm{eff}}_{AB}}=2E(u)=\min_x\sum_{\{i,j\}}c_{ij}(x_i-x_j)^2,$$
with the minimum taken over the vectors with $x_A=1$ and $x_B=0$. If a conductance increases, or if a new edge appears with positive conductance, the sum grows or stays the same for every fixed $x$, and so its minimum too grows or stays the same. The reciprocal of the effective resistance does not decrease, and the resistance does not increase. $\square$

Valdemaro Ugolini, who has followed the proof, recognises the result of the cable between the colony’s rings: when it was added, the resistance had fallen from 0.75 to about 0.71 ohms. Now he knows that no added cable could have made it rise. Corradino observes that the proof avoided solving the system. It was enough to compare two minima, and the minimum over a set of more expensive functions is larger.

## Third proof: the certificates of a game {#certificati}

**Statement.** Let $G$ be an $m\times n$ matrix of gains of the first player. Suppose that there are two probability distributions $p^*$ and $q^*$ and a number $v$ such that $(G^Tp^*)_j\ge v$ for every column $j$ and $(Gq^*)_i\le v$ for every row $i$. Then $v$ is the value of the game, $p^*$ and $q^*$ are optimal strategies, and every row $i$ with $p^*_i>0$ satisfies $(Gq^*)_i=v$.

**Proof.** For every distribution $q$ of the second player, the expected gain of the first with $p^*$ is $p^{*T}Gq=\sum_jq_j(G^Tp^*)_j\ge v\sum_jq_j=v$. The first player is therefore guaranteed at least $v$. For every distribution $p$ of the first, similarly, $p^TGq^*=\sum_ip_i(Gq^*)_i\le v$: the second concedes at most $v$. No strategy of the first can guarantee more than $v$, because against $q^*$ it obtains at most $v$; no strategy of the second can concede less than $v$, because against $p^*$ it concedes at least $v$. So $\max_p\min_qp^TGq=\min_q\max_pp^TGq=v$, and the two strategies are optimal.

For the last statement we calculate the expected gain of the optimal pair in two ways. From the two preceding inequalities, $v\le p^{*T}Gq^*\le v$, so $p^{*T}Gq^*=v$. We then write
$$0=v-p^{*T}Gq^*=\sum_ip^*_i\bigl(v-(Gq^*)_i\bigr).$$
Every term is the product of a non-negative number, $p^*_i$, and a non-negative number, $v-(Gq^*)_i$. A sum of non-negative terms is zero only if every term is zero, and where $p^*_i>0$ we must have $(Gq^*)_i=v$. $\square$

Rosalinda points out that this proof avoids the minimax theorem. It verifies it in the particular case in which the certificates are already known. The theorem guarantees that two certificates with the same $v$ always exist; the proof shows how to recognise them. Corradino applies the last statement to the penalty kicks at the monolith: against the goalkeeper who dives at random with equal probabilities, the two shots used both yield 70, while the central shot, never used, yields 47.5. The relation also makes a limit clear, because the moves outside the support may yield strictly less than the value.

## To practise with proofs {#esercizi}

::: esercizio A network with two parts [medio]
A graph has two connected components; the boundary contains vertices of the first only. Show that the interior equations do not determine the values in the second component, and say which step of the first proof fails.
>>> soluzione
In the second component every constant satisfies all the interior equations, because every difference along an edge is zero, and no boundary value fixes it. The step that fails is the one in which the path from an interior vertex reaches the boundary: in the second component the maximum may stay in the interior, and the block $L_{II}$ has in its null space the vector that is 1 on the second component and 0 elsewhere.
:::

::: esercizio Removing a cable [medio]
Use the second proof to show that removing an edge from a network that stays connected leaves the effective resistance between two vertices unchanged or increases it.
>>> soluzione
Removing an edge is equivalent to bringing its conductance to zero. For every vector $x$ with $x_A=1$ and $x_B=0$ the sum of the weighted squares decreases or stays the same, so the minimum too decreases or stays the same. The reciprocal of the effective resistance does not increase, and the resistance does not decrease.
:::

::: esercizio A certificate to be checked [avanzato]
For the matrix with rows $(3,-1)$ and $(-2,4)$ check that $p^*=(3/5,2/5)$, $q^*=(1/2,1/2)$ and $v=1$ satisfy the hypotheses of the third proof.
>>> soluzione
We have $G^Tp^*=(3\cdot\frac35-2\cdot\frac25,\ -\frac35+4\cdot\frac25)=(1,1)$, so every column yields at least 1. Moreover $Gq^*=(\frac{3-1}2,\frac{-2+4}2)=(1,1)$, so every row yields at most 1. The hypotheses are satisfied with $v=1$; the value of the game is 1, and since both rows have positive weight, both yield exactly 1 against $q^*$.
:::
