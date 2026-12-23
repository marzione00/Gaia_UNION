---
id: m07
titolo: Available energy does not mean life
sottotitolo: A mistake of interpretation and how the colony corrected it
tipo: errore
livello: applica
minuti: 40
luogo: sito:abbandonato
concetti: habitability; methanogenesis; minimum energy threshold; chemoautotrophs
fonti: J. H. Waite et al., Science 356, 155 (2017); T. M. Hoehler, Geobiology 2, 205 (2004); Book of the galaxy, chapter “Hydrothermal vents and early metabolism”, section “Vents on other worlds”
c-gr: g/9.81
---

The abandoned outpost on the cliff south of {{colonia}} was built to monitor a fourth vent field, discovered in the second season and abandoned in the third.

The reason for the abandonment is the content of this module.

## The announcement {#annuncio}

The fourth field, called the southern field, was found at a depth of 950 metres, with fluids at 76 degrees, pH 10.4 and hydrogen at 11.2 millimoles per kilogram.

The calculation of the energy gave minus 128 kilojoules per mole for methanogenesis, that is, six times the minimum threshold.

The report of the season announced the field as the most promising of the four, and the colony built the outpost to study it.

| Quantity | Southern field | Northern field |
|---|---|---|
| depth | 950 m | 610 m |
| temperature | 76 °C | 71 °C |
| pH | 10.4 | 10.2 |
| hydrogen | 11.2 mmol/kg | 9.4 mmol/kg |
| energy of methanogenesis | −128 kJ/mol | −129 kJ/mol |
| cells per gram of wall | 3×10³ | 4.1×10⁷ |

The last row, measured in the third season, is the problem: the field most promising for energy has four orders of magnitude fewer cells than the northern field.

## The diagnosis {#diagnosi}

The investigation lasted a season and found the cause in a quantity that nobody had measured.

| Quantity | Southern field | Northern field |
|---|---|---|
| ammonium in the fluid (µmol/kg) | 0.4 | 31 |
| phosphate in the fluid (µmol/kg) | 0.05 | 2.1 |
| dissolved iron (µmol/kg) | 0.2 | 14 |
| flow (L/s) | 180 | 31 |
| residence time in the pores | minutes | hours |

The first three rows show a fluid poor in everything except hydrogen, and the fourth and the fifth show a fluid that crosses the walls too quickly.

The geological explanation is that the southern field is fed by peridotites almost devoid of sulfides and phosphates, through a wide conduit that does not slow the flow.

The energy was there, and all the rest was missing.

## The general mistake {#generale}

The local case is an example of a mistake that the astrobiological literature makes regularly, and that concerns the leap between two concepts.

| Concept | What it measures | What it does not imply |
|---|---|---|
| available energy | how much a reaction can yield | that anyone uses it |
| habitability | whether an environment allows life | that life is there |
| presence of life | that there are organisms | how abundant they are |
| biomass | how much life there is | that it can be detected |

Every row is a necessary condition for the next, and none is sufficient.

The mistake consists in skipping a row, and the most common form skips from the first to the third: an announcement that reports the energy available in an ocean and concludes that the ocean could host life.

The conclusion is correct as a statement of possibility and incorrect as an inference, because energy is one of the many conditions.

| Condition | Met in the southern field |
|---|---|
| chemical energy available | yes |
| liquid solvent | yes |
| biogenic elements, carbon | yes |
| biogenic elements, nitrogen | no |
| biogenic elements, phosphorus | no |
| biogenic elements, metals | no |
| sufficient residence time | no |
| compatible temperature | yes |

Four conditions out of eight are missing, and the field stays uninhabited in spite of the energy.

## The correction of the procedure {#correzione}

The colony has changed the protocol for assessing a new field.

**First.** Every sampling measures, besides the gases, ammonium, phosphate, iron, nickel and total sulfur.

**Second.** Every field receives an estimate of the residence time of the fluid in the pores, from the flow and the porosity.

