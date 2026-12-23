---
id: m01
titolo: The cable network between the pods
sottotitolo: An introductory chapter on electrical networks read as weighted graphs, starting from a test carried out on the cables that bring the energy of the panels to the central hall; the Laplacian matrix and its factorisation with the incidence matrix, the laws of Ohm and Kirchhoff, potentials fixed at the ends, effective resistance, the mean of the neighbours and the power dissipated
tipo: capitolo
livello: base
minuti: 50
luogo: colonia
concetti: weighted graph and Laplacian matrix; incidence matrix and factorisation of the Laplacian; Ohm's law and Kirchhoff's current law; potentials fixed at the boundary and effective resistance; harmonic functions and the maximum principle; Dirichlet energy and dissipated power
fonti: Matematica di base, course book, advanced topic P10 “Reti, conservazione e strategie”, paragraphs “Vertici, archi e bilanci locali”, “Potenziali fissati al bordo” and “Il potenziale come minimo di una somma di quadrati”; the values of the colony’s cables are invented
---
## A test after the repair {#prova}

In the colony {{colonia}} the energy of the solar panels reaches the central hall through a small network of buried cables, which follow the roads that set out like spokes and the rings between the living pods. After a landslip along the north ring, Valdemaro Ugolini has replaced a stretch of cable and wants to check that the network behaves as expected. He disconnects the loads, connects a test generator between the switchboard of the panel field and the switchboard of the central hall, keeps a potential difference of one volt between the two and measures the current that the generator supplies. Before the measurement, however, he wants to know what current to expect. Rosalinda Sanfelice takes the class to the switchboard of the panels: the calculation that Valdemaro has to do is the starting point of the whole path of this planet.

The network has four junction points. The switchboard of the panels, which we shall call $P$, and that of the central hall, $H$, are the two ends to which the generator is connected. In between there are two junction boxes, one on the north ring, $N$, and one on the south ring, $S$. The stretches of cable are five: from $P$ to $N$ with a resistance of one ohm, from $P$ to $S$ with a resistance of half an ohm, between $N$ and $S$ with one ohm, from $N$ to $H$ with half an ohm and from $S$ to $H$ with one ohm. They are small resistances, like those of a few hundred metres of copper cable of medium section; for the calculations it is best to use conductances, which are their reciprocals and are measured in siemens: 1 siemens for the stretches of one ohm and 2 siemens for those of half an ohm.

## Vertices, edges and weights {#grafo}

An effective way of describing the network is to forget the cables and keep only the information needed for the calculation. We obtain a graph: a set of vertices, here the four points $P$, $N$, $S$, $H$, and of edges, the pairs of vertices joined by a cable. With every edge $\{i,j\}$ we associate a positive weight $c_{ij}=c_{ji}$, the conductance, and we set $c_{ij}=0$ when the connection is missing. The graph is undirected, because a cable conducts in both directions, and has no edges that start and end at the same vertex.

Corradino Scarpellini, who is drawing the network in his notebook, asks whether he has to respect the real distances between the switchboards. Rosalinda answers that the drawing serves only to see who is connected to whom. The positions of the vertices on the page are free: two different drawings describe the same network if they have the same edges with the same weights. The physical length of a cable enters the model in a single way, through its resistance; once the conductance has been calculated, the geometry of the ground no longer appears.

For every vertex we add the weights of the edges that touch it: $d_i=\sum_jc_{ij}$. In the order $P$, $N$, $S$, $H$ we obtain $d=(3,4,4,3)$, in siemens. The number $d_i$ measures how strongly the vertex is connected to the rest of the network, taking account of the quality of the connections as well as of their number: $N$ and $S$ have three cables each, but the total is 4 because one of their cables counts double.

## The Laplacian matrix {#laplaciana}

