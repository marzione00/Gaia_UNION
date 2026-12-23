---
id: m20
titolo: Fourteen problems on mutations and the threshold
sottotitolo: From the rates per nucleotide to the doubling dose
tipo: problemi
livello: applica
minuti: 60
luogo: sito:relitto
concetti: mutation rate; error threshold; Poisson distribution; Drake's regularity; double-strand break; error catastrophe
fonti: J. R. Morris et al., Biology: How Life Works, 2nd ed., §12.3-12.4; M. Eigen, Naturwissenschaften 58, 465 (1971); Book of the galaxy, chapter “Mutations and the error threshold”, section “Exercises”
c-gr: g/9.81
c-fluxp: 100*flux
c-albp: 100*albedo
---

The wreck of the first descent module, left one kilometre from the trench, serves as a store for the spare dosimeters, and the inner bulkhead has written on it the problems used for training.

## Reference data {#dati}

| Quantity | Value on {{pianeta}} |
|---|---|
| surface gravity | {{g|2}} m/s², equal to {{gr|3}} times that of the Earth |
| atmospheric pressure | {{pBar|3}} bar |
| light received | {{fluxp|0}}% of the terrestrial value |
| mean temperature | {{Tc|1}} °C |
| fraction of light reflected | {{albp|0}}% |
| length of the year | {{year|1}} terrestrial days |

| Constant or parameter | Value |
|---|---|
| surface dose | 0.42 mGy a day |
| thickness that halves the dose | 50 cm of regolith |
| double-strand breaks per gray | 0.04 per genome |
| doubling dose of the control strain | 1.96 mGy |
| mutations per genome in microorganisms with DNA | 0.003 per replication |
| reference genome | 4.6×10⁶ pairs |

## How to tackle them {#metodo}

| Relation | When it is used |
|---|---|
| probability of at least one mutation, equal to 1 minus the exponential of minus nμ | a probability is required |
| number of events from the cultures without mutants, equal to minus the logarithm of the fraction | one starts from a count of cultures |
| error threshold, length smaller than the logarithm of the advantage divided by the rate | a maximum length is required |
| functional fraction at equilibrium | how much of the population stays correct is required |
| dose at depth, halving every 50 cm | the topic is shafts |
| breaks from a dose, equal to 0.04 per gray | a dose is converted into damage |

**First step.** Recognise whether the quantity required concerns spontaneous mutation, induced mutation, or the threshold, because the three families of formulas do not mix.

**Second step.** Check the units, in particular milligrays against grays and local days against terrestrial ones, knowing that the local year counts {{year|1}} terrestrial days.

**Third step.** Check the orders of magnitude: a probability stays between zero and one, a number of events per culture is of the order of unity, and a threshold length is of the order of hundreds or thousands.

## Recurring mistakes {#ricorrenti}

The notebook of the substitutions lists the mistakes that appear most often in the corrections, with the check that intercepts them.

| Mistake | How to notice it |
|---|---|
| multiplying the rate by the generations and by the final cells | the result exceeds by a factor equal to the generations |
| confusing milligrays and grays | the result differs by a thousand |
| using the average of the mutants instead of the fraction of cultures without them | the value comes out much greater and variable between repetitions |
| applying the threshold to a small population | the relevant mechanism is the ratchet |
| adding the accuracies of the three checks | the final error comes out greater than each of them |

The third row is the historical mistake corrected by Luria and Delbrück, and the notebook notes that it keeps appearing because the average is the statistic that comes to mind first.

The fifth row concerns the calculation of the accuracy on several levels: three checks with errors of $10^{-5}$, $10^{-2}$ and $10^{-2}$ give $10^{-9}$, because the probabilities multiply.

| Final check | What it verifies |
|---|---|
| order of magnitude | the result is plausible |
| units | the quantity is the one required |
| limiting case | the formula behaves well at the extremes |
| sign of the effect | an increase of dose makes the mutations grow |

The third row is required in the advanced problems: the formula of the threshold must give an unlimited length for a null rate and a null length for a unit advantage, and checking this intercepts the mistakes of inversion.

The fourth row seems obvious and intercepts the most frequent mistake in the problems with differences between shafts, where a wrong sign produces a negative yield.

## Problems {#esercizi}

::: esercizio The probability over one gene [base]
With μ = 2×10⁻⁷ per nucleotide, what is the probability that a gene of 1,200 bases undergoes at least one mutation?
>>> soluzione
$n\mu = 2.4\times10^{-4}$, so $P \simeq 2.4\times10^{-4}$, that is, two ten-thousandths.
:::

