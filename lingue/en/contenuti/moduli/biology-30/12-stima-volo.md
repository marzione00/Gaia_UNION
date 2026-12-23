---
id: m12
titolo: The power needed to fly
sottotitolo: From the weight and the density of the air to the consumption of the rotors
tipo: stima
livello: applica
minuti: 55
luogo: minore:grotta
concetti: rotorcraft flight; density of the atmosphere
fonti: register of the pools of {{colonia}}, notebook of the aircraft; Book of the galaxy, chapter “Titan, chemistry without water”, section Dragonfly
c-gr: g/9.81
c-albp: 100*albedo
---

The cave under the western outpost houses the workshop of the drones of the programme, and the session on the power of sustentation is held there.

## The scheme {#schema}

| Step | Operation |
|---|---|
| 1 | write the lift needed, equal to the weight |
| 2 | express the velocity of the air pushed by the rotors |
| 3 | obtain the power as the product of force and velocity |
| 4 | compare two environments with the same aircraft |

The fourth step is the comparison that matters, and the first three supply the relation to be compared.

A rotor sustains an aircraft by accelerating air downwards. If the area swept is worth $A$ and the density of the air is worth $\rho$, the mass of air accelerated per unit of time is worth $\rho A v$, where $v$ is the velocity imparted. The lift, equal to the variation of quantity of motion per unit of time, is then worth $T=\rho A v^2$, and has to equal the weight $mg$. From here

$$v=\sqrt{\frac{mg}{\rho A}}$$

and the minimum power, the product of the thrust by the induced velocity, is worth

$$P=\frac{1}{2}T v=\frac{(mg)^{3/2}}{2\sqrt{\rho A}}.$$

The relation shows that the power grows with the three halves power of the weight and diminishes with the root of the density of the air.

## The comparison among the three environments {#confronto}

| Quantity | Earth | Titan | {{pianeta}} |
|---|---|---|---|
| relative gravity | 1 | 0.138 | 1.265 |
| relative density of the air | 1 | 4.26 | 0.60 |
| weight raised to three halves | 1 | 0.0513 | 1.423 |
| root of the density | 1 | 2.064 | 0.773 |
| relative power | 1 | 0.025 | 1.84 |

The last row sums up the calculation: on Titan forty times less power is needed than on the Earth, on {{pianeta}} almost twice as much.

| Ratio | Value |
|---|---|
| Earth with respect to Titan | 40.2 |
| {{pianeta}} with respect to Titan | 74.2 |
| {{pianeta}} with respect to the Earth | 1.84 |

The second row is the number that the programme cites in the reports, because it measures how much more costly the local flight is than the one Dragonfly will face.

The result explains the configuration of the mission. A drone as large as a car, with a mass of some hundreds of kilograms, requires on Titan a power of sustentation comparable with that of a small terrestrial aircraft of a few kilograms, and a radioisotope generator of a few hundred watts suffices to recharge the batteries between one flight and the next. The same vehicle on the Earth would require forty times that power in flight, and on {{pianeta}} seventy-four times.

## The verification with the local drones {#verifica}

| Quantity | Light drone | Cargo drone |
|---|---|---|
| mass | 4.2 kilograms | 31 |
| diameter of the rotors | 0.42 metres | 1.10 |
| number of rotors | 4 | 6 |
| overall area swept | 0.554 square metres | 5.70 |
| minimum power calculated | 296 watts | 1,850 |
| power measured in hovering flight | 493 | 3,136 |

The last two rows differ by about two thirds, because the relation supplies the ideal limit and neglects the losses of the rotors, the drag of the blades and the efficiency of the motors.

The ratio between measured power and ideal power takes the name of figure of merit and is a quantity of design. For the two drones of the colony it is worth 0.60 and 0.59 respectively, ordinary values for rotors of small size. The theoretical relation therefore serves for the comparisons among environments, where the figure of merit cancels out, and requires a correction when a battery is to be sized.

| Use of the relation | Valid |
|---|---|
| comparing two planets with the same aircraft | yes, the figure of merit cancels out |
| sizing the battery of a drone | no, the measured power is needed |
| comparing two different aircraft on the same planet | only if they have similar rotors |

