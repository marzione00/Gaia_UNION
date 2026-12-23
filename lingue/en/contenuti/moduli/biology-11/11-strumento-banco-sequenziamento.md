---
id: m11
titolo: The sequencing bench
sottotitolo: From the core to the sequence, in eighteen hours
tipo: strumento
livello: applica
minuti: 45
luogo: sito:avamposto
concetti: DNA; DNA polymerase; base pairing; contamination; genetic code
fonti: J. R. Morris et al., Biology: How Life Works, 2nd ed., §12.5; Procedure of the laboratory of {{colonia}}, sheets 9-14; Book of the galaxy, chapter “DNA, genetic code and expression”, section “The code as a signature”
c-gr: g/9.81
---

The outpost halfway between {{colonia}} and the serac front houses the sequencing bench, placed there to shorten the time between sampling and analysis.

The module describes the path of a sample, with the times and the points at which it can fail.

## The phases {#fasi}

| Phase | Duration | Instrument |
|---|---|---|
| controlled melting of the core | 2 h | thermostatic bath at 4 °C |
| extraction of the DNA | 1 h 30 | ion-exchange columns |
| quantification | 20 min | fluorimeter |
| fragmentation | 30 min | sonicator |
| preparation of the library | 3 h | enzymatic reagents |
| amplification | 2 h | thermal cycler |
| sequencing | 8 h | nanopore sequencer |
| analysis of the reads | 1 h | laboratory computer |

The total exceeds eighteen hours, that is, less than one local day, which on this planet lasts {{dayH|1}} hours.

The coincidence is exploited: a campaign samples by day and analyses by night, and the night shift produces the results that decide the samplings of the following day.

## Why a nanopore sequencer {#nanopori}

| Technique | Length of the reads | Error per base | Size of the apparatus |
|---|---|---|---|
| synthesis with reversible terminators | 150-300 bases | 10⁻³ | a whole bench |
| nanopores | 10,000-100,000 bases | 5×10⁻² | hand-held |
| single-molecule real-time sequencing | 15,000 bases | 10⁻² | a whole bench |

The second row shows the compromise: nanopores get one base in twenty wrong and read stretches hundreds of times longer.

For the colony’s work length counts more than accuracy, because an ancient sample is fragmented and the question is which fragments exist, with their exact sequence in second place.

The high error is made up for by reading the same stretch many times.

| Overlapping reads | Residual error per base |
|---|---|
| 1 | 5×10⁻² |
| 5 | 3×10⁻⁴ |
| 10 | 1×10⁻⁶ |
| 30 | below 10⁻⁹ |

The third row corresponds to the coverage that the laboratory requires in order to declare a sequence, and the fourth to the one used for the samples to be archived.

## What the fluorimeter measures {#fluorimetro}

Quantification uses a molecule that emits light only when it slips between the base pairs of a double helix.

| Sample | DNA recovered per gram of ice |
|---|---|
| surface, within 10 cm | 4.2 ng |
| 1 m of depth | 0.9 ng |
| 10 m | 0.21 ng |
| 20 m | 0.07 ng |

The decrease with depth follows the degradation of DNA in the ice, with a half-life estimated at one thousand two hundred local years at this temperature.

| Depth | Age | Fraction expected from degradation alone |
|---|---|---|
| 1 m | 125 years | 93% |
| 10 m | 1,250 years | 49% |
| 20 m | 2,500 years | 24% |

The comparison between the two tables shows a gap: at twenty metres one point seven per cent of the surface DNA is recovered, while degradation alone predicted twenty-four per cent.

The difference indicates that the initial quantity was smaller, that is, that the surface is enriched by the presence of the colony, and the register of the letters uses this gap as an independent estimate of the human contribution.

## Where the path fails {#fallimenti}

| Point of failure | Frequency | Signal |
|---|---|---|
| empty extraction | 18% of the deep samples | fluorimeter below the threshold |
| library not formed | 6% | no amplification |
| blocked pore | 3% of the pores per run | drop in the current |
| contamination by the tracer | 4% | synthetic sequence among the reads |

The first row is the most frequent and the least serious, because it simply indicates that the sample contained too little material.

Kazimierz Wisniewski notes in the register that the bench was chosen for how easily it can be repaired, ahead of its performance: almost every mechanical component can be replaced with parts printed in the colony, and in five seasons the bench has been idle for eleven days in all.

## Maintenance {#manutenzione}

The bench requires periodic checks, and the register of the letters preserves their calendar together with the idle times.

| Operation | Frequency | Duration |
|---|---|---|
| calibration of the fluorimeter with a known standard | every series | 15 min |
| replacement of the nanopore cell | every 6 runs | 30 min |
| check of the temperature of the thermal cycler | weekly | 20 min |
| cleaning of the sonicator | monthly | 1 h |
| check of the extraction yield with synthetic DNA | monthly | 3 h |

The last row is the longest and the most important, because the extraction yield enters as a factor in every estimate of quantity.

| Month of the fifth season | Extraction yield measured |
|---|---|
| first | 32% |
| second | 30% |
| third | 29% |
| fourth | 18% |
| fourth, after replacing the columns | 31% |

The fourth row shows a drop that the monthly check intercepted, due to the saturation of the ion-exchange columns.

Without that check, all the estimates of the fourth month would have underestimated by forty per cent the quantity of DNA present in the samples.

| Component | Expected life | Replaced in the colony |
|---|---|---|
| nanopore cell | 6 runs | no, imported |
| ion-exchange columns | 200 extractions | no, imported |
| tip of the sonicator | 2,000 cycles | yes, turned on the lathe |
| peristaltic pump | 1 local year | yes, printed |
| lamp of the fluorimeter | 3 local years | no, imported |

The rows with a negative answer in the third column define the dependence of the programme on supplies, and the season report lists them as the main constraint on planning.

Kazimierz Wisniewski notes that the bench works for one hundred and sixty days per local year, limited by the cells available and hardly ever by failures, and that the stock of cells decides how many cores are worth taking.

## Questions {#esercizi}

::: esercizio The coverage needed [base]
With an error per base of 5×10⁻² and ten overlapping reads, what is the residual error?
>>> soluzione
About $10^{-6}$ per base, because an error in the final sequence requires the majority of the reads to be wrong at the same point and in the same way.
:::

::: esercizio Why nanopores [medio]
Why does the colony prefer a technique with an error fifty times larger?
>>> soluzione
Because it reads stretches of tens of thousands of bases instead of hundreds, and the apparatus can be carried. For ancient and fragmented samples the length of the reads counts more than the accuracy per base, which is recovered with overlapping reads.
:::

::: esercizio The gap in the yields [avanzato]
At 20 m 1.7 per cent of the surface DNA is recovered, while degradation predicts 24 per cent. How is this interpreted?
>>> soluzione
The gap indicates that the initial quantity in the deep layers was lower than the present one at the surface, so the surface is enriched by a recent source. The calculation is set up by comparing the observed yield with the expected one: if the deep ice had started from the same concentration, at twenty metres a quarter of the surface value would be recovered, that is, about one nanogram per gram, while seven hundredths are measured.
:::
