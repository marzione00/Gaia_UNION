---
id: m14
titolo: A store for the eclipse
sottotitolo: A design case for storing the energy needed in the hours of an eclipse, with chemical batteries, a flywheel and a mass of rock hanging in the shaft of the abandoned mine
tipo: caso
livello: applica
minuti: 45
luogo: sito:miniera-abbandonata
concetti: gravitational potential energy; kinetic energy; efficiency; power; energy cost; choice of the system in energy balances
fonti: Book of the galaxy, chapter “Work and energy”, paragraphs “Power, efficiency and energy cost” and “Energy balances: choose the system before the formula”; archive of the power station of {{colonia}}; invented data for the case, with energy densities and efficiencies typical of technologies on Earth
c-ec: 260*3
c-eb: 1000/0.9
c-mb: 1000/0.9/0.15/1000
c-eg: 1000/0.8*3.6e6
c-mg: 1000/0.8*3.6e6/(g*300)/1000
c-vg: 260e3/(0.8*1000/0.8*3.6e6/(g*300)*g)
c-tg: 300/(260e3/(0.8*1000/0.8*3.6e6/(g*300)*g))/3600
c-mv: 1000/0.85/0.02/1000
---
## The problem {#problema}

Twice a year, for about ten days, the planet goes through a season of eclipses, and the light of the star is missing every day for about three hours. During those hours the solar panels of the colony produce nothing, and the average power demanded, about 260 kW, has to come from a store. Today the colony uses the small reactor of the power station and a bank of chemical batteries already at its limit. Oksana Hrytsenko has to propose a new store, able to supply at least one thousand kilowatt-hours for every eclipse, with a margin over the {{ec|0}} kWh strictly necessary.

There are three proposals on the table. The first is a larger bank of chemical batteries. The second is a flywheel, a large steel wheel that stores kinetic energy as it spins. The third comes from Rafael Mendes, who knows well the abandoned mine to the west of the colony: a vertical shaft three hundred metres deep, where a large mass of rock could be raised when energy is plentiful, and lowered slowly during the eclipse, recovering energy with a generator.

## Chemical batteries {#chimici}

A lithium-ion battery, in its casing and with its control electronics, stores about 150 watt-hours per kilogram, and gives back about 90 per cent of the energy it receives. To supply one thousand kilowatt-hours it has to contain about {{eb|0}}, and its mass is about {{mb|1}} tonnes.

The solution is compact and fast: a chemical battery goes from zero to maximum power in a fraction of a second, and follows the variations in demand without difficulty. It has two drawbacks, however, on this planet. The cells have to be imported from Earth, at an enormous transport cost, and they work badly in the cold, because their chemistry slows down: the bank has to be kept in a heated module, and the heating consumes a part of the energy stored. Moreover the cells lose capacity with charging cycles, and after a few thousand cycles they have to be replaced.

## The flywheel {#volano}

A flywheel stores kinetic energy of rotation. A large steel disc, spinning at thousands of revolutions per minute in a chamber emptied of air, on magnetic bearings, can store about 20 watt-hours for every kilogram of usable mass, and give back about 85 per cent of them. For one thousand kilowatt-hours about {{mv|0}} tonnes of flywheels would be needed, divided into many units.

The flywheel responds rapidly to variations in power, like the chemical battery, and lasts for decades without losing capacity. Its drawback is self-discharge: even with magnetic bearings and a vacuum, a flywheel loses a few per cent of its energy every hour, and is not well suited to storing it for days. For an eclipse of three hours, which arrives every day at the same time, the loss is acceptable; for an emergency reserve to be kept charged for a long time, much less so.

## The mass in the shaft {#pozzo}

Rafael’s proposal uses gravitational potential energy. A winch raises a mass of rock from the bottom of the shaft to the surface when the panels produce more than is needed; during the eclipse, the mass comes down slowly, and the winch, working in reverse, becomes a generator. The energy stored is $m g h$, and with an overall efficiency, up and down, of about 80 per cent, to supply one thousand kilowatt-hours {{eg}} joules have to be stored.

