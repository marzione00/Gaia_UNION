---
id: m02
titolo: The rows of panels
sottotitolo: Field chapter at the outpost of the solar fields, where hundreds of panels connected in rows feed the village and charge the batteries, on connections in series and in parallel, on the voltage divider, on the electromotive force and internal resistance of generators and on Kirchhoff’s laws, which solve any network
tipo: capitolo
livello: applica
minuti: 55
luogo: sito:avamposto
concetti: resistors in series and in parallel; voltage divider; Kirchhoff's laws; electromotive force and internal resistance; power and Joule effect; Ohm's law and resistance
fonti: Book of the galaxy, chapter “Circuits and Ohm’s law”, paragraphs “Resistors in series and in parallel” and “Kirchhoff’s laws”
---
## The fields of Tendu {#campi}

The Tendu outpost stands at the centre of the colony’s solar fields, row upon row of dark panels tilted towards the star, which from the plain look like a motionless lake. Ignacio Valdivia, the engineer who designed them, walks with Pietro Sartori along one of the rows. Each panel, in full light, gives about forty volts across its terminals and can supply about eight amperes. The grid of {{colonia}}, however, works at higher voltages, and the batteries of the outpost call for currents of hundreds of amperes. Ignacio’s problem is to combine many small generators into a large one, and the answer lies in the two elementary ways of connecting the components of a circuit.

## In series {#serie}

Two components are in series when the same current passes through them, one after the other, with no branches between them. By the conservation of charge the current that leaves the first all enters the second. The voltages, on the other hand, add up: a charge that passes through both receives, or gives up, the energy of both.

For two resistors in series the total voltage is $V = R_1I + R_2I$, and the system behaves like a single resistor of resistance

$$R_s = R_1 + R_2 + \dots$$

A row of twenty panels connected in series gives about 800 volts across it, with the current of a single panel. The series connection has a weak point that Ignacio knows well. If one panel of the row is in shadow, for example under a film of dust or during the passage of a moon’s shadow, its current falls, and since the current of a row is the same for all, that of the whole row falls. This is why each panel has bypass diodes, which offer the current an alternative path around the darkened cells.

## In parallel {#parallelo}

Two components are in parallel when they are connected to the same two nodes and so have the same voltage across them. The current that arrives at the node divides among the branches, and the currents add up. For two resistors, $I = V/R_1 + V/R_2$, and the equivalent resistance satisfies

$$\frac{1}{R_p} = \frac{1}{R_1} + \frac{1}{R_2} + \dots$$

With 100 Ω and 300 Ω we obtain 400 Ω in series and 75 Ω in parallel. The resistance of a parallel set is always smaller than the smallest resistance present, because each extra branch offers the current an additional road.

Twelve rows of twenty panels, connected in parallel, give 800 volts with twelve times the current of one row, almost a hundred amperes: about 75 kilowatts in full light. The rows add up without disturbing each other, and if one row fails the others go on working.

## The voltage divider {#partitore}

To watch over the rows, the control system of the outpost measures their voltage continuously. Digital sensors, though, accept a few volts at most. Ignacio then uses a voltage divider: two resistors in series, $R_1$ and $R_2$, connected across the row. The current is the same in both, and the voltage divides in proportion to the resistances:

$$V_2 = V\,\frac{R_2}{R_1 + R_2}.$$

With $R_1 = 1.59$ MΩ and $R_2 = 10$ kΩ, the voltage across $R_2$ is one hundred-and-sixtieth of that of the row, five volts for eight hundred. The resistances are large on purpose: the divider takes half a milliampere from the row, a negligible fraction. The same principle makes potentiometers, volume knobs and many sensors work.

## Internal resistance {#interna}

The batteries of the outpost keep the energy collected by day for the night and for eclipses. A battery turns chemical energy into electrical energy, and the quantity that measures how much energy it supplies to each coulomb that passes through it is called electromotive force, $\mathcal{E}$. The name is old and misleading: it is a voltage, measured in volts.

A real battery also has an internal resistance $r$, due to the electrodes and the electrolyte. When it supplies the current $I$, part of the electromotive force is lost inside the battery itself, and at the terminals there remains

$$V = \mathcal{E} - rI.$$

