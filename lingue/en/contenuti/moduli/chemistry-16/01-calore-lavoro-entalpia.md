---
id: m01
titolo: Heat, work and the account that holds them together
sottotitolo: System and surroundings, the sign conventions, heat capacity, the work a gas does as it expands against the dense air of {{pianeta}}, the first law of thermodynamics and the quantity that chemists use in its place when they work at constant pressure
tipo: capitolo
livello: base
minuti: 60
luogo: colonia
concetti: system and surroundings; heat and work; heat capacity and specific heat; expansion work; first law of thermodynamics; enthalpy and enthalpy change; exothermic and endothermic reactions
fonti: R. H. Petrucci et al., General Chemistry, 11th edition, Pearson, 2017, chapter 7; P. Atkins, J. de Paula, Physical Chemistry, 11th edition, Oxford University Press, 2018, chapters 2A and 2B; M. W. Chase, NIST-JANAF Thermochemical Tables, 4th edition, 1998, entries “CH4” and “H2O”; Book of the galaxy, chapter “Thermochemistry and calorimetry”, sections “System, surroundings and energy”, “Heat and heat capacity” and “Enthalpy”
c-rt: 8.314*T/1000
c-du: -890.5+2*8.314*T/1000
---
## The boiler {#caldaia}

The thermal heart of {{colonia}} is a boiler that burns methane, produced by the carbon dioxide plant, and sends hot water along the tunnels. Imani Okoro, who runs it, keeps a register in which every line has the same form: how much fuel has gone in, by how much the water has warmed, how much energy has left the radiators. “The job,” she tells Tiago Ferreira’s students, “is making these three columns agree. To make them agree you first have to decide what you’re talking about.”

## System and surroundings {#sistema}

The first decision is the boundary. The **system** is the portion of the world one chooses to study: the contents of a conical flask, the water in a radiator, the combustion chamber. The **surroundings** are everything else, that is, everything with which the system can exchange energy or matter. The boundary between the two is chosen by whoever is calculating, and choosing it well is half the work, as for mass balances.

A system is called **open** if it can exchange both energy and matter with the surroundings, **closed** if it exchanges only energy, **isolated** if it exchanges nothing. The boiler, which receives fuel and sends out flue gases, is open; a stoppered flask is closed; a well-made vacuum flask comes close to an isolated system, without ever being quite that.

## The sign conventions {#segni}

Energy crosses the boundary in two ways: as **heat**, when the passage is due to a difference in temperature, and as **work**, when it is due to a force that moves something. The two names indicate ways of transferring, never something the system contains: a flask contains no heat, it contains energy.

The sign always refers to the system. Heat $q$ is positive when it enters the system, negative when it leaves; work $w$ is positive when it is done on the system, negative when the system does it on the surroundings. Imani insists on this point because it is the origin of half the mistakes in her register: the water in the radiator, which cools as it gives up heat to the tunnels, has a negative heat, while the air of the tunnels, which warms up, has a positive one, and the two numbers have the same absolute value.

::: figura libro-sistema
{"w":640,"h":275,"items":[{"t":"rect","p":[40,30,560,230],"c":"muted","r":10},{"t":"text","p":[60,54],"s":"room","c":"muted","size":13,"a":"start"},{"t":"rect","p":[230,95,180,100],"c":"body","r":8,"s":"system"},{"t":"arrow","p":[110,120,226,120],"c":"force3","w":2.4,"head":9},{"t":"text","p":[150,110],"s":"q > 0","c":"force3","size":13},{"t":"arrow","p":[414,120,530,120],"c":"force4","w":2.4,"head":9},{"t":"text","p":[478,110],"s":"q < 0","c":"force4","size":13},{"t":"arrow","p":[110,172,226,172],"c":"force2","w":2.4,"head":9},{"t":"text","p":[150,192],"s":"w > 0","c":"force2","size":13},{"t":"arrow","p":[414,172,530,172],"c":"force","w":2.4,"head":9},{"t":"text","p":[478,192],"s":"w < 0","c":"force","size":13},{"t":"text","p":[320,230],"s":"ΔU = q + w","c":"ax","size":15},{"t":"text","p":[120,248],"s":"energy entering the system","c":"muted","size":11},{"t":"text","p":[490,248],"s":"energy leaving the system","c":"muted","size":11}]}
---
The sign conventions for heat and work. The heat received by the system and the work done on it increase its internal energy and are positive; the heat given out and the work done by the system on the surroundings are negative.
:::

## Heat capacity {#capacita}

To measure the heat exchanged one uses the effect it produces: the change in temperature. The **heat capacity** $C$ of a body is the heat needed to raise its temperature by one kelvin, and is measured in joules per kelvin. Referred to one gram of substance it is called **specific heat** $c$, in joules per gram per kelvin; referred to one mole, molar heat capacity.

$$q = m\,c\,\Delta T$$

