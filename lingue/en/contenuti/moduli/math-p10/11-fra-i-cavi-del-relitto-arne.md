---
id: m11
titolo: Among the cables of the Arne wreck
sottotitolo: A dialogue in front of the cable diagram of a crashed tug, on the coincidence between the potentials of a network and the probabilities of a random walk; the same equations for different quantities, what changes when the conductances are doubled, steps counted in place of seconds and a stretch of cable left isolated after the hull broke
tipo: dialogo
livello: approfondisci
minuti: 35
luogo: sito:relitto
concetti: random walk and probability of arrival; mean stopping time; potentials fixed at the boundary and effective resistance; harmonic functions and the maximum principle
fonti: Matematica di base, course book, advanced topic P10 “Reti, conservazione e strategie”, paragraphs “Potenziali fissati al bordo” and “La passeggiata che sceglie un vicino”; the cable diagram of the wreck is invented
---
## The scene {#scena}

The Arne wreck is a mining tug of the same class as the tug Riemann. Nine years ago, during the descent towards the colony {{colonia}}, a fault in the braking engines made it crash; the planet’s dense air slowed the fall, and the hull reached the ground broken in two, still recognisable. To take it away from the planet the escape velocity of 8.8 kilometres per second would have to be exceeded, and nobody has ever tried. From time to time Valdemaro Ugolini recovers electrical components from it. Today he has with him the diagram of a part of the wiring, which he has reduced to a simple network: a battery terminal $A$, the ground $B$ and two junctions $X$ and $Y$. The cables have conductances of 3 siemens between $A$ and $X$ and of 1 siemens between $X$ and $Y$, between $X$ and $B$, between $Y$ and $A$ and between $Y$ and $B$. With him are Corradino Scarpellini and Rosalinda Sanfelice.

## The dialogue {#dialogo}

**Corradino.** I did the sum with $A$ at one volt and $B$ at zero. It comes to $V_X=5/7$ of a volt and $V_Y=4/7$. Then, as an exercise, I worked out the probability that a random walk starting from $X$ arrives at $A$ before $B$, choosing every neighbour with probability proportional to the conductance of the cable. It comes to $5/7$ again. So do electrons take a random walk?

**Valdemaro.** First let us look at why the numbers coincide. At the node $X$ the node law says $5V_X=3\cdot1+V_Y+0$, because the total weight of the cables of $X$ is 5. The walk from $X$ goes to $A$ with probability $3/5$, to $Y$ with $1/5$, to $B$ with $1/5$, and conditioning on the first step you wrote $h_X=\frac35+\frac15h_Y$. If you multiply by 5 it is the same equation.

**Corradino.** And at $Y$ it is the same too: $3V_Y=1+V_X$ on one side, $h_Y=\frac13+\frac13h_X$ on the other.

**Rosalinda.** The two unknowns satisfy the same equations with the same values at the boundary, one at $A$ and zero at $B$. We proved that that system has a single solution. Two quantities that solve it must coincide. That is all the calculation says.

**Corradino.** So the answer to my question is no?

**Valdemaro.** The answer is that the equations do not establish it. Electrons in a metal move in a disordered way at great speed, and the current is a small mean drift superimposed on that disorder. A counter that jumps from one node to another is a much poorer image. The two descriptions share one property, the mean of the neighbours, and this is enough to make them coincide in the numbers. From there to saying that they describe the same phenomenon is a long way.

**Rosalinda.** There is a concrete way of seeing the difference. Corradino, double all the conductances of the wiring.

**Corradino.** The probabilities of passage stay the same, because every conductance is divided by the total weight of the node, which doubles too. So the probabilities of arrival are still $5/7$ and $4/7$. The potentials stay the same too, for the same reason. But the currents double. Before, $3\cdot\frac27+1\cdot\frac37=\frac97$ of an ampere left the terminal $A$, now $\frac{18}7$ of it leave.

**Valdemaro.** And the effective resistance falls from $7/9$ of an ohm to $7/18$. The walk sees only the ratios between the conductances; the circuit sees their scale too. Two descriptions of the same object would react in the same way to the same change.

**Corradino.** There is another difference in the units. The potential is measured in volts, the probability is a pure number. When I write that they are equal, I mean that the potential divided by one volt is equal to the probability.

**Rosalinda.** Exactly. And the same goes for time. Did you work out the mean number of steps as well?

