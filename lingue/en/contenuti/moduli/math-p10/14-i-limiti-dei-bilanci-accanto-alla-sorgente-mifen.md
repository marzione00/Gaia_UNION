---
id: m14
titolo: The limits of balances beside the Mifen spring
sottotitolo: Seven situations in which the linear models of this planet promise more than they can keep; a component that conducts in one direction only, an infinite network, an isolated part, a chemical equilibrium that the balance leaves undecided, an open system, a nuclear transformation and a game in which the interests are not opposed
tipo: limiti
livello: approfondisci
minuti: 40
luogo: raro:sorgente
concetti: Ohm's law and Kirchhoff's current law; harmonic functions and the maximum principle; random walk and probability of arrival; stoichiometric vector and null space; conserved quantities and left null space; minimax theorem and value of the game
fonti: Matematica di base, course book, advanced topic P10 “Reti, conservazione e strategie”, paragraphs “La passeggiata che sceglie un vicino”, “Atomi, reazioni e quantità conservate”, “Le colonne diventano reazioni” and “Simmetria e limiti dell’interpretazione”
---
## Water that boils at 111 degrees {#sorgente}

The Mifen spring is a pool of hot water 36 metres wide, at the centre of a basin of mineral deposits. With the pressure of {{pBar|2}} bar water boils at about 111 degrees, and at the centre of the pool it arrives close to boiling; towards the edge it cools, and the coloured rings that surround it are mats of microorganisms, each adapted to a range of temperature. Rosalinda Sanfelice has brought the class of the colony {{colonia}} there for the last theory lesson. The networks, the balances and the games studied so far have a linear structure in common, and the spring offers examples of the cases in which that structure is not enough. Every limit points to a hypothesis that the previous modules had declared, sometimes without stressing it.

## A component that conducts in one direction {#diodo}

The electronic thermometer that Valdemaro Ugolini immerses in the water contains a diode, a component that lets current pass almost only in one direction, and with a strongly non-linear law. The Laplacian matrix presupposes symmetric edges, with $c_{ij}=c_{ji}$, and constant conductances. A diode violates both hypotheses: the current depends on the sign of the potential difference and grows exponentially with it. With components of this type Kirchhoff’s laws remain valid, which express the conservation of charge and the fact that the potential is a function of the points; linearity, the mean of the neighbours and the superposition of solutions fall instead. It is the same situation as that of the galleries of the mine, with a different law.

## A network without end {#infinita}

Corradino Scarpellini imagines a network of equal resistors arranged on a square lattice that extends without limits. The uniqueness theorem used two hypotheses: a finite network and a boundary that can be reached from every vertex. In an infinite network the random walk may move away for ever, and the argument that guaranteed stopping with probability one, based on a finite number of vertices, falls. Pólya’s theorem says that on the plane lattice the walk returns to the starting point all the same, while on the three-dimensional one it may be lost. In the electrical network the same difference appears as infinite or finite resistance between a point and infinity. For infinite networks the questions have to be reformulated, and the answers depend on the dimension.

## An isolated part {#isolata}

In the Arne wreck a stretch of wiring had been left separate from the battery and from the ground. The equations of the nodes admitted for that stretch any constant potential, and the walk that started from there never arrived at the boundary. In an experimental network the mistake is easy to make: a loosened terminal is enough for a part to be left isolated, and the linear system becomes singular. A program that solves the system without checking the connection may give back numbers without meaning, or stop because of a division by zero.

## An equilibrium that the balance does not decide {#equilibrio}

The deposits around the spring are largely calcium carbonate. Guendalina Carandini writes the reaction that governs them:
$$\mathrm{CaCO_3}+\mathrm{CO_2}+\mathrm{H_2O}\rightleftharpoons\mathrm{Ca^{2+}}+2\,\mathrm{HCO_3^-}.$$
The composition matrix, with the rows of calcium, carbon, hydrogen, oxygen and charge, has in its null space the vector $(-1,-1,-1,1,2)$ and its opposite: the balance admits both directions. Towards the right the carbonate dissolves, towards the left it precipitates. Which direction prevails depends on the quantity of carbon dioxide dissolved, which in its turn depends on the pressure of the gas above the water and on the temperature: hot water holds less gas, and when the water of the spring rises to the surface, where the pressure is lower, it loses carbon dioxide and deposits carbonate. The balance of atoms describes the segment of the possible states; thermodynamics and kinetics choose the point on that segment and the speed at which it is reached.

