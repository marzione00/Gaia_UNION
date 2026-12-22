---
id: m05
titolo: The cube of resistors of the Arli lighthouse
sottotitolo: A laboratory with twelve resistors recovered from the circuit boards of the old lighthouse, mounted on the edges of a cube, and with a random walk played with a die on the same vertices; the resistances between opposite and neighbouring vertices, the potentials measured with a generator, the probability of arrival and the mean number of steps compared with the frequencies observed
tipo: laboratorio
livello: applica
minuti: 50
luogo: sito:faro
concetti: random walk and probability of arrival; mean stopping time; potentials fixed at the boundary and effective resistance; weighted graph and Laplacian matrix
fonti: Matematica di base, course book, advanced topic P10 “Reti, conservazione e strategie”, paragraphs “Potenziali fissati al bordo” and “La passeggiata che sceglie un vicino”; P. G. Doyle, J. L. Snell, Random Walks and Electric Networks, Mathematical Association of America, 1984; the class’s measurements and frequencies are invented
---
## The circuit boards of the old lighthouse {#faro}

The Arli lighthouse guided the ships of the first expedition towards the site of the colony {{colonia}}. When the colony switched on a beacon of its own, the old one was left to itself, and today the tower is on the ground, about 2.4 kilometres from the base; a radio signal takes eight microseconds to cover that distance. In its electronic boxes, however, many components are still intact. Valdemaro Ugolini has taken Rosalinda Sanfelice’s class there with a precise task: to recover twelve resistors of the same nominal value, 100 ohms, and to use them to build a network whose answer is known. The network chosen is a cube, with a resistor on every edge and the vertices soldered to eight terminals.

The laboratory has two parts. In the first the resistances and potentials of the cube are measured; in the second, on the drawing of the same cube, a random walk is played with a die. The two parts, which seem distant, are governed by the same equations, and the aim is to see it with one’s own numbers.

## First measurement: the single resistors {#resistori}

Every group measures the twelve resistors with a multimeter. The values found go from 98.6 to 101.2 ohms, with a mean of 99.9 ohms: the components have a declared tolerance of one per cent, and a few have slightly exceeded it after thirty years under the dust. Corradino Scarpellini proposes discarding the two resistors furthest from the nominal value, but Valdemaro prefers to keep them and note down the values: they will serve to estimate how much the imperfection of the components shifts the final result.

## Second measurement: opposite vertices {#opposti}

Let $A$ be a vertex of the cube and $B$ the opposite vertex. Before measuring, the class works out the expected resistance. The argument uses symmetry. With $A$ at 1 volt and $B$ at 0 volts, the three neighbours of $A$ are exchanged with one another by a rotation of the cube around the diagonal $AB$, so they have the same potential $x$; the same holds for the three neighbours of $B$, with potential $y$. Every vertex of the first group has one neighbour at $A$ and two neighbours in the second group; every vertex of the second group has two neighbours in the first group and one at $B$. The mean of the neighbours gives
$$x=\frac{1+2y}{3},\qquad y=\frac{2x+0}{3},$$
from which $x=3/5$ and $y=2/5$, in volts. From the vertex $A$ three equal currents leave, each equal to $(1-3/5)/R$, with $R=100$ ohms; the total is $6/(5R)$, and the resistance between opposite vertices is
$$R^{\mathrm{eff}}_{AB}=\frac56R\approx83.3\ \Omega.$$
The multimeter reads 83.1 ohms. The deviation is two tenths of an ohm, compatible with the spread of the values of the single resistors.

With the generator set to 1 volt between $A$ and $B$, the class then measures the potentials of the other six vertices. The three neighbours of $A$ give 0.601, 0.597 and 0.604 volts; the three neighbours of $B$ give 0.399, 0.402 and 0.396 volts. The prediction of 0.6 and 0.4 volts is confirmed to within half a hundredth, and the small asymmetry reflects that of the components.

## Third measurement: neighbouring vertices {#vicini}

For two vertices joined by an edge the symmetry is less rich, and the direct calculation requires a few more equations. Valdemaro shows a short cut. In a network of $n$ vertices, the sum, over all the edges, of the effective resistance between the two ends divided by the resistance of the edge is always $n-1$. The cube has 8 vertices and 12 edges, all equivalent, so every edge contributes the same value, and the resistance between neighbouring vertices is
$$R^{\mathrm{eff}}=\frac{n-1}{12}R=\frac{7}{12}R\approx58.3\ \Omega.$$
The multimeter reads 58.2 ohms. The class also measures the resistance between two opposite vertices of a face, for which the calculation gives $\frac34R=75$ ohms, and finds 74.9 ohms. Corradino notes that the resistance grows with the distance between the vertices, from 58 to 75 to 83 ohms, but much more slowly than the distance: the paths available multiply.

## The walk with the die {#passeggiata}

