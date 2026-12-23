---
id: m13
titolo: The air of the Moel mine
sottotitolo: A case study on a crosscut opened between two galleries shortly before the mine was closed, which increased the total flow of air and took it away from the working face; Kirchhoff’s laws with the quadratic law of galleries, the pressures of the nodes, the short circuit of the air and the solutions discussed by the miners
tipo: caso
livello: approfondisci
minuti: 45
luogo: sito:miniera-abbandonata
concetti: Ohm's law and Kirchhoff's current law; potentials fixed at the boundary and effective resistance; harmonic functions and the maximum principle; Dirichlet energy and dissipated power; incidence matrix and factorisation of the Laplacian
fonti: Matematica di base, course book, advanced topic P10 “Reti, conservazione e strategie”, paragraphs “Potenziali fissati al bordo” and “Il potenziale come minimo di una somma di quadrati”; J. J. Atkinson, On the Theory of the Ventilation of Mines, North of England Institute of Mining Engineers, 1854; H. Cross, Analysis of Flow in Networks of Conduits or Conductors, University of Illinois Engineering Experiment Station, Bulletin 286, 1936; the values of the mine are invented
---
## The mine and its air {#miniera}

The Moel mine has been closed for five years: the vein of copper and iron had run out, and taking the ore away from the planet, exceeding the escape velocity, had come to cost more than the load was worth. At the entrance there are still tanks, containers and motionless machines. In its last year of activity, however, the mine lived through an episode that Erminio Tirelli, then a foreman, still tells to the classes of the colony {{colonia}}. It is a case of a network in which Kirchhoff’s laws hold, Ohm’s law falls and intuition is mistaken.

In a mine the air has to be driven along the galleries by a fan, to carry away the dust, the heat of the machines and the gases produced by the digging. On this planet the miners breathe with a mask in any case, but without ventilation the dust and the heat make the working face unusable in a few hours. The Moel mine had a shaft for the entry of the air, $I$, and a shaft for its exit, $O$, with a fan that kept a pressure difference of 600 pascals between the two. From the bottom of the entry shaft two galleries set out: the main gallery, which led to the node $X$ and from there, across the working face, to the exit shaft; and an old gallery, which led to the node $Y$ and from there to the exit shaft by a short wide stretch.

## Kirchhoff’s two laws and a quadratic law {#leggi}

The laws of the network are divided into two groups. The first holds for any duct: at every node the flow of air that enters equals the one that leaves, because air is conserved, and along every closed path the pressure drops have sum zero. They are Kirchhoff’s two laws, with air in place of charge and pressure in place of potential. The second group concerns the single duct, and here air behaves differently from current. In a gallery the motion of the air is turbulent, and the pressure drop grows with the square of the flow:
$$\Delta p=R\,Q|Q|.$$
It is the law proposed in 1854 by the mining engineer John Atkinson, and the constant $R$ of every gallery is still called the Atkinson resistance. In the Moel mine, with the pressures in pascals and the flows in cubic metres per second, the resistances were 0.5 for the main gallery as far as $X$, 1.5 for the stretch of the face from $X$ to $O$, 1.0 for the old gallery as far as $Y$ and 0.3 for the stretch from $Y$ to $O$.

## Before the crosscut {#prima}

As long as the two galleries were separate, the network was formed by two paths in parallel, and each could be calculated by itself. In the main path the resistances in series are added, because the same flow crosses the two stretches: $R=2.0$, and $600=2.0\,Q^2$ gives $Q\approx17.3$ cubic metres per second. In the old gallery $R=1.3$ and $Q\approx21.5$. In all the fan moved about 38.8 cubic metres per second. The pressure at the node $X$, measured with respect to the exit, was $600-0.5\cdot17.3^2\approx450$ pascals; that at the node $Y$ about 138 pascals.

## After the crosscut {#dopo}

To shorten the route of the rovers, the miners dug a short wide crosscut between the nodes $X$ and $Y$, with resistance 0.2. Nobody expected problems: one more gallery, it was thought, would only have helped the air to circulate. After the opening, the total flow of the fan rose to about 43.4 cubic metres per second. But at the working face the dust detectors began to report high values, and the team measured a flow of just 13.8 cubic metres per second, a fifth less than before.

To calculate the new values a non-linear system has to be solved. The unknowns are the pressures at the nodes $X$ and $Y$; at each node the sum of the flows, each expressed as the square root of the pressure drop divided by the resistance, must be zero. The system is not solved by a closed formula, and we proceed by successive approximations. In 1936 the American engineer Hardy Cross proposed a method that corrected the flows one ring at a time, with a formula obtained from Newton’s method, and for decades it was the standard tool for networks of pipes and of galleries. With a few steps we find $p_X\approx287$ pascals and $p_Y\approx262$ pascals. The crosscut carries about 11.2 cubic metres per second from $X$ to $Y$, and the stretch from $Y$ to the exit now carries 29.6.