## An open system {#aperto}

The conserved quantities of the left null space hold for a closed system, across whose border no species pass. The pool of the spring is the opposite: water comes in from the bottom, goes out over the edge and evaporates, and carbon dioxide escapes into the air. To describe it we have to add to the balance terms for what comes in and goes out, $\dot n=Sv+f_{\mathrm{in}}-f_{\mathrm{out}}$, and a combination $\ell^Tn$ with $S^T\ell=0$ changes in time according to the difference between what comes in and what goes out. The conservation of atoms remains true, but it has to be applied to a larger system, which includes the aquifer, the air and the deposits.

## A nuclear transformation {#nucleare}

The composition matrix counts the atoms of each element, and presupposes that the elements stay the same. In nuclear transformations this hypothesis falls: in a radioactive decay a nucleus of one element becomes a nucleus of another, and the row of that element is no longer conserved. Underground waters often contain small quantities of radioactive elements dissolved from the rocks, and their transformation has to be described with other balances, which conserve the number of protons and neutrons taken together and the total electric charge. For the ordinary chemistry of the spring the effect is negligible, but the hypothesis has to be declared.

## Interests that are not opposed {#giochi}

The last limit concerns games. The growers of the greenhouses and the technicians of the bioreactor plant have to divide the hot water of a well near the spring, and Corradino proposes treating the division as a zero-sum game. Rosalinda points out to him that the two groups can improve together, for example by using the water first in the bioreactors and then, already somewhat cooler, in the growing beds: the outcomes do not add up to a constant, and the minimax theorem does not apply. Even when interests are opposed, the expected value may be an inadequate criterion: those who fear a rare but serious loss may prefer a strategy with a lower mean and a smaller risk. Finally the guarantee of a mixed strategy holds only if the draw stays secret; an opponent who observes or predicts its outcome changes the game.

## What to keep in mind {#sintesi}

Rosalinda closes with a practical rule. Before using one of the results of the path, it is best to ask which hypotheses support it: symmetric edges with a linear law, a finite network connected to the boundary, fixed species and elements, a closed system, opposite interests and secret information. When one of these falls, mathematics remains useful as long as it is changed, with non-linear equations, infinite networks, open balances or variable-sum games.

## To check the limits {#esercizi}

::: esercizio Limestone in the two directions [base]
Check that the vector $(-1,-1,-1,1,2)$ balances the carbonate reaction, verifying calcium, carbon, hydrogen, oxygen and charge.
>>> soluzione
Calcium: $-1+1=0$. Carbon: $-1-1+2=0$. Hydrogen: $-2+2=0$. Oxygen: $-3-2-1+2\cdot3=0$. Charge: $+2+2\cdot(-1)=0$. The opposite vector is balanced too and describes precipitation.
:::

::: esercizio An open balance [medio]
Into a tank of 10 cubic metres comes water with 2 millimoles of calcium per litre, and out of it, at the same flow of 5 litres per second, goes water with 1.6 millimoles per litre. If the level stays constant, how much calcium is deposited in one hour?
>>> soluzione
In one hour 18,000 litres come in and go out. The calcium that comes in is $18{,}000\cdot2=36{,}000$ millimoles, the calcium that goes out $18{,}000\cdot1.6=28{,}800$. The difference, 7200 millimoles, that is 7.2 moles, stays in the tank: if the concentration in the tank does not change, it is deposited as carbonate, about $7.2\cdot100\ \mathrm g\approx720$ g.
:::

::: esercizio A variable-sum game [medio]
Two groups choose whether to use the water of the well by day or by night. If they choose different times, each obtains 3; if they choose the same time, each obtains 1. Explain why the theory of zero-sum games does not describe the situation.
>>> soluzione
The sum of the outcomes is 6 with coordination and 2 with overlap: the two groups have a common interest in coordinating, while the minimax theorem presupposes exactly opposite interests.
:::
