---
id: m15
titolo: Planets inside the atom
sottotitolo: In front of the crystals that change colour under the lamp, the astronomer and the student follow the path that led the physicists of the twentieth century to imagine the atom as a planetary system, and the point where the analogy with orbits broke
tipo: ponte
livello: approfondisci
minuti: 35
luogo: raro:cristalli
concetti: Kepler's laws; circular orbital velocity; energy of a circular orbit; bond energy; orbital period; elliptic, parabolic and hyperbolic orbits
fonti: Book of the galaxy, chapter “Circular orbits”, paragraphs “Kepler’s three laws” and “Energy of orbits and escape velocity”; E. Rutherford, “The Scattering of α and β Particles by Matter and the Structure of the Atom”, Philosophical Magazine 21 (1911); N. Bohr, “On the Constitution of Atoms and Molecules”, Philosophical Magazine 26 (1913)
c-vs: sqrt(g*(R*1000)^2/((R+100)*1000))/1000
c-ts: 2*pi*sqrt(((R+100)*1000)^3/(g*(R*1000)^2))/60
c-eb: g*(R*1000)^2/(2*(R+100)*1000)/1e6
c-rr: round(2.393e12/(g*(R*1000)^2/(2*(R+100)*1000))/1000)*1000
---
## The crystals {#cristalli}

The crystals of Terfen, two hours’ walk from {{colonia}}, are columns of transparent gypsum several metres long, which came to the surface when erosion opened the cavity in which they had grown. In the light of the star they are almost colourless; under the ultraviolet lamp that Adaeze Okafor carries with her, some areas light up with a faint glow, white and pale blue. Dmitri Volkov asks where that light comes from, and Adaeze answers that it comes from traces of other substances trapped in the gypsum during its growth: their electrons absorb the invisible light and re-emit part of it at lower, visible energies. Then she adds that the story of how physicists understood those electrons begins with the orbits of the planets.

## A solar system in miniature {#miniatura}

In 1911 Ernest Rutherford published the interpretation of an experiment carried out in his Manchester laboratory by Hans Geiger and Ernest Marsden. A beam of alpha particles, fired at an extremely thin gold foil, passed through it almost without deflections, but one particle in many thousands turned back. Rutherford concluded that almost all the mass of the atom is concentrated in a tiny, positively charged nucleus, around which the electrons go. The trajectories of the deflected particles were hyperbolas, like those of a comet that passes near the Sun and moves away for ever: the electric force between the nucleus and the particle, like gravity, decreases with the square of the distance, and the possible orbits are the same conics as Kepler’s.

The analogy was deep. For an electron around a nucleus the same equations hold as for a satellite around a planet, with Coulomb’s constant and the charges in place of $G$ and of the masses. The electron of hydrogen, in this model, follows a circular orbit about 0.053 nanometres in radius at about 2200 km/s, and completes a turn in about $1.5 \times 10^{-16}$ seconds. The base’s orbital station, by comparison, goes round at {{vs|2}} km/s and completes a turn in {{ts|0}} minutes.

Energy too follows the same rules. A satellite in circular orbit has a negative total energy, equal to half its potential energy, and to free it it has to be supplied with a binding energy equal to the opposite of the total energy: for the orbital station, about {{eb|1}} megajoules per kilogram. For the electron of hydrogen the binding energy is 13.6 electronvolts, which referred to its mass become about $2.4 \times 10^{12}$ joules per kilogram: kilogram for kilogram, the electron is bound to the proton about {{rr|0}} times more tightly than the station is bound to the planet.

## The flaw in the model {#difetto}

The planetary model had a flaw, already known to its authors. An electric charge travelling on a circular orbit is accelerated towards the centre, and according to electromagnetism an accelerated charge radiates electromagnetic waves. The electron, by radiating, loses energy; by losing energy, it descends to narrower and narrower orbits, and the calculation shows that it should fall onto the nucleus in about a hundred-billionth of a second. If the model were correct, matter would be unstable. A satellite in orbit around a planet radiates too, gravitational waves, but with so small a power that the base’s station would take a time enormously longer than the age of the universe to fall for this reason.

There was a second problem. The atoms of an element emit and absorb light only at certain colours, the spectral lines, always the same. A planetary system allows orbits of any radius and of any energy, and an electron spiralling inwards should emit a continuous range of colours, like a rainbow.

## The allowed orbits {#bohr}

In 1913 Niels Bohr proposed a bold solution. He postulated that the electron can follow only certain orbits, those whose angular momentum is a whole multiple of a constant, Planck’s constant divided by $2\pi$, and that on those orbits it does not radiate. Light is emitted only when the electron jumps from one allowed orbit to a lower one, and the energy of the light is the difference between the energies of the two orbits. With these rules, which contradicted electromagnetism without justifying it, Bohr derived the lines of the hydrogen spectrum with surprising precision.

The pale blue light of the Terfen crystals is an echo of that idea: the electrons of the impurities trapped in the gypsum absorb ultraviolet light by jumping to a higher energy level, descend part of the way without emitting light and finally return to the starting level by emitting a photon of lower energy, and therefore visible. The impurities of the crystals are atoms and molecules much more complicated than hydrogen, and the calculation of their levels requires the full theory; the principle, however, is Bohr’s.

## Where the analogy breaks {#rottura}

Bohr’s model was the first step, and it lasted a little more than a decade. Arnold Sommerfeld added elliptical orbits, like those of the planets, and obtained new spectral lines. But between 1925 and 1926 Werner Heisenberg and Erwin Schrödinger built quantum mechanics, in which the electron has indeterminate position and velocity and its orbit is replaced by a cloud of probability, the orbital. Planetary orbits vanished from the atom.

A surprising trace of Kepler’s problem remained, however. In 1926 Wolfgang Pauli derived the spectrum of hydrogen with the new quantum mechanics using a quantity that is conserved only for forces inversely proportional to the square of the distance: the Laplace–Runge–Lenz vector, which in celestial mechanics points towards the pericentre and stays fixed because Kepler’s orbits close on themselves. The symmetry that keeps the ellipses of the planets still is the same that makes the energies of orbitals of different shape equal in the hydrogen atom.

## Why gravity stays out of the atom {#fuori}

Between a proton and an electron both the electric attraction and the gravitational one act, and both decrease with the square of the distance. Their ratio, therefore, is the same at any distance, and is about $2 \times 10^{39}$. In the atom, gravity is entirely negligible. For planets the situation is reversed, because matter is almost perfectly neutral: positive and negative charges compensate each other, electric forces cancel, and only gravity remains, which always adds up. Adaeze switches off the lamp, and the crystals become transparent again.

## Check questions {#controllo}

::: esercizio The same law, two scales [base]
What common property of the electric force and of the force of gravity gives the trajectories of alpha particles and those of comets the same shape?
>>> soluzione
Both forces are central and inversely proportional to the square of the distance, and a force of this kind produces trajectories in the shape of a conic: ellipses, parabolas and hyperbolas.
:::

::: esercizio A gravitational atom [avanzato]
If an electron and a proton were bound only by gravity, the radius of the first Bohr orbit would be larger than the real one by the same factor by which the electric force exceeds the gravitational one. Estimate that radius and compare it with the radius of the observable universe, about $4 \times 10^{26}$ m.
>>> soluzione
The Bohr radius is inversely proportional to the strength of the force: $0.53 \times 10^{-10} \times 2.3 \times 10^{39} \approx 1.2 \times 10^{29}$ m, about three hundred times the radius of the observable universe.
:::