The information of the graph is gathered in a square matrix with one row and one column for every vertex. On the diagonal we put the total weight $d_i$, off the diagonal the weight of the edge with its sign changed:
$$L_{ii}=d_i,\qquad L_{ij}=-c_{ij}\ (i\ne j),\qquad L=\begin{pmatrix}3&-1&-2&0\\-1&4&-1&-2\\-2&-1&4&-1\\0&-2&-1&3\end{pmatrix}.$$
It is the Laplacian matrix of the graph. It is symmetric, because $c_{ij}=c_{ji}$, and each of its rows has sum zero, because the diagonal term is precisely the sum of the weights that appear, with the opposite sign, in the same row. If $u$ is a vector that assigns a number to every vertex, the component $i$ of the product $Lu$ is
$$(Lu)_i=\sum_jc_{ij}(u_i-u_j).$$
It measures by how much the value of the vertex $i$ departs from those of its neighbours, with a greater weight for the better connected neighbours. A constant vector gives $Lu=0$, because all the differences are zero; for this reason the matrix is not invertible, and a system written with $L$ alone would leave free a constant to be added to all the values.

The same matrix is obtained in another way, which explains where its structure comes from. We choose a provisional direction for every edge, only to decide which current to call positive, and we build the incidence matrix $D$: it has one column per edge, with $+1$ at the starting vertex, $-1$ at the arrival vertex and zero elsewhere. With the edges directed from $P$ to $N$, from $P$ to $S$, from $N$ to $S$, from $N$ to $H$ and from $S$ to $H$, and with the diagonal matrix of the conductances $C$, we have
$$D=\begin{pmatrix}1&1&0&0&0\\-1&0&1&1&0\\0&-1&-1&0&1\\0&0&0&-1&-1\end{pmatrix},\qquad C=\mathrm{diag}(1,2,1,2,1),\qquad L=DCD^{T}.$$
The reading of the product is the instructive part. The vector $D^Tu$ gathers, edge by edge, the difference between the value at the start and the one at the arrival; multiplying by $C$ weights these differences; multiplying by $D$ adds, vertex by vertex, the contributions of the edges that leave it, with a minus sign for those that enter it. The result is precisely the local imbalance. If the direction of an edge is reversed, two signs change in the corresponding column and the product stays the same. The direction chosen is a convention of calculation, and the Laplacian matrix is independent of it.

## The laws of Ohm and Kirchhoff {#kirchhoff}

So far we have spoken of numbers associated with the vertices without saying what they represent. Now we interpret the edges as resistors in a steady state, with potentials $V_i$ in volts at the vertices. Ohm’s law says that the current in the cable directed from $i$ to $j$ is proportional to the potential difference between the two ends:
$$I_{ij}=c_{ij}(V_i-V_j),$$
in amperes when the conductance is in siemens. Kirchhoff’s node law says that, at a point of the network where charge does not accumulate and where no current enters from outside, the sum of the outgoing currents is zero. Valdemaro stresses that these are two distinct physical hypotheses: the first concerns the behaviour of the cables, which must stay ohmic, with constant conductance under the conditions of the test; the second concerns the conservation of charge at the junction points. The model also neglects everything that depends on variation in time, such as capacitive and inductive effects, which in the test with a constant generator carry no weight.

Combining the two laws, the condition at the vertex $i$ is written $\sum_jc_{ij}(V_i-V_j)=0$, that is $(LV)_i=0$. The Laplacian matrix therefore gathers the algebraic consequences of the two laws, and its product with the vector of the potentials gives, vertex by vertex, the net current that goes out towards the rest of the network.

## Potentials fixed at the two ends {#potenziali}

