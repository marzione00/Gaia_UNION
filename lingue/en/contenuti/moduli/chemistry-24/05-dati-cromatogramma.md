---
id: m05
titolo: The chromatogram of the middle fraction
sottotitolo: Reading the analysis of a mixture and obtaining its composition
tipo: dati
livello: applica
minuti: 45
luogo: sito:sonda
concetti: structural isomerism; homologous series; alkane; empirical formula of a compound; degree of unsaturation; alkene
fonti: D. A. Skoog, F. J. Holler, S. R. Crouch, Principles of Instrumental Analysis, 7th edition, Cengage, 2018, chapters 27 and 31; A. I. Vogel, Vogel’s Textbook of Practical Organic Chemistry, 5th edition, Longman, 1989, chapter 2; T. W. G. Solomons, C. B. Fryhle, S. A. Snyder, Organic Chemistry, 12th edition, Wiley, 2016, chapter 4; Book of the galaxy, chapter “Organic chemistry and carbon skeletons”, section “Structural isomerism”
---

## Where the analysis comes from {#provenienza}

The plant’s Fischer-Tropsch reactor, with the isomerisation stage that follows it, produces a mixture of hydrocarbons whose composition depends on the temperature, on the pressure and on the catalyst. Nadira Haddad analyses it every shift with the gas chromatograph coupled to the mass spectrometer.

The table gives the analysis of the fraction that boils between 60 and 100 degrees, that is, the one from which the plant obtains its solvents.

| Peak | Retention time (min) | Area (%) | Molecular mass | Identification |
|---|---|---|---|---|
| 1 | 3.12 | 2.4 | 72 | 2,2-dimethylpropane |
| 2 | 3.88 | 7.1 | 72 | 2-methylbutane |
| 3 | 4.55 | 11.8 | 72 | pentane |
| 4 | 5.90 | 4.2 | 86 | 2,2-dimethylbutane |
| 5 | 6.41 | 6.8 | 86 | 2,3-dimethylbutane |
| 6 | 6.95 | 9.3 | 86 | 2-methylpentane |
| 7 | 7.20 | 8.1 | 86 | 3-methylpentane |
| 8 | 7.86 | 3.1 | 84 | 1-hexene |
| 9 | 8.04 | 18.6 | 86 | hexane |
| 10 | 9.88 | 2.2 | 84 | cyclohexane |
| 11 | 10.60 | 6.4 | 100 | methylhexanes, summed |
| 12 | 11.30 | 14.7 | 100 | heptane |
| 13 | 14.60 | 5.3 | 114 | octane |

The percentage area is proportional to the mass, to a good approximation, because the flame ionisation detector responds almost equally to all hydrocarbons.

## First observation: the families {#famiglie}

The thirteen peaks group by molecular mass, and each group is a family of isomers.

Peaks 1 to 3 have mass 72, that is, formula $\mathrm{C_5H_{12}}$: they are the three isomers of pentane, all present. Peaks 4 to 7 and peak 9 have mass 86, that is, $\mathrm{C_6H_{14}}$: they are the five isomers of hexane, here too all present.

The presence of all the possible isomers, in these two families, is the most informative result of the analysis. The Fischer-Tropsch synthesis builds chains by adding one carbon atom at a time, and by itself it would give chains that are almost all linear. The more branched skeletons come from the isomerisation stage, where an acid catalyst rearranges them into a mixture of all the possible ones.

## Second observation: the order of exit {#ordine}

Within each family, the order of the retention times follows the branching.

For the pentanes: 2,2-dimethylpropane, the most branched, comes out first, then 2-methylbutane, then linear pentane. For the hexanes: 2,2-dimethylbutane first, then 2,3-dimethylbutane, then the two methylpentanes, and linear hexane last.

The rule is the same one that governs boiling points, and for the same reason: a branched molecule is more compact, interacts less with the stationary phase and is retained less.

The correspondence between chromatographic order and boiling point holds for a non-polar column, like the one in use. On a polar column the order changes, because specific interactions come into play, and this is the reason why identification requires the mass spectrometer besides the retention time.

## Third observation: the two intruders {#intrusi}

Peaks 8 and 10 have mass 84 instead of 86, that is, two hydrogens fewer: they have one degree of unsaturation.

The mass spectrum distinguishes them. Peak 8 is 1-hexene, a linear alkene with a terminal double bond; peak 10 is cyclohexane, a ring. Both have formula $\mathrm{C_6H_{12}}$, and the difference lies in the type of unsaturation.

Their presence says something about the reactor. Alkenes are the intermediates of the Fischer-Tropsch synthesis, and their presence in the product means that a part of the chains has left the catalyst before being hydrogenated. The fraction of alkenes therefore measures how close the catalyst is to its optimal regime.

The value measured, 3.1 per cent of alkenes, is inside the normal interval, which the notebook sets between 2 and 6 per cent. Higher values point to a shortage of hydrogen, lower ones to an excessive hydrogenation that consumes hydrogen without producing anything useful.

## Fourth observation: the balance of the fractions {#bilancio}

By adding the areas for each family one obtains the distribution of the chain lengths.

| Carbon atoms | Total area (%) |
|---|---|
| 5 | 21.3 |
| 6 | 52.3 |
| 7 | 21.1 |
| 8 | 5.3 |

The distribution has a maximum at six atoms, as one expects from a fraction cut between 60 and 100 degrees, and the tails at five and at seven are the carry-over of the distillation.

The presence of octane at 5.3 per cent is the figure that Nadira points out: the distillation column is letting too much heavy material through, and the upper cut has to be lowered by a few degrees.

## Fifth observation: what is missing {#manca}

Nadira closes the analysis with the list of what the chromatogram does not say.

Oxygenated compounds. The Fischer-Tropsch synthesis also produces alcohols, in quantities of the order of one per cent, and the method in use does not detect them because on a non-polar column they come out broadened and hidden under the hydrocarbon peaks. A second analysis on a polar column is needed.

The unseparated isomers. Peak 11 contains the methylhexanes summed, because the column does not resolve them. Separating them requires a longer column and three times the analysis time.

The absolute quantities. The percentage area gives the composition, and the flow rate of the reactor requires an independent measurement.

Emil Brandt uses the second point in class for a discussion of the analytical compromise: a longer column resolves better and takes more time, and in a plant that analyses every shift time is the constraint.

## Questions {#esercizi}

::: esercizio The families of isomers [base]
How many isomers of pentane and of hexane appear in the chromatogram, and how many exist?
>>> soluzione
Three pentanes and five hexanes, that is, all the possible ones for both formulas.
:::

::: esercizio The order of exit [medio]
Why does 2,2-dimethylbutane come out before linear hexane?
>>> soluzione
Because it is more branched and more compact, so it interacts less with the non-polar stationary phase of the column and is retained less. The same compactness gives it a lower boiling point.
:::

::: esercizio The two peaks at mass 84 [medio]
What do 1-hexene and cyclohexane have in common, and how are they told apart?
>>> soluzione
Both have formula $\mathrm{C_6H_{12}}$, that is, one degree of unsaturation with respect to hexane. They are told apart with the mass spectrum, because the double bond and the ring give different fragmentations.
:::

::: esercizio The diagnosis of the reactor [avanzato]
What would a fraction of alkenes of eight per cent instead of three indicate?
>>> soluzione
A shortage of hydrogen in the reactor: the chains leave the catalyst before being hydrogenated. The remedy is to increase the ratio of hydrogen to carbon monoxide at the inlet.
:::
