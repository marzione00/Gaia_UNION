---
id: m18
titolo: [titolo] Orbit problems on {{pianeta}}
sottotitolo: Fifteen problems on three levels, from the period of a low satellite to the minimum period of an orbit, by way of the synchronous orbit, the Hohmann transfer, ellipses, the mass of the star, the rendezvous with the station and the Doppler effect
tipo: problemi
livello: applica
minuti: 90
luogo: base
concetti: circular orbital velocity; orbital period; Kepler's third law; energy of a circular orbit; bond energy; escape velocity; elliptic, parabolic and hyperbolic orbits; low orbits; synchronous orbit; Hohmann transfer; orbital rendezvous
fonti: Book of the galaxy, chapter “Circular orbits”, paragraph “Exercises”; original problems written for this planet
c-gm: g*(R*1000)^2/1e14
c-p1v: sqrt(g*(R*1000)^2/((R+400)*1000))
c-p1t: 2*pi*sqrt(((R+400)*1000)^3/(g*(R*1000)^2))/60
c-p2: (g*(R*1000)^2*(dayH*3600/(2*pi))^2)^(1/3)/1000
c-p4: sqrt(2*g*R*1000)/1000
c-p5t: 2*pi*sqrt((2*R*1000)^3/(g*(R*1000)^2))/60
c-p5g: g/4
c-p6: 500*(g*(R*1000)^2/(2*(R+100)*1000)-g*(R*1000)^2/(2*(R+1000)*1000))/1e6
c-p7a: sqrt(g*(R*1000)^2*(2/((R+300)*1000)-2/(((R+300)+(R+3000))*1000)))-sqrt(g*(R*1000)^2/((R+300)*1000))
c-p7b: sqrt(g*(R*1000)^2/((R+3000)*1000))-sqrt(g*(R*1000)^2*(2/((R+3000)*1000)-2/(((R+300)+(R+3000))*1000)))
c-p7t: p7a+p7b
c-p8p: sqrt(g*(R*1000)^2*(2/((R+200)*1000)-2/(((R+200)+(R+2000))*1000)))
c-p8a: sqrt(g*(R*1000)^2*(2/((R+2000)*1000)-2/(((R+200)+(R+2000))*1000)))
c-p9: a^3/(year/365.25)^2
c-p10: 1.5*2*pi*sqrt(((R+100)*1000)^3/(g*(R*1000)^2))*10/(R+100)
c-p10d: p10*sqrt(g*(R*1000)^2/((R+100)*1000))/1000
c-p11: (sqrt(2)-1)*sqrt(g*(R*1000)^2/((R+100)*1000))
c-p12: 1/(2/(R+1000)-(10000^2)/(g*(R*1000)^2)*1000)
c-p12h: 2*p12-(R+1000)-R
c-p13: sqrt(g*(R*1000)^2/((R+100)*1000))-sqrt(g*(R*1000)^2*(2/((R+100)*1000)-2/((2*R+100)*1000)))
c-p14: 2*pi*sqrt(R*1000/g)/60
c-p15: 400e6*sqrt(g*(R*1000)^2/((R+100)*1000))/299792458/1000
---
## The data {#dati}

All the problems use the planet’s data: radius {{R|0}} km, gravity at the surface {{g|2}} m/s², gravitational parameter $GM \approx {{gm|3}} \times 10^{14}$ m³/s², period of rotation {{dayH|2}} hours. The planet has no atmosphere, and the problems treat it as a layered sphere, neglecting the moons, the star and the flattening, except where the text refers to them.

## How to check a result {#verifica}

Before accepting a number it is best to put it to three tests. Units: a velocity comes out in metres per second, an energy in joules, a period in seconds; a wrong unit reveals a wrong formula. Comparisons: an orbital velocity below the escape velocity, a longer period for a higher orbit, a negative total energy for a bound orbit. Limiting cases: an ellipse with equal pericentre and apocentre must give back the circle.

## Basic level {#base}

::: esercizio The satellite at 400 km [base]
Work out the velocity and the period of a satellite in circular orbit at a height of 400 km.
>>> soluzione
$v = \sqrt{GM/r}$ with $r = (R + 400)$ km gives $v \approx {{p1v|0}}$ m/s; the period $T = 2\pi r/v$ is about {{p1t|1}} minutes.
:::

::: esercizio The synchronous orbit [base]
Find the radius of the planet’s synchronous orbit.
>>> soluzione
From the third law, $r = \sqrt[3]{GM T^2/(4\pi^2)}$ with $T = {{dayH|2}}$ hours: $r \approx {{p2|0}}$ km from the centre.
:::

::: esercizio Nine times farther away [base]
One satellite has an orbital radius nine times that of another. How many times longer is its period, and how many times lower its velocity?
>>> soluzione
The period grows as $r^{3/2}$, and so by $9^{3/2} = 27$ times; the velocity decreases as $r^{-1/2}$, and so by 3 times.
:::

