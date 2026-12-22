---
id: m12
titolo: The energy meter
sottotitolo: From Edison’s zinc plates to Bláthy’s rotating disc, as far as the electronic meters that multiply voltage and current thousands of times a second, told around an old meter found in a crate
tipo: strumento
livello: applica
minuti: 30
luogo: minore:attrezzatura
concetti: power; energy cost; efficiency; work of a variable force
fonti: Book of the galaxy, chapter “Work and energy”, paragraph “Power, efficiency and energy cost”; history of the electricity meters of Ganz, Westinghouse and Thomson-Houston; G. Ferraris, Rotazioni elettrodinamiche prodotte per mezzo di correnti alternate, Atti della Reale Accademia delle Scienze di Torino (1888); press releases by Enel and e-distribuzione on the Telegestore system (2001-2017)
c-ee: 10/600
c-pp: 10/600*3600/60
---
## The crate in the workshop {#cassa}

In a crate of equipment that arrived with the first settlers and was never opened, Oksana Hrytsenko finds an unexpected object: an electricity meter with a disc, with a small glass window, a horizontal aluminium disc with a red mark on its edge and a row of numbered drums. Somebody had brought it from Earth as a spare part for an installation that in the end was never built. Oksana connects it to a test line, and the disc begins to turn. Ananya Rao asks how a wheel can measure energy.

## What a meter measures {#misura}

An electricity meter measures the energy that an installation draws from the grid. The electrical power absorbed by an appliance, at every instant, is the product of the voltage and the current, and the energy is the sum, over time, of the powers instant by instant: the area under the graph of the power as a function of time. The meter, therefore, has to perform two operations, a multiplication and a continuous sum, and the different meters of history have performed them in very different ways.

## The zinc plates {#edison}

When, in the 1880s, the first power stations began to sell electricity, the problem of measuring it arose at once. Thomas Edison, for his direct current networks, used an electrochemical meter. A small fraction of the customer’s current passed through a cell with two zinc plates immersed in a salt solution, and the current carried zinc from one plate to the other. Every month a technician weighed the plates: the mass of zinc carried across was proportional to the electric charge that had passed, and, with the voltage of the network constant, to the energy consumed. The meter worked, but the customer had to trust the electricity company’s scales.

## The rotating disc {#disco}

With the spread of alternating current a different principle was needed. In 1888 Galileo Ferraris, in Turin, published the principle of the rotating magnetic field: two coils carrying alternating currents out of phase produce a magnetic field that rotates, and the rotating field drags a metal disc along, by inducing currents in it. In the same year Oliver Shallenberger, at Westinghouse, built an induction meter that measured charge, and in the autumn of 1889 the Hungarian engineer Ottó Bláthy presented at the Frankfurt fair, for the Ganz works, the first induction meter that measured energy directly. The meter found in the crate is a direct descendant of Bláthy’s.

Inside the meter, a coil connected to the voltage of the network and a coil carrying the customer’s current produce, together, a field that turns the aluminium disc with a torque proportional to the product of the voltage and the current, that is to the power. A permanent magnet brakes the disc, with a force proportional to its velocity. The disc reaches a steady velocity at which the two actions balance, and this velocity is proportional to the power absorbed. The number of turns, in an interval of time, is therefore proportional to the energy: the disc adds up the powers over time by itself, and the drums count the turns.

On the rating plate of the meter there is a constant: six hundred turns per kilowatt-hour. Oksana counts ten turns of the red mark in sixty seconds, with a heater connected to the test line. The energy consumed in that minute is ten six-hundredths of a kilowatt-hour, about {{ee|4}} kWh, and the power of the heater is the energy divided by the time, about {{pp|2}} kW. It is the same calculation that can be done with the meter at home, counting the turns or, in electronic meters, the flashes of an indicator light.

## Electronics {#elettronico}

Disc meters served the world for a century. Since the end of the twentieth century they have been replaced by electronic meters, which measure the voltage and the current thousands of times a second, multiply the two values to obtain the instantaneous power and add up the products, each multiplied by the sampling interval. It is the calculation of the area under the graph of the power, done with small rectangles, as the work of a variable force is calculated by small stretches.

Italy played a pioneering role. From 2001 Enel replaced the electromechanical meters of its customers with electronic meters that can be read at a distance, and by about 2006 it had installed about thirty million of them, one of the first programmes on this scale in the world. Since 2017 a second generation of meters has begun to replace the first. An electronic meter records energy by time bands, measures power peaks and can limit the power drawn when it exceeds that of the contract.

## The meter of the colony {#colonia}

The power station of {{colonia}} uses electronic meters on every module, and the consumption register that Oksana consults every week is built from their readings. The disc meter from the crate ends up in a display case at the school, beside a card with the constant of the turns. Ananya proposes using it for an experiment: measuring the power of different appliances by counting the turns, and comparing it with the one printed on their rating plates. The efficiency of a water heater, for example, can be measured by comparing the energy read on the meter with the energy needed to heat the water, calculated separately.

## Why the disc turns slowly {#piano}

One detail of the disc meter makes Ananya curious: the disc turns slowly, a few turns a minute even with a heater switched on. The slowness is deliberate. The magnetic brake, which makes the velocity of the disc proportional to the power, works well only at low velocities, where the friction of the pivots and air resistance are negligible compared with its action. At high velocities the friction of the pivots, which does not grow in proportion to the velocity, would falsify the measurement. The makers therefore chose light discs, pivots on hard stones like those of watches and a constant of a few hundred turns per kilowatt-hour: a compromise between precision and legibility.

Electronic meters have solved the problem in another way, without moving parts. Their precision, today, is a few tenths of a percentage point, and the European standard on measuring instruments fixes their tolerances. The difference between a disc meter and an electronic one is therefore the same that separates two ways of calculating an area under a curve: with a machine that adds up continuously, or with a computer that adds up many thin rectangles.

## Exercises {#esercizi}

::: esercizio Counting the turns [base]
With the same meter, a lamp makes the disc complete 3 turns in 2 minutes. What is its power?
>>> soluzione
Energy: $3/600 = 0.005$ kWh in $1/30$ of an hour. Power: $0.005 \times 30 = 0.15$ kW, that is 150 W.
:::

::: esercizio Edison’s scales [medio]
Explain why Edison’s zinc meter measured energy only provided the voltage of the network stayed constant.
>>> soluzione
The mass of zinc carried across is proportional to the charge, that is to the product of the current and the time. The energy is the charge times the voltage: if the voltage varies, the same charge corresponds to different energies, and weighing the zinc ceases to measure the energy.
:::