::: esercizio The mutations per genome [base]
With a rate of 5×10⁻¹⁰ and a genome of 4.6×10⁶ pairs, how many mutations per replication?
>>> soluzione
$5\times10^{-10} \times 4.6\times10^{6} = 2.3\times10^{-3}$, in agreement with Drake’s regularity.
:::

::: esercizio The dose at three metres [base]
What daily dose at three metres of depth?
>>> soluzione
Six halvings, so $0.42/2^{6} = 6.6$ µGy a day.
:::

::: esercizio The breaks in one year [base]
How many double-strand breaks per genome in one local year at the surface?
>>> soluzione
The dose is $0.42 \times 340.7 = 143$ mGy, so $0.143 \times 0.04 = 5.7\times10^{-3}$ breaks per genome.
:::

::: esercizio The threshold [base]
With a rate of 10⁻³ and an advantage of 20, what is the maximum length?
>>> soluzione
$L < \ln 20/10^{-3} = 3000$ nucleotides.
:::

::: esercizio From the cultures to the number of events [medio]
Out of 40 parallel cultures, 11 contain no mutants. How many mutational events per culture?
>>> soluzione
$P_0 = 11/40 = 0.275$, so $m = -\ln 0.275 = 1.29$.
:::

::: esercizio The functional fraction [medio]
With σ = 5 and μL = 1.2, what functional fraction at equilibrium?
>>> soluzione
$Q = \mathrm e^{-1.2} = 0.301$, so $x = (5 \times 0.301 - 1)/4 = 0.126$, that is, thirteen per cent.
:::

::: esercizio The doubling dose [medio]
A strain has a doubling dose of 0.55 mGy. By how much does its rate grow after 30 days at the surface?
>>> soluzione
The dose is $0.42 \times 30 = 12.6$ mGy, that is, $12.6/0.55 = 22.9$ doubling doses, so the rate grows by a factor of 23.9 counting the spontaneous contribution.
:::

::: esercizio The depth needed [medio]
At what depth does the dose drop to one thousandth of the surface value?
>>> soluzione
What is needed is $2^{n} = 1000$, that is, $n = 9.97$ halvings, so $9.97 \times 50 = 499$ cm, about five metres.
:::

::: esercizio Poisson and cultures [medio]
With m = 1.29 events per culture, what fraction of the cultures contains exactly two events?
>>> soluzione
$P(2) = \mathrm e^{-1.29} \times 1.29^{2}/2 = 0.229$, that is, twenty-three per cent.
:::

::: esercizio The advantage needed [avanzato]
A genome of 30,000 nucleotides has a rate of 5×10⁻⁵. What selective advantage is needed, and what does it imply?
>>> soluzione
The product is $\mu L = 1.5$, so what is needed is $\ln\sigma > 1.5$, that is, $\sigma > 4.48$. The population must produce at least four and a half times more descendants than the defective variants. The case corresponds to the coronaviruses, which have genomes of that order and a correcting enzyme that brings the rate below the values typical of RNA viruses: without that correction the product would exceed three and no reasonable advantage would be enough.
:::

::: esercizio Extrapolation in time [avanzato]
How many local years does it take for a dormant organism at the surface to accumulate 500 breaks per genome?
>>> soluzione
It takes $500/0.04 = 12{,}500$ Gy. At the dose of 0.42 mGy a day $12{,}500/4.2\times10^{-4} = 2.98\times10^{7}$ days are needed, that is, 87,000 local years. The calculation assumes integral accumulation without repair, so it holds for a completely inactive spore and underestimates the time for any organism with residual metabolism.
:::

::: esercizio The induced catastrophe [avanzato]
A virus has a genome of 12,000 nucleotides, a rate of 8×10⁻⁵ and an advantage of 12. By how much must the rate be raised for the population to go extinct?
>>> soluzione
The present product is $\mu L = 0.96$, while the threshold requires $\mu L < \ln 12 = 2.48$. The rate can therefore grow by a factor of $2.48/0.96 = 2.6$ before the population crosses the threshold. A mutagen must more than double the rate in order to have a therapeutic effect, and a smaller increase would leave the population viable and more variable.
:::

::: esercizio From the shaft to the rate [avanzato]
In a shaft at 1 m, 29 cultures out of 40 contain no mutants after 30 days, while in the control shaft 33 out of 40 do. What is the contribution of the radiation?
>>> soluzione
In the shaft at one metre $m = -\ln(29/40) = 0.322$, in the control $m = -\ln(33/40) = 0.192$. The difference is 0.130 events per culture, attributable to the radiation. The dose at one metre in thirty days is $0.42/4 \times 30 = 3.15$ mGy, so the yield is $0.130/3.15 = 0.041$ events per culture per milligray.
:::
