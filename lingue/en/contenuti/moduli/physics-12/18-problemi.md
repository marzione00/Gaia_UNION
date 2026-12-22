---
id: m18
titolo: [titolo] Gravitation problems on {{pianeta}}
sottotitolo: Fifteen problems on three levels, from the attraction between two spheres to the escape velocity, by way of weight at height, the mass of the star, the field inside the planet, tides, satellites and clocks in orbit
tipo: problemi
livello: applica
minuti: 90
luogo: base
concetti: law of universal gravitation; gravitational constant; superposition of fields; gravitational field; mass and weight; shell theorem; surface gravity; variation of the field with altitude; field inside a planet; gravitational potential; gravitational potential energy; escape velocity; tides; equivalence principle; limits of Newtonian gravitation
fonti: Book of the galaxy, chapter “Gravitation”, paragraph “Exercises”; original problems written for this planet
c-gm: g*(R*1000)^2/1e14
c-p3: 80*g*(R/(R+R))^2
c-p4: g*(R/(R+2000))^2
c-p5: g/2
c-p7: sqrt(2*g*R*1000*(1-R/(R+1000)))
c-p8: sqrt(g*(R*1000)^2/((R+500)*1000))
c-p8t: 2*pi*(R+500)*1000/sqrt(g*(R*1000)^2/((R+500)*1000))/60
c-p9: 4*pi^2*(1.5e11)^3/(6.6743e-11*(365.25*86400)^2)/1e30
c-p11b: (g*(R*1000)^2*(dayH*3600/(2*pi))^2)^(1/3)/1000-R
c-p12: 2*pi*sqrt(R*1000/g)/60
c-p13: sqrt(g*R*1000)/1000
c-p15: g*R*1000/(2.998e8)^2*86400*1e6
c-mm: g*(R*1000)^2/6.6743e-11/1e24
c-dm: (g*(R*1000)^2/6.6743e-11)/(4/3*pi*(R*1000)^3)/1000
---
## Before you start {#uso}

The problems use the planet’s data: a surface field of {{g|2}} m/s², a radius of {{R|0}} km and a product $GM$ of about {{gm|2}} × 10¹⁴ m³/s². Where it is needed, $G = 6.674 \times 10^{-11}$ N·m²/kg². The planet is treated as a layered sphere, and the rotation and the air are neglected, unless the text says otherwise.

## How to check the results {#controllo-risultati}

Every result can be checked with two questions. The first concerns units: a field must come out in metres per second squared, a potential in joules per kilogram, a velocity in metres per second; if it is not so, there is an error in the formula. The second concerns the order of magnitude: a field at height must be smaller than that at the ground, an orbital velocity smaller than the escape velocity, the force between common objects tiny compared with their weight. A result that contradicts one of these expectations has to be checked again before it is written down.

## Basic level {#base}

::: esercizio Two lead spheres [base]
Two lead spheres of 50 kg each have their centres 40 cm apart. With what force do they attract each other?
>>> soluzione
$F = 6.674 \times 10^{-11} \times 2500/0.16 \approx 1.0 \times 10^{-6}$ N.
:::

::: esercizio The tripled distance [base]
The force between two bodies is 9 N. What is it if the distance triples? And if, at the same time, one of the two masses doubles?
>>> soluzione
With the tripled distance, $9/9 = 1$ N. Doubling one mass, 2 N.
:::

::: esercizio Weight at a height of one radius [base]
How much does an astronaut of 80 kg weigh at a height equal to the radius of the planet, that is at a distance from the centre of two radii?
>>> soluzione
The field is a quarter of that at the surface: the weight is about {{p3|0}} N.
:::

::: esercizio The field at 2000 km [base]
What is the gravitational field of the planet at a height of 2000 km?
>>> soluzione
$g\,(R/(R+h))^2$, about {{p4|2}} m/s².
:::

::: esercizio The field at half the radius [base]
In an ideal planet of uniform density, with the same surface field as the colony’s planet, what would be the field halfway between the surface and the centre?
>>> soluzione
Inside a uniform sphere the field is proportional to the distance from the centre: at half the radius it is half, about {{p5|2}} m/s².
:::

