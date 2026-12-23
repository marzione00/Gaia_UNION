---
id: m18
titolo: Problems
sottotitolo: Fifteen problems on three levels, from a Laplacian with four vertices to a variant of rock, paper, scissors, by way of potentials and effective resistances, random walks, reactions balanced with the charge row, conserved quantities and mixed strategies
tipo: problemi
livello: applica
minuti: 90
luogo: base
concetti: weighted graph and Laplacian matrix; potentials fixed at the boundary and effective resistance; random walk and probability of arrival; mean stopping time; Dirichlet energy and dissipated power; composition matrix and balancing; stoichiometric vector and null space; extent of reaction and limiting reactant; charge balance; conserved quantities and left null space; steady flows and right null space; mixed strategy and guarantee; minimax theorem and value of the game; indifference on the support and dominance
fonti: Matematica di base, course book, advanced topic P10 “Reti, conservazione e strategie”, problems AV-P10.01, AV-P10.02, AV-P10.04, AV-P10.06 and AV-P10.08; original problems written for this planet
---
## The data {#dati}

Some problems take up situations of the colony {{colonia}} and of the nearby sites: cables between switchboards and boxes, reactions in the greenhouses and in the furnace of the mine, games played beside the monolith. The others are abstract. Conductances are in siemens, potentials in volts, quantities of substance in moles; unless otherwise stated, the two ends of a network are at 1 V and at 0 V.

## How to check a result {#verifica}

An interior potential must lie between the values of the boundary, and at every interior node the incoming currents must equal the outgoing ones; the power supplied by the generator must coincide with the sum, over the edges, of the conductances times the squares of the differences. A balanced reaction is checked by counting, element by element, the atoms on the left and on the right, and by adding the charges. An extent must never make a quantity negative. A pair of mixed strategies is checked with the certificates: the first must yield at least the value against every column, the second concede at most the value against every row.

The problems of the first level ask for a single step, a matrix to be written or an equation to be solved. Those of the second level combine two of them, like a system of nodes followed by an effective resistance. Those of the third ask you to compare two situations or to choose among several admissible solutions, and to comment on the result. Rosalinda Sanfelice’s advice is to tackle every problem by writing first the hypotheses of the model, then the equations.

## Basic level {#base}

::: esercizio The Laplacian of a square [base]
Four vertices form a square, with edges of conductance 1 between consecutive vertices. Write the Laplacian matrix and check that the constant vector belongs to its null space.
>>> soluzione
In the order of the vertices along the square, the rows are $(2,-1,0,-1)$, $(-1,2,-1,0)$, $(0,-1,2,-1)$, $(-1,0,-1,2)$. Every row has sum zero, so the product with $(1,1,1,1)$ is the zero vector.
:::

::: esercizio Two cables and a counter [base]
A chain $A$, $X$, $B$ has conductances 2 between $A$ and $X$ and 6 between $X$ and $B$. Work out $V_X$, the current, the effective resistance and the probability that a walk starting from $X$ arrives at $A$.
>>> soluzione
From $2(V_X-1)+6V_X=0$ it follows that $V_X=1/4$ V; the current is $3/2$ A and the resistance $2/3$ of an ohm, that is $\frac12+\frac16$. The walk arrives at $A$ with probability $2/8=1/4$, at the first step.
:::

::: esercizio The combustion of propane [base]
Balance $\alpha\,\mathrm{C_3H_8}+\beta\,\mathrm O_2\to\gamma\,\mathrm{CO_2}+\delta\,\mathrm{H_2O}$ with the composition matrix.
>>> soluzione
From $3\alpha=\gamma$, $8\alpha=2\delta$, $2\beta=2\gamma+\delta$ with $\alpha=1$ we have $\mathrm{C_3H_8}+5\,\mathrm O_2\to3\,\mathrm{CO_2}+4\,\mathrm{H_2O}$.
:::

::: esercizio Ammonia with little hydrogen [base]
For $\mathrm N_2+3\,\mathrm H_2\to2\,\mathrm{NH_3}$, with 3 mol of nitrogen and 6 mol of hydrogen, find the limiting reactant and the maximum quantity of ammonia.
>>> soluzione
The conditions $3-\xi\ge0$ and $6-3\xi\ge0$ give $\xi\le2$ mol: hydrogen is limiting, at most 4 mol of ammonia form and 1 mol of nitrogen is left.
:::

::: esercizio Guarantees with fixed choices [base]
For the matrix with rows $(1,4)$ and $(3,2)$ find the best guarantee of the first player and the best limit of the second with fixed choices.
>>> soluzione
The maximum of the row minima is 2, with the second row; the minimum of the column maxima is 3, with the first column.
:::

## Intermediate level {#medio}

::: esercizio The mixtures of the same matrix [medio]
For the matrix of the preceding problem find the optimal mixed strategies and the value.
>>> soluzione
From $3-2p=2+2p$ we have $p=1/4$; from $4-3q=2+q$ we have $q=1/2$. Both certificates give the value $5/2$.
:::

