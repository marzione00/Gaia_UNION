---
id: m07
titolo: The pylon in the storm
sottotitolo: An estimate, made at the weather station, of the torque with which a storm tries to topple the instrument pylon, and of how much concrete or how many guys are needed to keep it standing, on the planet and on Earth
tipo: stima
livello: applica
minuti: 40
luogo: sito:stazione
concetti: stability and toppling; torque of a force; equilibrium conditions of the rigid body; constraint reactions; centroid; arm and line of action
fonti: Book of the galaxy, chapter “Torques, levers and equilibrium”, paragraphs “The conditions for the equilibrium of the rigid body” and “Centre of gravity and stability”; E. Simiu, D. H. Yeo, Wind Effects on Structures (Wiley, 2019), on the force coefficients of lattice structures
c-rh: pPa*(co2*0.044+(1-co2)*0.028)/(8.314*T)
c-q: 0.5*rh*45^2
c-fm: 1.8*q*0.25
c-ft: fm*20/1000
c-mt: fm*20*10/1000
c-fs: 1.2*q*0.5
c-ms: fs*20/1000
c-mm: mt+ms
c-wp: 1500*g/1000
c-mr: wp*0.25
c-hg: mm/15
c-tg: hg/cos(atan(15/10))
c-wb: mm/1.5
c-mb: mm/1.5*1000/g/1000
c-vb: mm/1.5*1000/g/2400
c-me: (0.5*1.225*45^2*(1.8*0.25*20*10+1.2*0.5*20))/1000
c-be: (0.5*1.225*45^2*(1.8*0.25*20*10+1.2*0.5*20))/1.5/9.81/1000
c-rr: mb/be
c-t1: mm/10/cos(45*pi/180)
---
## The pylon {#traliccio}

The weather station to the west of {{colonia}} measures the wind on a steel pylon twenty metres high, a lattice tower with a triangular cross-section and sides of half a metre, which carries at the top anemometers, temperature sensors and a box of electronics. The colony wants to build a second one on the crest, where the storms are stronger, and Marta Kovač has to decide how to anchor it. Before drawing up the design, she makes an estimate with Kofi Asante, with rounded numbers and stated hypotheses, to understand the order of magnitude of the torques involved.

## The hypotheses {#ipotesi}

The first hypothesis concerns the design wind. The log of the station shows gusts of up to 40 m/s in the worst storms of recent years; Marta takes 45 m/s, with a margin. The second concerns the air: with the pressure and temperature of the planet, the density is about {{rh|2}} kg/m³. The third concerns the shape: the wind exerts on a surface a force equal to a shape coefficient, times the dynamic pressure $\tfrac12 \rho v^2$, times the exposed area. For a lattice tower what counts is the solid area of the bars, about a quarter of the area of the outline; Marta assumes a solid area of 0.25 m² for every metre of height and a coefficient of 1.8, a typical value for lattice towers. For the instrument box, half a square metre with a coefficient of 1.2.

## The push of the wind {#spinta}

At 45 m/s the dynamic pressure is about {{q|0}} Pa. Every metre of pylon receives a push of about {{fm|0}} N, and the twenty metres, altogether, about {{ft|1}} kN. The box at the top receives about {{fs|0}} N. The wind, in reality, grows with height, and a finer estimate would take account of it; Marta considers it uniform and compensates with the margin on the design wind.

## The torque at the base {#momento}

The push on the pylon, distributed uniformly, is equivalent to a force applied at half its height, 10 m from the ground, with a torque with respect to the base of about {{mt|0}} kN·m. The box, at 20 m, adds about {{ms|0}} kN·m. The total overturning torque is about {{mm|0}} kN·m.

The weight of the pylon, about 1500 kg, that is about {{wp|1}} kN, opposes it with its torque with respect to the leeward edge of the base. With a base half a metre wide, the lever arm of the weight is only 25 cm, and the stabilising torque is about {{mr|1}} kN·m, more than seventy times less than the torque of the wind. A pylon resting on the ground without anchorages would fall in the first storm.

