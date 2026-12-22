---
id: m13
titolo: The cold geyser
sottotitolo: Chronicle of an eruption of gas and dust in the field of spiders, with an energy balance of the jet, of the height of the column and of the light that, day after day, built up its energy
tipo: cronaca
livello: applica
minuti: 35
luogo: raro:ragni
concetti: gravitational potential energy; kinetic energy; conservation of mechanical energy; power; efficiency; choice of the system in energy balances
fonti: Book of the galaxy, chapter “Work and energy”, paragraphs “Conservation of mechanical energy and dissipation” and “Energy balances: choose the system before the formula”; H. H. Kieffer, P. R. Christensen, T. N. Titus, CO2 Jets Formed by Sublimation beneath Translucent Slab Ice in Mars’ Seasonal South Polar Ice Cap, Nature 442 (2006); log of the weather station of {{colonia}}; the chronicle is invented
c-v60: sqrt(2*g*60)
c-up: 3000*g*30/1e6
c-rho: pPa*0.044/(8.314*T)
c-mf: pPa*0.044/(8.314*T)*0.5*50
c-kp: 0.5*pPa*0.044/(8.314*T)*0.5*50*50^2
c-ke: 0.5*pPa*0.044/(8.314*T)*0.5*50*50^2*720/1e6
c-pp: 3000*g*30/720
c-se: flux*1361*0.1*400*86400*20/1e9
c-ef: 3000*g*30/(flux*1361*0.1*400*86400*20)*100
---
## The morning of the eruption {#eruzione}

The field of spiders is a plain of dark ice to the north of the colony, marked by hundreds of branching figures, from a few metres to a few tens of metres wide, which from above recall spiders stretched out on the frost. Every figure is a network of channels carved in the ground, which converge towards a central hole. One morning at the end of winter, the team of the weather station, busy replacing a sensor, saw a dark column rise from one of the spiders, about a kilometre away. Rafael Mendes, who was leading the team, pointed the laser rangefinder at the top of the column and recorded a height of about sixty metres. The jet lasted twelve minutes, then died out. In the following days the wind spread over the frost, downwind of the hole, a fan of dark dust three hundred metres long.

The team collected samples of the dust, measured the thickness of the layer at several points and estimated that the jet had raised about three tonnes of dust. Oksana Hrytsenko, on receiving the data, proposed that the school should make an energy balance of it.

## What a cold geyser is {#meccanismo}

The geysers of the field of spiders are cold, and their strength comes from gas. In winter, on the plain, a layer of carbon dioxide ice is deposited, transparent like a sheet of glass. In spring the light of the star passes through the slab and warms the dark ground beneath it. The ice, warmed from below, sublimates, that is it passes directly from solid to gas, and the gas remains trapped under the slab. The pressure grows until the slab breaks at its weakest point, and the gas comes out violently, dragging the dust of the ground with it. The channels of the spiders are carved by the gas that, under the slab, flows towards the hole. The mechanism was proposed in 2006 by Hugh Kieffer, Philip Christensen and Timothy Titus to explain very similar figures observed near the south pole of Mars.

## The height of the column {#altezza}

A particle of dust that rises to sixty metres, in a vacuum, would have to start from the hole with a minimum velocity of $\sqrt{2 g h}$, about {{v60|0}} m/s. The calculation uses the conservation of the mechanical energy of the particle, and neglects the air. The atmosphere of the planet is very thin, and its resistance on grains of a few tens of micrometres is small; the gas of the jet, however, goes on pushing the particles for a while, and the exit velocity estimated is a lower limit. Observations of the jets on Mars suggest gas velocities of some tens of metres per second, consistent with the estimate.

## The energy of the dust {#polvere}

Three tonnes of dust, raised on average to about thirty metres, that is to half the height of the column, gain a gravitational potential energy of about {{up|2}} MJ. The value is an order of magnitude: the mass is estimated from the thickness of the deposit, and the average height depends on how the dust was distributed in the column. The jet lasted twelve minutes, and the average power spent on raising the dust is the energy divided by the time, about {{pp|0}} W, that of an electric heater.

## The energy of the gas {#gas}

The gas of the jet also has a kinetic energy. The team estimates a hole of half a square metre and a gas velocity of about fifty metres per second. Carbon dioxide, at the pressure and temperature of the plain, has a density of about {{rho|3}} kg/m³, and about {{mf|2}} kg of gas come out through the hole every second. The kinetic energy carried in one second is half the mass times the square of the velocity, about {{kp|0}} W, and in twelve minutes about {{ke|1}} MJ. The energy of the gas and that of the dust are of the same order of magnitude: the gas gave the dust an important part of its kinetic energy, and the rest was dispersed in the atmosphere.

## The system and the source {#sistema}

For a correct balance the system must be chosen. If the system is the dust, the potential energy that it gains comes from the work of the force of the gas, an external force. If the system includes the dust, the gas and the planet, the energy of the column comes from the energy of the gas under pressure, built up beneath the slab. If the system is widened to include the light of the star, the first source is the radiation absorbed by the ground in the days before the eruption.

This last energy is easily estimated. The light of the star, above the atmosphere, carries about {{flux|3}} times the intensity of sunlight at the Earth. Supposing that the slab of a spider collects light over about four hundred square metres, that the ground absorbs on average a tenth of the maximum intensity, taking account of day, night and slant, and that the gas builds up for about twenty days, the energy collected is about {{se|1}} GJ. The efficiency of the conversion, from the energy of the light to the potential energy of the dust, turns out to be tiny, about {{ef|3}} per cent. Almost all the energy of the light goes into transforming the ice into gas and is dispersed in the ground and in the air; only a minute fraction becomes the mechanical work that raises the column.

## The uncertainties of the balance {#incertezze}

Every number in the balance carries a large uncertainty, and Oksana insists that the school should state it. The mass of the dust, estimated from the thickness of the deposit at a few points, may be wrong by a factor of two; the average height of the dust in the column, by another factor of two; the velocity of the gas, which nobody measured directly, by a factor of one and a half, which becomes more than two on the kinetic energy, proportional to its square. The balance, then, gives with certainty only the orders of magnitude: the energy of the dust and that of the gas are of the order of a million joules, the power of the jet of a few kilowatts, the efficiency of the conversion from light of the order of one hundred-thousandth. For a natural phenomenon observed from afar, it is already a precious result.

## What the colony learned {#lezione}

The chronicle of the eruption also had a practical consequence. The weather station installed a camera on the field of spiders, and the colony forbade anyone to approach the holes in the weeks at the end of winter, when the slabs are most heavily charged. A jet able to raise three tonnes of dust to sixty metres can knock a person over and damage a rover, even if its total energy is modest: what counts, for the risk, is the power concentrated in a few square metres.

## Exercises {#esercizi}

::: esercizio A higher column [base]
If the column had reached 120 m, with the same mass of dust distributed in a similar way, how would the potential energy of the dust have changed? And the minimum exit velocity?
>>> soluzione
The potential energy doubles, because the average height doubles. The minimum velocity grows with the square root of the height, by about $\sqrt 2 \approx 1.41$ times, up to about 45 m/s.
:::

::: esercizio The same jet on Earth [medio]
To what height would a jet with the same exit velocity carry the dust on Earth, neglecting the air? Why, in reality, would the Earth’s air change the result greatly?
>>> soluzione
The height is inversely proportional to gravity: about $60 \times {{g|2}}/9.81 \approx 51$ m. In reality the Earth’s air, about seventeen times denser than the gas of the planet, would brake the grains much more, and the column would stay lower.
:::