The generator keeps $V_P=1$ V and $V_H=0$ V. At $P$ and at $H$ the node law changes form, because at those points the current enters and leaves through the generator; we shall say that $P$ and $H$ form the boundary of the network, and that $N$ and $S$ are interior vertices. The unknowns are the two interior potentials, and for each the node law holds. At the vertex $N$ we have $1\cdot(V_N-1)+1\cdot(V_N-V_S)+2\cdot(V_N-0)=0$; at the vertex $S$, similarly, $2(V_S-1)+(V_S-V_N)+V_S=0$. Dividing by the reference conductance of one siemens and taking the known terms to the right:
$$\begin{cases}4V_N-V_S=1\ \mathrm V,\\-V_N+4V_S=2\ \mathrm V,\end{cases}\qquad V_N=\frac25\ \mathrm V,\quad V_S=\frac35\ \mathrm V.$$
The currents follow from Ohm’s law. Directed according to decreasing potential, they are $I_{PN}=3/5$ A, $I_{PS}=4/5$ A, $I_{SN}=1/5$ A, $I_{NH}=4/5$ A and $I_{SH}=3/5$ A. The check at the interior vertices is immediate: at $N$ there enter $3/5+1/5=4/5$ amperes and the same quantity leaves towards $H$; at $S$ there enter $4/5$ amperes and $1/5+3/5$ leave. In the cross stretch between the two rings the current goes from $S$ to $N$, because the potential of $S$ is higher. Corradino observes that that cable, in the drawing, seemed to have been put there by chance; the calculation shows that it carries current, small but different from zero, and that its direction depends on the weights of the other cables.

## Effective resistance {#resistenza}

The generator supplies the current that leaves $P$: $3/5+4/5=7/5$ amperes, the same that arrives at $H$. The ratio between the potential difference applied and this current is the effective resistance between the two ends:
$$R^{\mathrm{eff}}_{PH}=\frac{V_P-V_H}{I}=\frac{1\ \mathrm V}{7/5\ \mathrm A}=\frac57\ \Omega.$$
It is the value that Valdemaro expects to read on his instrument, about 0.71 ohms. Rosalinda asks the class to compare it with the resistances of the single paths. The path from $P$ to $N$ to $H$ has resistance $1+0.5=1.5$ ohms, the one from $P$ to $S$ to $H$ again $1.5$ ohms; the resistance of the network is much smaller than either, because the current does not choose a path. It is divided among all of them, simultaneously, and the cross connection between $N$ and $S$ prevents the network from being reduced with the rules for resistors in series and in parallel alone. The method of potentials works instead for any network, with a linear system that has as many unknowns as there are interior vertices.

Without the cross connection, the two paths would be two branches in parallel of 1.5 ohms each, with an overall resistance of 0.75 ohms. The cable between the rings therefore lowers the resistance from 0.75 to about 0.71 ohms. One of the exercises asks you to check it with the method of potentials; a later module shows that adding a connection can never increase the effective resistance of a network of resistors.

## The mean of the neighbours {#media}

There is a different way of reading the node law. At the interior vertex $i$ the equation $\sum_jc_{ij}(V_i-V_j)=0$ is equivalent to
$$V_i=\sum_j\frac{c_{ij}}{d_i}V_j.$$
The potential of every interior vertex is a weighted mean of the potentials of its neighbours, with positive weights that add up to one. In our example $V_N=\frac14\cdot1+\frac14V_S+\frac24\cdot0=\frac14+\frac14\cdot\frac35=\frac25$, as it had to be. A function on the vertices with this property at all the interior vertices is called harmonic.

From the mean an important consequence descends, the maximum principle. A weighted mean with positive weights cannot exceed the largest of the values averaged, and equals it only if all the values are equal. If a harmonic function reached its maximum at an interior vertex, then, all the neighbours of that vertex would have to have the same maximum value; repeating the argument on the neighbours, the maximum would propagate along the network as far as the boundary. In a connected network the maximum and the minimum are therefore found on the boundary. This is why the interior potentials of the test are between 0 and 1 volt, and no point of the network can be at a higher potential than the one imposed by the generator.

The maximum principle also guarantees that the solution is unique. If two vectors of potentials satisfied the node law with the same values at the boundary, their difference would be harmonic and zero on the boundary; its maximum and its minimum, which lie on the boundary, would be zero, and the difference would be zero everywhere. The complete proof, with the condition that every part of the network be connected to the boundary, is given in a later module.

## The power dissipated {#potenza}

