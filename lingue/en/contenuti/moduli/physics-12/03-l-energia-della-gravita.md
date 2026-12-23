---
id: m03
titolo: The energy of gravity
sottotitolo: Potential energy and gravitational potential, the velocity with which the planet is left behind, the reason why the air keeps carbon dioxide and loses hydrogen, tides as differences in attraction and the equivalence principle, discussed at the outpost on the summit of the island
tipo: capitolo
livello: approfondisci
minuti: 60
luogo: sito:avamposto
concetti: gravitational potential; gravitational potential energy; escape velocity; tides; equivalence principle; gravitational field; variation of the field with altitude
fonti: Book of the galaxy, chapter “Gravitation”, paragraphs “Gravitational potential and energy”, “Tides, gravitational gradients and Roche limit” and “The limits of Newtonian gravitation”; D. C. Catling, J. F. Kasting, Atmospheric Evolution on Inhabited and Lifeless Worlds (Cambridge University Press, 2017), on the escape of atmospheres
c-ph: g*R*1000/1e6
c-ve: sqrt(2*g*R*1000)/1000
c-ek: g*R*1000/1e6
c-vc: sqrt(3*8.314*T/0.044)
c-vh: sqrt(3*8.314*T/0.002)
c-ms: (a^3/(year/365.25)^2)
c-h1: 1000^2/(2*g)/1000
c-h2: (1/(1/(R*1000)-1000^2/(2*g*(R*1000)^2))-R*1000)/1000
c-ts: (a^3/(year/365.25)^2)/a^3
---
## Questions from the outpost {#avamposto}

The outpost on the summit of the main island, above {{colonia}}, houses the small ramp from which Bao Tran launches the sounding rockets that measure the high-altitude wind. The rockets climb for some tens of kilometres and fall back into the sea. Mateus Ribeiro, who helps to recover them, asks Bao how fast a rocket would have to go in order never to fall back. The answer requires passing from force to energy, and treating gravity over distances that are large compared with the radius of the planet, where the formula $mgh$ ceases to hold.

## Potential energy {#energia}

For small displacements near the surface, the field is almost uniform, and the work needed to raise a body of mass $m$ by a height $h$ is $mgh$. Over large distances the field decreases with the square of the distance from the centre, and the work is calculated by adding up the contributions of many small stretches, each with its own field. The result is a potential energy

$$ U(r) = -\frac{G M m}{r} , $$

where $r$ is the distance from the centre of the planet. The zero is chosen at infinity, where the attraction vanishes; at every finite distance the potential energy is negative, because to take the body to infinity work has to be supplied to it. Near the surface, the difference in $U$ between two close heights reduces to $mgh$, as it must: the formula of motion in uniform fields is a particular case.

The potential energy per unit mass is called gravitational potential, $\phi = -GM/r$, and is measured in joules per kilogram. At the surface of the planet it is $-gR$, about −{{ph|1}} million joules per kilogram.

## The escape velocity {#fuga}

A body launched upwards slows down, because its kinetic energy is transformed into potential energy. If the initial kinetic energy is less than $GMm/R$, the body stops at a certain distance and falls back; if it is greater, it reaches infinity with some velocity left over. The boundary is the escape velocity:

$$ \tfrac12 m v_\text{f}^2 = \frac{G M m}{R} \quad\Longrightarrow\quad v_\text{f} = \sqrt{\frac{2GM}{R}} = \sqrt{2 g R} . $$

For the planet it is about {{ve|2}} km/s, against the 11.2 km/s of the Earth. It does not depend on the mass of the body or on the direction of the launch, provided the trajectory does not meet the ground, and it neglects air resistance. For every kilogram to be freed from the planet about {{ek|1}} million joules are needed, a little less than the chemical energy that a kilogram of kerosene releases on burning; but a rocket also has to accelerate the propellant that it has not yet burned, and for this reason rockets are made of stages that separate one after another.

Bao points out to Mateus that the sounding rockets of the outpost, which climb up to 40 km with an initial velocity of about one kilometre per second, are a very long way from escape: energy grows with the square of the velocity, and to leave the planet more than seventy times as much would be needed.

## A well to climb out of {#pozzo}

For Mateus, Bao draws the potential of the planet as a well: a curve that climbs from the value at the surface towards the zero of infinity, steep near the planet and flatter and flatter far away. Every body on the surface is at the bottom of the well, and to leave it has to climb its walls. The depth of the well, $gR$, measures how much it costs, per kilogram, to get free of the planet: about {{ek|0}} million joules here, about 62 on Earth, less than 3 on the Earth’s Moon. The colony chose its planet well, Bao observes: launching a load into space costs little more than half of what it would cost from Earth, and a ship can return to orbit with less propellant.

## Why the air stays {#aria}

