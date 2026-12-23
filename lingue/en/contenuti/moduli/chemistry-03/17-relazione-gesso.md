---
id: m17
titolo: Report on the water of gypsum
sottotitolo: Three samples of crystals collected in the plant’s filters, three heatings and a formula to be confirmed, with the brief for the report and the marking grid
tipo: relazione
livello: approfondisci
minuti: 90
luogo: sito:miniera-abbandonata
concetti: hydrates and water of crystallisation; empirical formula; molar mass; significant figures in molar calculations; percentage composition
fonti: D. A. Skoog, D. M. West, F. J. Holler, S. R. Crouch, Fundamentals of Analytical Chemistry, 9th edition, Brooks/Cole, 2014, chapters on gravimetric analysis and on the statistical treatment of data; W. M. Haynes (ed.), CRC Handbook of Chemistry and Physics, 97th edition, CRC Press, 2016, entry “calcium sulfate dihydrate”; Book of the galaxy, chapter “The mole and the amount of substance”, paragraph “Hydrates and analysis by heating”
c-ms: 136.14
c-mw: 18.015
c-x1: (1.2034-0.9513)/mw/(0.9513/ms)
c-x2: (1.1987-0.9478)/mw/(0.9478/ms)
c-x3: (1.2110-0.9640)/mw/(0.9640/ms)
c-m12: (x1+x2)/2
c-pw: 2*mw/(ms+2*mw)*100
c-p1: (1.2034-0.9513)/1.2034*100
c-xb: 0.5
c-pb: xb*mw/(ms+xb*mw)*100
---
## The context {#contesto}

In the old abandoned mine north of {{colonia}}, where the first settlers dug ice before moving to richer craters, Bastien Leclerc has found a vein of transparent crystals, the same as those that settle in the filters of the melting plant. He has identified them as gypsum, $\mathrm{CaSO_4\cdot 2H_2O}$, but he wants to confirm it with an independent measurement and entrusts the work to a group of students. The brief is for a complete scientific report: measure the number of water molecules per unit of calcium sulfate in three samples, decide whether the results confirm the formula and discuss what could distort them.

## The method {#metodo}

The method is that of gravimetric analysis by heating. Each sample is ground, weighed in a crucible previously brought to constant mass, heated in an oven at 250 degrees for two hours, cooled in a desiccator and weighed again; the heating cycle is repeated until two successive weighings differ by less than two tenths of a milligram. The mass lost is water; the mass left is anhydrous calcium sulfate, with molar mass {{ms|2}} grams per mole. The number of water molecules per formula unit is

$$x = \frac{(m_0 - m_1)/M_{\mathrm{H_2O}}}{m_1/M_{\mathrm{CaSO_4}}} .$$

The balance has a resolution of a tenth of a milligram.

## The data {#dati}

| Sample | Initial mass (g) | Final mass (g) | Notes from the register |
|---|---:|---:|---|
| 1 | 1.2034 | 0.9513 | three cycles to constant mass |
| 2 | 1.1987 | 0.9478 | three cycles to constant mass |
| 3 | 1.2110 | 0.9640 | a single cycle, at 150 degrees, because of an oven fault |

With the formula of the method the three samples give $x$ equal to {{x1|3}}, {{x2|3}} and {{x3|3}}. The percentage of mass lost by the first sample is {{p1|2}}%, while the formula of gypsum predicts {{pw|2}}%.

## What there is to decide {#decisione}

The first two values are very close to two, and close to each other: their mean is {{m12|3}}. The third is lower, and the register explains why the sample could be different from the others: it was heated only once and at a lower temperature. Gypsum loses its water in two stages. Between about a hundred and a hundred and fifty degrees it becomes a hemihydrate, bassanite, $\mathrm{CaSO_4\cdot 0.5H_2O}$, which contains half a water molecule per formula unit; only at higher temperatures does it lose that half molecule as well. A sample kept at a hundred and fifty degrees may have retained part of the water of bassanite, and the calculation then assigns it less water than it contained.

The decision to exclude the third sample from the mean must be justified by this reason of procedure, documented in the register, rather than by the fact that its value strays from the others. Excluding a datum only because it is far from the others is bad practice: it can hide a real phenomenon. Excluding it because the procedure was not followed is legitimate, provided it is stated.

## The brief {#consegna}

The report, about three pages long, must contain:

- an aim, formulated as a testable question;
- the principle of the method and the formula used, with the meaning of the symbols;
- the raw data, with the units and the resolution of the balance;
- the calculation of $x$ for each sample, with all the steps for at least one;
- an estimate of the uncertainty of $x$ due to the weighings, knowing that each has an uncertainty of about a tenth of a milligram;
- a discussion of the third sample, which decides with reasons whether to include it and calculates what value of $x$ would be obtained if it had remained entirely bassanite;
- a conclusion that answers the initial question and names a measurement that could confirm the result with a different method.

One datum may be useful for the discussion: if the residue were bassanite, the mass lost would correspond to one and a half water molecules per formula unit, and the percentage of water left in the residue would be {{pb|2}}% of its mass.

## The marking grid {#griglia}

| Criterion | What is looked at | Marks |
|---|---|---:|
| Aim and structure | Testable question, sections in order, text understandable on its own | 3 |
| Method | Correct formula, role of the desiccator and of constant mass explained | 3 |
| Calculations | Correct values of $x$, steps that can be checked, figures consistent with the resolution | 4 |
| Uncertainty | Reasoned estimate of the effect of the weighings on $x$ | 3 |
| Discussion | Reasoned treatment of the third sample, with reference to dehydration in two stages | 4 |
| Conclusion | Clear answer and proposal of an independent measurement | 3 |

The total is twenty marks. Bastien adds a note: a good report does not hide the third sample in a footnote. It shows it, explains why it is different and draws information from it, because it is that very sample that tells us that gypsum loses its water by degrees.

## Check questions {#controllo}

::: esercizio The uncertainty of the weighings [avanzato]
Estimate the uncertainty of $x$ for the first sample, if each weighing has an uncertainty of 0.1 milligrams.
>>> soluzione
The mass of water, about 252 milligrams, is uncertain by about 0.14 milligrams, 0.06%; the residual mass, about 951 milligrams, by 0.1, 0.01%. The relative uncertainty of $x$ is about 0.06%, that is, about 0.001 on 2.003: the weighings do not explain deviations of a few hundredths, which must be put down to the procedure.
:::