With a shaft of three hundred metres, the mass needed is the energy divided by $g h$, about {{mg|0}} tonnes of rock. It is an enormous mass, but the rock is available on the spot: it is the waste material of the mine, which already lies in heaps near the shaft. It can be loaded into steel containers of some tens of tonnes, hung from several cables. To supply 260 kW, the mass has to come down at about {{vg|3}} m/s, and the three hundred metres of the shaft are enough for about {{tg|1}} hours, more than the three hours of the eclipse.

The system has one weak point and two strong points. The weak point is the power: a winch and a generator of a few hundred kilowatts are large machines, and the hanging mass requires cables and structures that have to be inspected with care. The strong points are the duration, because a raised mass stores its energy for an indefinite time, without losses, and the simplicity of the principle: on Earth some projects are trying out the same method in disused mine shafts.

## The comparison {#confronto}

| solution | mass for 1000 kWh | efficiency | self-discharge | material |
|---|---:|---:|---|---|
| chemical batteries | about {{mb|0}} t | 90% | small | imported |
| flywheels | about {{mv|0}} t | 85% | a few per cent per hour | partly imported |
| mass in the shaft | about {{mg|0}} t | 80% | none | local |

The table shows that the three solutions cannot be compared with a single number. The mass in the shaft requires almost two thousand tonnes, but of local rock; the chemical battery requires a few cubic metres, but of imported cells that are delicate in the cold; the flywheel lies in between, with a self-discharge that makes it suitable only for short storage.

## The right system for the comparison {#sistema}

Before choosing, Oksana does the comparison again with a wider system. If the system includes only the store, its mass, its efficiency and its self-discharge count. If it also includes the journey from Earth, the energy needed to bring to the planet every kilogram of imported material counts, which for an interstellar journey is enormous and dominates every other item. If it includes the lifetime of the installation, what counts is how many times the store can be charged and discharged before being replaced: chemical batteries stand a few thousand cycles, the flywheel and the mass in the shaft tens of thousands.

With the wide system, the comparison looks different. The mass in the shaft, the bulkiest, becomes the cheapest, because it is made of local material and lasts as long as the shaft. The chemical batteries, the most compact, become the most expensive, because they have to be imported and replaced. The choice of the system, once again, comes before the balance and decides its result.

## The choice {#scelta}

Oksana proposes a mixed solution. The mass in the shaft covers the base demand of the eclipse, with a constant power, and the existing bank of batteries, which need not be enlarged, covers the rapid variations in demand and the starting of motors. The flywheel remains an option for the future. The criterion of the choice is an energy balance that also includes the energy cost of transport from Earth: for a planet so far away, a kilogram of imported cells costs, in energy, much more than a kilogram of rock raised in the shaft.

## Questions for discussion {#domande}

::: esercizio A deeper shaft [base]
If the shaft were 600 m deep instead of 300, what mass would be needed to store the same energy?
>>> soluzione
The energy is proportional to the product of the mass and the height: with twice the height half the mass is enough, about {{mg|0}}/2 tonnes.
:::

::: esercizio The same shaft on Earth [medio]
Would the same system, with the same mass and the same shaft, store more or less energy on Earth? By how much?
>>> soluzione
More, in proportion to gravity: about $9.81/{{g|2}} \approx 1.19$ times, that is about 19 per cent more.
:::

::: esercizio The velocity of descent [medio]
Derive the formula for the velocity of descent of the mass as a function of the power supplied $P$, of the efficiency of the generator $\eta$, of the mass $m$ and of gravity, and explain why the velocity is so low.
>>> soluzione
The mechanical power given up by the mass is $m g v$, and the electrical power $\eta\, m g v = P$, from which $v = P/(\eta\, m g)$. The mass is so large that, for a power of a few hundred kilowatts, a velocity of a few centimetres per second is enough.
:::