## Two solutions {#soluzioni}

The first solution is a concrete footing, a block 3 m wide to which the pylon is bolted. The block, if the pylon is well fixed, is part of the body that is at risk of toppling, and with the base of 3 m the lever arm of its weight becomes 1.5 m. For the torque of the weight to balance that of the wind, the weight of the block must be about {{wb|0}} kN: a mass of about {{mb|1}} tonnes of concrete, about {{vb|1}} m³.

The second solution is guys. Three steel cables, at 120 degrees from one another, tie the pylon at a height of 15 m to anchorages in the rock 10 m from the base. When the wind pushes, the windward cable tightens and its horizontal component, applied at 15 m, makes a torque opposite to that of the wind. With the pole at the base, the horizontal component must be about {{hg|1}} kN, and since the cable makes with the ground an angle of about 56 degrees, the tension of the cable rises to about {{tg|1}} kN. A 16 mm steel cable bears it with an ample margin, and the base of the pylon, which with the guys works above all in compression, can stay small.

## The comparison with the Earth {#terra}

On Earth, with air of density 1.225 kg/m³ and the same wind, the overturning torque would be about {{me|0}} kN·m, and the footing would require about {{be|1}} tonnes of concrete. On the planet about {{rr|1}} times more are needed. There are two reasons, and they multiply: the denser air increases the torque of the wind, and the lower gravity reduces the stabilising torque of every tonne of concrete. For this reason, on the ridges of the colony, designers almost always prefer guys, which make use of the strength of steel and of rock instead of weight.

## Gusts {#raffiche}

Kofi asks whether the wind of 45 m/s is to be understood as an average wind or as a gust. Marta explains that the difference matters. The wind of a storm blows in bursts: it alternates gusts of a few seconds with lulls, and a tall, flexible tower, pushed by a gust, bends, sways and may go beyond, for an instant, the deformation that it would have under a constant wind of the same strength. Designers take account of the effect by multiplying the average push by a gust factor, which for light towers is usually between 1.5 and 2. In the estimate, Marta took the design wind already at the level of the gusts recorded, with a margin: the factor is therefore partly included, and the final design will calculate it with the data of the log.

## The choice {#scelta}

With the estimate in hand, Marta chooses the guys. The footing would require taking almost twenty tonnes of concrete up to the crest, along a mountain road that the rovers climb with difficulty; the three anchorages in the rock are made with a drill, three threaded bars and a small amount of mortar. The guys have a maintenance cost: they have to be inspected after every storm and tightened again every year, because cables stretch a little and anchorages may work loose. Marta adds the check to the log of the station, beside the readings of the anemometers.

## The uncertainties {#incertezze}

The estimate depends above all on the design wind, which enters squared: a wind of 50 m/s instead of 45 would increase all the torques by about a quarter. The shape coefficient of lattice towers varies between about 1.5 and 3 depending on the density of the bars and on the direction of the wind, and gusts make the tower sway, with dynamic effects that a static estimate neglects. The order of magnitude, a couple of hundred kN·m at the base, is solid, however, and is enough for choosing between footing and guys.

## Check questions {#controllo}

::: esercizio The wind squared [base]
By how much does the overturning torque change if the design wind passes from 45 to 30 m/s?
>>> soluzione
The torque is proportional to the square of the speed: it is reduced by the factor $(30/45)^2 \approx 0.44$, to less than half.
:::

::: esercizio Lower guys [medio]
If the guys were tied at a height of 10 m instead of 15, with the anchorages still 10 m from the base, how would the horizontal component and the tension of the cable change?
>>> soluzione
The horizontal component becomes $M/10$, one and a half times that of before; the cable makes 45 degrees with the ground, and the tension is the horizontal component divided by $\cos 45°$, about {{t1|1}} kN.
:::