Escape velocity also explains the composition of the air. The molecules of a gas move in all directions with typical velocities that depend on the temperature and on the mass of the molecule. At 12 degrees, a molecule of carbon dioxide moves on average at about {{vc|0}} m/s, a molecule of hydrogen at about {{vh|0}} m/s. The fastest, in the highest and most rarefied layers of the atmosphere, where collisions are rare, may escape into space. An empirical rule says that a planet holds a gas for billions of years if its escape velocity exceeds the typical velocity of the molecules of that gas by about six times. The planet, with its 8.5 km/s, easily holds carbon dioxide, nitrogen and water vapour, and has lost its free hydrogen, like the Earth. The upper layers of the atmosphere are hotter than the surface, and the rule has to be applied with their temperatures; for hydrogen the result stays the same.

## Tides {#maree}

In the evening, on the jetty, Mateus watches the water of the strait rising. Bao explains to him that the tide depends on the difference in the moon’s attraction between one point of the planet and another, more than on the attraction itself. The moon attracts the side of the planet facing it a little more than the centre, and the centre a little more than the opposite side. With respect to the centre, which falls towards the moon with its average acceleration, the water on the near side is pulled towards the moon and that on the opposite side lags behind: two opposite bulges form. For a body of mass $M$ at a distance $r$, the difference in acceleration between two points at a distance $L$ along the joining line is about

$$ \Delta g \approx \frac{2 G M L}{r^3} . $$

The effect decreases with the cube of the distance, faster than the attraction. On Earth, for this reason, the Moon produces tides more than twice as strong as those of the Sun, which nevertheless attracts it with a much greater force. On the planet the star is far away: from the length of the year and the distance from the star it turns out that the star has a mass of about {{ms|2}} times that of the Sun, and its tide, compared with that of the Sun on Earth, is only about {{ts|2}} times as strong. The tides of the strait are almost all the work of the moon.

## When the tide breaks things {#roche}

Tides can do more than raise water. A satellite held together only by its own gravity, like a heap of rocks or a fluid body, undergoes from the planet a tide that tends to stretch it; if it comes too close, the difference in attraction between its two faces exceeds its own gravity, and the satellite breaks up. The critical distance is called the Roche limit, after the French mathematician who calculated it in the nineteenth century, and for a fluid body it is about two and a half times the radius of the planet, multiplied by the cube root of the ratio between the density of the planet and that of the satellite. The rings of Saturn lie within the Roche limit of the planet, where matter cannot gather into a moon. In 1992 the comet Shoemaker-Levy 9, passing extremely close to Jupiter, broke into about twenty fragments, which two years later fell onto the planet. The limit holds for bodies without cohesion: a stone or an artificial satellite, held together by the strength of the material, survive even much closer in.

## The equivalence principle {#equivalenza}

Mateus asks why astronauts in orbit float, if the field, at a few hundred kilometres, is almost the same as at the ground. Bao answers him with the principle from which Einstein started. Since all bodies fall with the same acceleration, a laboratory in free fall and everything that it contains fall together: inside, no local experiment reveals the field, and bodies seem to have no weight. Conversely, an accelerated laboratory in space, far from every planet, reproduces inside itself the effects of a gravitational field. Gravity and acceleration, locally, are indistinguishable.

The important word is locally. In a large laboratory, two spheres in free fall at some distance from each other slowly approach, because they fall towards the centre of the planet along directions that converge; a sphere lower down moves away from one higher up, because it is attracted a little more. These are tidal effects, and no change of frame eliminates them: they reveal the true presence of a mass that attracts. In general relativity, they are the trace of the curvature of space-time.

## What to take with you {#portare}

The gravitational potential energy of a body is $-GMm/r$, with the zero at infinity; near the surface it reduces to $mgh$. The escape velocity, $\sqrt{2GM/R}$, is the one that is enough to take a body to infinity, and it also decides which gases a planet holds. Tides are differences in attraction between different points, and decrease with the cube of the distance. The equivalence principle identifies gravity and acceleration locally, and tidal effects mark its limit. The book develops these themes in the paragraphs [“Gravitational potential and energy”](unit:physics-12#s-4-5) and [“Tides, gravitational gradients and Roche limit”](unit:physics-12#s-4-11).

## Check questions {#controllo}

::: esercizio Escaping from the Moon [base]
With a mass of $7.35 \times 10^{22}$ kg and a radius of 1737 km, what is the escape velocity from the Earth’s Moon?
>>> soluzione
$v = \sqrt{2 \times 6.67 \times 10^{-11} \times 7.35 \times 10^{22}/1.737 \times 10^6} \approx 2.4$ km/s.
:::

::: esercizio The sounding rocket [medio]
A sounding rocket is launched vertically at 1.0 km/s from the surface of the planet. What height would it reach without air, using first $mgh$ and then the exact potential energy?
>>> soluzione
With $mgh$: $h = v^2/(2g)$, about {{h1|0}} km. With the exact energy: $1/r = 1/R - v^2/(2GM)$, which gives a height of about {{h2|0}} km, a little greater, because the field decreases on the way up.
:::

::: esercizio The tide at twice the distance [medio]
If the moon were twice as far away, how would its attraction on the planet and the tide that it raises change?
>>> soluzione
The attraction would be reduced to a quarter, the tide to an eighth.
:::
