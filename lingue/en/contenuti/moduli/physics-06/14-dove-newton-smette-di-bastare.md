---
id: m14
titolo: Where Newton stops being enough
sottotitolo: Velocities close to that of light, objects as large as an atom, frames that rotate and forces that travel, read in the navigation logs of an old probe
tipo: limiti
livello: approfondisci
minuti: 40
luogo: sito:sonda
concetti: limits of the Newtonian model; inertial reference frames; third law and interaction pairs; second law of dynamics; inertial mass
fonti: Book of the galaxy, chapter “Forces and Newton’s laws”, paragraph “How far the Newtonian model holds”; U. Le Verrier, Théorie du mouvement de Mercure, Annales de l’Observatoire de Paris (1859); A. Einstein, Erklärung der Perihelbewegung des Merkur aus der allgemeinen Relativitätstheorie, Sitzungsberichte der Preußischen Akademie der Wissenschaften (1915); N. Ashby, Relativity in the Global Positioning System, Living Reviews in Relativity (2003); R. P. Feynman, R. B. Leighton, M. Sands, The Feynman Lectures on Physics, volume II, chapter 27
c-gam1: 1/sqrt(1-0.1^2)
c-gam5: 1/sqrt(1-0.5^2)
c-gam9: 1/sqrt(1-0.9^2)
c-gsonda: (1/sqrt(1-(50000/2.99792458e8)^2)-1)
c-lel: 6.626e-34/(9.109e-31*1e6)*1e9
c-lrov: 6.626e-34/(900*1)
c-ms: a^3/(year/365.25)^2
c-prec: 6*pi*1.32712e20*(a^3/(year/365.25)^2)/(2.99792458e8^2*a*1.495979e11)*(36525/year)*206264.8
---
## The log of the probe {#sonda}

On the eastern plateau, half a day’s walk from the colony, lies an automatic probe that arrived decades before the settlers, when the system was still only a red dot in the catalogues. The colony’s team recovered its on-board memory, and Yusuf Demir had the workshop apprentices read it for a precise reason. The navigation program of the probe calculated its trajectory with Newton’s laws, and was accurate enough to set it down a few kilometres from the point expected; at four points, however, the program added corrections that Newton’s laws do not predict. Those four points mark the boundaries of the Newtonian model.

## First boundary: very high velocities {#velocita}

The second law, in the form $\vec F = m\,\vec a$, implies that a constant force, applied for long enough, brings a body to arbitrarily large velocities. Special relativity, formulated by Einstein in 1905, states instead that no body with mass reaches the speed of light, $c \approx 3.00 \times 10^8$ m/s. The second law remains valid in a more general form, as a link between the force and the variation of momentum, provided momentum is written as $\vec p = \gamma\, m\, \vec v$, with the factor

$$ \gamma = \frac{1}{\sqrt{1 - v^2/c^2}} . $$

The factor $\gamma$ measures how far Newton’s mechanics departs from relativistic mechanics. At a tenth of the speed of light it is about {{gam1|4}}, a correction of half a percentage point; at half the speed of light it is about {{gam5|3}}; at nine tenths it exceeds 2, with about {{gam9|2}}. At the cruising speed of the probe, about 50 km/s, $\gamma$ differs from 1 by about {{gsonda}}: such a small quantity that the navigation program could ignore it in the dynamics.

In the calculation of time, instead, the same program had to take account of it. The on-board clocks of a fast probe, far from the star, run at a rate different from those of the base that follows it, through the combined effect of velocity and gravity. The best-known case on Earth is that of the GPS satellites: according to Neil Ashby’s analysis, their clocks gain about 38 microseconds a day compared with those on the ground, and without a correction the error on position would grow by about ten kilometres a day.

## Second boundary: very small sizes {#piccolo}

Newton’s laws describe bodies that have, at every instant, a definite position and velocity, and follow a trajectory. On the scale of atoms this description ceases to work. Quantum mechanics associates with every particle a wavelength, the de Broglie wavelength, equal to Planck’s constant divided by the momentum: when the wavelength is comparable with the size of the region in which the particle moves, the concept of trajectory loses its meaning.

