---
id: m14
titolo: Where Kepler ends
sottotitolo: Among the ruins of the camp of the first expedition, the diary of a lost radio buoy becomes the occasion for listing the assumptions of Kepler’s orbits and estimating when they give way, from the flattening of the planet to the moons, from the star to the Lagrange points, as far as relativity
tipo: limiti
livello: approfondisci
minuti: 40
luogo: sito:spedizione
concetti: perturbations and the three-body problem; Lagrange points; low orbits; synchronous orbit; Kepler's third law; Kepler's laws
fonti: Book of the galaxy, chapter “Circular orbits”, paragraph “Perturbations, three bodies and Lagrange points”; J.-L. Lagrange, “Essai sur le problème des trois corps” (1772); H. Poincaré, “Sur le problème des trois corps et les équations de la dynamique”, Acta Mathematica 13 (1890); the diary of the expedition is invented
c-ms: a^3/(year/365.25)^2
c-mp: g*(R*1000)^2/6.674e-11/1e24
c-rh: a*1.496e8*((g*(R*1000)^2/6.674e-11)/(3*ms*1.989e30))^(1/3)/1e6
c-rh2: rh/2
c-th: 2*pi*sqrt(((R+100)*1000)^3/(g*(R*1000)^2))/60
c-gr: 6*pi*g*(R*1000)^2/(299792458^2*(R+100)*1000)*(365.25*1440/th)*206265
c-pr: 9.1*Lstar/a^2
---
## The diary of the buoy {#diario}

The camp of the first expedition is a levelled area to the west of {{colonia}}, where the crew put up the first pressurised tents before digging the domes. Today the foundations remain, a few frames bent by meteorites and a burst container. In the container, years ago, a logbook was found, and Sigrid Holm uses it every year for a lesson that she calls “where Kepler ends”.

One of the pages of the diary tells the story of a radio buoy. Before going down, the crew had left on a high orbit, out of the reach of the moons, a small transmitter that was to signal the position of the planet to arriving ships. The orbit, calculated with Kepler’s laws, was circular and stable. After three years the buoy had an elongated orbit; after five, its signal went out. Later calculations showed that the moons and the star had deformed its orbit until they brought it to a close encounter with the outermost moon, which had thrown it out of the planet’s system.

The story of the buoy helps Sigrid to list the assumptions of Kepler’s laws, and to show that each of them, in a practical case, sooner or later gives way.

## First assumption: a perfectly spherical planet {#sfera}

Kepler’s laws hold for a satellite attracted by a point, or by a sphere with uniform layers, which by the shell theorem attracts like a point. A planet that rotates, however, is a little flattened at the poles and bulging at the equator, and the bulge attracts the satellite towards the equatorial plane. The main effect is a slow rotation of the plane of the orbit around the axis of the planet, the precession of the nodes, the more rapid the lower the orbit.

On Earth the precession of the nodes is used for a particular orbit, the sun-synchronous orbit: by choosing the height and the inclination with care, the plane of the orbit rotates by about one degree a day, the same angle by which the Earth advances along its orbit around the Sun. A satellite on this orbit always passes above every place at the same local time, and its photographs always have the same lighting. A perturbation, suitably exploited, becomes a tool.

## Second assumption: two bodies only {#due}

Kepler’s laws describe two isolated bodies. Around the planet, however, two moons go round, and the planet itself goes round a star of about {{ms|2}} solar masses. Every body added exerts on the satellite one more force, which for low satellites is extremely small compared with that of the planet and for high ones becomes comparable.

The three-body problem, unlike the two-body problem, has no general solution in closed form. In 1889 King Oscar II of Sweden awarded a prize to a memoir by Henri Poincaré on the problem; during the revision an error emerged, and in the corrected version, published in 1890, Poincaré discovered that in certain conditions the trajectories of three bodies are extremely sensitive to the initial data: two satellites that start from almost the same point, with almost the same velocity, may end up on completely different orbits. It is the phenomenon that today is called chaos. The radio buoy of the diary is an example of it: an error of a few metres per second in its initial velocity would have radically changed the date and the outcome of its encounter with the moon.

## How far the planet rules {#hill}

Far from the planet, the attraction of the star and that of the planet become comparable. The region in which the planet manages to hold a satellite against the attraction of the star is called the Hill sphere, and its radius is estimated with

$$r_H \approx a \sqrt[3]{\frac{m}{3M_\star}},$$

