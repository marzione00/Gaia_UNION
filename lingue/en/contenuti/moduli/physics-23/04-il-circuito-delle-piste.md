---
id: m04
titolo: The circuit of the runways
sottotitolo: Analogy told beside a marker stone where the rover runways cross, in which a ring of roads between the plateau and the plain helps us understand current, electromotive force, resistance, connections in series and in parallel and the junction rule
tipo: analogia
livello: base
minuti: 25
luogo: minore:cippo
concetti: electric current and current density; Ohm's law and resistance; resistors in series and in parallel; Kirchhoff's laws; electromotive force and internal resistance; power and Joule effect
fonti: Book of the galaxy, chapter “Circuits and Ohm’s law”, paragraphs “Resistors in series and in parallel” and “Kirchhoff’s laws”
---
## The marker stone at the crossing {#cippo}

The Rinqua marker stone is a small pillar planted by the first expedition at the point where three rover runways meet, at the foot of the escarpment that separates the plateau from the plain. Pietro Sartori stops there with Ingvild Haugen during a round of suit checks, and watching the rovers arrive and leave he has an idea for explaining circuits to the children of the village. He imagines a ring of runways: from the plain a goods lift carries the rovers to the top of the plateau, and from up there the rovers come back down towards the plain along different roads, with their motors off, braking, to return to the lift and go up again.

## Current is traffic {#traffico}

In this circuit of runways the current corresponds to the traffic: the number of rovers that pass the marker stone in one minute. Each rover represents a certain quantity of charge, always the same. A road used by twenty rovers a minute carries twice the current of one used by ten.

Traffic is conserved. No rover is born or disappears along the roads, and at each crossing as many rovers arrive as leave. It is Kirchhoff’s junction rule: at every node of a circuit the current entering is equal to the current leaving. If twelve rovers a minute arrive at the stone from one runway, and two runways take away eight and four respectively, the sum is right.

## The lift is the generator {#generatore}

The goods lift raises each rover from the plain to the plateau, and supplies it with a potential energy proportional to the height. It is the generator of the circuit, and the height corresponds to its electromotive force: the energy that the generator supplies to each unit of charge. The height between plateau and plain is the analogue of voltage: every rover that comes down from up there to down here releases the same energy, whatever road it chooses.

A real goods lift also has its own friction, the rails and cables that dissipate a little of the energy of the motor, and the more rovers it raises per minute, the more energy it loses. This is the internal resistance of the generator: when the traffic grows, the energy that really reaches the rovers at the top falls.

## The roads are the resistances {#strade}

Coming down with their motors off, the rovers keep a moderate, constant speed: the roads are steep, and the brakes prevent them from speeding up. The energy of the height ends up in the brakes, which get hot. It is the Joule effect: in a resistor the charges move with a constant average speed, and the energy they receive from the field becomes heat.

A narrow, rough road lets few rovers through per minute, a wide, smooth road many: the first has a large resistance, the second a small one. For the same height, the traffic is inversely proportional to the difficulty of the road, as the current in a resistor is inversely proportional to its resistance for the same voltage. It is Ohm’s law.

## Series and parallel {#serie}

If a road is made of two difficult stretches one after the other, every rover passes through both: the traffic is the same on the two stretches, and the total height is divided between them, in proportion to their difficulty. They are resistances in series, and their difficulties add up. Adding a difficult stretch in series reduces the traffic of the whole road.

If instead two separate roads come down from the plateau and join again on the plain, each rover chooses one of them. The two roads have the same height, and the total traffic is the sum of the traffic on the two. They are resistances in parallel, and opening one more road always increases the overall traffic, even if the new road is difficult. This is why the resistance of a parallel set is smaller than that of each branch.

## The loop {#maglia}

Whoever goes round the whole ring, up with the lift and down by any road, returns to the starting height. The sum of the heights covered going up and coming down is zero. It is the loop rule: along a closed path the sum of the voltages is zero, and the electromotive force of the generator is equal to the sum of the voltage drops across the resistors.

## The power of the runways {#potenza}

The analogy gives power too. Every rover that comes down from the plateau gives up to its brakes an energy proportional to the height. If ten rovers come down in a minute, the power dissipated in the brakes is ten times that of one rover alone: the power is the product of the traffic and the height. In the electric circuit the same rule is written $P = VI$: the energy given up by each coulomb, the voltage, multiplied by the number of coulombs per second, the current. For the same height, a wide road with a lot of traffic dissipates more energy than a narrow path, just as a small resistor connected to a fixed voltage heats up more than a large one. To keep the ring moving, the lift must supply every minute all the energy that the brakes disperse: the power of the generator is equal to the sum of the powers of the resistors.

## Where the analogy stops {#limiti}

The analogy works well for the junction rule and the loop rule, but it has weak points worth knowing. The rovers leave one at a time and start moving when the lift raises them; in a circuit, by contrast, the wire is already full of electrons, and when the circuit is closed they all begin to move at almost the same instant, pushed by a field that is set up along the whole wire at the speed of light.

Roads can become jammed, and rovers can pile up in front of a bottleneck. In circuits in a steady state the distribution of charge stays constant in time: in front of a resistor there forms only a very small surface charge on the wires, which is enough to guide the field and to keep the current equal everywhere. Electrons, finally, repel each other at a distance, and their motion is governed by the electric field at every point of the wire, while rovers move independently of each other, guided by whoever is at the wheel.

## Summary {#riassunto}

In the circuit of the runways the current is the traffic of the rovers, the generator is the lift that raises them, the voltage is the height and the resistances are the difficult roads, where the energy of the height is lost in the brakes as heat. Traffic is conserved at the crossings, and the full round of the ring brings us back to the starting height: these are Kirchhoff’s two laws. Stretches in series divide the height and add up the difficulties; roads in parallel add up the traffic. The analogy stops at the field that sets all the electrons moving together and at the absence of jams in steady circuits.

## Check questions {#controllo}

::: esercizio The crossing [base]
At a node 3.0 A arrive from one wire and 1.5 A from another; a third wire takes away 2.0 A. What current does the fourth wire carry, and which way?
>>> soluzione
4.5 A enter and 2.0 A leave: the fourth wire takes away 2.5 A.
:::

::: esercizio One more road [base]
Two roads in parallel carry 6 and 4 rovers a minute. If a third is opened, with the same height, carrying 2, what is the total traffic?
>>> soluzione
The traffic of branches in parallel adds up: 12 rovers a minute. In a circuit, adding a branch in parallel increases the total current.
:::

::: esercizio The two stretches [medio]
A road is made of two stretches in series, the second twice as difficult as the first, with a total height of 90 m. How is the height divided, and what is the electrical analogue?
>>> soluzione
In proportion to the difficulties: 30 m on the first stretch and 60 m on the second. It is the voltage divider: two resistors in series, one twice the other, divide 90 V into 30 V and 60 V.
:::
