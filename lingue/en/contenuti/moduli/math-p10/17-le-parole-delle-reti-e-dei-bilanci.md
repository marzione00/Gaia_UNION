---
id: m17
titolo: The words of networks and balances
sottotitolo: A reasoned glossary of the terms met in the modules of the planet, from the weighted graph to the dominated strategy, with the meaning of every term, an example taken from the places visited and the incorrect use to be avoided
tipo: glossario
livello: base
minuti: 25
luogo: base
concetti: weighted graph and Laplacian matrix; incidence matrix and factorisation of the Laplacian; Ohm's law and Kirchhoff's current law; potentials fixed at the boundary and effective resistance; harmonic functions and the maximum principle; random walk and probability of arrival; mean stopping time; Dirichlet energy and dissipated power; composition matrix and balancing; stoichiometric vector and null space; extent of reaction and limiting reactant; charge balance; conserved quantities and left null space; steady flows and right null space; mixed strategy and guarantee; minimax theorem and value of the game; duality in linear programming; indifference on the support and dominance
fonti: Matematica di base, course book, advanced topic P10 “Reti, conservazione e strategie”, paragraphs from “Vertici, archi e bilanci locali” to “Simmetria e limiti dell’interpretazione”
---
At the end of the path the technicians of the colony {{colonia}} asked the school for a list of terms to be put up in the central hall, beside the diagram of the electrical network. Rosalinda Sanfelice entrusted the work to Corradino Scarpellini with a precise rule: every entry must say what the term means, show it in one of the places visited and point out the mistake most often made when using it. Valdemaro Ugolini and Guendalina Carandini reread the entries of their own disciplines.

## How the entries are ordered {#ordine}

The thirty entries are divided into five groups of six. The first gathers the terms with which a network becomes a graph and a matrix; the second those of potentials and random walks; the third those of chemical balancing. The fourth group brings together the quantities that are conserved and the minimum principles, the fifth the terms of zero-sum games. Within every group the entries follow the order in which they appear in the modules.

## The network as a graph {#grafo}

**Weighted graph.** A set of vertices joined by edges, each with a positive number called its weight. In the colony’s cable network the vertices are the switchboards and the boxes, the weights the conductances. The drawing of the graph is free: distances on the page do not count, only the connections and their weights do.

**Conductance.** The reciprocal of the resistance of a stretch of network, measured in siemens; in the analogy of the Dape pools it corresponds to the width of a pipe. Two stretches in parallel add their conductances, two stretches in series their resistances; confusing the two rules is the most common mistake.

**Laplacian matrix.** The matrix with the total weight of every vertex on the diagonal and the weights of the edges, with their signs changed, off the diagonal. Its rows have sum zero, and the product with a vector of values gives the imbalance of every vertex with respect to its neighbours. It is not invertible, because every constant vector is in its null space.

**Incidence matrix.** The matrix with one column per edge, which is $+1$ at the starting vertex and $-1$ at the arrival one. With the diagonal matrix of the weights it factorises the Laplacian into the product $DCD^T$. The direction chosen for the edges is a convention, and the Laplacian does not depend on it.

**Ohm’s law.** The proportionality between the current in a conductor and the potential difference at its ends. It holds for the colony’s cables and for the resistors of the cube of the Arli lighthouse. A diode violates it, and so does the air in the galleries of the Moel mine, where the pressure drop grows with the square of the flow.

**Node law.** Kirchhoff’s rule by which, at a node where nothing accumulates, the sum of the outgoing currents is zero. It expresses a conservation, of charge in cables, of water in tanks, of air in galleries. At the ends connected to a generator the law changes, because there the current enters from outside.

## Potentials and walks {#potenziali}

**Boundary.** The set of the vertices at which the values are imposed from outside, like the two switchboards connected to the test generator. The other vertices are interior. A part of the network that does not touch the boundary leaves its own values undetermined, like the isolated stretch of the Arne wreck.

**Harmonic function.** A function on the vertices that at every interior vertex is the weighted mean of its neighbours. The potentials of a network of resistors and the probabilities of arrival of a walk are harmonic functions. The adjective concerns only the interior vertices: on the boundary the function may take any assigned value.

**Maximum principle.** The property by which a harmonic function on a connected network reaches its maximum and minimum on the boundary. It guarantees that the interior potentials lie between those imposed at the ends, and that the problem with boundary values has a single solution. An interior potential outside that interval reveals a calculation error.

**Effective resistance.** The ratio between the potential difference imposed on two vertices and the total current that the network lets through. For the colony’s network it is $5/7$ of an ohm, less than that of every single path. It is not obtained by adding the resistances along a path, because the current is divided among all the paths.

**Probability of arrival.** The probability that a random walk reaches one part of the boundary before another. It satisfies the same equations as the potentials: on the cube of the lighthouse it is $3/5$ starting from a neighbour of the vertex of arrival. Confusing it with the probability of the first step neglects all the paths that arrive later.

**Mean stopping time.** The mean number of steps that a walk takes before reaching the boundary. It is calculated with equations similar to those of the probabilities, with a term 1 for the step taken. It is a number of steps, and becomes a time only if the model assigns a duration to each step.

## Atoms and reactions {#reazioni}

**Composition matrix.** The matrix with one row per element and one column per species, which counts the atoms of every element in a molecule of every species. Its columns describe the species; reactions appear only with stoichiometric vectors. Changing a subscript in a formula is equivalent to changing a column, that is to speaking of another substance.