The second part takes place on a sheet with the drawing of the cube. A counter starts from a vertex and, at every step, moves to one of the three neighbouring vertices, chosen with a die: faces 1 and 2 indicate the first neighbour, 3 and 4 the second, 5 and 6 the third. Since all the edges have the same conductance, every neighbour has probability one third, precisely as the rule of the weighted walk requires, in which the probability of passing from $i$ to $j$ is $c_{ij}/d_i$. The walk stops when the counter reaches $A$ or $B$.

The first question is the probability of arriving at $A$ before $B$, starting from a neighbour of $A$. Let us call this probability $h_1$, and $h_2$ the one that starts from a neighbour of $B$. Conditioning on the first step, $h_1=\frac13\cdot1+\frac23h_2$ and $h_2=\frac23h_1+\frac13\cdot0$. They are the same equations as those of the potentials, and give $h_1=3/5$, $h_2=2/5$. The probability of arrival coincides numerically with the potential measured by the voltmeter, although it is a pure number and the potential is measured in volts.

The second question is the mean number of steps before stopping. If $t_1$ and $t_2$ are the mean values starting from a neighbour of $A$ and from a neighbour of $B$, the first step costs one and leads to a vertex from which the mean number of steps is the starting one of that vertex: $t_1=1+\frac23t_2$ and $t_2=1+\frac23t_1$, because the steps towards $A$ or towards $B$ close the game. It follows that $t_1=t_2=3$.

## The class’s frequencies {#frequenze}

The four groups play 200 walks in all starting from a neighbour of $A$. The counter arrives at $A$ first in 117 cases, with a frequency of 0.585, against the 0.6 predicted. The number of arrivals at $A$ in 200 independent trials has a standard deviation of $\sqrt{200\cdot0.6\cdot0.4}\approx6.9$; the deviation of three arrivals from the 120 expected is less than half a standard deviation, and the class concludes that the frequencies are compatible with the prediction. The mean number of steps observed is 3.08, close to 3.

The last trial concerns the walk that starts from $A$ and stops only at $B$. With the same ideas we find that the mean number of steps is 10 starting from $A$, 9 from a neighbour of $A$ and 7 from a neighbour of $B$. Valdemaro points out a relation that goes beyond coincidence. The mean time to go from $A$ to $B$ and back is 20, and the product of twice the number of edges and the effective resistance between $A$ and $B$, measured in units of $R$, is $2\cdot12\cdot\frac56=20$. It is a general theorem on networks with equal conductances, and links the time of the walk to the electrical resistance. Over 40 walks from $A$ to $B$ the class finds a mean of 10.4 steps.

## What remains of the laboratory {#bilancio}

Rosalinda asks the class what the laboratory has shown, and the discussion separates two statements. The first is mathematical: the probabilities of arrival of the walk satisfy the same equations as the potentials, and so have the same values. The second would be physical, and the first alone is not enough to support it. The electrons in the resistors move very differently from a counter on a sheet, and the coincidence of the equations concerns average quantities, in a steady state. A clear sign of the difference comes from the units of measurement. If the resistors were all of 50 ohms, the potentials and the probabilities of arrival would stay the same, while the effective resistance and the currents would change. The walk preserves the ratios between the conductances; the circuit preserves their scale too.

## To work on the measurements again {#esercizi}

::: esercizio The cube with resistors of 220 ohms [base]
If the twelve edges of the cube had resistors of 220 ohms, what would the resistances be between opposite vertices, between neighbouring vertices and between opposite vertices of a face? Would the probabilities of arrival of the walk change?
>>> soluzione
The resistances are proportional to $R$: $\frac56\cdot220\approx183$ ohms, $\frac7{12}\cdot220\approx128$ ohms and $\frac34\cdot220=165$ ohms. The probabilities of arrival depend only on the ratios between the conductances, which all stay equal: they are still $3/5$ and $2/5$.
:::

::: esercizio The walk that starts from A [medio]
Check that the mean times of arrival at $B$ are 10, 9 and 7 starting respectively from $A$, from a neighbour of $A$ and from a neighbour of $B$.
>>> soluzione
With $T_0$, $T_1$, $T_2$ for the three positions, the first step gives $T_0=1+T_1$, $T_1=1+\frac13T_0+\frac23T_2$, $T_2=1+\frac23T_1$. Substituting the values: $1+9=10$; $1+\frac{10}3+\frac{14}3=1+8=9$; $1+6=7$. The three equations are satisfied.
:::

::: esercizio A smaller class [medio]
Another class plays 50 walks starting from a neighbour of $A$ and finds 24 arrivals at $A$. Is the result compatible with the probability $3/5$?
>>> soluzione
The arrivals expected are 30, with a standard deviation of $\sqrt{50\cdot0.6\cdot0.4}\approx3.5$. The deviation of 6 arrivals is about 1.7 standard deviations: an unusual but possible value, which occurs by pure chance in about one trial in ten. The result does not contradict the prediction, and it is best to repeat the experiment.
:::