The second row is the caution that the notebook of the aircraft reports at the head of every calculation.

## The limit of the autonomy {#autonomia}

The power of sustentation fixes the consumption, and the autonomy depends also on the energy available on board. For the local cargo drone, with a battery of four kilowatt-hours and a power in hovering flight of 3,136 watts, the theoretical autonomy turns out to be of seventy-seven minutes, reduced to about fifty-five by the reserves and by the transients. On Titan the same vehicle would consume forty-two watts, and the same battery would suffice for ninety-four hours of hovering flight, so the constraint would pass from the energy to the time of mission.

| Quantity | {{pianeta}} | Titan |
|---|---|---|
| power in hovering flight | 3,136 watts | 42 |
| energy of the battery | 4.0 kilowatt-hours | 4.0 |
| theoretical autonomy | 77 minutes | 94 hours |

The third row shows the inversion of the constraint, and Dragonfly exploits precisely this condition to carry out flights of some kilometres each.

## What the relation neglects {#trascura}

The ideal power of sustentation derives from the theory of the quantity of motion, which treats the rotor as a disc that accelerates the air uniformly and neglects all the rest. The real losses belong to four categories. The first is the drag of the blades, which have to move in the air and dissipate energy independently of the lift produced. The second is the non-uniformity of the wake, because the induced velocity varies along the radius instead of being constant. The third is the loss at the tips, where the air flows from the side under pressure to the one under depression. The fourth is the efficiency of the motors and of the electronics, which converts electrical energy into mechanical energy with losses of some tens per cent.

The four categories are summed up in the figure of merit, which for rotors of small size is worth around 0.6 and for large and well designed ones can exceed 0.75. The dependence on the size arises from the number of Reynolds: small blades work in a regime in which the viscous drag weighs more with respect to the lift, so they lose a greater fraction of the power. Dragonfly, with eight rotors of considerable diameter in an air four times denser than the terrestrial one, works in a favourable regime in this respect.

There is moreover an effect that the relation ignores entirely: the proximity to the ground. A rotor that operates at less than one diameter from the surface receives a greater thrust for the same power, because the wake meets the ground and widens, increasing the mass of air involved. The ground effect reduces the consumption by ten or twenty per cent in the phases of take-off and of landing, and disappears in high flight.

The notebook of the aircraft reports these corrections in a table, with the warning that they apply to the sizing and cancel out in the comparisons among environments, provided that the aircraft is the same and the regime of Reynolds comparable. The last condition is to be verified: the same drone in an air four times denser works at a number of Reynolds four times greater, and therefore with a better figure of merit, and the comparison between {{pianeta}} and Titan for that reason slightly underestimates the advantage of the latter.

## Questions {#esercizi}

::: esercizio The dependence on the weight [base]
Why does the power grow with the three halves power of the weight?
>>> soluzione
Because the thrust equals the weight and the induced velocity grows with the root of the weight: the product of the two gives a dependence on the weight raised to three halves.
:::

::: esercizio The factor of forty [medio]
Why on Titan is the power of flight forty times smaller than on the Earth?
>>> soluzione
Because the weight is 0.138 times the terrestrial one, which raised to three halves gives 0.0513, and the density of the air is 4.26 times greater, whose root is worth 2.064: the ratio between the two factors gives 0.025, that is, a fortieth.
:::

::: esercizio When the relation is to be corrected [avanzato]
Why does the relation serve for the comparisons and not for sizing a battery?
>>> soluzione
Because it supplies the ideal power, neglecting the losses of the rotors, the drag of the blades and the efficiency of the motors, which together give a figure of merit around 0.6 for rotors of small size. In a comparison between two environments with the same aircraft that factor appears in the numerator and in the denominator and cancels out, so the ratio stays correct. In the sizing of a battery the factor remains, and neglecting it would lead to underestimating the consumption by about two thirds, with an autonomy foreseen of one hundred and thirty minutes against the seventy-seven theoretical ones and the fifty-five actual ones.
:::

## Sources {#fonti}

Register of the pools of {{colonia}}, notebook of the aircraft, second season. Book of the galaxy, chapter “Titan, chemistry without water”, section Dragonfly.