The Tendu battery bank has an electromotive force of 48 V and an internal resistance of 0.05 Ω. With no load the terminals read 48 V; when the compressor of the regolith plant draws 100 A, they go down to 43 V, and inside the batteries $rI^2 = 500$ W are dissipated, which warm them. Ignacio stresses that in an environment at {{Tc|0}} degrees that heat is welcome, but the internal resistance of many batteries grows in the cold, and with it the voltage drop.

## The load that takes the most {#massima}

Pietro asks which load is best connected to a generator to obtain the greatest power. The calculation is instructive. A generator with electromotive force $\mathcal{E}$ and internal resistance $r$, closed on a load $R$, supplies the current $I = \mathcal{E}/(R + r)$, and the load receives the power

$$P = RI^2 = \frac{\mathcal{E}^2 R}{(R + r)^2}.$$

With a very small load the current is large, but almost all the power is dissipated in the internal resistance; with an enormous load the voltage at the terminals is almost $\mathcal{E}$, but the current is minimal. Between the two extremes the power has a maximum, which is found by differentiating with respect to $R$: the maximum falls at $R = r$, and is $\mathcal{E}^2/4r$. In that condition half the energy is lost in the generator, and the efficiency is fifty per cent.

For a battery that has to last, maximum power transfer is a bad idea, and the loads of the village have resistances much greater than the internal resistance of the batteries. For the panels things are different. A solar panel behaves like a generator with an internal resistance that changes with the light and the temperature, and its greatest power is obtained at a precise voltage, which shifts when a cloud of dust or a moon’s shadow darkens the star. The converters of the outpost keep looking for that point, by adjusting the load that the panels see. In the cold of the planet the cells moreover give a slightly higher voltage than at Earth temperatures, and the point of maximum power shifts accordingly.

::: esercizio Maximum power [medio]
A battery with $\mathcal{E} = 12$ V and $r = 0.5$ Ω feeds a load. Which load receives the greatest power, and what is that power?
>>> soluzione
$R = r = 0.5$ Ω; $I = 12/1.0 = 12$ A and $P = 0.5 \cdot 144 = 72$ W, equal to $\mathcal{E}^2/4r$.
:::

## Kirchhoff’s laws {#kirchhoff}

Many circuits can be reduced with the rules for series and parallel, but a network with several generators in different branches requires a general method. Gustav Kirchhoff formulated it in 1845 with two laws, which are the translation of two conservation principles.

The junction rule says that at each node the sum of the currents entering is equal to the sum of the currents leaving: charge is conserved and does not build up in the wires. The loop rule says that along any closed path the algebraic sum of the potential differences is zero: the potential of a point is one only, and whoever goes round a loop comes back to the starting potential.

::: figura libro-due-maglie
{"w":560,"h":300,"items":[{"t":"line","p":[60,60,110,60],"c":"ax","w":2},{"t":"rect","p":[110,48,70,24],"c":"body","s":"R₁"},{"t":"line","p":[180,60,340,60],"c":"ax","w":2},{"t":"rect","p":[340,48,70,24],"c":"body","s":"R₂"},{"t":"line","p":[410,60,460,60],"c":"ax","w":2},{"t":"line","p":[60,60,60,163],"c":"ax","w":2},{"t":"line","p":[38,163,82,163],"c":"force","w":3},{"t":"line","p":[48,177,72,177],"c":"force","w":3},{"t":"line","p":[60,177,60,240],"c":"ax","w":2},{"t":"text","p":[30,174],"s":"E","sub":"1","c":"force","size":15,"a":"end","i":true},{"t":"text","p":[92,160],"s":"+","c":"force","size":14},{"t":"line","p":[460,60,460,163],"c":"ax","w":2},{"t":"line","p":[438,163,482,163],"c":"force","w":3},{"t":"line","p":[448,177,472,177],"c":"force","w":3},{"t":"line","p":[460,177,460,240],"c":"ax","w":2},{"t":"text","p":[492,174],"s":"E","sub":"2","c":"force","size":15,"a":"start","i":true},{"t":"text","p":[428,160],"s":"+","c":"force","size":14},{"t":"line","p":[260,60,260,115],"c":"ax","w":2},{"t":"rect","p":[248,115,24,70],"c":"body"},{"t":"text","p":[284,156],"s":"R₃","c":"ax","size":14,"a":"start","i":true},{"t":"line","p":[260,185,260,240],"c":"ax","w":2},{"t":"line","p":[60,240,460,240],"c":"ax","w":2},{"t":"circle","p":[260,60,5],"c":"ax"},{"t":"circle","p":[260,240,5],"c":"ax"},{"t":"text","p":[260,40],"s":"A","c":"ax","size":15,"i":true},{"t":"text","p":[260,268],"s":"B","c":"ax","size":15,"i":true},{"t":"arrow","p":[195,80,240,80],"c":"force3","w":2,"s":"I","sub":"1","off":[-22,22]},{"t":"arrow","p":[325,80,280,80],"c":"force3","w":2,"s":"I","sub":"2","off":[22,22]},{"t":"arrow","p":[290,195,290,235],"c":"force3","w":2,"s":"I","sub":"3","off":[18,-10]}]}
---
Circuit with two loops: $\mathcal E_1=12\un{V}$, $\mathcal E_2=6.0\un{V}$, $R_1=4.0\un{\Omega}$, $R_2=2.0\un{\Omega}$, $R_3=6.0\un{\Omega}$. The arrows indicate the directions chosen for the currents; the sign of the solutions tells whether the real direction coincides.
:::

