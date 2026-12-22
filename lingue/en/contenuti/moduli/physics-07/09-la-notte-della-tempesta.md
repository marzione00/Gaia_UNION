---
id: m09
titolo: The night of the storm
sottotitolo: The story of a storm at the outpost on the coast, with a rover pushed sideways by the wind and a container that slides across the wet yard, and the wind threshold beyond which friction gives way
tipo: cronaca
livello: applica
minuti: 30
luogo: sito:avamposto
concetti: static friction and the threshold of sliding; quadratic drag; equilibrium condition; constraint reactions; kinetic friction
fonti: Book of the galaxy, chapter “Friction and constraints”, paragraphs “Static and kinetic friction” and “Drag in a medium and terminal velocity”; report of the outpost on the storm and notebook of the weather station of {{colonia}}; the story is invented
c-rho: pPa*0.029/(8.314*T)
c-fr: 0.5*pPa*0.029/(8.314*T)*1*6*64
c-fa: 0.6*1500*g
c-vr: sqrt(2*0.6*1500*g/(pPa*0.029/(8.314*T)*1*6))
c-vrd: sqrt(2*0.8*1500*g/(pPa*0.029/(8.314*T)*1*6))
c-fc: 0.5*pPa*0.029/(8.314*T)*1.2*31*64
c-vc: sqrt(2*0.55*4000*g/(pPa*0.029/(8.314*T)*1.2*31))
c-vcw: sqrt(2*0.3*4000*g/(pPa*0.029/(8.314*T)*1.2*31))
c-vce: sqrt(2*0.55*4000*9.80665/(1.2*1.2*31))
c-ac: (0.5*pPa*0.029/(8.314*T)*1.2*31*25-0.25*4000*g)/4000
---
## What happened {#fatti}

The outpost on the north coast, two hours by rover from the harbour, is a group of living modules around a basalt yard, where the containers of material wait to be loaded. The report of the night of the storm, signed by the head of the outpost and attached to the notebook of the weather station, begins like this: at nine in the evening the wind rises from three to six metres per second in half an hour, at eleven it reaches eight metres per second with stronger gusts, while a heavy rain wets the yard. At twenty past eleven a rover parked broadside to the wind moves sideways by three metres, with its parking brake on, and stops against a bollard. At twenty to twelve an empty container, resting on the yard without anchorages, slides for twelve metres and comes to a halt against the wall of a module, without harm to anyone.

The next day Farida Nazari arrives from the harbour with Tomás Ortega, who brings the wind recordings, to understand what happened and what to change.

## The rover {#rover}

The rover has a mass of 1500 kilograms and a side of about six square metres, with a drag coefficient close to 1 for a wind that strikes it from the side. At eight metres per second the wind exerts on the side a force of about {{fr|0}} N. What holds the rover is the static friction of the braked tyres on the basalt. Dry, the coefficient would be about 0.8; wetted by the rain, Farida estimates it at around 0.6. The threshold of the friction is therefore about {{fa|0}} N, just less than the push of the wind.

The calculation turned round gives the wind threshold. The rover stays still as long as the force of the wind stays below the maximum friction, that is for winds of less than about {{vr|1}} m/s on the wet yard. On the dry yard the threshold would have risen to about {{vrd|1}} m/s, and the rover would have stayed in its place. The rain made the difference.

Once in motion, the rover began to slide with kinetic friction, which is lower than static friction, and the wind went on pushing it until the bollard, a constraint, supplied the reaction needed to stop it.

## The container {#container}

The empty container is the most instructive case. It is twelve metres long and two and a half metres high, and its side, of about 31 square metres, is an excellent sail. Empty, it has a mass of about four tonnes, including the equipment fixed inside. With a drag coefficient of about 1.2 for a flat wall, the wind of eight metres per second pushes it with about {{fc|0}} N.

The wind threshold for the container is obtained in the same way as for the rover. With a static friction of steel on dry basalt of about 0.55, the container stays still for winds of less than about {{vc|1}} m/s. On wet basalt, with a coefficient of about 0.3, the threshold falls to about {{vcw|1}} m/s, a breeze that blows on the planet almost every day. On the night of the storm, even before ten in the evening, the wind had exceeded the threshold of the dry yard too. That the container did not move before twenty to twelve probably depends, according to Farida, on the mud and gravel under its edges, which worked as small anchorages until the rain washed them away.

On Earth, the same empty container on the same dry yard would stay still up to winds of about {{vce|0}} m/s, almost hurricane force. It is the comparison that most impresses newly arrived settlers: on the planet, a container that is simply standing there without anchorages is an object that the wind can shift on any breezy afternoon.

## The run of the container {#corsa}

The container travelled twelve metres before stopping against the wall. Once in motion, the kinetic friction on wet basalt, with a coefficient of about 0.25, is a fraction of the push of the wind, and the container accelerated. The drag, however, depends on the velocity of the wind with respect to the container: the more the container accelerates, the less the wind pushes it. With a wind of five metres per second, at the beginning of the run the acceleration is about {{ac|2}} m/s², and the container, if the wall had not stopped it, would have reached in a few seconds a velocity close to the one for which the remaining push equals the kinetic friction.

## The wind recordings {#registrazioni}

Tomás’s recordings, downloaded from the outpost’s anemometer, tell the story of the storm minute by minute, and make it possible to check Farida’s reconstruction. The average wind exceeds five metres per second at half past nine, and from that moment, according to the calculation, the container ought to have moved even on the dry yard. The gusts, brief increases of the wind lasting a few seconds, reach eleven metres per second shortly after eleven. The first gust above eight metres per second arrives at eighteen minutes past eleven, two minutes before the rover shifts. The container moves at twenty to twelve, during the longest gust of the night.

The comparison shows two things. For the rover, the calculated threshold is confirmed with good precision: the rover shifts at the first gust that exceeds it. For the container, the calculated threshold is exceeded for two hours without effects, and the explanation of the accidental anchorages, the mud and gravel under its edges, remains the most plausible hypothesis. An honest reconstruction says so: the model explains the event of the rover well, and only in part that of the container.

## The decisions {#decisioni}

The report closes with three decisions, which the harbour has extended to all the settlements of the coast.

1. The containers on the yard are anchored to ring bolts fixed in the basalt, with chains that each hold more than the push of a wind of fifteen metres per second. The constraint of the chain replaces friction, which on the planet is an insufficient protection.
2. Rovers are parked with their nose to the wind, so as to expose the smaller cross-section, and with their wheels blocked by chocks. The frontal cross-section of a rover is about a third of its side, and the wind threshold rises accordingly.
3. The notebook of the weather station sends an alarm to the outposts when the forecasts indicate winds above five metres per second with rain.

## Exercises {#esercizi}

::: esercizio The rover with its nose to the wind [medio]
With its nose to the wind, the rover exposes a cross-section of about 2 m², with a drag coefficient of about 0.8. What is the wind threshold on the wet yard?
>>> soluzione
$v = \sqrt{2 \times 0.6 \times 1500 \times {{g|2}}/({{rho|1}} \times 0.8 \times 2)} \approx 15.2$ m/s, almost twice the threshold with its side exposed.
:::

::: esercizio The loaded container [base]
With a load of ten tonnes, the mass of the container rises to fourteen tonnes. How does the wind threshold change?
>>> soluzione
The threshold is proportional to the square root of the mass: with a mass 3.5 times greater it grows by about $\sqrt{3.5} \approx 1.87$ times. On wet basalt it passes from about {{vcw|1}} to about 6.8 m/s.
:::