Water has an unusually high specific heat, 4.186 joules per gram per kelvin: warming a kilogram of water by twenty degrees takes about 84 kilojoules. It is the reason why water is the fluid of all heating systems, here as on Earth: it carries a lot of energy with little mass in motion. Metals stand at the opposite extreme, with specific heats ten times smaller, and this is why an iron pan heats up quickly while the water it contains takes minutes.

| Substance | Specific heat (J g⁻¹ K⁻¹) |
|---|---|
| liquid water | 4.186 |
| ice | 2.09 |
| carbon dioxide, gas | 0.84 |
| aluminium | 0.90 |
| iron | 0.45 |
| granite | 0.79 |

The students notice the row for carbon dioxide, because it is part of the planet’s air. Imani does the sum for the entrance tunnel: warming by one degree the thousand cubic metres of air it contains, at {{pBar|1}} bars, takes about four and a half megajoules, almost four times more than on a planet with the Earth’s air, because that air weighs four times as much. Heat capacity explains why airlocks are small.

## The work of expansion {#lavoro}

The second way of exchanging energy concerns gases. When a gas expands it pushes back the air around it, and does work on the surroundings. If the external pressure is constant, the work is

$$w = -p_{\text{ext}}\,\Delta V ,$$

with the minus sign that makes $w$ negative when the volume grows, that is, when the system works on the surroundings. For a reaction that takes place in an open container, the change in volume is due almost entirely to the gases, and with the ideal gas equation one writes

$$w = -\Delta n_{\text{gas}}\,R\,T ,$$

where $\Delta n_{\text{gas}}$ is the change in the number of moles of gas in the reaction.

On {{pianeta}} the term matters more than elsewhere, because the air presses with {{pBar|1}} bars: a gas that forms has to push away an atmosphere three and a half times heavier than the Earth’s, and a gas that disappears lets that atmosphere do work on the system. At the planet’s average temperature, $RT$ is {{rt|2}} kilojoules per mole: this is the measure of the work for every mole of gas that appears or disappears.

## The first law {#primo}

The total energy of the system, called internal energy $U$, changes through the effect of the two exchanges, and of nothing else:

$$\Delta U = q + w .$$

It is the **first law of thermodynamics**, that is, the conservation of energy written for a system that exchanges heat and work. It says two things. The first is that energy is conserved, and therefore if a system gives some up, the surroundings acquire as much. The second, more subtle, is that heat and work are interchangeable in the balance: the same increase in internal energy can be obtained by heating or by compressing, and the system, afterwards, keeps a memory only of the total received.

Internal energy is a **state function**: it depends only on the present state of the system, whatever road it has travelled to get there. Heat and work, on the other hand, depend on the road, because they are the two ways of crossing; their sum, which is the change in a state function, stays the same on every road. This property is the root of Hess’s law, which the third module will use to calculate the enthalpies of reactions never measured.

## Enthalpy {#entalpia}

Chemists almost always work in open containers, that is, at constant pressure, and under those conditions part of the energy exchanged goes away as work of expansion instead of appearing as heat. To have a quantity whose change coincides with the heat exchanged at constant pressure one defines the **enthalpy**:

$$H = U + pV .$$

At constant pressure its change is $\Delta H = \Delta U + p\,\Delta V$, and substituting the first law with $w = -p\Delta V$ one obtains

$$\Delta H = q_p ,$$

that is, the change in enthalpy is the heat exchanged at constant pressure. Enthalpy too is a state function, because $U$, $p$ and $V$ are.

The link with internal energy, useful when the measurement is made at constant volume, is

$$\Delta H = \Delta U + \Delta n_{\text{gas}}\,R\,T .$$

For the combustion of methane, $\mathrm{CH_4 + 2\,O_2 \rightarrow CO_2 + 2\,H_2O(l)}$, the moles of gas go from three to one, $\Delta n_{\text{gas}} = -2$: with $\Delta H = -890.5$ kilojoules per mole, the internal energy changes by {{du|1}} kilojoules per mole. The difference between the two quantities is less than one per cent, and is the work that the atmosphere does on the system while the volume of the gases decreases.

## Exothermic and endothermic {#esoendo}

A reaction with a negative $\Delta H$ gives up heat to the surroundings and is called **exothermic**: the container warms up. A reaction with a positive $\Delta H$ absorbs heat and is called **endothermic**: the container cools down. In {{colonia}}’s first-aid box there are examples of both. The hand warmer contains iron powder that oxidises in the air, and the complete oxidation of iron releases 824 kilojoules per mole of oxide formed; the cold pack contains ammonium nitrate, whose dissolving in water absorbs about 25.7 kilojoules per mole and lowers the temperature of the pack by several degrees.

Tiago asks the students why an endothermic reaction takes place, given that the system has to take energy from the surroundings in order to proceed. Imani replies that the question is the right one and that the answer needs a quantity these modules leave aside, entropy. For now it is enough to know that enthalpy says how much energy a reaction exchanges, and is silent about which reaction will really take place. The module on the limits will return to the point.

