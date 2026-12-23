---
id: m14
titolo: The borders of the models among the Liar frames
sottotitolo: Where the models used on the planet cease to hold; wide oscillations and the anharmonicity of bonds, frictions that depend on speed in a non-linear way, circuits too large compared with the wavelength, the separation between nuclei and electrons, the infinite walls of the box and what Born’s rule leaves open
tipo: limiti
livello: approfondisci
minuti: 40
luogo: sito:serre-abbandonate
concetti: harmonic approximation of a minimum; RLC circuit and energy balance; particle in a box and energy levels; probability density and Born's rule; superposition of states and time phase
fonti: Matematica di base, course book, advanced topic P12 “Oscillazioni, molecole e quantizzazione”, paragraphs “Dal potenziale alla legge di richiamo”, “Coordinate interne e frequenze”, “La particella in una scatola infinita” and “La fase temporale e l’interferenza fra stati”; the data of the greenhouses are invented
---
## A place for talking about limits {#scena}

The Liar greenhouses were left empty when a fungal parasite ruined the harvest three times. They depended on water brought from the colony {{colonia}}, and nobody thought it worth continuing. Today the frames are broken, and among them the old crops have run wild. Clementina Bertolini chooses this place for a module on limits, with an argument that the class finds convincing: the greenhouses too worked well as long as the hypotheses on which they had been designed stayed true. Rosolino Landolfi, who in every module has asked what happens when the amplitude becomes large, finally has the chance of an organised answer.

## When the parabola is not enough {#anarmonicita}

The harmonic approximation replaces the potential energy with the parabola that has the same curvature at the minimum. For wide oscillations the third-degree term and those that follow count, and the period begins to depend on the amplitude. For a pendulum the exact calculation, with an elliptic integral, gives a period longer than that of small oscillations by 1.7 per cent at 30 degrees, by 7 per cent at 60 degrees and by 18 per cent at 90 degrees. A pendulum clock that swings with a variable amplitude cannot therefore mark time precisely.

In molecules the effect has a typical form. The energy of a bond grows rapidly when the nuclei come closer and more gently when they move apart, until it tends to a constant value, the dissociation energy: if the bond is stretched enough the molecule breaks. The cubic term of the expansion is negative, the bond becomes softer when it lengthens, and the steps of vibrational energy come closer together going up. For this reason the first overtone, the absorption that takes the molecule from the lowest level to the second excited level, falls at a wavenumber a little less than double the fundamental one. In the harmonic approximation that jump would be exactly double, and to first order in the dipole it would also be forbidden; its weak presence in the spectra measures how far the bond departs from the parabola and the dipole from a linear function.

## Frictions that are not linear {#attrito}

The model of damping uses a force proportional to the speed, and from it follows an exponential decay with a constant ratio between successive maxima. In real systems the resistance may have other forms. A platform that moves quickly in water meets a resistance roughly proportional to the square of the speed: the energy lost per cycle grows more rapidly than the amplitude, and large oscillations die away faster in proportion than small ones. A dry friction between surfaces, by contrast, has an almost constant strength, and the amplitudes fall by a fixed quantity at every cycle, until they stop altogether in a finite time. The practical test is the one already used for the mast of the Isse station: if the logarithms of the amplitudes lie on a straight line, linear damping is adequate; if it is the amplitudes themselves that lie on a straight line, dry friction dominates.

## Circuits that are too large {#concentrati}

The lighthouse circuit was treated as a chain of lumped components, each described by a single number, and this presupposes that the current is the same at every point of a wire at the same instant. The hypothesis holds if the size of the circuit is much smaller than the wavelength. At 252 kilohertz the wavelength is about 1200 metres, and a circuit of thirty centimetres is a tiny fraction of it. At a hundred megahertz the wavelength is three metres, and a circuit of the same size takes up a tenth of it: the wires become transmission lines and the components have distributed inductances and capacitances, like Hertz’s rings. Moreover a circuit that radiates loses energy even in the absence of resistances, and in the energy balance the aerial has to be treated as a further dissipative term.

## Nuclei and electrons {#nuclei}

The whole theory of molecular vibrations presupposes that the potential energy depends only on the positions of the nuclei. It is an approximation: electrons are lighter than a proton by a factor close to 1836, adapt almost instantly to the motion of the nuclei, and follow their positions. It works well as long as the electronic states are separated by energies large compared with the vibrational ones. When two electronic states come close, as happens in some chemical reactions and after the absorption of visible light, nuclei and electrons exchange energy and the separation fails.

## A box that is too ideal {#scatola}

The particle in a box has infinitely high walls, and the wave function vanishes exactly at the edge. No real confinement is like this. In a well of finite depth the wave function penetrates the walls with an exponential tail, the levels are a little lower than those of the ideal box, and their number is finite: above the depth of the well the particle is no longer bound. A particle can also cross a thin wall without having the energy to get over it, a phenomenon without equivalent in classical mechanics. For an electron in a box one nanometre long the first level is about 0.38 electronvolts; if the real well were one electronvolt deep, there would be only two bound levels, and even the lowest would have an energy of about 0.19 electronvolts, half the value of the ideal box.

## What Born’s rule leaves open {#born}

Born’s rule says how to calculate the probability of the results of a position measurement, and the same logic extends to energy measurements. It does not describe the path of the particle between one measurement and the next, nor does it explain by itself why every single measurement gives a precise result. The global phase of a wave function has no observable effects; the relative phase between two superposed states, by contrast, moves the probability density in time and is measurable. Clementina concludes that knowing the borders of a model is part of the model itself, and that in each of the cases discussed the border is seen with a simple numerical check.

::: esercizio A pendulum that swings widely [base]
A pendulum 2.0 metres long swings on the planet, with $g=10.4$ metres per second squared. Find the period of small oscillations and that with an amplitude of 90 degrees, using the factor 1.18.
>>> soluzione
$T_0=2\pi\sqrt{2/10.4}\approx2.76$ seconds; with an amplitude of 90 degrees $T\approx1.18\cdot2.76\approx3.26$ seconds.
:::

::: esercizio Lumped or distributed [medio]
A circuit board 10 centimetres long works at 1.5 gigahertz. Compare its length with the wavelength and establish whether the lumped-component model is adequate.
>>> soluzione
$\lambda=3\cdot10^8/1.5\cdot10^9=0.20$ metres. The board is half a wavelength long, so the lumped model is inadequate and transmission lines are needed.
:::

::: esercizio Which friction [medio]
A platform left to oscillate has maxima of 40, 34, 28, 22 and 16 millimetres. Establish which type of friction is compatible with the data.
>>> soluzione
The differences are constant, 6 millimetres per cycle, while the ratios grow from 1.18 to 1.38. It is the behaviour of dry friction; a linear damping would give constant ratios.
:::
