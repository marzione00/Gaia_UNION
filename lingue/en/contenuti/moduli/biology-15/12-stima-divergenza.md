---
id: m12
titolo: How long before a difference is seen
sottotitolo: Estimate of the time needed for a dispersed strain to become distinguishable
tipo: stima
livello: applica
minuti: 40
luogo: minore:meteorite
concetti: molecular clock; evolutionary distance; Jukes-Cantor model; ribosomal RNA; saturation
fonti: J. Ochman, A. C. Wilson, Evolution in bacteria: evidence for a universal substitution rate, Journal of Molecular Evolution, 1987; J. R. Morris et al., Biology: How Life Works, 2nd ed., §22.3; Book of the galaxy, chapter “The universal tree and LUCA”, section “When”
c-gr: g/9.81
c-dayh: dayH
---

The fragment of meteorite south of the track marks the point at which the programme found strains of the colony in the regolith for the first time, and the question that followed concerns how much time is needed for those strains to become recognisable as a separate line.

## The data of the estimate {#dati}

| Quantity | Value |
|---|---|
| positions of the ribosomal gene | 1,500 |
| rate of divergence of the gene, pair of lines | 1% per 50 million terrestrial years |
| differences measurable above the error of the sequencer | 2 positions |
| local year | {{year|1}} terrestrial days |
| local day | {{dayh|1}} hours |

The second row is a mean estimate derived from calibrations on different groups, and it holds within a factor of two or three, so the whole result is to be read as an order of magnitude.

## The calculation {#conto}

Two positions out of 1,500 correspond to a fraction $p=0.00133$, and at such small distances the correction is negligible, so $d\approx p$.

| Step | Operation | Result |
|---|---|---|
| fraction to be reached | $2/1500$ | 0.00133 |
| rate per position and per terrestrial year | $0.01/5\times 10^{7}$ | $2\times 10^{-10}$ |
| time in terrestrial years | $0.00133/2\times 10^{-10}$ | $6.7\times 10^{6}$ |
| time in local years | divided by 0.405 | $1.6\times 10^{7}$ |

The last step converts into the year of {{pianeta}}, which lasts less than half of the terrestrial one, so the number of local years is greater than that of terrestrial ones.

| Number of differences | Terrestrial years | Local years |
|---|---|---|
| 1 | 3.3 million | 8.2 million |
| 2 | 6.7 million | 16 million |
| 5 | 17 million | 41 million |
| 15, equal to 1% | 50 million | 124 million |

The last row corresponds to the conventional threshold with which two bacterial species are told apart, and the time required exceeds by far the duration of any colonial programme.

## What the estimate says {#dice}

| Conclusion | Content |
|---|---|
| the dispersed strains stay indistinguishable | for the whole foreseeable history of the colony |
| a divergent sequence found today | comes from a line separated for millions of years |
| the ribosomal gene measures long times | unsuited to tracing recent dispersal |

The third row is the operational consequence: to follow the dispersal of the strains of the colony the programme uses genes with rapid evolution instead of the ribosomal gene.

| Alternative marker | Relative rate | Use |
|---|---|---|
| single-copy genes of the metabolism | 10 times the ribosomal one | strains within a species |
| intergenic regions | 50 times | local populations |
| short variable repeats | over 1,000 times | single strains over a few years |

The last row is the marker that the programme employs for dispersal, and the same property that makes it useful over short times makes it unusable over the times of the universal tree, because it saturates quickly.

## The limits of the estimate {#limiti}

| Source of uncertainty | Effect on the result |
|---|---|
| mean rate among different groups | factor 2-3 |
| dependence of the rate on the number of generations | factor unknown in this environment |
| selection on the conserved positions | reduces the rate observed |
| error of the sequencer | sets the threshold of the two positions |

The second row is the greatest uncertainty: the rate is expressed per unit of time, while the substitutions accumulate per generation, and the number of generations per year in the mats of the terraces stays unknown.

Pavlović notes that the estimate serves above all to set an order of magnitude: whatever the factor of correction, the time required stays in the millions of years, and the operational conclusion does not change.

## A calculation in generations {#generazioni}

The same estimate can be set up per generation instead of per unit of time, using the rate of mutation per position and per replication.

| Quantity | Value |
|---|---|
| rate of mutation per position and per generation | $10^{-9}$ |
| fraction to be reached | 0.00133 |
| generations required | $1.3\times 10^{6}$ |

The third row follows from the first two by division, and turning it into time requires the number of generations per year, which is exactly the unknown quantity.

| Assumption on the pace of growth | Time corresponding |
|---|---|
| one generation per local day | about 11,000 local years |
| one generation every ten local days | about 110,000 local years |
| one generation per local year | 1.3 million local years |

The three rows cover two orders of magnitude, while the estimate based on the time supplied a single value, and the difference between the two approaches measures how much the assumption about the pace of growth weighs.

| Comparison between the two calculations | Outcome |
|---|---|
| calculation per unit of time | 16 million local years |
| calculation per generation, one per day | 11,000 local years |
| ratio | about 1,500 |

The last row looks like a contradiction and instead indicates that the rate calibrated per unit of time already incorporates a selection: most of the mutations that appear in the ribosomal gene are eliminated, because they alter the structure of the ribosome, and the rate of substitution observed is a small fraction of the rate of mutation.

## Questions {#esercizi}

::: esercizio The starting fraction [base]
Why does the estimate start from two positions instead of from one?
>>> soluzione
Because the sequencer leaves about three residual errors over 1,500 positions: a single difference falls within the noise, and at least two positions concordant between repeated reads are needed to say that the difference is real.
:::

::: esercizio Local years [medio]
Why is the number of local years greater than that of terrestrial years?
>>> soluzione
Because the year of {{pianeta}} lasts {{year|1}} terrestrial days, that is, about 0.405 terrestrial years: the same interval of time contains more local years than terrestrial ones, and the factor of conversion is the reciprocal of 0.405, that is, about 2.5.
:::

::: esercizio Time or generations [avanzato]
Why is the uncertainty about the number of generations per year the greatest of the estimate?
>>> soluzione
Because the mutations accumulate during the replication of the DNA, so the fundamental rate is expressed per generation. The calibrated value derives from organisms with a known pace of growth, and applying it to organisms that grow differently introduces an error equal to the ratio between the two paces, which in the mats of the terraces stays unknown.
:::
