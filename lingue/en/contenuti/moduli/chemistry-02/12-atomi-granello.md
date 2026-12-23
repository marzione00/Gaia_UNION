---
id: m12
titolo: How many atoms in a grain of dust
sottotitolo: Fermi estimate of the atoms of a grain of regolith and of the helium atoms that the wind of the star drives into it in a year
tipo: stima
livello: base
minuti: 25
luogo: minore:meteorite
concetti: atomic mass unit; average atomic mass; ions; isotopes as tracers; sizes of the atom and of the nucleus
fonti: BIPM, The International System of Units (SI Brochure), 9th edition, 2019, for the exact value of Avogadro’s number; R. Wieler, Noble gases in the solar system, Reviews in Mineralogy and Geochemistry 47 (2002) 21-70; Book of the galaxy, chapter “Atoms, isotopes and average mass”; the size of the grain and the fluxes are stated assumptions
c-d: 50e-6
c-vg: pi/6*d^3
c-mg: 3100*vg*1000
c-na: mg/20.5*6.02214076e23
c-fsw: 1/a^2
c-fhe: 0.04*2.5e8*fsw
c-ar: pi*(d*100/2)^2
c-nhe: fhe*ar*3.156e7
c-rat: nhe/na
c-y1: 0.01/(rat*100)
c-dat: (vg/na)^(1/3)*1e12
---
## The question {#domanda}

Near a small meteorite that fell on the plain, half an hour’s walk from {{colonia}}, Matteo Brizzi collects a pinch of fine dust with a spatula and looks at it through a lens: grey and transparent grains, each a few tens of micrometres wide. Ingrid’s remark comes to his mind about the neon and helium driven into the grains by the wind of the star, and he wonders about two things. How many atoms are there in one of those grains? And how many helium atoms arrive there in a year? The two answers, compared, will say whether the helium of the stellar wind is a minimal trace or an important part of the grain.

## The hypotheses {#ipotesi}

1. A typical grain is a small sphere {{d}} metres in diameter, that is fifty micrometres. Its volume is $\pi d^3/6 \approx {{vg}}$ cubic metres.
2. The grain is a silicate with a density of about 3.1 grams per cubic centimetre, like the minerals of basalts. The atoms of silicates are above all oxygen, silicon, magnesium, iron and aluminium; their average mass, weighted by the typical proportions, is about 20.5 atomic mass units.
3. The wind of the star arrives at the Earth’s distance from the Sun with about $2.5\cdot10^8$ protons per square centimetre per second, and helium makes up about 4% of the particles in it. The flux scales with the inverse square of the distance: on {{pianeta}}, at {{a|2}} astronomical units, it is about {{fsw|1}} times more intense.
4. The grain is at the surface, exposed, and intercepts the wind with a cross-section equal to that of a circle of its own diameter.

## The atoms of the grain {#atomi}

The mass of the grain is about {{mg}} grams. Dividing by the average mass of an atom, expressed in grams per mole, one obtains the number of moles of atoms, and multiplying by Avogadro’s number the number of atoms:

$$N \approx \frac{{{mg}}\un{g}}{20.5\un{g/mol}} \times 6.022\cdot10^{23}\un{mol^{-1}} \approx {{na}} .$$

A barely visible grain of dust therefore contains several million billion atoms. If they were lined up along the diameter, there would be about the cube root of this number of them, a few hundred thousand, and the average distance between two neighbouring atoms would come out at about {{dat|0}} picometres: the typical value of the distances between atoms in minerals, a good check on the estimate.

## The helium that arrives {#elio}

On {{pianeta}} the flux of helium of the stellar wind is about {{fhe}} atoms per square centimetre per second. The cross-section of the grain is about {{ar}} square centimetres. In a year, that is about $3.16\cdot10^7$ seconds, the grain therefore receives about

$$N_{\mathrm{He}} \approx {{fhe}} \times {{ar}} \times 3.16\cdot10^{7} \approx {{nhe}}\ \text{helium atoms} .$$

That is about {{rat}} helium atoms for every atom of the grain, a few millionths. In a thousand years of continuous exposure the ratio would rise to a few thousandths. The ions, however, stay close to the surface of the grain: they stop in the first few tenths of a micrometre, a layer that contains about one hundredth of the atoms of the grain. In that layer the concentration of helium becomes a hundred times greater than the average, and would reach one per cent in about {{y1|0}} years.

## What the estimate says {#conclusione}

The estimate shows a fact that measurements confirm on the Moon: the surface layer of exposed grains quickly becomes saturated with the gases of the wind, in times of direct exposure of the order of tens or hundreds of years, extremely short compared with the age of the surfaces. Beyond saturation, the additional helium that arrives makes just as much go out, and the concentration stays constant. This is why the quantity of stellar gas in a grain says how long it has been exposed only as long as the grain is far from saturation.

There is another factor that the estimate ignores. The grains of the regolith spend just part of their time at the surface: micrometeorites continually stir the surface layer, and a grain spends most of its time buried, sheltered from the wind, and a mere fraction of it exposed. The effective exposure time is therefore a part of the time spent in the regolith, and the estimate of the enrichment has to be divided by a factor that depends on the speed of the stirring.

## How far we can trust it {#incertezza}

The most uncertain assumptions are the flux of the stellar wind, which varies over time by a factor of two or three with the activity of the star, and the fraction of time that the grain spends at the surface. The diameter of the grain counts a great deal for the number of atoms, which grows with the cube of the diameter, and less for the ratio between helium and atoms of the grain, because helium arrives on the surface and the surface-to-volume ratio decreases with the diameter: the finest grains are, in proportion, the richest in stellar gas. This is a testable prediction, and indeed the analyses of lunar regolith show that the finest fractions are the richest in noble gases of the solar wind.

## Check questions {#controllo}

::: esercizio A larger grain [base]
Repeat the estimate of the number of atoms for a grain of 500 micrometres, ten times wider. And the ratio between the helium received in a year and the atoms of the grain?
>>> soluzione
The number of atoms grows with the cube of the diameter: a thousand times more, about $6\cdot10^{18}$. The helium received grows with the cross-section, that is a hundredfold. The ratio between helium and atoms therefore decreases tenfold: large grains are poorer in stellar gas.
:::

::: esercizio Far from the star [medio]
How would the estimate of the helium received change on a planet 1.5 astronomical units from the same star?
>>> soluzione
The flux scales with the inverse square of the distance: compared with the Earth’s distance, $1/1.5^2 \approx 0.44$ times. On {{pianeta}}, where the flux is about {{fsw|1}} times that at the Earth’s distance, about five and a half times more helium therefore arrives than on the more distant planet.
:::