## Two batteries in parallel {#esempio}

Ignacio puts a real case to Pietro. Two battery banks, one freshly charged with $\mathcal{E}_1 = 50$ V and one less charged with $\mathcal{E}_2 = 48$ V, both with an internal resistance of 0.5 Ω, are connected in parallel to a load of 10 Ω. The common negative pole is taken as zero, and $V$ is the potential of the positive pole. The currents leaving the batteries and the one in the load are

$$I_1 = \frac{50 - V}{0.5}, \qquad I_2 = \frac{48 - V}{0.5}, \qquad I_3 = \frac{V}{10}.$$

The junction rule, $I_1 + I_2 = I_3$, gives $196 - 4V = 0.1V$, that is $V \approx 47.8$ V. It follows that $I_1 \approx 4.39$ A, $I_2 \approx 0.39$ A and $I_3 \approx 4.78$ A, and the sum is right. Almost all the current comes from the more highly charged battery. If the load is disconnected, the two batteries stay connected to each other, and the loop rule gives a current of $(50 - 48)/(0.5 + 0.5) = 2$ A flowing from the more charged battery to the less charged one, until their voltages become equal. This is why the outpost never connects in parallel batteries in very different states of charge.

## Summary {#riassunto}

In series the components have the same current and the voltages add up; resistances in series add up. In parallel they have the same voltage and the currents add up; the inverses of the resistances add up. Two resistors in series divide a voltage in proportion to their resistances. A real generator has an electromotive force and an internal resistance, and the voltage at its terminals falls when it supplies current. Kirchhoff’s laws, the junction rule and the loop rule, express the conservation of charge and the conservative character of the electrostatic field, and make it possible to solve any network.

## Check questions {#controllo}

::: esercizio Three resistors [base]
Three resistors of 60, 30 and 20 Ω are connected in parallel at 12 V. What is the equivalent resistance, and what current does the generator supply?
>>> soluzione
$1/R = 1/60 + 1/30 + 1/20 = 6/60$, $R = 10$ Ω, $I = 1.2$ A.
:::

::: esercizio The divider [base]
With which two resistors, one of them of 10 kΩ, do we obtain a divider that reduces 400 V to 4 V?
>>> soluzione
A ratio $R_2/(R_1 + R_2) = 1/100$ is needed: with $R_2 = 10$ kΩ, $R_1 = 990$ kΩ.
:::

::: esercizio Internal resistance [medio]
A battery gives 9.0 V with no load and 8.4 V when it supplies 1.5 A. What are the internal resistance and the resistance of the load?
>>> soluzione
$r = 0.6/1.5 = 0.40$ Ω; $R = 8.4/1.5 = 5.6$ Ω.
:::

::: esercizio The row in shadow [medio]
In a row of twenty panels in series one shaded panel can supply at most 2 A, while the others would give 8. Without bypass diodes, what current does the row carry?
>>> soluzione
The current of a series is the same everywhere, and the row carries at most 2 A: a single shaded panel reduces everyone’s current to a quarter.
:::