::: esercizio A network with a cross connection [medio]
Four vertices $A$, $X$, $Y$, $B$ have edges with conductances 1 between $A$ and $X$, 1 between $A$ and $Y$, 2 between $X$ and $Y$, 1 between $X$ and $B$, 3 between $Y$ and $B$. Find the interior potentials and the effective resistance.
>>> soluzione
From $4V_X-2V_Y=1$ and $-2V_X+6V_Y=1$ it follows that $V_X=2/5$ V and $V_Y=3/10$ V. From $A$ there leave $0.6+0.7=1.3$ A, so the resistance is $10/13$ of an ohm; from $X$ to $Y$ there pass 0.2 A.
:::

::: esercizio Iron and tin [medio]
Balance $a\,\mathrm{Fe^{3+}}+b\,\mathrm{Sn^{2+}}\to c\,\mathrm{Fe^{2+}}+d\,\mathrm{Sn^{4+}}$ using the rows of iron, of tin and of charge. Explain what would happen without the charge row.
>>> soluzione
From $a=c$, $b=d$ and $3a+2b=2c+4d$ it follows that $a=2b$: $2\,\mathrm{Fe^{3+}}+\mathrm{Sn^{2+}}\to2\,\mathrm{Fe^{2+}}+\mathrm{Sn^{4+}}$. Without the charge the form with coefficients all equal to 1 would also be admitted, which takes the charge from 5 to 6.
:::

::: esercizio A cycle of three isomers [medio]
Three forms $A$, $B$, $C$ of the same molecule are transformed according to $A\to B$, $B\to C$, $C\to A$. Write the stoichiometric matrix and find its left and right null spaces.
>>> soluzione
The columns $(-1,1,0)$, $(0,-1,1)$, $(1,0,-1)$ give rank two. Both null spaces are generated by $(1,1,1)$: on the left the total quantity conserved, on the right the cycle of the three reactions at the same speed.
:::

::: esercizio A walk on four vertices in a row [medio]
The vertices $0$, $1$, $2$, $3$ are in a row, with equal edges between consecutive vertices; the walk stops at 0 or at 3. Starting from 1, find the probability of stopping at 0 and the mean number of steps.
>>> soluzione
The probabilities satisfy $h_1=\frac12(1+h_2)$ and $h_2=\frac12h_1$, so $h_1=2/3$ and $h_2=1/3$. The times satisfy $t_1=1+\frac12t_2$ and $t_2=1+\frac12t_1$, so $t_1=t_2=2$.
:::

## Advanced level {#avanzato}

::: esercizio Removing the cross connection [avanzato]
In the network of the problem on the four vertices with the cross connection eliminate the edge between $X$ and $Y$. Work out the new potentials and the effective resistance, and compare the changes in the probabilities of arrival.
>>> soluzione
Now $V_X=1/2$ V and $V_Y=1/4$ V; from $A$ there leave 1.25 A, and the resistance rises to $4/5$ of an ohm, $2/65$ more. The probabilities of arrival move in opposite directions: from $X$ they rise from 0.4 to 0.5, from $Y$ they fall from 0.3 to 0.25, because the two vertices have lost their connection with each other.
:::

::: esercizio A move dominated by a mixture [avanzato]
For the matrix with rows $(4,0)$, $(0,4)$, $(1.5;\,1.5)$ show that neither of the other two rows, taken alone, dominates the third, and that nevertheless an optimal strategy assigns it weight zero. Find the value.
>>> soluzione
The third row beats the second in the first column and the first in the second. The half-and-half mixture of the first two, however, yields $(2,2)$, more in both columns, and the third row receives weight zero. With $p=(1/2,1/2,0)$ and $q=(1/2,1/2)$ the value is 2.
:::

::: esercizio Carbon that burns in two ways [avanzato]
With the species $\mathrm C$, $\mathrm O_2$, $\mathrm{CO}$, $\mathrm{CO_2}$, show that the null space of the composition matrix has dimension two. If 3 mol of carbon burn completely with 2 mol of oxygen, how much carbon monoxide and how much carbon dioxide form?
>>> soluzione
The rows $(1,0,1,1)$ and $(0,2,1,2)$ have rank two, and the null space, of dimension two, is generated by $\mathrm C+\mathrm O_2\to\mathrm{CO_2}$ and $2\,\mathrm C+\mathrm O_2\to2\,\mathrm{CO}$. From $\xi_1+2\xi_2=3$ and $\xi_1+\xi_2=2$ it follows that $\xi_1=\xi_2=1$: 1 mol of dioxide and 2 mol of monoxide.
:::

::: esercizio Power as a minimum [avanzato]
For the network of the problem on the four vertices with the cross connection, work out the power dissipated with the true potentials and with the trial potentials $V_X=V_Y=1/2$ V. Comment on the result.
>>> soluzione
With the true potentials the sum is $0.36+0.49+0.02+0.16+0.27=1.30$ W, equal to 1 V times 1.3 A; with the trial ones it is $0.25+0.25+0+0.25+0.75=1.5$ W, more, as the minimum principle guarantees.
:::

::: esercizio A prize for paper [avanzato]
In the game of rock, paper, scissors whoever wins with paper gains 2, while the other wins are worth 1. Find the optimal mixture and explain which move takes advantage of it.
>>> soluzione
The rows are $(0,-2,1)$, $(2,0,-1)$, $(-1,1,0)$; the matrix is antisymmetric and the value is zero. From $2x_C=x_F$, $x_F=2x_S$, $x_S=x_C$ it follows that $x=(1/4,1/4,1/2)$: the move that takes advantage is scissors, which beat paper.
:::