An electron that moves at a million metres per second has a wavelength of about {{lel|2}} nanometres, comparable with the size of an atom: inside an atom, the electron behaves like a wave, and Newton’s mechanics gives results that are wrong even in order of magnitude. The colony’s rover, 900 kilograms at one metre per second, has a wavelength of about {{lrov}} metres, billions of billions of times smaller than an atomic nucleus: for the rover quantum mechanics and Newton’s coincide, and using the second is entirely legitimate. The circuits of the probe, instead, worked thanks to quantum phenomena, and no Newtonian calculation could have designed them.

## Third boundary: accelerated frames {#riferimenti}

Newton’s laws hold in inertial reference frames, those in which a body free from forces moves with uniform straight-line motion. A frame fixed to the ground of {{pianeta}} is inertial only approximately, because the planet rotates on itself and orbits around the star. In a rotating frame, bodies seem subject to forces that no other body exerts, the centrifugal force and the Coriolis force, and for these forces the third law finds no reaction.

For most of the problems of the workshop, the effect is negligible. At the equator of {{pianeta}}, with a period of rotation close to a day of about {{dayH|1}} hours, the centrifugal acceleration is a few thousandths of that of gravity. For the probe, which was travelling millions of kilometres, the navigation program worked in a frame centred on the star and oriented on the distant stars, the best available approximation to an inertial frame.

## Fourth boundary: strong gravity and orbits that rotate {#gravita}

Newton’s law of gravitation predicts that an isolated planet around a star travels along a fixed ellipse, which always returns identical to itself. The perturbations of the other planets make the ellipse rotate slowly, and the point of closest distance from the star, the periastron, which for the planets of the Sun is called the perihelion, advances at every turn. In 1859 Urbain Le Verrier showed that the perihelion of Mercury advances more than the perturbations of the other planets explain. The excess, in the modern estimate, is about 43 arcseconds per century. In November 1915 Einstein calculated the advance predicted by general relativity, his new theory of gravity, and found exactly that excess.

The relativistic correction grows when the orbit is tight and the star is massive. {{pianeta}} orbits at about {{a|3}} astronomical units from a star of type {{stella}}, with a mass of about {{ms|2}} solar masses, and completes a turn in about {{year|1}} days. For an almost circular orbit, the formula of general relativity predicts an advance of the periastron of about {{prec|0}} arcseconds per century, several times that of Mercury. The probe’s program included it in the ephemerides of the planet.

## A crack in the third law {#terzo}

A last limit concerns the third law, and it is the subtlest. The law states that the forces of a pair are equal and opposite at every instant. If two distant bodies interact through a field, the information about the displacement of one of the two reaches the other at the speed of light, with a delay. Between two moving electric charges, the magnetic forces turn out in general to be different in magnitude or in direction, and the third law, in its Newtonian form, fails. As Feynman’s lectures explain, the conservation of momentum survives, provided a momentum is attributed to the electromagnetic field as well. The third law is the reflection, for instantaneous and contact interactions, of a more general law.

## What remains {#resta}

The four boundaries enclose a very vast territory: all bodies larger than a molecule, slower than a few per cent of the speed of light, in weak gravitational fields. In that territory live the machines of the workshop, people’s bodies, rovers, cranes, bridges and almost all of engineering. Later theories include Newton’s as a limiting case, and reproduce it accurately where it works.

::: esercizio The factor of the probe [medio]
With a velocity of 50 km/s, work out $v/c$ and explain why $\gamma - 1$ is about $\tfrac12 (v/c)^2$ when the velocity is small compared with that of light.
>>> soluzione
$v/c \approx 1.67 \times 10^{-4}$. For small $x$, $1/\sqrt{1-x} \approx 1 + x/2$; with $x = v^2/c^2$ we obtain $\gamma - 1 \approx \tfrac12 (v/c)^2 \approx 1.4 \times 10^{-8}$.
:::

::: esercizio Mercury with the same formula [avanzato]
The relativistic advance of the perihelion, for an almost circular orbit, is $6\pi G M/(c^2 a)$ radians per turn. With $GM = 1.327 \times 10^{20}$ m³/s² for the Sun, $a = 5.79 \times 10^{10}$ m and a period of 88.0 days, estimate the advance of Mercury in arcseconds per century.
>>> soluzione
Per turn: $6\pi \times 1.327 \times 10^{20} / (8.99 \times 10^{16} \times 5.79 \times 10^{10}) \approx 4.81 \times 10^{-7}$ rad. In a century there are about 415 turns, and the total is about $2.0 \times 10^{-4}$ rad, that is about 41 arcseconds. The eccentricity of Mercury’s orbit, neglected here, brings the value to about 43.
:::
