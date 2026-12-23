---
id: m13
titolo: The Moar cistern
sottotitolo: A case study at the abandoned outpost in the hills, where a gravity-fed aqueduct gave too much pressure to the houses at the bottom and too little to those at the top, until a water hammer split the main pipe, and a comparison of the solutions that would be adopted today
tipo: caso
livello: applica
minuti: 40
luogo: sito:abbandonato
concetti: Stevin's law; communicating vessels; absolute and gauge pressure; Bernoulli's equation; viscosity; limits of the ideal fluid
fonti: Book of the galaxy, chapter “Fluids and pressure”, paragraphs “Stevin’s law” and “Fluids in motion: applications of Bernoulli’s equation”; N. E. Zhukovsky, on water hammer in pipelines (Moscow, 1898); the case is invented
c-pb: 1000*g*42/1e5
c-pa: 1000*g*6/1e5
c-pj: 1000*1100*1.5/1e5
c-ps: 1000*g*42/1e5+1000*1100*1.5/1e5
c-tc: 2*800/1100
---
## The case {#caso}

The Moar outpost stands on a slope upstream of {{colonia}}, where the first settlers cultivated the first terraces. It was a village of about thirty houses set along the slope, over a difference in height of about forty metres, with a cistern at the top, fed by a spring, and a steel pipe that ran down along the main street distributing the water to the houses. The outpost was abandoned when the settlers went down to live around the harbour, and the houses, shut up, are still standing. But the register of the outpost keeps the story of its problems with water, and Lieke Vermeulen uses it every year as a case study for the apprentices of the aqueduct. This year she takes Jonah Petrakis there.

## The symptoms {#sintomi}

The register lists three complaints that recur for years. In the lowest houses the taps leak, the seals wear out in a few months and the showers are violent. In the highest houses, near the cistern, the water barely comes out, and in summer, when everyone is watering, it stops altogether. And from the whole outpost come reports of loud knocks in the pipes, like hammer blows, when someone suddenly closes the tap in the yard. Finally, one winter morning, the main pipe splits near the lowest houses, and the outpost is left without water for a week.

## Too much pressure at the bottom {#basso}

The first symptom is Stevin’s law at work. With the taps closed, the water in the pipe is still, and the gauge pressure at each tap is $\rho g h$, where $h$ is the difference in height between the tap and the surface of the water in the cistern. The lowest houses were about 42 metres below that level, and received a pressure of

$$\rho g h = 1000 \times {{g|2}} \times 42 \approx {{pb|2}}\ \text{bar},$$

more than the seals of household taps, designed for about three bar, can bear for long. The problem was therefore in the system, and the quality of the taps counted for little: a gravity-fed aqueduct serving houses spread over a large difference in height inevitably gives very different pressures at the different heights.

## Too little at the top {#alto}

The highest houses were only six metres below the level of the cistern, and with the taps closed they received about {{pa|2}} bar, barely enough for a tap and too little for a shower. When the water was flowing, the situation grew worse: the pipe, long and of modest diameter, consumed pressure through friction, and the pressure available in the houses fell the more, the more water flowed. In summer, with all the houses watering, the losses in the pipe exceeded the few metres of height available, and at the top the water stopped. It is Bernoulli’s equation corrected for viscosity: along a pipe in which water flows, the sum of pressure, kinetic energy and height decreases, and the difference is energy transformed into heat.

## The knocks in the pipes {#ariete}

The third symptom was the most dangerous. When a tap is closed suddenly, the column of water that was flowing in the pipe has to stop in an instant. Water, almost incompressible, has a great inertia, and stopping it in a very short time requires an enormous force: the pressure near the tap rises abruptly, and a wave of overpressure travels up the pipe at the speed of sound in the water of the pipe, some hundreds of metres or more than a kilometre per second, depending on the elasticity of the walls. It is water hammer, the hammer that is heard in pipes.

The Russian engineer Nikolai Zhukovsky, studying the aqueducts of Moscow at the end of the nineteenth century, derived a simple formula for the maximum overpressure: the product of the density of the water, of the velocity of the wave and of the variation in the velocity of the water, $\Delta p = \rho\, a\, \Delta v$. For a steel pipe like that of Moar, with a wave at about 1100 metres per second and water flowing at 1.5 metres per second, the overpressure is about

$$\Delta p = 1000 \times 1100 \times 1.5 \approx {{pj|1}}\ \text{bar}.$$

Added to the static pressure of the lowest houses, it brings the pipe to about {{ps|1}} bar. The formula holds when the closing is faster than the time that the wave takes to go to the cistern and back, about {{tc|1}} seconds for the 800 metres of the pipe; a slower closing gives the reflected wave time to reduce the overpressure.

On the day of the break, a night of frost had weakened the pipe at a point where the water stood still; in the morning, the valve of the communal wash house was closed suddenly, and water hammer did the rest.

## The solutions {#soluzioni}

Jonah and Lieke rethink the Moar aqueduct as it would be designed today.

**Pressure zones.** The network is divided into two zones, high and low. The low houses are fed through a pressure-reducing valve, which dissipates a part of the difference in height and delivers to the low network a regulated pressure, for example of three bar.

**A pump for the high houses.** The houses closest to the cistern receive too little difference in height; a small booster pump, or a second cistern higher up, gives them back the missing pressure.

**Wider pipes at the head.** The first stretch of the pipe, which carries the water of the whole outpost, is widened: for the same flow rate the water runs more slowly, and the friction losses, which in a turbulent pipe grow almost with the square of the velocity, are greatly reduced.

**Slow closing and dampers.** The valves at the points of large consumption are replaced with slow-closing valves, and along the pipe small tanks with a cushion of air are installed, which absorb the overpressures by being compressed.

Lieke concludes with a remark that seems to her the most important lesson of the case: none of the problems of Moar was unknown at the time when it was built, and all of them could have been predicted with Stevin’s law, Bernoulli’s equation and Zhukovsky’s formula. The outpost was built in a hurry, without a design for the network, and physics presented the bill year after year.

## Check questions {#controllo}

::: esercizio The reducing valve [base]
A reducing valve lowers the pressure of the low network of Moar from {{pb|1}} to 3 bar. To what equivalent difference in height does the reduction correspond?
>>> soluzione
The reduction is about {{pb|1}} − 3 bar, which divided by $\rho g \approx 0.087$ bar per metre corresponds to about 8 metres of difference in height.
:::

::: esercizio The slow closing [medio]
Why does closing a valve in ten seconds, instead of in a tenth of a second, greatly reduce water hammer in the pipe of Moar?
>>> soluzione
Because ten seconds are much longer than the return time of the wave, about {{tc|1}} s: during the closing the wave has time to reach the cistern, be reflected and come back several times, and the overpressure is reduced in proportion to the ratio between that time and the closing time.
:::
