---
id: m17
titolo: Report on the contamination measured
sottotitolo: Data of the third, fourth and fifth seasons, with the recommendations
tipo: relazione
livello: approfondisci
minuti: 45
luogo: sito:sonda
concetti: contamination; biological signature; DNA; genetic code
fonti: Report of the laboratory of {{colonia}}, fifth season; Book of the galaxy, chapter “DNA, genetic code and expression”, section “The code as a signature”
c-gr: g/9.81
c-albp: 100*albedo
---

The fixed drilling probe, installed at the third front, reaches thirty-two metres and supplies the longest series of the programme.

The final report is given here in the form filed at the end of the campaign.

## Purpose {#oggetto}

To quantify the contribution of the colony to the genetic material recovered from the ice, and to establish the depth beyond which a sequence can be considered ancient.

## Method {#metodo}

| Check | What it measures |
|---|---|
| tracer on the outer surface | transfer during the sampling |
| mean length of the fragments | actual age of the material |
| comparison with the archive of the colony’s sequences | identity of the source |
| blank sample of water alone | contamination of the reagents |

The fourth row is the check that measures the instrumental threshold, that is, how much material appears even in the absence of a sample.

| Season | Reads in the blank sample |
|---|---|
| third | 2,400 |
| fourth | 810 |
| fifth | 190 |

The decrease follows the adoption of reagents packed in single portions, decided after the third season.

## Results {#risultati}

| Depth | Samples | With tracer | Traceable to the colony | Mean length of the fragments |
|---|---|---|---|---|
| 0-1 m | 31 | 0 | 29 | 3,800 bases |
| 1-5 m | 44 | 1 | 14 | 740 bases |
| 5-15 m | 52 | 2 | 5 | 260 bases |
| 15-32 m | 61 | 4 | 2 | 118 bases |

The fourth column drops with depth and remains different from zero even in the deepest layers, and the fifth supplies the key to the interpretation.

| Sample traceable to the colony | Mean length of its fragments |
|---|---|
| in the layers 0-1 m | 3,900 bases |
| in the layers 15-32 m | 3,100 bases |

The comparison is decisive: the fragments traceable to the colony found at depth have the length of recent material, so they are contamination and cannot be ancient material of colonial origin.

## Analysis {#analisi}

The residual contamination is estimated by combining the two checks.

$$f = \frac{\text{samples with tracer}}{\text{total samples}} = \frac{7}{188} = 3.7\ \%$$

The value underestimates the phenomenon, because the tracer detects only the transfer from the surface of the core and misses the one that took place in the hole before the sampling.

The independent estimate is obtained from the length of the fragments: assuming that ancient material has fragments of one hundred and twenty bases and recent material of three thousand eight hundred, the modern fraction in a sample is derived from the mean length observed.

| Mean length observed | Modern fraction estimated |
|---|---|
| 120 bases | 0% |
| 160 bases | 1.1% |
| 260 bases | 3.8% |
| 740 bases | 17% |

The second column is calculated by treating the mean length as the weighted mean of the two populations, and the value of the third row, almost four per cent, corresponds to what is observed between five and fifteen metres. In the shallower layers the ancient material has fragments longer than one hundred and twenty bases, so there the estimate is an upper limit.

The two estimates, 3.7 per cent from the tracer and 3.8 from the length, agree within their margin.

## The depth threshold {#soglia}

| Depth | Modern fraction estimated | Verdict |
|---|---|---|
| 0-1 m | over 90% | unusable |
| 1-5 m | 17% | usable with caution |
| 5-15 m | 3.8% | usable |
| beyond 15 m | below 1% | fully usable |

The report sets the threshold at five metres, and recommends that shallower samples should never be used for conclusions on the origin of the material.

## Recommendations {#raccomandazioni}

**First.** Extend the probe beyond thirty-two metres, because the quality of the samples improves with depth and the present limit is instrumental.

**Second.** Apply the tracer to the wall of the hole as well, to detect the transfer that takes place before the sampling.

**Third.** Measure the length of the fragments on every sample instead of on a selection, because the cost is low and the check is independent of the tracer.

**Fourth.** Keep the reagents in single portions, since the reduction of the reads in the blank sample from two thousand four hundred to one hundred and ninety can be attributed to this measure.

The second recommendation is the one on which the report insists, because it concerns the only route of contamination that the present checks do not measure.

## The balance of the errors {#errori}

The report lists the sources of uncertainty of the estimates, ordered by weight.

| Source of uncertainty | Contribution to the modern fraction estimated |
|---|---|
| spread of the length of the fragments | ±1.8 percentage points |
| variable extraction yield | ±1.1 |
| detection threshold of the tracer | ±0.9 |
| contamination of the reagents | ±0.3 |
| quantification error | ±0.2 |

The sum in quadrature of the five contributions is ±2.3 percentage points, so the estimate of 3.8 per cent in the intermediate layers must be read as lying between one and a half and six.

The first row dominates and cannot be reduced with the present method, because the two populations of fragments have wide and partly overlapping length distributions.

| Population | Mean length | Spread |
|---|---|---|
| ancient material, beyond 15 m | 118 bases | from 40 to 340 |
| recent material | 3,800 bases | from 200 to 11,000 |

The overlap between the two ranges concerns the fragments between two hundred and three hundred and forty bases, that is, a minority in both populations, and the report estimates that this minority accounts for the whole uncertainty of the first row.

| Way to reduce the uncertainty | Expected gain |
|---|---|
| using the whole distribution instead of the mean | from ±1.8 to ±0.7 |
| increasing the sequencing coverage | none, the uncertainty is not statistical |
| measuring the chemical damage of the ends | from ±1.8 to ±0.4 |

The third row describes a method independent of the length: the ends of ancient DNA carry characteristic chemical modifications, absent in recent material, and measuring them would tell the two populations apart fragment by fragment instead of on average.

The report recommends it as a development for the sixth season, observing that it requires an additional treatment of the samples and no new equipment.

## Questions {#esercizi}

::: esercizio The fraction with tracer [base]
Seven samples out of 188 show the tracer in the inner core. What fraction is this?
>>> soluzione
$7/188 = 3.7$ per cent.
:::

::: esercizio The comparison of the lengths [medio]
Why does the length of the fragments prove that the deep material traceable to the colony is contamination?
>>> soluzione
Because those fragments measure 3,100 bases on average, that is, the typical length of recent material, while the ancient material of the same layers measures 118. Truly ancient material would be fragmented.
:::

::: esercizio The two estimates [avanzato]
Why does the agreement between the estimate from the tracer and the one from the length of the fragments strengthen both?
>>> soluzione
Because the two measure the same phenomenon through independent causal chains. The tracer detects a physical transfer of material from the surface of the core to its inner part, and its sensitivity depends on the quantity of tracer applied and on the detection threshold.
:::
