---
id: m09
titolo: From Ohm to von Neumann
sottotitolo: How the ideas of this planet entered science: Ohm’s law and Christie’s bridge, Kirchhoff’s laws and the trees of circuits, the conservation of mass and Richter’s stoichiometry, Borel’s mixed strategies and von Neumann’s theorem, Dantzig’s linear programming and duality, Pólya’s random walks and their link with electrical networks
tipo: scoperta
livello: base
minuti: 35
luogo: sito:spedizione
concetti: Ohm's law and Kirchhoff's current law; composition matrix and balancing; minimax theorem and value of the game; duality in linear programming; random walk and probability of arrival; incidence matrix and factorisation of the Laplacian
fonti: Matematica di base, course book, advanced topic P10 “Reti, conservazione e strategie”; E. C. Kirby and others, What Kirchhoff Actually did Concerning Spanning Trees in Electrical Networks, Croatica Chemica Acta 89 (2016); G. B. Dantzig, Origins of the Simplex Method, Stanford University, 1987; B. von Stengel, Zero-Sum Games and Linear Programming Duality, 2023; P. G. Doyle, J. L. Snell, Random Walks and Electric Networks, 1984
---
## A camp for measuring {#campo}

Thirty-eight years ago four people arrived on this planet to prepare the foundation of the colony {{colonia}}. They lived for some months in a few modules, measuring the soil, the water and the radiation to decide where to build. Of the modules the shells remain today, bent by time and covered with dust. Rosalinda Sanfelice brings the class here for the history lesson, because the ideas of this path too were born of people who measured: currents in metal wires, weights of substances that react, games of cards that were played. Every idea, before becoming a chapter of a book, was an answer to a precise question.

## The current in wires {#ohm}

In 1827 Georg Simon Ohm published in Berlin a mathematical study of the galvanic chain, the circuit formed by a battery and a wire. A simple law came out of it: the current in a conductor is proportional to the potential difference between its ends, and the constant of proportionality depends on the material, the length and the cross-section of the wire. Within a few decades the law became the basis of the whole of electrical engineering.

A few years later, in 1833, the mathematician Samuel Hunter Christie described a method for comparing the resistances of wires of different thicknesses: four conductors arranged in a diamond, with a sensitive instrument along one diagonal. The method remained almost unknown for a decade, until in 1843 Charles Wheatstone presented it to the Royal Society for measuring unknown resistances. Wheatstone attributed the idea to Christie, but the device bears his own name today. A module of this path shows its use in a weather station.

## The laws of nodes and of circuits {#kirchhoff}

In 1845 Gustav Kirchhoff, still a student at the university of Königsberg, where he attended the mathematics and physics seminar of Franz Neumann and Carl Jacobi, formulated the two laws that bear his name. The first says that at every node of a network the sum of the incoming currents equals that of the outgoing ones; the second that, along every closed circuit, the potential differences have sum zero. With these laws, together with Ohm’s, the current in every branch of any network could be calculated, however intricate.

Two years later, in 1847, Kirchhoff published a work on how to choose the independent equations. To apply the law of circuits without repetitions he chose a set of paths that join all the nodes without forming rings, those that today are called spanning trees, and obtained from each excluded edge a fundamental circuit. A famous theorem, which counts the spanning trees of a graph with a determinant extracted from the Laplacian matrix, bears the name of Kirchhoff; a study of 2016 has shown, rereading the original article, that he never explicitly counted the trees, although the matrices of his work already contain that result. Corradino Scarpellini finds it curious that a theorem should take its name from someone who did not state it, and Rosalinda answers him that in mathematics it often happens.

## Atoms that are conserved {#chimica}

In 1789 Antoine Lavoisier published his elementary treatise on chemistry, in which the conservation of mass in reactions became a working principle: when reactants and products were carefully weighed, the total mass stayed the same. In the same years, between 1792 and 1794, the German chemist Jeremias Benjamin Richter published the three volumes of his principles of stoichiometry, a word that he himself coined from the Greek: measure of the elements. Richter was looking for the fixed ratios in which acids neutralise bases, and was convinced that chemistry was a branch of applied mathematics. The idea that atoms are conserved, and that balancing is a problem of counting, was consolidated with the atomic theory of the nineteenth century; writing it as the null space of a matrix is a modern formulation of the same principle.

