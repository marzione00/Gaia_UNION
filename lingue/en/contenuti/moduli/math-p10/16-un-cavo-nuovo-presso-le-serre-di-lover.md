---
id: m16
titolo: A new cable near the Lover greenhouses
sottotitolo: The choices of a community that has to decide how to strengthen its electrical network, read with effective resistance; two proposals compared, the power lost in the cables, the safety of the network when a stretch is cut, the cost and the impact on the heath, and the place of mathematics in a collective decision
tipo: societa
livello: base
minuti: 35
luogo: sito:serre-abbandonate
concetti: potentials fixed at the boundary and effective resistance; Dirichlet energy and dissipated power; weighted graph and Laplacian matrix; Ohm's law and Kirchhoff's current law
fonti: Matematica di base, course book, advanced topic P10 “Reti, conservazione e strategie”, paragraphs “Potenziali fissati al bordo” and “Il potenziale come minimo di una somma di quadrati”; the proposals and the costs are invented
---
## An assembly among the frames {#assemblea}

The Lover greenhouses have been abandoned for twenty years. A parasitic fungus destroyed three consecutive harvests, and the weak light of the star made it necessary to use lamps that consumed more energy than the harvest was worth; today the frames are broken, and a few plants gone wild grow among the glass. The assembly of the colony {{colonia}} meets here because the place is at the centre of the discussion. After the landslip that had cut the north ring, the colony wants to strengthen the network of cables that brings the energy of the panels to the central hall, and the proposals are two. Valdemaro Ugolini has prepared the numbers; Rosalinda Sanfelice has brought the class, because she wants the students to see how a collective decision uses a calculation without being decided by it.

The present network is that of the test described in the first module of this planet: the switchboard of the panels $P$, the central hall $H$, two boxes on the rings $N$ and $S$, and five stretches of cable with conductances of 1 and 2 siemens. Its effective resistance between $P$ and $H$ is $5/7$ of an ohm, about 0.71.

## The first proposal: a direct connection {#diretto}

The first proposal is a new cable between the switchboard of the panels and the central hall, along a direct route that crosses the heath and passes beside the Lover greenhouses. The cable would have a conductance of 1 siemens. Since it joins the two ends directly, it is in parallel with the whole of the existing network: the conductances are added, $7/5+1=12/5$ siemens, and the new effective resistance is $5/12$ of an ohm, about 0.42. Some inhabitants propose exploiting the digging to bring electricity back to the Lover greenhouses and reopen them with lamps more efficient than those of twenty years ago.

## The second proposal: a thicker cable {#grosso}

The second proposal replaces the stretch between $P$ and $N$, the weakest of the north ring, with a cable that conducts three times as well, taking its conductance from 1 to 3 siemens. The route stays that of the existing road. The calculation requires the network to be solved again. With the new conductance the equations of the nodes are $6V_N-V_S=3$ and $-V_N+4V_S=2$, in volts with one volt applied, and give $V_N=14/23$ V and $V_S=15/23$ V. The current that leaves $P$ is $3\cdot\frac9{23}+2\cdot\frac8{23}=\frac{43}{23}$ amperes, and the effective resistance falls to $23/43$ of an ohm, about 0.53.

Corradino Scarpellini observes that both proposals lower the resistance, and recalls the proof beside the Corton boulder: adding a cable or making one conduct better can never make the network worse. Mathematics therefore guarantees that neither of the two proposals is harmful to the resistance; it remains to decide which is better, and by what criterion.

## How much energy is lost {#perdite}

The effective resistance interests the colony because it determines the power lost in the cables. If a current $I$ passes from the panels to the central hall, the power turned into heat in the network is $I^2R^{\mathrm{eff}}$, the same sum of the squares of the currents in the stretches that had been calculated in the test. In the central hours of the day the current is about 40 amperes. With the present network $40^2\cdot\frac57\approx1140$ watts are lost; with the direct cable about 670 watts; with the thicker cable about 860. The first proposal saves almost 500 watts in the peak hours, the second a little less than 300.

## When a stretch is cut {#sicurezza}

The second criterion is safety. The landslip that had cut the north ring could happen again. Valdemaro works out what would happen if the stretches from $P$ to $N$ and from $N$ to $S$ were cut again. In the present network a single useful path would be left, from $P$ to $S$ and from $S$ to $H$, with resistance $0.5+1=1.5$ ohms: the losses would become more than double those of the intact network, because the box $N$ would stay connected only to the central hall and would no longer carry current. With the second proposal the thicker cable would lie precisely in the stretch that is cut, and the situation would be identical. With the first proposal the direct connection would stay in operation, in parallel with the surviving path: $1/(1/1.5+1)=0.6$ ohms. The direct cable makes the network more robust because it adds a path independent of the fragile stretch.

## The cost and the heath {#costo}

The third and the fourth criteria do not come from the calculation. The direct cable is longer and requires new digging on the heath, where the researchers of the Verar outpost study an endemic species; moreover the route would pass near the path that leads to the {{villaggio}}, and the assembly decides that its opinion must be asked before any work. The thicker cable follows the existing road, costs less copper and does not touch new ground. Guendalina Carandini points out that the reopening of the Lover greenhouses would be an extra benefit, but would bring new consumption, and that the fungus that had destroyed them has to be studied before replanting.

## The place of mathematics {#decisione}

At the end of the assembly Rosalinda asks the class to sum up what the calculation has contributed. The numbers have established three things with certainty: that no proposal makes the network worse, that the direct cable reduces the losses more, and that only the direct cable protects against a repetition of the landslip. They have left open how much a stretch of untouched heath is worth, how much copper it is reasonable to spend, and how much the possibility of reopening the greenhouses weighs. On these points people decide, and different people weigh the criteria differently. The assembly votes for the direct cable, with a route shifted by a few tens of metres to take it away from the outpost’s study areas, on condition that the opinion of the {{villaggio}} is favourable. Corradino notes that the shift lengthens the cable and slightly reduces its conductance, and that the calculation will have to be repeated: mathematics accompanies the decision after the vote too.

## To discuss the choice {#esercizi}

::: esercizio The losses with less current [base]
In the early hours of the morning the current from the panels is 15 amperes. Work out the power lost in the present network and with the direct cable.
>>> soluzione
With the present network $15^2\cdot\frac57\approx161$ watts; with the direct cable $15^2\cdot\frac5{12}\approx94$ watts. The saving, about 67 watts, is much smaller than in the peak hours, because the losses grow with the square of the current.
:::

::: esercizio The direct cable in parallel [base]
Explain why, to calculate the effect of the direct cable, it is enough to add its conductance to that of the existing network, without solving the equations of the nodes again.
>>> soluzione
The cable joins the two ends, which have fixed potentials: its current depends only on their difference, and the potentials of $N$ and $S$ stay the same. Network and cable are in parallel, and the conductances are added.
:::

::: esercizio A longer route [medio]
When the route is shifted, the conductance of the direct cable falls from 1 to 0.8 siemens. Work out the new effective resistance of the intact network and that of the network with the north ring cut.
>>> soluzione
Intact: $7/5+0.8=2.2$ siemens, about 0.45 ohms. With the ring cut: $0.667+0.8\approx1.47$ siemens, about 0.68 ohms. Both values beat the second proposal, 0.53 and 1.5 ohms.
:::