Every cable turns into heat a power equal to the product of the current and the potential difference, that is $c_{ij}(V_i-V_j)^2$. Adding over all the edges:
$$\sum_{\{i,j\}}c_{ij}(V_i-V_j)^2=\frac{9}{25}+2\cdot\frac{4}{25}+\frac{1}{25}+2\cdot\frac{4}{25}+\frac{9}{25}=\frac{35}{25}=\frac75\ \mathrm W.$$
The result coincides with the power supplied by the generator, one volt times 7/5 of an ampere. The sum over the edges checks together currents, units of measurement and the energy balance. The same expression is written in matrix form as $V^TLV$, and from this form we see that it is always greater than or equal to zero; it vanishes only for vectors that are constant on every connected part of the network.

Half of this sum, $E(V)=\frac12V^TLV$, is traditionally called the Dirichlet energy, although physically it represents half of a dissipated power. It has a remarkable property: among all the assignments of interior potentials with the same values at the boundary, the one that satisfies the node law is the only one that makes $E$ smallest. The network, in a steady state, distributes the currents in such a way as to dissipate the least power compatible with the potentials imposed at the ends. The link with least squares is direct, and the proof is found in the module devoted to proofs.

When Valdemaro switches on the generator, the instrument reads 1.39 amperes, against the 1.40 predicted. The difference of one per cent is compatible with the tolerance of the cables and with the resistances of the contacts in the switchboards; the repaired stretch works.

## Check questions {#controllo}

::: esercizio The Laplacian of a triangle [base]
Three vertices $A$, $B$, $C$ are joined by edges with conductances $c_{AB}=2$, $c_{BC}=1$, $c_{AC}=3$ siemens. Write the Laplacian matrix and check that every row has sum zero.
>>> soluzione
The total weights are $d_A=5$, $d_B=3$, $d_C=4$. The matrix, in the order $A$, $B$, $C$, has rows $(5,-2,-3)$, $(-2,3,-1)$, $(-3,-1,4)$. The sums of the rows are $5-2-3=0$, $-2+3-1=0$, $-3-1+4=0$.
:::

::: esercizio Two cables in series [base]
Three points $P$, $X$, $H$ form a chain: the cable from $P$ to $X$ has conductance 1 siemens, the one from $X$ to $H$ has conductance 4 siemens. With $V_P=1$ V and $V_H=0$ V, work out $V_X$, the current and the effective resistance.
>>> soluzione
The node law at $X$ gives $1\cdot(V_X-1)+4V_X=0$, so $V_X=1/5$ V. The current is $1\cdot(1-1/5)=4/5$ A, and the effective resistance is $1/(4/5)=5/4$ ohms. It is the sum of the two resistances in series, $1+1/4$ ohms, as expected for a chain.
:::

::: esercizio Without the cable between the rings [medio]
In the network of the test remove the cable between $N$ and $S$, leaving the others unchanged. Work out the new interior potentials, the current supplied by the generator and the effective resistance, and compare it with 5/7 of an ohm.
>>> soluzione
Now $d_N=3$ and $d_S=3$. The equations become $3V_N=1$ V and $3V_S=2$ V, from which $V_N=1/3$ V and $V_S=2/3$ V. The current that leaves $P$ is $1\cdot(1-1/3)+2\cdot(1-2/3)=4/3$ A, and the effective resistance is $3/4$ of an ohm. Since $3/4-5/7=1/28>0$, removing the cross cable increases the resistance of the network, as anticipated.
:::

::: esercizio A column of the incidence matrix [medio]
In the network of the test reverse the direction of the edge between $N$ and $S$, directing it from $S$ to $N$. Write the new column of the incidence matrix and explain why the product $DCD^T$ stays the same.
>>> soluzione
The column becomes $(0,-1,1,0)^T$, that is the opposite of the previous one. In the product $DCD^T$ that column appears twice, once in $D$ and once in $D^T$, multiplied by the same conductance; the product of two changed signs gives back the original sign. Every contribution of the edge to the matrix, of the form $c\,v\,v^T$ with $v$ the column, stays identical.
:::