## Intermediate level {#medio}

::: esercizio The mass from the field [medio]
Find the mass of the planet from its surface field and its radius, and its mean density.
>>> soluzione
$M = gR^2/G$, about {{mm|2}} × 10²⁴ kg. The volume is $\tfrac43\pi R^3$, and the density about {{dm|2}} g/cm³.
:::

::: esercizio The rocket that climbs to a thousand kilometres [medio]
With what minimum velocity must a rocket be launched vertically for it to reach, without engines on after the launch, a height of 1000 km?
>>> soluzione
From the conservation of energy: $\tfrac12 v^2 = GM(1/R - 1/(R+h)) = gR\,(1 - R/(R+h))$, and so $v$ about {{p7|0}} m/s.
:::

::: esercizio The satellite at 500 km [medio]
What velocity must a satellite have on a circular orbit at a height of 500 km? How long does one turn last?
>>> soluzione
$v = \sqrt{GM/(R+h)}$, about {{p8|0}} m/s. The period is the circumference divided by the velocity, about {{p8t|0}} minutes.
:::

::: esercizio The mass of the Sun [medio]
With the Earth–Sun distance of $1.5 \times 10^{11}$ m and the year of 365.25 days, find the mass of the Sun.
>>> soluzione
$M = 4\pi^2 a^3/(GT^2)$, about {{p9|2}} × 10³⁰ kg.
:::

::: esercizio Comparing tides [medio]
A satellite A has twice the mass of a satellite B and is at twice the distance from the planet. Which of the two produces the stronger tide?
>>> soluzione
The tide is proportional to $M/r^3$: for A it is $2/8 = 1/4$ of that of B. Satellite B, lighter but closer, produces the stronger tide.
:::

::: esercizio The orbit that follows the day [medio]
At what height would a satellite on a circular equatorial orbit go round in a time equal to one day of the planet, staying still above the same point?
>>> soluzione
From the third law, $r^3 = GM\,T^2/(4\pi^2)$ with $T$ equal to the day of {{dayH|1}} hours. This gives a height of about {{p11b|0}} km.
:::

## Advanced level {#avanzato}

::: esercizio The tunnel through the planet [avanzato]
In an ideal planet of uniform density a straight tunnel is dug through the centre. Show that a body dropped into the tunnel, without friction, oscillates with harmonic motion, and work out the period with the field of the planet.
>>> soluzione
Inside the uniform sphere the field is $g\,r/R$, directed towards the centre: a restoring force proportional to the distance, like that of a spring. The motion is harmonic with angular frequency $\sqrt{g/R}$ and period $2\pi\sqrt{R/g}$, about {{p12|0}} minutes, the same as that of a satellite skimming the surface.
:::

::: esercizio The velocity of a satellite skimming the surface [avanzato]
Compare the velocity of a satellite on a circular orbit skimming the surface with the escape velocity. What relation is there between the two?
>>> soluzione
The skimming satellite has $v = \sqrt{gR}$, about {{p13|2}} km/s; the escape velocity is $\sqrt{2gR}$, greater by the factor $\sqrt2$.
:::

::: esercizio Superposition between two spheres [avanzato]
Two spheres of 100 kg are fixed 1 m apart. A small sphere of 1 kg is placed on the straight line that joins them, 50 cm from both. What resultant force does it receive? And if it is moved to 25 cm from one and 75 cm from the other?
>>> soluzione
At the centre each sphere attracts the small one with $F = G \times 100 \times 1/0.25 \approx 2.7 \times 10^{-8}$ N, and the two attractions, equal and opposite, cancel each other. At 25 cm and 75 cm: $G \times 100\,(1/0.0625 - 1/0.5625) \approx 9.5 \times 10^{-8}$ N, towards the nearer sphere.
:::

::: esercizio The distant clock [avanzato]
By how much do clocks in a base in a very high orbit differ from those at the surface, because of gravity alone, if the motion of the base is neglected? Use the difference in potential between the surface and infinity.
>>> soluzione
The relative difference in rate is $gR/c^2$; in one day it corresponds to about {{p15|1}} millionths of a second: the distant clock runs ahead.
:::