**Third.** No field is declared promising before the cell count.

**Fourth.** The reports give the available energy and the amount of life as distinct quantities, without deducing the second from the first.

The fourth rule has had an unexpected effect on communication: the reports have become longer and less cited, because an announcement that says “abundant energy, absent life” is of less interest than one that says “abundant energy”.

The register of the chimneys notes the fact without comment, and adds that the abandoned outpost now serves as a weather station.

## The balance of the nutrients {#nutrienti}

After the episode the colony calculated, for each field, how much biomass the nutrients would allow, alongside how much the energy would allow.

The calculation uses the average elemental composition of a cell.

| Element | Mass fraction of a dry cell | Molar ratio to carbon |
|---|---|---|
| carbon | 50% | 1 |
| oxygen | 20% | 0.3 |
| nitrogen | 14% | 0.24 |
| hydrogen | 8% | 1.9 |
| phosphorus | 3% | 0.023 |
| sulfur | 1% | 0.007 |
| trace metals | 0.5% | variable |

The rows of nitrogen and phosphorus are the ones that count, because serpentinisation does not supply them.

| Field | Nitrogen available (mol/year) | Phosphorus (mol/year) | Cells sustainable by the nutrients |
|---|---|---|---|
| northern | 3.0×10⁴ | 2.1×10³ | 2.1×10²² |
| Pagus Urtalha | 4.0×10³ | 2.8×10² | 2.8×10²¹ |
| southern | 2.3×10³ | 2.8×10² | 2.8×10²¹ |

The right-hand column is obtained from phosphorus, which turns out to be limiting in the first two cases and almost on a par with nitrogen in the third: a cell contains about $10^{-16}$ moles of phosphorus, so $2.8\times10^{2}$ moles per year sustain $2.8\times10^{18}$ new ones per year.

The number has to be compared with the steady-state population through the generation time: with generations of a thousand years, a production of $2.8\times10^{18}$ cells per year sustains a population of $2.8\times10^{21}$.

| Field | Limit from energy | Limit from phosphorus | Observed population |
|---|---|---|---|
| northern | 9.4×10¹⁹ | 2.1×10²² | 9.8×10¹⁶ |
| Pagus Urtalha | 1.8×10¹⁹ | 2.8×10²¹ | 1.1×10¹⁷ |
| southern | 6.5×10²⁰ | 2.8×10²¹ | 9.3×10¹² |

Neither of the two limits explains the observed populations, which are two or more orders of magnitude below both.

The register of the chimneys notes the conclusion, awkward and honest: in the southern field phosphorus is very scarce in concentration, and the calculation on the annual flow hides it, because a low concentration prevents uptake even when the total flow is large.

The right quantity is therefore the concentration instead of the flow, and the next report corrected the calculation on that basis: with phosphate at 0.05 micromoles per litre, below the Michaelis constant of the microbial transporters, uptake is too slow for a population to sustain itself.

## Questions {#esercizi}

::: esercizio The four missing conditions [base]
Which conditions were missing in the southern field, in spite of the available energy?
>>> soluzione
Nitrogen, phosphorus and dissolved metals, all present in insufficient traces, and a residence time of the fluid in the pores that was long enough: the high flow reduced it to minutes.
:::

::: esercizio The skipped row [medio]
What is the most common form of the mistake, and why is the conclusion incorrect as an inference?
>>> soluzione
Skipping from the available energy to the presence of life, leaving out habitability. The conclusion is incorrect because energy is one necessary condition among many, and an environment can offer it while remaining uninhabitable for lack of nutrients, of time or of adequate physical conditions.
:::

::: esercizio The cost of the rule [avanzato]
The fourth rule has made the reports less cited. Discuss whether the cost is worth the benefit.
>>> soluzione
The benefit is epistemic and cumulative: separating energy and biomass makes it possible to discover cases like the southern field, where the discordance between the two quantities indicates which factor really limits, and that information is the most useful for understanding what makes an environment habitable.
:::
