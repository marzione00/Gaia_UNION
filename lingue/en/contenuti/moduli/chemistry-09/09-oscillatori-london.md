---
id: m09
titolo: Two oscillators and the sixth power
sottotitolo: A proof, with two atoms modelled as charged springs, of why dispersion forces exist even between spherical atoms, of why they fall with the sixth power of the distance and of how London’s formula predicts the attraction between two argon atoms
tipo: dimostrazione
livello: approfondisci
minuti: 45
luogo: sito:abbandonato
concetti: dispersion forces and polarisability; thermal energy and comparison with RT; attractions between permanent dipoles; orders of magnitude
fonti: F. London, Zur Theorie und Systematik der Molekularkräfte, Zeitschrift für Physik 63 (1930) 245-279; J. N. Israelachvili, Intermolecular and Surface Forces, 3rd edition, Academic Press, 2011, chapter 5; K. T. Tang, J. P. Toennies, The van der Waals potentials between all the rare gas atoms from He to Rn, Journal of Chemical Physics 118 (2003) 4976-4983; Book of the galaxy, chapter “Intermolecular forces”, box “An estimate of the dispersion energy”
---
## The shelter {#riparo}

An old outpost, abandoned since the colony moved its water intakes further south, still serves as a shelter during thunderstorms. Mireia Puigdomènech and Selene are waiting there for the rain to stop, and Selene asks something the book takes for granted: how can two argon atoms, perfectly spherical and without a dipole, attract each other? Mireia takes the notebook and builds a proof with the simplest possible model.

## The model {#modello}

Each atom is represented by a fixed nucleus and by an electron bound to it by a spring. If the electron moves by $x$ from the nucleus, the atom has a dipole moment $p = ex$, and the spring pulls it back with a force $-kx$. The electron oscillates with an angular frequency $\omega_0 = \sqrt{k/m}$. In an electric field $E$ the electron moves by $x = eE/k$, and the induced dipole is $p = (e^2/k)\,E$: the polarisability of the model is $\alpha = e^2/k$. It is convenient to use the volume polarisability, $\alpha' = \alpha/(4\pi\varepsilon_0)$, which is measured in cubic metres.

## Two neighbouring atoms {#coppia}

Put two of these atoms at distance $r$ along the $x$ axis, and let their electrons move along the same axis. Two dipoles aligned on the same axis have an interaction energy $-2p_1p_2/(4\pi\varepsilon_0 r^3)$. The total potential energy of the system is therefore

$$V = \tfrac12 k x_1^2 + \tfrac12 k x_2^2 - \frac{2e^2}{4\pi\varepsilon_0 r^3}\, x_1 x_2 .$$

The mixed term couples the two springs. It is uncoupled with the coordinates $x_\pm = (x_1 \pm x_2)/\sqrt2$, the two normal modes: in the first the electrons oscillate together, in the second in opposite directions. The constants of the two equivalent springs become $k(1 \mp 2c)$, with $c = \alpha'/r^3$, and the angular frequencies

$$\omega_\pm = \omega_0\sqrt{1 \mp 2c} .$$

## The zero-point energy {#punto-zero}

Here quantum mechanics comes in. An oscillator, even in its lowest state, possesses a zero-point energy equal to $\tfrac12\hbar\omega$. The minimum energy of the two atoms is therefore $\tfrac12\hbar(\omega_+ + \omega_-)$. Expanding the roots for small $c$, $\sqrt{1 \pm 2c} \simeq 1 \pm c - c^2/2$, the linear terms cancel and there remains