## Mixed strategies {#giochi}

Between 1921 and 1927 the French mathematician Émile Borel published some notes on games in which two players choose simultaneously. In them there appeared for the first time, in modern form, the idea of a mixed strategy: choosing one’s moves at random, with calculated probabilities. Borel found the solutions of some games with three or five moves, but doubted that a general result would hold for larger games.

In 1928 John von Neumann, then in Berlin, proved the minimax theorem in the article “On the theory of games of strategy”: in every zero-sum game between two players with a finite number of moves, mixed strategies make equal the best guarantee of one and the best limit of the other. The theorem is considered the birth certificate of game theory. In 1944 von Neumann and the economist Oskar Morgenstern published the book on the theory of games and economic behaviour, which carried these ideas into economics and the social sciences.

## Linear programming and duality {#dualita}

In the summer of 1947 George Dantzig, who worked for the United States air force on the planning of resources, formulated the problem of linear programming and the simplex method for solving it. In October of the same year he described his ideas to von Neumann, and according to Dantzig’s account he received in reply an improvised lesson on the theory of duality. Von Neumann had recognised in the problem the same structure as that of zero-sum games and sensed that the minimax theorem and duality were two aspects of a single idea. The link is today one of the classic chapters of optimisation, although a recent study has shown that the equivalence between the two theorems requires more caution than was thought.

## Walks and networks {#passeggiate}

In 1921 George Pólya proved a theorem on random walks on an infinite lattice: in one or two dimensions the walker returns almost certainly to the starting point, while in three dimensions there is a positive probability of never returning. The mathematician Shizuo Kakutani summed it up by saying that a drunk man finds his way home, while a drunk bird may be lost for ever. In 1944 Kakutani himself linked Brownian motion to the Dirichlet problem: the solution of that problem can be read as a probability of leaving a region through a part of its boundary.

The link with electrical networks was made accessible to everyone in 1984 by Peter Doyle and Laurie Snell, in the book on random walks and electric networks. It shows that the probabilities of arrival of a walk and the potentials of a network solve the same equations, and that Pólya’s theorem is equivalent to a question of electrical engineering: is the resistance between a point and infinity, in an infinite lattice of equal resistors, finite or infinite? In two dimensions it is infinite, and the walker returns; in three it is finite, and the walker may be lost.

## What history teaches {#lezione}

Corradino notes that the ideas of this path come from distant fields: electrical engineering, chemistry, game theory, probability. Rosalinda stresses that the links between those fields were discovered long after the ideas themselves. Ohm and Kirchhoff were not thinking of random walks, Richter knew nothing of matrices, Borel did not know linear programming. The same linear systems were hidden in different problems, and recognising them required each time someone who looked at two fields together.

## To go through the history again {#esercizi}

::: esercizio Ohm’s law in numbers [base]
A wire connected to a potential difference of 12 V is crossed by 0.4 A. What is its resistance? What current would flow with 9 V?
>>> soluzione
The resistance is $12/0.4=30$ ohms. With 9 V the current would be $9/30=0.3$ A, if the wire stays ohmic.
:::

::: esercizio The trees of a triangle [base]
A graph is a triangle with three vertices and three edges. How many spanning trees does it have? How many fundamental circuits are obtained from each tree?
>>> soluzione
A spanning tree joins the three vertices with two edges without forming rings: it is obtained by removing any one of the three edges, so the trees are three. For each tree a single edge is left out, which closes a single fundamental circuit, the triangle itself.
:::

::: esercizio Richter’s word [medio]
Richter coined the term stoichiometry from the Greek words for element and for measure. Explain in what sense balancing with the composition matrix is a measure of the elements, using the example $2\,\mathrm H_2+\mathrm O_2\to2\,\mathrm H_2\mathrm O$.
>>> soluzione
The composition matrix measures, species by species, how many atoms of each element a molecule contains: for $\mathrm H_2$, $\mathrm O_2$, $\mathrm H_2\mathrm O$ the columns are $(2,0)$, $(0,2)$, $(2,1)$ in the rows of hydrogen and oxygen. The vector $(-2,-1,2)$ gives $-4+0+4=0$ for hydrogen and $0-2+2=0$ for oxygen: the measure of the elements is the same before and after the reaction.
:::
