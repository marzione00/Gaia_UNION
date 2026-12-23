---
id: m16
titolo: The voltage of the houses
sottotitolo: Society, in the control room of the geothermal power station on the lava lake, where the colony’s council must decide what voltage to bring into the new housing blocks, between the safety of low voltages, the losses in cables, the weight of copper, compatibility with appliances from Earth and everyone’s right to understand the risks they run
tipo: societa
livello: applica
minuti: 35
luogo: raro:lava
concetti: potential and potential difference; electric potential energy; dielectric strength and discharge in gases; conductors in equilibrium and the power of points
fonti: Book of the galaxy, chapter “Electric potential and energy”, paragraph “Work of the field and potential energy”; for the voltage bands, the definitions of the International Electrotechnical Commission for safety extra-low voltage; the council meeting is invented
c-hb: 20000/48
---
## The meeting on the lake {#riunione}

The power station that feeds {{colonia}} stands on the edge of the Besil lava lake, where the heat of the molten rock warms a fluid that turns the turbines. In the control room, a sealed block overlooking the lake, the colony’s council meets once a year for decisions about energy. This year the agenda has only one: the twelve housing blocks to be built in the coming years will have a new electrical installation, and the voltage to bring into the houses must be chosen.

The question looks technical, but it touches the safety of those who live in the blocks, the cost of the copper that the colony must mine and refine, the possibility of using the appliances brought from Earth and the trust of the settlers in those who design the installations. This is why the council has invited Nkechi Eze, Leena Virtanen, Rodrigo Albornoz and a representative of the residents of the oldest blocks to speak.

## What a voltage carries {#fisica}

Nkechi opens with the physics. A voltage is a potential difference, that is an energy per unit charge: every coulomb that passes through an appliance connected to 230 volts gives up 230 joules to it. The power absorbed is the product of the voltage and the current, the number of coulombs per second:

$$P = VI.$$

For the same power, a low voltage requires a high current. A housing block consumes about twenty kilowatts at peak hours. At 230 volts about 87 amperes are needed; at 48 volts about {{hb|0}}. Cables have a small resistance, and losses through heating grow with the square of the current, as will be seen when studying [circuits](unit:physics-23). With a cable of one hundredth of an ohm, at 230 volts about 76 watts are lost, less than 0.4% of the power; at 48 volts about 1700 watts, almost 9%. To lose at 48 volts as much as at 230 one would have to use a cable with a cross-section about twenty-three times as large, and so twenty-three times as much copper.

## The doctor’s position {#medica}

Leena speaks of the risks to people. The human body reacts to the current that passes through it, and the current depends on the voltage and on the resistance of the skin, which falls a great deal if the skin is wet or sweaty. In the colony’s blocks, with the warm indoor air and the heavy work shifts, the skin is often damp. International standards call safety extra-low voltage one that does not exceed 50 volts alternating or 120 volts direct, fed by a source separate from the mains: accidental contact with a conductor at that voltage is considered low risk.

Her proposal is to bring only 48 volts direct into the rooms, for the lights, the terminals, the fans and most household appliances. In many data centres and telecommunication networks on Earth that voltage is already a standard. The children born in the colony, she stresses, would grow up in houses where sticking a finger in a socket kills nobody.

## The engineer’s position {#ingegnera}

Nkechi agrees with the principle and is worried about the numbers. A colony that must extract every kilogram of copper from a distant mine cannot afford to multiply the cross-section of all its cables by twenty. Her proposal is a two-level system: a backbone at 400 volts direct linking the blocks, with low currents and negligible losses, and converters in each block that bring the voltage down to 48 volts for the rooms. Converters cost money and break down, she admits, and every block needs more than one so as not to be left in the dark.

## The technician’s position {#tecnico}

Rodrigo brings a different argument. A direct current is harder to interrupt than an alternating one. When a switch opens under load, an arc strikes between the separating contacts, because the field between contacts that have only just parted is extremely strong and the gas is ionised. With alternating current the current passes through zero a hundred times a second, and the arc goes out by itself at the first passage; with direct current the arc can sustain itself, and switches must be designed to lengthen it and cool it until it goes out. At 48 volts the problem is modest, at 400 serious. The backbone would have to be protected with special switches and connectors that cannot be unplugged while live.

He adds a note on the planet. The stretches of backbone that run outside, between one block and another, pass through the dense air, which insulates well and allows compact distances; but the same air, during storms, carries dust onto the insulators, and the outdoor cables must be screened and connected to earth against the surges caused by lightning.

## The residents’ position {#abitanti}

The representative of the old blocks asks what will happen to the appliances that arrived from Earth, almost all designed for 230 volts alternating: the washing machines, the ovens, the machines in the workshops. Replacing them all would cost years of production. He also asks for the decision to be explained in a way that everyone can understand, because those who live in a block must know which sockets are safe and which call for care.

## The decision {#decisione}

After three hours of discussion the council votes for a compromise. The backbone between the blocks will be at 400 volts direct, with suitable switches and locked connectors. In the living rooms and bedrooms there will be only 48-volt sockets. Kitchens and workshops will also have a line at 230 volts alternating, protected by residual-current devices that cut off the current when part of it leaks to earth, for example through a person; the 230-volt sockets will have a different shape from the 48-volt ones, so that nobody can confuse them. Every new resident will receive an explanation of the installation, and the choice will be reviewed after five years with the data on faults and accidents.

## What remains {#bilancio}

The choice of a voltage brings different aims into conflict. Low voltages protect people, but for the same power they require high currents, thick cables and a lot of copper, because losses grow with the square of the current. High voltages reduce losses, but they make contact more dangerous and, with direct current, make it harder to interrupt the current. Compatibility with existing appliances and the understanding of those who live with the installations count as much as physics.

## Check questions {#controllo}

::: esercizio The backbone [base]
What current does the backbone carry at 400 V to feed three blocks of 20 kW each?
>>> soluzione
$I = P/V = 60{,}000/400 = 150$ A.
:::

::: esercizio Copper [medio]
Why, for the same percentage loss, must the cross-section of the cable grow with the inverse of the square of the voltage?
>>> soluzione
For a given power the current is $P/V$, and the loss $I^2R$ is $P^2R/V^2$. To keep the loss constant the resistance must grow as $V^2$; the resistance is inversely proportional to the cross-section, so the cross-section must vary as $1/V^2$.
:::

::: esercizio The energy of a coulomb [base]
How much energy does a coulomb give up in passing through an appliance at 48 V, and how many coulombs per second are needed for a 12 W lamp?
>>> soluzione
48 J per coulomb; the current is $12/48 = 0.25$ A, that is 0.25 coulombs per second.
:::