$$E_0 \simeq \hbar\omega_0\left(1 - \frac{c^2}{2}\right) = \hbar\omega_0 - \frac{\hbar\omega_0\,\alpha'^2}{2r^6} .$$

The first term is the energy of the two distant atoms; the second is negative, and grows in absolute value when the atoms approach: it is an attraction, which depends on the inverse of the sixth power of the distance.

## What has been proved {#significato}

The result has three consequences. The first: the attraction exists even if on average neither atom has a dipole, because it arises from the zero-point fluctuations of the electrons, which become correlated. Two classical oscillators at rest would not attract each other at all; it is quantum mechanics, with its motion that never dies away, that creates the attraction. The second: the energy is proportional to the square of the polarisability, and so large atoms and molecules, with deformable electron clouds, attract one another much more. The third: the dependence on $r^{-6}$ makes the attraction die away very rapidly, and on doubling the distance the energy is reduced 64 times.

## London’s formula {#london}

In 1930 Fritz London repeated the calculation in three dimensions, letting the electrons move in all directions, and identified $\hbar\omega_0$ with the ionisation energy $I$, the natural scale of the energy of the outer electrons. For two identical atoms he obtained

$$E \simeq -\frac34\,\frac{\alpha'^2\, I}{r^6} .$$

The factor $3/4$, instead of the $1/2$ of the one-dimensional model, comes from the three directions of oscillation and from the different orientation of the dipoles along the axes.

## The sum for argon {#argon}

For argon the volume polarisability is $1.641\cdot10^{-30}$ cubic metres and the ionisation energy 15.76 electronvolts, that is, $2.525\cdot10^{-18}$ joules. At the equilibrium distance of the pair of atoms, 376 picometres, the formula gives

$$E \simeq -\frac34\cdot\frac{(1.641\cdot10^{-30})^2 \times 2.525\cdot10^{-18}}{(3.76\cdot10^{-10})^6} \simeq -1.8\cdot10^{-21}\ \text{J} ,$$

that is, about $-1.09$ kilojoules per mole. The depth of the well measured by spectroscopy is 1.19 kilojoules per mole: the estimate, with so simple a formula, is wrong by less than ten per cent. The value is smaller than $RT$ at room temperature, 2.5 kilojoules per mole, and this is why argon is a gas down to 87 kelvins.

## From the pair to the liquid {#liquido}

Selene asks whether the energy of one pair is enough to explain liquid argon. Mireia does a quick sum. In solid argon every atom has twelve neighbours; each pair of neighbours is shared between two atoms, and so every atom counts for six pair bonds. At 1.19 kilojoules per mole per pair, the cohesion energy would be about 7 kilojoules per mole. The enthalpy of vaporisation of liquid argon is 6.4 kilojoules per mole, and that of sublimation of the solid about 7.7: the liquid has slightly fewer neighbours and a little more disorder than the solid. The sum works out to within some ten percentage points, and shows that the property of a liquid arises, in good part, from the sum of the attractions between pairs of atoms.

## Why the same formula for everything {#universale}

Selene observes that only the polarisability, the ionisation energy and the distance appear in the formula, no property specific to argon. Mireia confirms that this is its merit. The same formula, with the appropriate values, estimates the attraction between two molecules of methane, between two of iodine or between an atom of argon and one of krypton, and explains at a stroke why the boiling temperatures of the noble gases and the halogens rise on going down the periodic table: the polarisability, which appears squared, grows much faster than the ionisation energy decreases.

## The limits of the calculation {#limiti}

Mireia lists for Selene what the proof neglects. The formula holds at distances that are large compared with the size of the atoms; at short distances the clouds overlap, and the repulsion due to the Pauli principle prevails. The spring model has a single frequency, while a real atom has many. Finally, at very large distances, of tens of nanometres, the time the field takes to travel from one atom to the other becomes comparable with the period of the fluctuations, and the attraction weakens faster, with the seventh power of the distance.

## Questions {#esercizi}

::: esercizio Krypton [avanzato]
Krypton has a volume polarisability of $2.48\cdot10^{-30}$ cubic metres and an ionisation energy of 14.0 electronvolts. How much stronger is its attraction than that of argon, at the same distance?
>>> soluzione
The ratio is $(2.48/1.641)^2 \times 14.0/15.76 \approx 2.28 \times 0.89 \approx 2.0$: about double, in agreement with the higher boiling temperature, 120 kelvins against 87.
:::

::: esercizio The one-dimensional model [avanzato]
Calculate the energy of attraction between two argon atoms with the one-dimensional model, $-\hbar\omega_0\alpha'^2/(2r^6)$, and compare it with London’s result.
>>> soluzione
It is two thirds of London’s result, because the factor is $1/2$ instead of $3/4$: about $-0.72$ kilojoules per mole.
:::
