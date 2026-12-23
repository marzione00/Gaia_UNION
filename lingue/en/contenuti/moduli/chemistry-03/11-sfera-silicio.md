---
id: m11
titolo: Biography of a silicon sphere
sottotitolo: The almost perfect crystal with which the number of atoms in a kilogram was counted, and which today realises the mole and the kilogram
tipo: strumento
livello: base
minuti: 30
luogo: sito:sonda
concetti: Avogadro constant; redefinition of 2019; the mole as a unit of the International System; molar mass; counting by weighing
fonti: K. Fujii et al., Realization of the kilogram by the XRCD method, Metrologia 53 (2016) A19-A45; Y. Azuma et al., Improved measurement results for the Avogadro constant using a 28Si-enriched crystal, Metrologia 52 (2015) 360-375; BIPM, Mise en pratique for the definition of the kilogram in the SI, 2019; Book of the galaxy, chapter “The mole and the amount of substance”, paragraph “How the mole is realised today”
c-ap: 543.0996e-12
c-m28: 27.97696
c-na: 6.02214076e23
c-rho: 8*m28/1000/(na*ap^3)
c-d: 93.7e-3
c-v: pi/6*d^3
c-mass: rho*v
c-nat: 8*v/ap^3
---
## An object in the colony’s museum {#museo}

In the geophysical probe that the first settlers planted in the plain east of {{colonia}}, now turned into a small museum of instruments, there is a display case with a grey, shiny sphere, similar to dark glass, as large as an orange. The material is silicon: it is a copy, made in the colony’s laboratory, of the silicon spheres that on Earth were used to measure the Avogadro number to eight figures and that today make it possible to realise the kilogram and the mole. Elio Sartori uses it to tell the students how one counts a number of atoms that nobody can count.

## The idea {#idea}

The idea is easy to state. A perfect crystal is a regular repetition of the same small structure, the unit cell, which contains a known number of atoms. In silicon the cell is a cube of side $a$, the lattice parameter, containing eight atoms. If the volume $V$ of a crystal and the side of the cell are known, the number of cells is $V/a^3$ and the number of atoms is $8V/a^3$. If the mass of the crystal $m$ and the molar mass of silicon $M$ are known as well, the number of moles is $m/M$. The ratio between the number of atoms and the number of moles is the Avogadro number:

$$N_A = \frac{8\,V\,M}{m\,a^3} .$$

To use the formula, four quantities must be measured, each with an uncertainty of a few parts in a hundred million: the volume of the crystal, its mass, the side of the cell and the molar mass. Each of these measurements was, for decades, a problem at the frontier.

## The crystal {#cristallo}

The first problem was the crystal itself. Silicon is the material integrated circuits are made of, and the electronics industry knows how to produce single crystals of silicon almost free of defects. But natural silicon is a mixture of three isotopes, silicon-28, 29 and 30, and their exact proportion determines the molar mass: measuring it to eight figures is difficult. In the early 2000s an international group of metrology laboratories, coordinated within the Avogadro project, decided to use silicon enriched in silicon-28 to above 99.99%, separated with centrifuges in Russia. With an almost pure isotope the molar mass is close to that of silicon-28 and its measurement becomes much more precise, because the small traces of the other isotopes are measured with isotope dilution mass spectrometry.

## The sphere {#sfera}

The second problem was the volume. The volume of an object is measured well if its shape is simple, and the simplest shape to measure is a sphere, because it has a single parameter, the diameter. The spheres of the project, of about one kilogram and with a diameter of about {{d}} metres, were worked with such precision that their diameter varies from one direction to another by a few tens of nanometres. The diameter is measured with an optical interferometer, by counting interference fringes in thousands of different directions.

A silicon sphere of that diameter, with the lattice parameter of silicon-28, contains about {{nat}} atoms and has a mass of about {{mass|3}} kilograms, if it is calculated with the density of the perfect crystal, about {{rho|1}} kilograms per cubic metre. The real mass is measured by comparing the sphere with the national mass standards, in a vacuum, to avoid the correction for the buoyancy of the air.

## The surface and the cell {#superficie}

The third problem was the surface. In air silicon becomes covered with a layer of oxide a couple of nanometres thick, and on that layer water and carbon compounds settle. The layer has a mass and a volume that do not belong to the perfect crystal, and for eight figures it must be measured with techniques of surface analysis, such as photoelectron spectroscopy and X-ray fluorescence, and subtracted.

The fourth problem was the cell. The lattice parameter of silicon, about 543 picometres, is measured with a combined X-ray and optical interferometer: a thin crystal is moved with a device of great precision, and two sets of fringes are counted at the same time, those of the X-rays, which have the spacing of the lattice, and those of the laser light, which have a spacing known with great precision. The ratio gives the side of the cell in metres.

## The result {#risultato}

In 2015 and 2017 the measurements with the silicon-28 spheres gave values of the Avogadro number with a relative uncertainty of about two parts in a hundred million, in agreement with a completely different method, the Kibble balance, which measures the Planck constant. The agreement between the two methods allowed the General Conference on Weights and Measures to redefine the base units of the International System in 2018, with effect from 20 May 2019. The Avogadro number was fixed at exactly $6.02214076\cdot10^{23}$ per mole.

After the redefinition the sphere changed its role. Before, it served to measure the Avogadro number; now that the number is fixed, it serves to realise the kilogram: by counting the atoms of the sphere with the crystal method, and knowing the mass of an atom from the Planck constant, the mass of the sphere is obtained without comparing it with any standard. The mole and the kilogram, which for a century were tied to material objects kept in a vault, are now tied to constants of nature that any laboratory, even on a distant planet, can in principle realise.

## What it means for {{colonia}} {#colonia}

The laboratory at {{colonia}} has only the copy of the sphere, and yet has inherited its consequences. The standard masses with which Bastien Leclerc calibrates the balances were calibrated on Earth against a reference that today descends from the fundamental constants. The molar mass he uses in his calculations refers to a mole defined by an exact number. And if one day the colony wanted to calibrate its own masses by itself, without depending on standards brought from Earth, the road would be marked out: a crystal, an interferometer and a great deal of patience.

## Check questions {#controllo}

::: esercizio Eight atoms per cell [medio]
A silicon-28 sphere has a volume of $4.31\cdot10^{-4}$ cubic metres, and the lattice parameter is $5.431\cdot10^{-10}$ metres. How many atoms does it contain? How many moles?
>>> soluzione
The volume of the cell is about $1.602\cdot10^{-28}$ cubic metres; the cells number about $2.69\cdot10^{24}$ and the atoms eight times as many, about $2.15\cdot10^{25}$. Dividing by the Avogadro number gives about 35.7 moles, that is, about one kilogram of silicon-28.
:::

::: esercizio Why enriched [base]
Why is it better to use silicon that is almost pure in a single isotope to measure the Avogadro number?
>>> soluzione
Because the molar mass of natural silicon depends on the proportions of the three isotopes, which are difficult to measure to eight figures. With a single, almost pure isotope the molar mass nearly coincides with that of silicon-28, known with great precision, and the traces of the other isotopes give small corrections.
:::