::: figura libro-entalpia
{"w":640,"h":275,"items":[{"t":"text","p":[160,26],"s":"exothermic reaction","c":"force4","size":13},{"t":"arrow","p":[40,240,40,40],"c":"muted","w":1.4,"head":7},{"t":"text","p":[46,46],"s":"H","c":"muted","size":13,"a":"start"},{"t":"line","p":[70,70,250,70],"c":"ax","w":2.6},{"t":"text","p":[160,62],"s":"CH₄(g) + 2 O₂(g)","c":"ax","size":12},{"t":"line","p":[70,230.254,250,230.254],"c":"ax","w":2.6},{"t":"text","p":[160,222.254],"s":"CO₂(g) + 2 H₂O(l)","c":"ax","size":12},{"t":"arrow","p":[84,74,84,226.254],"c":"force4","w":2.4,"head":9},{"t":"text","p":[92,140],"s":"ΔH = −890 kJ","c":"force4","size":13,"a":"start"},{"t":"text","p":[470,26],"s":"endothermic process","c":"force2","size":13},{"t":"arrow","p":[350,240,350,40],"c":"muted","w":1.4,"head":7},{"t":"text","p":[356,46],"s":"H","c":"muted","size":13,"a":"start"},{"t":"line","p":[380,225,570,225],"c":"ax","w":2.6},{"t":"text","p":[475,217],"s":"NH₄NO₃(s) in water","c":"ax","size":12},{"t":"line","p":[380,106.78000000000002,570,106.78000000000002],"c":"ax","w":2.6},{"t":"text","p":[475,98.78000000000002],"s":"NH₄NO₃(aq)","c":"ax","size":12},{"t":"arrow","p":[392,221,392,110.78000000000002],"c":"force2","w":2.4,"head":9},{"t":"text","p":[400,170.9],"s":"ΔH = +25.7 kJ","c":"force2","size":13,"a":"start"},{"t":"text","p":[320,262],"s":"the vertical scales of the two diagrams are different","c":"muted","size":11}]}
---
Enthalpy diagrams of an exothermic reaction, the combustion of methane, and of an endothermic process, the dissolving of ammonium nitrate in water. In the first case the products lie lower than the reactants and the enthalpy given out passes to the surroundings; in the second they lie higher, and the enthalpy needed is taken from the surroundings.
:::

## The units {#unita}

Imani closes the lesson with a note on units, because the boiler’s register uses three. The unit of the International System is the joule; the energies of reactions are given in kilojoules per mole; the energy sold and consumed is measured in kilowatt-hours, and a kilowatt-hour is 3.6 megajoules. The old unit of heat, the calorie, is equivalent to 4.184 joules by definition, and it is the reason why the specific heat of water is almost exactly one calorie per gram per degree: the calorie had been defined in precisely this way.

The conversions come up all the time. A mole of methane releases 890 kilojoules, and a kilogram, which is 62.3 moles, releases 55.5 megajoules of them, that is, 15.4 kilowatt-hours. The boiler of {{colonia}} uses about sixty kilograms of methane on a cold day: a little over two megajoules a minute, if the consumption were constant. The students calculate how much water that heat could warm by twenty degrees, and obtain about sixteen hundred kilograms an hour, a number that Imani confirms by looking at the flow of the pumps.

## What is worth remembering {#ricordare}

The module has lined up six ideas. The system is what one chooses to study, and the sign of every exchange refers to it. Heat and work are the two ways of transferring energy. Heat capacity links heat to the change in temperature. The work of expansion is $-\Delta n_{\text{gas}} RT$ for a reaction at constant pressure. The first law adds the two contributions into the change of a state function. Enthalpy is the quantity that, at constant pressure, directly measures heat.

## Questions {#esercizi}

::: esercizio The water in the radiator [base]
How much energy does a radiator give up as it cools fifty kilograms of water from 60 to 45 degrees?
>>> soluzione
$q = 50{,}000 \times 4.186 \times (-15) \approx -3.1 \times 10^6$ joules, that is, 3.1 megajoules given up.
:::

::: esercizio The work of the gases [base]
In a reaction at constant pressure the moles of gas go from two to five, at the average temperature of {{pianeta}}. How much work does the system do?
>>> soluzione
$\Delta n_{\text{gas}} = +3$, so $w = -3 \times {{rt|2}} \approx -7.3$ kilojoules: the system works on the surroundings.
:::

::: esercizio The signs of the balance [base]
A system receives 450 joules of heat from the surroundings and does 120 joules of work by expanding. What is the change in its internal energy? And if instead it gave up 450 joules and received 120 joules of work from the surroundings?
>>> soluzione
In the first case $\Delta U = +450 - 120 = +330$ joules. In the second $\Delta U = -450 + 120 = -330$ joules. The signs always refer to the system: positive what enters, negative what leaves.
:::