**Stoichiometric vector.** The vector of the coefficients of a reaction, negative for the species consumed and positive for those produced. A reaction is balanced when its vector is in the null space of the composition matrix. The null space contains the two directions of every reaction; the sign is chosen by whoever describes the process.

**Charge row.** The row added to the composition matrix with the charge number of every species, necessary when ions appear in the reaction. In the tanks of the Tose greenhouses it excludes a false nitrification that balances the atoms and creates charges from nothing. Unlike the counts of atoms, its entries may be negative.

**Extent.** The quantity, measured in moles, that says how far a reaction has proceeded: the quantities become $n=n_0+\nu\xi$. Not all values are admissible, because no quantity may become negative. Reaching the maximum allowed is a further hypothesis, which stoichiometry alone does not guarantee.

**Limiting reactant.** The species that runs out first and fixes the maximum extent. In the furnace of the Tosol mine it is hydrogen, which allows about 370 kilograms of iron a day against the 420 permitted by the ore. Adding the moles of different species, instead of comparing them with the coefficients, leads to wrong answers.

**Stoichiometric matrix.** The matrix with one row per species and one column per reaction, which gathers the stoichiometric vectors of a set of reactions. If every reaction is balanced, the product with the composition matrix is zero. It has to be distinguished from the composition matrix, which has the elements as rows and the species as columns.

## Conservations and minima {#conservazioni}

**Conserved quantity.** A combination of the quantities of the species that no admissible reaction can change; its coefficients form the left null space of the stoichiometric matrix. The atoms of every element and the total mass are always conserved in a closed system. In an open system, like the pool of the Mifen spring, terms for what comes in and goes out are needed.

**Steady flow.** A combination of reaction speeds that leaves all the species unchanged, that is a vector of the right null space of the stoichiometric matrix. In the closed greenhouse photosynthesis and respiration at the same speed keep the air constant. A flow in the null space is possible for the balance, and remains to be checked with kinetics.

**Dirichlet energy.** Half of the sum, over the edges, of the conductances times the squares of the potential differences. With one volt applied its double is the power dissipated, and the true potential makes it smallest among all those with the same values at the boundary. The traditional name is misleading, because it is half of a power.

**Monotonicity of resistance.** The result by which adding an edge or increasing a conductance cannot make the effective resistance grow. It follows from the minimum principle, and is the reason why both the proposals discussed at the Lover greenhouses improve the network. It concerns the whole network: a single branch, like the face of the Moel mine, may lose current or air.

**Superposition.** The property of linear networks by which the sum of two solutions is the solution with the sum of the data. It allows a problem to be broken down into simpler problems. It falls with non-linear laws, like that of the weirs of the Dape terraces or the quadratic one of galleries.

**Recurrence.** The property of a walk on an infinite network that returns almost certainly to the starting point. According to Pólya’s theorem it holds on lattices in one and in two dimensions, while in three the walk may be lost. In the electrical network it corresponds to an infinite resistance between a point and infinity.

## Games and guarantees {#giochi}

**Zero-sum game.** A game between two players in which what one gains the other loses, like the penalty kicks at the Algi monolith with the probability of a goal. Many real situations have instead outcomes that improve or worsen together, like the hawk and the dove, and require other tools.

**Mixed strategy.** A probability distribution over the moves, with the draw kept secret from the opponent. The kicker who shoots to the left one time in three guarantees himself 70 per cent of goals against any goalkeeper. The guarantee concerns the mean over many attempts and vanishes if the opponent observes the draw.

**Value of the game.** The number that the best guarantee of the first player and the best limit of the second reach together when mixed strategies are used. Von Neumann’s minimax theorem ensures that it exists in every finite zero-sum game. With fixed choices alone the two numbers may stay different.

**Duality.** The relation between two linear programming problems in which every admissible solution of one supplies a limit for the other. In games, the guarantee of the first player never exceeds the limit of the second, and at the optimum the two coincide. A certificate of one player is therefore a proof valid against all the choices of the other.

**Support.** The set of the moves used with positive probability in an optimal strategy. Each of them yields exactly the value of the game against the opponent’s optimal strategy. Imposing the same condition on the excluded moves too may produce negative probabilities, as in the cards of the Nepa outpost.

**Dominated strategy.** A move that yields strictly less than another, or than a mixture of others, against every choice of the opponent. An optimal strategy never assigns it positive probability, like the high central shot of the penalty kicks. Recognising the dominated moves reduces the game before the mixtures are calculated.

## To check the entries {#verifica}

::: esercizio Recognising the entry [base]
Say which entry of the glossary describes each situation: a counter that starts from a vertex and stops when it touches one of the two ends of the network; a number that no reaction in the closed greenhouse can change; a move that it is never worth using.
>>> soluzione
The first situation concerns the probability of arrival and the mean stopping time, according to the question asked about the walk. The second is a conserved quantity, for example the total number of atoms of carbon. The third is a dominated strategy, which an optimal strategy does not use.
:::

::: esercizio Correcting a sentence [base]
Correct the following sentence: “The effective resistance between two switchboards is obtained by adding the resistances of the cables along the shortest path”.
>>> soluzione
The effective resistance is the ratio between the potential difference imposed on the two switchboards and the total current that the network lets through. The current is divided among all the paths, so the effective resistance is less than or equal to that of every single path, and coincides with the sum along a path only if that path is the only connection.
:::