## Why the face lost air {#perche}

Erminio explains what happened with the pressures of the nodes. Before the crosscut, the node $X$ was at 450 pascals and the node $Y$ at 138: a large difference, which no duct exploited. Opening the crosscut joined two points at very different pressures, and air began to pass from the first to the second. The pressure at $X$ fell towards that at $Y$, because every interior node settles at a value between those of its neighbours; in the linear network it was a weighted mean, here it is a similar condition, with the flows that grow like square roots of the pressure differences. The working face, which joins $X$ to the exit, receives a flow that depends on the pressure at $X$, and with the pressure its air fell too. The crosscut had created a short cut: a short circuit of the air, as miners say.

Corradino Scarpellini notes that the total flow had increased, as happened when a cable was added to the colony’s network, and asks whether a minimum principle holds here too. Rosalinda Sanfelice answers that it does, in a different form. Among all the distributions that carry the same total flow while respecting conservation at the nodes, the real one makes smallest a sum of terms proportional to $R|Q|^3$, instead of $RQ^2$: the conditions of stationarity of that sum are precisely the laws of the closed paths with the quadratic law. It follows that one more gallery reduces the pressure needed for a given total flow, and so, with the same fan, increases the overall flow. The principle leaves open, however, the distribution among the branches, and the branch of interest may lose air even when the total grows.

## The solutions discussed {#soluzioni}

The miners discussed three solutions. The first was to increase the pressure of the fan: with the quadratic law, to bring the face back to 17.3 cubic metres per second the pressure would have had to grow by about 57 per cent, because all the flows grow with the square root of the pressure, and the power absorbed by the fan, proportional to the product of pressure and total flow, would have almost doubled. The second was to put a regulator in the crosscut, a door with an opening that increased its resistance: with an additional resistance of 5 the flow at the face rose again to about 15.7, and with 20 to about 16.4, always staying below the original value as long as the crosscut was open, because between $X$ and $Y$ a pressure difference remained. The third, which was adopted, was a pair of ventilation doors with a chamber in between, which the rovers crossed by opening one door at a time: the crosscut stayed closed to the air and open to vehicles, and the face returned to 17.3 cubic metres per second.

## What the case teaches {#lezione}

Rosalinda sums up three lessons. The laws of conservation, at the nodes and along closed paths, hold for air as for current, because they express the conservation of mass and the fact that pressure is a function of the points. The law of the single branch, by contrast, changes with the phenomenon: linear in cables, quadratic in galleries, with the three-halves power on the weirs of the travertine pools. With a non-linear law the superposition of solutions no longer holds, and calculations require iterative methods. Finally, the behaviour of the whole network may contradict the intuition built on single branches. One more gallery helps the network, and may harm the most important branch.

## Questions about the case {#esercizi}

::: esercizio The flow in the main gallery [base]
Before the crosscut, what flow crossed the main path with a pressure of 600 pascals? And with 800 pascals?
>>> soluzione
With a series resistance of 2.0 we have $Q=\sqrt{300}\approx17.3$ cubic metres per second at 600 pascals and $Q=\sqrt{400}=20$ at 800: a third more pressure gives about 15 per cent more flow.
:::

::: esercizio The law of closed paths [medio]
With the flows after the crosscut, 13.8 at the face, 11.2 in the crosscut and 29.6 in the stretch from $Y$ to the exit, check that the pressure drops along the path from $X$ to the exit across the face and along the one through $Y$ are equal.
>>> soluzione
Across the face the drop is $1.5\cdot13.8^2\approx286$ pascals. Through $Y$ it is $0.2\cdot11.2^2+0.3\cdot29.6^2\approx25+263=288$ pascals. The two values coincide within the rounding of the flows, as the law of closed paths requires.
:::

::: esercizio More pressure at the fan [medio]
With the crosscut open, by how much would the pressure of the fan have to be increased to bring the face back to 17.3 cubic metres per second? Use the fact that, with the quadratic law, all the flows of a network are proportional to the square root of the pressure of the fan.
>>> soluzione
A ratio $(17.3/13.8)^2\approx1.57$ is needed, that is about 940 pascals. The total flow would rise to about 54.3 cubic metres per second, and the power by a factor of about $1.57\cdot1.25\approx1.97$.
:::