::: esercizio The escape velocity [base]
Work out the escape velocity from the surface of the planet.
>>> soluzione
$v_f = \sqrt{2gR} \approx {{p4|2}}$ km/s.
:::

::: esercizio At a distance of one radius [base]
A satellite goes round on a circular orbit at a height equal to the radius of the planet. What is the gravitational field there, and how long does one turn last?
>>> soluzione
At a distance $2R$ from the centre the field is a quarter of that at the surface, about {{p5g|2}} m/s². The period, with $r = 2R$, is about {{p5t|0}} minutes.
:::

## Intermediate level {#medio}

::: esercizio Climbing higher [medio]
How much energy is needed to take a satellite of 500 kg from a circular orbit at a height of 100 km to one at 1000 km?
>>> soluzione
The difference between the total energies, $GMm/(2r_1) - GMm/(2r_2)$, is about {{p6|0}} MJ.
:::

::: esercizio A Hohmann transfer [medio]
Work out the two firings of a Hohmann transfer from a circular orbit at a height of 300 km to one at 3000 km.
>>> soluzione
With the energy equation for the transfer ellipse, the first firing is about {{p7a|0}} m/s and the second about {{p7b|0}} m/s, for a total of about {{p7t|0}} m/s.
:::

::: esercizio The velocities of an ellipse [medio]
A satellite follows an ellipse with its pericentre at a height of 200 km and its apocentre at 2000 km. Work out the velocities at the pericentre and at the apocentre, and check Kepler’s second law.
>>> soluzione
From the energy equation, $v_p \approx {{p8p|0}}$ m/s and $v_a \approx {{p8a|0}}$ m/s. The ratio between the velocities is equal to the inverse ratio between the distances from the centre, $({{R|0}} + 2000)/({{R|0}} + 200)$, as the conservation of angular momentum requires.
:::

::: esercizio The mass of the star [medio]
The planet goes round its star at {{a|3}} astronomical units in {{year|1}} days. What is the mass of the star in solar masses?
>>> soluzione
With distances in astronomical units and periods in years, the third law gives $M = a^3/T^2$ solar masses: about {{p9|2}}.
:::

::: esercizio Ten kilometres lower [medio]
The shuttle follows a circular orbit 10 km below the orbital station, which is at a height of 100 km. By how many seconds is its period shortened, and how much does it gain at every turn?
>>> soluzione
For small differences, $\Delta T/T \approx \tfrac32 \Delta r/r$: the period is shortened by about {{p10|0}} s. At every turn the shuttle reaches the starting point about {{p10|0}} s before the station, and at the orbital velocity this advance is about {{p10d|0}} km along the orbit.
:::

## Advanced level {#avanzato}

::: esercizio Escaping from orbit [avanzato]
What minimum firing does the orbital station, at a height of 100 km, need to escape from the planet?
>>> soluzione
The velocity has to be raised from the circular one to the escape velocity at the same point, that is multiplied by $\sqrt 2$: the firing is $(\sqrt 2 - 1)v \approx {{p11|0}}$ m/s.
:::

::: esercizio Bound or free [avanzato]
A fragment passes at a height of 1000 km with a velocity of 10 km/s, parallel to the surface. Is it bound to the planet? If so, what maximum height does it reach?
>>> soluzione
The escape velocity at that distance is about 10.5 km/s, and the fragment is bound. From the energy equation, $1/a = 2/r - v^2/GM$, the semi-major axis is about {{p12|0}} km; since the fragment is at the pericentre, the apocentre is $2a - r$, at a height of about {{p12h|0}} km.
:::

::: esercizio Coming down from the station [avanzato]
A capsule leaves the orbital station at a height of 100 km and brakes to enter an ellipse with its pericentre at the surface of the planet. By how much must it brake?
>>> soluzione
The velocity at the apocentre of the ellipse between $R + 100$ km and $R$, subtracted from the circular velocity, gives a braking of about {{p13|0}} m/s. On the airless planet the capsule reaches the ground at almost eight kilometres per second, and the landing requires a second braking, much greater, with the engines.
:::

::: esercizio The minimum period [avanzato]
Show that the period of a satellite skimming the surface of a spherical planet depends only on the mean density of the planet, and work it out for {{pianeta}}.
>>> soluzione
With $M = \tfrac43\pi R^3\rho$, $T = 2\pi\sqrt{R^3/GM} = \sqrt{3\pi/(G\rho)}$, from which the radius has vanished. For the planet, $T = 2\pi\sqrt{R/g} \approx {{p14|1}}$ minutes, the shortest period possible for an orbit around {{pianeta}}.
:::

::: esercizio The Doppler shift of the station [avanzato]
The orbital station transmits at 400 MHz. What is the maximum Doppler shift that an aerial on the ground can measure?
>>> soluzione
The shift is $f v_r/c$, and the radial velocity is at most the orbital velocity, reached only in the direction of the horizon: at most about {{p15|1}} kHz. In practice, because of the curvature of the trajectory seen from the ground, the measured value is a little smaller.
:::