**Corradino.** Yes. With $t_X=1+\frac15t_Y$ and $t_Y=1+\frac13t_X$ it comes to $t_X=9/7$ and $t_Y=10/7$. But I do not know how to turn it into seconds.

**Rosalinda.** You cannot, until the model says how long a step lasts. The mean number of steps is a quantity that belongs to the walk, and the circuit in a steady state has nothing that corresponds to it. The equations of the potentials do not contain time.

**Valdemaro.** Now look at this. The hull broke in two, and a stretch of the wiring stayed in the rear half, with two junctions joined to each other and no cable towards the battery or the ground. What potential do they have?

**Corradino.** Any. If the two junctions have the same potential, the equations of their nodes are satisfied, because the difference along the cable is zero. And nothing fixes that value.

**Rosalinda.** It is the case excluded by the theorem: a part of the network that does not touch the boundary. The equations admit infinitely many solutions. And the walk?

**Corradino.** A counter that starts from there never arrives at $A$ or at $B$. The probability of arriving at $A$ before $B$... it does not even make sense, because it does not arrive anywhere. That of arriving at $A$ at some moment is zero, and the mean stopping time is infinite.

**Valdemaro.** Here is a point at which the two descriptions part in the numbers too. The harmonic equations, by themselves, leave a constant free; the walk gives a zero probability of arrival. To choose the right answer we have to know what is being modelled. In the circuit, that isolated stretch has the potential left to it by the charges accumulated when the hull broke, and I would measure it with a voltmeter before touching it.

**Corradino.** Then the coincidence holds only when every part of the network is connected to the boundary.

**Rosalinda.** It is precisely the hypothesis that we used in the proof, and here we see what happens when it is missing.

## What remains {#resta}

The dialogue separates three levels. The first is mathematical: two quantities that solve the same linear system with the same data at the boundary coincide, provided that the system has a single solution, and this happens when every part of the network is connected to the boundary. The second concerns the quantities: a potential has units of measurement and depends on the scale of the conductances, a probability is a pure number and depends only on their ratios; the mean number of steps counts events and becomes a time only with a hypothesis about the duration of the steps. The third concerns the phenomena: the coincidence of the equations allows methods and intuitions to be carried over from one field to another, and leaves open the question of what really happens inside a copper wire.

## To take up the dialogue again {#esercizi}

::: esercizio The currents of the wiring [base]
With $V_X=5/7$ V and $V_Y=4/7$ V, work out the currents in the five cables and check the node law at $X$ and at $Y$.
>>> soluzione
We have $I_{AX}=3\cdot\frac27=\frac67$ A, $I_{AY}=\frac37$ A, $I_{XY}=\frac17$ A, $I_{XB}=\frac57$ A, $I_{YB}=\frac47$ A. At $X$ there enter $\frac67$ and there leave $\frac17+\frac57=\frac67$; at $Y$ there enter $\frac37+\frac17=\frac47$ and there leave $\frac47$.
:::

::: esercizio The mean stopping time [medio]
Check that $t_X=9/7$ and $t_Y=10/7$ solve the equations of the dialogue, and explain why $t_Y$ is greater than $t_X$.
>>> soluzione
We have $1+\frac15\cdot\frac{10}7=1+\frac27=\frac97$ and $1+\frac13\cdot\frac97=1+\frac37=\frac{10}7$. From $X$ the counter stops at the first step with probability $4/5$, from $Y$ only with probability $2/3$: from $Y$ it is more probable to have to take other steps.
:::

::: esercizio A changed conductance [avanzato]
Take the conductance of the cable between $Y$ and $B$ to 2 siemens, leaving the others unchanged. Work out the new probabilities of arrival and the new effective resistance, and explain why the probabilities have changed at $X$ too.
>>> soluzione
Now $d_Y=4$. The equations are $5h_X=3+h_Y$ and $4h_Y=1+h_X$. From the second $h_Y=(1+h_X)/4$; substituting, $20h_X=12+1+h_X$, so $h_X=13/19$ and $h_Y=8/19$. The current from $A$ is $3\cdot\frac6{19}+1\cdot\frac{11}{19}=\frac{29}{19}$ A, and the effective resistance is $19/29$ of an ohm, less than $7/9$. The probability at $X$ changes because $X$ communicates with $Y$: a harmonic vertex depends on the whole network through its neighbours.
:::
