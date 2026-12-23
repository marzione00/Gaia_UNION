---
id: m04
titolo: Building a cell and measuring it
sottotitolo: The reactivity series, the Daniell cell and the verification of the Nernst equation
tipo: esperimento
livello: base
minuti: 50
luogo: sito:stazione
concetti: galvanic cell; anode; cathode; salt bridge; electromotive force; series of potentials; Nernst equation
fonti: A. I. Vogel, Vogel’s Textbook of Quantitative Chemical Analysis, 6th edition, Prentice Hall, 2000, chapter 15; R. H. Petrucci et al., General Chemistry, 11th edition, Pearson, 2017, section 20-2; A. J. Bard, R. Parsons, J. Jordan, Standard Potentials in Aqueous Solution, Marcel Dekker, 1985; Book of the galaxy, chapter “Oxidation, reduction and electrochemistry”, section “Galvanic cells”
---

## What we want to show {#scopo}

The experiment has three parts. The first establishes the reactivity series of the metals by chemical means, without instruments. The second builds a cell and measures its voltage, comparing it with the tabulated potentials. The third verifies the Nernst equation by changing the concentrations.

Tove Lindqvist assigns it as the central experiment of the chapter, because the three parts together cover the whole conceptual apparatus.

## Material {#materiale}

Strips of zinc, copper, nickel, lead and silver, two centimetres by five, cleaned with fine abrasive paper and degreased with ethanol. 1.00 molar solutions of zinc sulfate, copper sulfate, nickel sulfate, lead nitrate and silver nitrate. Dilute solutions of copper sulfate, 0.100, 0.0100 and 0.00100 molar. Potassium chloride for the salt bridges, agar, fifty-millilitre beakers, U-tubes, a multimeter with an input impedance above ten megohms, crocodile clips and leads.

Silver nitrate stains the skin persistently and lead nitrate is toxic. Gloves are worn, and spent solutions go into the recovery containers, because the lead and the silver of the school of {{colonia}} return to the plant.

## First part: the series by chemical means {#serie}

Twenty test tubes are prepared, with every combination of metal and solution, leaving out those in which metal and ion coincide.

In each test tube the strip is immersed in the solution and one waits ten minutes, observing whether the strip becomes coated with a deposit and whether the solution changes colour.

| Strip | in Zn²⁺ | in Ni²⁺ | in Pb²⁺ | in Cu²⁺ | in Ag⁺ |
|---|---|---|---|---|---|
| zinc | same | deposit | deposit | deposit | deposit |
| nickel | none | same | deposit | deposit | deposit |
| lead | none | none | same | deposit | deposit |
| copper | none | none | none | same | deposit |
| silver | none | none | none | none | same |

The table is triangular, and its being triangular is the result. Every metal reduces the ions of the metals that stand to its right and leaves unchanged those to its left, and the order that results is zinc, nickel, lead, copper, silver.

The order coincides with that of the standard potentials, and this is the point of the experiment: the series can be established without measuring any voltage, by observing which reactions happen.

## Second part: the cell {#pila}

A salt bridge is prepared by filling a U-tube with a hot solution of twenty per cent potassium chloride in three per cent agar, and leaving it to cool. For the cells with silver or lead, potassium nitrate is used in its place, because the chloride would precipitate both ions.

Two beakers are set up, one with the zinc strip in 1.00 molar zinc sulfate, the other with the copper strip in 1.00 molar copper sulfate, connected by the bridge.

The multimeter is connected, with the black probe to the zinc and the red one to the copper, and the open-circuit voltage is read.

The expected value is 1.10 volts. This year’s class read 1.08, with a departure of two hundredths attributable above all to the cleanness of the strips.

The measurement is repeated with the other combinations of metals, and the voltages measured are compared with the differences between the tabulated potentials.

| Cell | Expected $E^\circ$ (V) | Measured (V) |
|---|---|---|
| Zn / Cu | 1.10 | 1.08 |
| Zn / Ag | 1.56 | 1.53 |
| Zn / Ni | 0.50 | 0.47 |
| Ni / Cu | 0.60 | 0.58 |
| Cu / Ag | 0.46 | 0.45 |
| Pb / Cu | 0.47 | 0.45 |

The departures are all negative and lie between one and three hundredths, which points to a systematic cause instead of random errors.

## Third part: Nernst {#nernstparte}

The 1.00 molar copper sulfate is replaced by the dilute solutions, keeping the zinc at 1.00, and the voltage is read again.

| $[\mathrm{Cu^{2+}}]$ (M) | Expected $E$ (V) | Measured (V) |
|---|---|---|
| 1.00 | 1.100 | 1.080 |
| 0.100 | 1.070 | 1.052 |
| 0.0100 | 1.041 | 1.021 |
| 0.00100 | 1.011 | 0.989 |

The expected value is calculated with the Nernst equation: $E = 1.100 - (0.0592/2)\log(1/[\mathrm{Cu^{2+}}])$, that is, 0.0296 volts less for every factor of ten in dilution.

The measurement gives a slope of 0.0303 volts per decade, against the theoretical 0.0296: the agreement is within two and a half per cent, and the difference is inside the reading error.

## Analysis {#elaborazione}

The first part gives the order of the metals, which is compared with the table of potentials.

The second part gives the electromotive forces, and the systematic departure, of one to three hundredths, is attributed to three causes: the cleanness of the strips, which carry a layer of oxide and is the most important; the liquid junction potential, that is, the difference that forms at the interface between two different solutions; and the drop across the salt bridge, which with a ten megohm multimeter stays below a millivolt and becomes appreciable only if the bridge is dry or badly immersed.

The third part gives the Nernst slope, which is the most informative result because it stays independent both of the standard potentials and of the systematic departures. A correct slope confirms that the number of electrons exchanged is two and that the equation describes the system.

## Mistakes to avoid {#errori}

Using a low-impedance multimeter, which loads the cell and lowers the reading by tens of millivolts.

Leaving the salt bridge out of the solutions between one measurement and the next, because it dries out and its resistance grows.

Touching the strips with the fingers after cleaning.

Reusing the salt bridge between cells with different ions without rinsing it, because it carries ions from one cell to the other.

Swapping the probes and reporting a negative voltage as if it were a result: the sign says only which electrode is the cathode.

## Questions {#esercizi}

::: esercizio The triangular table [base]
Why does the table of the first part turn out triangular?
>>> soluzione
Because every metal reduces the ions of the less reactive metals and leaves unchanged those of the more reactive ones. The ordering produces reactions on one side of the diagonal only.
:::

::: esercizio The systematic departure [medio]
Why are the departures in the second part all negative?
>>> soluzione
Because the main cause, the layer of oxide on the strips, always lowers the voltage measured, and the other two contribute little. A random error would give departures of both signs.
:::

::: esercizio The Nernst slope [avanzato]
Why is the slope measured in the third part the most reliable result of the experiment?
>>> soluzione
Because it is a difference between consecutive measurements on the same apparatus, so the common systematic errors cancel. Its value depends only on the number of electrons exchanged and on the temperature.
:::