where $a$ is the distance of the planet from the star, $m$ its mass and $M_\star$ that of the star. For the planet, with a mass of {{mp|2}} × 10²⁴ kg, a distance of {{a|2}} astronomical units and a star of {{ms|2}} solar masses, the Hill radius is about {{rh|1}} million kilometres. Numerical simulations show that stable orbits lie well inside this sphere, in general within half of the radius, here about {{rh2|1}} million kilometres. Farther out, a satellite of the planet becomes, sooner or later, a satellite of the star.

## The Lagrange points {#lagrange}

The three-body problem does, however, have some exact solutions. In 1772 Joseph-Louis Lagrange proved that, if two bodies go round each other on circular orbits, there are five points where a small third body stays still with respect to them, rotating with the system. Three points lie on the straight line that joins the two bodies and are unstable: a satellite that moves away a little tends to move away more and more, and to stay there it has to correct its position often. The other two, at the vertices of two equilateral triangles with the two bodies, are stable if the mass of the larger body is more than about twenty-five times that of the smaller body. For more than a century those points remained a mathematical result; in 1906 Max Wolf discovered the asteroid 588 Achilles near one of the triangular points of Jupiter, the first of the so-called Trojan asteroids.

For the colony, the Lagrange points between the planet and the star are ideal places for a solar observatory or for a store of propellant, which stays in position with few manoeuvres. Those between the planet and each moon are harder to use, because the two moons perturb each other.

## Third assumption: Newton’s gravity {#relativita}

The last assumption is Newton’s theory itself. General relativity, formulated by Einstein in 1915, predicts that an elliptical orbit rotates slowly in its plane even in the absence of other bodies. For Mercury the additional rotation is about 43 arcseconds per century, the discrepancy that nineteenth-century astronomy could not explain. For a satellite on a slightly elliptical orbit at the height of the orbital station, which completes a turn every {{th|1}} minutes, the relativistic rotation of the ellipse is about {{gr|0}} arcseconds a year: an effect that can be measured with precision instruments, and that is irrelevant for the navigation of the shuttle.

## A force without mass: light {#luce}

Among the perturbations there is one that gravitation ignores altogether: the pressure of light. A photon carries momentum, and a surface that absorbs it or reflects it receives a small push. At the distance of the Earth from the Sun, a surface that reflects all the light received undergoes a pressure of about 9 micropascals; at the distance of the planet from its star, with a flux of light of about {{flux|2}} times the one that reaches the Earth, the pressure is about {{pr|1}} micropascals. It is a tiny force, but it acts all the time, and for a light object with a large surface, like a thin sail or the mirror imagined by Dmitri in the greenhouses, it ends up counting as much as the moons.

The pressure of light, which for satellites is a disturbance, is also an engine. In 2010 the Japanese probe IKAROS unfolded in interplanetary space an extremely thin plastic sail, about twenty metres across from one corner to the other, and showed that it could change its own trajectory using only the light of the Sun. The push was about one thousandth of a newton, but without any consumption of propellant; over long times a sail accumulates variations in velocity that a rocket would pay for with tonnes of fuel.

## The balance {#bilancio}

Sigrid sums up the lesson in a ranking, from the lowest orbits to the highest. For a satellite close to the planet, the most important correction comes from the flattening; for a synchronous satellite, from the moons and from the star; for a distant satellite, the attraction of the star becomes the main force, and Kepler’s laws around the planet lose their meaning. In all cases, Kepler’s orbits remain the starting point: perturbations are calculated as small corrections to an ellipse, and the buoy of the diary would have been saved with a few manoeuvres a year, if someone had foreseen the drift.

## Check questions {#controllo}

::: esercizio The Earth’s Hill sphere [medio]
Estimate the radius of the Earth’s Hill sphere, with $m/M_\odot \approx 3 \times 10^{-6}$ and $a = 1.5 \times 10^{8}$ km.
>>> soluzione
$r_H \approx 1.5 \times 10^8 \times (10^{-6})^{1/3} = 1.5 \times 10^8 \times 10^{-2} = 1.5 \times 10^6$ km, about one and a half million kilometres: the Moon, at 384,000 km, is well inside.
:::

::: esercizio The chaos of the buoy [avanzato]
Why would a very precise numerical calculation of the orbit of the buoy, repeated with the same initial conditions, always give the same result, and nevertheless its long-term prediction would remain unreliable?
>>> soluzione
Because the system is deterministic: the same initial conditions produce the same trajectory. But the real initial conditions are known with an error, and in a chaotic system the error grows exponentially over time, until it makes the prediction meaningless.
:::
