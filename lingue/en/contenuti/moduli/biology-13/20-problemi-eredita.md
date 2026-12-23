---
id: m20
titolo: Fourteen problems on heredity and selection
sottotitolo: From Mendel’s ratios to the time of replacement
tipo: problemi
livello: applica
minuti: 60
luogo: sito:relitto
concetti: law of segregation; Punnett square; chi-square test; allele frequency; Hardy-Weinberg equilibrium; fitness; selection coefficient; response to selection; heritability; genetic drift
fonti: J. R. Morris et al., Biology: How Life Works, 2nd ed., §16.1-21.4; Book of the galaxy, chapter “Heredity and natural selection”, section “Exercises”
c-gr: g/9.81
c-co2p: 100*co2
c-fluxp: 100*flux
---

The wreck of the descent module, eight hundred metres from the greenhouses, serves as a store for the seed containers, and the internal bulkhead carries the problems used for the training written on it.

## Reference data {#dati}

| Quantity | Value on {{pianeta}} |
|---|---|
| surface gravity | {{g|2}} m/s², equal to {{gr|3}} times that of the Earth |
| atmospheric pressure | {{pBar|3}} bar |
| carbon dioxide | {{co2p|1}}% |
| light received | {{fluxp|0}}% of the terrestrial value |
| mean temperature | {{Tc|1}} °C |
| length of the year | {{year|1}} terrestrial days |

| Parameter of the programme | Value |
|---|---|
| plants per generation, experimental lines | 480 |
| fraction chosen as parents | 10%, equal to 1.76 standard deviations |
| heritability of the diameter, initial | 0.49 |
| generations of barley per local year | 1.8 |
| critical values of the chi-squared at 5% | 3.84 with 1 degree, 7.81 with 3 |

## How to tackle them {#metodo}

| Relation | When it is used |
|---|---|
| Mendelian ratios 3:1 and 9:3:3:1 | phenotypes are counted in a progeny |
| chi-squared, sum of squared departures divided by the expected | a ratio is checked |
| allele frequencies from genotypes | one starts from counts of individuals |
| p², 2pq, q² | the expectation at the equilibrium is asked for |
| p’ = p(1+s)/(1+sp) | the next frequency is asked for |
| time = difference of logarithms divided by ln(1+s) | how many generations is asked for |
| R = h²S | the response to selection is asked for |
| root of pq/2N | the effect of drift is asked for |

**First passage.** To establish whether the problem concerns an individual, a progeny or a population, because the three families of formulas do not mix.

**Second passage.** To distinguish allele frequencies from genotype ones, counting copies in the first case and individuals in the second.

**Third passage.** To check the orders of magnitude: a frequency stays between zero and one, a chi-squared is positive, and a time of replacement is of the order of tens or hundreds of generations.

## Recurring mistakes {#ricorrenti}

The register of the generations lists the mistakes that appear most often in the corrections, with the check that catches each one.

| Mistake | How to notice it |
|---|---|
| confusing allele and genotype frequencies | the sum does not come out right in the wrong category |
| applying the equilibrium to a self-pollinating line | the heterozygotes come out far more numerous than the true value |
| using the nominal differential instead of the effective one | the response predicted exceeds the one observed |
| attributing a variation from drift to selection | the comparison with the root of pq/2N explains it |
| adding the percentage gains instead of multiplying them | the total comes out lower than the true value |

The fifth row concerns the calculation of the cumulative gains: seven generations at seven and a half per cent give a factor of 1.66, that is, sixty-six per cent, instead of the fifty-two and a half that would be obtained by adding.

The third row is the most frequent mistake in problems with small populations, where the effective differential is appreciably lower than the nominal one.

| Plants available | Chosen at 10% | Effective differential |
|---|---|---|
| 480 | 48 | 1.76 |
| 120 | 12 | 1.69 |
| 61 | 6 | 1.58 |
| 20 | 2 | 1.32 |

The fourth column falls because with few individuals the sample does not contain the extremes of the distribution.

| Final check | What it verifies |
|---|---|
| sum of the frequencies | it is one |
| order of magnitude | a frequency stays between zero and one |
| sign of the effect | selection shifts in the direction expected |
| limiting case | with s zero the frequency stays still |

The fourth row is required in the problems of an advanced level: putting the coefficient at zero in the formula of selection, the next frequency has to coincide with the initial one, and checking it catches the errors of transcription.

## Problems {#esercizi}

::: esercizio The expected ratio [base]
A cross between two heterozygotes produces 364 plants. How many are expected with the recessive phenotype?
>>> soluzione
One quarter, that is, 91 plants.
:::

::: esercizio The allele frequencies [base]
From 120 AA, 360 Aa and 520 aa, calculate p and q.
>>> soluzione
$p = (240+360)/2000 = 0.30$ and $q = (1040+360)/2000 = 0.70$.
:::

::: esercizio The expectation at the equilibrium [base]
With p = 0.30, what genotype frequencies at the equilibrium out of 1,000 individuals?
>>> soluzione
$p^2 = 0.09$, $2pq = 0.42$, $q^2 = 0.49$, that is, 90, 420 and 490 individuals.
:::

::: esercizio The next frequency [base]
With p = 0.40 and s = 0.25, what frequency in the next generation?
>>> soluzione
$p' = 0.40 \times 1.25/(1+0.25 \times 0.40) = 0.50/1.10 = 0.455$.
:::

::: esercizio The response expected [base]
With a differential of +0.88 mm and a heritability of 0.49, what response?
>>> soluzione
$R = 0.49 \times 0.88 = 0.43$ mm.
:::

::: esercizio The chi-squared [medio]
Out of 364 plants, 281 dominant and 83 recessive are counted. Is the ratio of 3 to 1 compatible?
>>> soluzione
The expected values are 273 and 91. The chi-squared is $64/273 + 64/91 = 0.23 + 0.70 = 0.94$, below the critical value of 3.84, so compatible.
:::

::: esercizio The carriers [medio]
A recessive trait appears in 4 per cent of the plants. Which fraction is a heterozygous carrier?
>>> soluzione
$q = \sqrt{0.04} = 0.20$, so $2pq = 2 \times 0.80 \times 0.20 = 0.32$, that is, thirty-two per cent.
:::

::: esercizio The time of replacement [medio]
How many generations to pass from 0.10 to 0.90 with s = 0.25?
>>> soluzione
The numerator is $2\ln 9 = 4.39$, so $t = 4.39/\ln 1.25 = 20$ generations.
:::

::: esercizio The local years [medio]
How many local years do twenty generations of barley correspond to?
>>> soluzione
With 1.8 generations a year, $20/1.8 = 11$ local years.
:::

::: esercizio The drift [medio]
In a line of 40 plants with p = 0.5, what typical variation of frequency per generation?
>>> soluzione
$\sqrt{0.25/80} = 0.056$, that is, a little under six percentage points.
:::

::: esercizio The equilibrium with an advantage of the heterozygote [avanzato]
With s₁ = 0.24 against one homozygote and s₂ = 0.06 against the other, what frequency at the equilibrium and what genetic load?
>>> soluzione
The frequency is $q^* = 0.24/0.30 = 0.80$, and the load $s_1s_2/(s_1+s_2) = 0.0144/0.30 = 0.048$, that is, the mean fitness at the equilibrium is 0.952. The result shows that a balanced polymorphism costs little when one of the two coefficients is small, because at the equilibrium the homozygote at a disadvantage is the rare one.
:::

::: esercizio The elimination of a recessive [avanzato]
A lethal recessive allele has a frequency of 0.20. How many generations to bring it to 0.02, eliminating all the homozygotes?
>>> soluzione
With complete selection against the recessive homozygote the frequency follows $q_t = q_0/(1+tq_0)$. Imposing $q_t = 0.02$ gives $t = (1/0.02 - 1/0.20) = 50 - 5 = 45$ generations. Bringing it to 0.002 would require another 450, and every tenfold increase of the rarity costs ten times the previous time.
:::

::: esercizio The overall gain [avanzato]
A selection starts from 4.12 mm with a standard deviation of 0.58 and a heritability of 0.49, which falls by 6 per cent at every generation. What gain after seven generations?
>>> soluzione
The differential is $1.76 \times 0.58 = 1.02$ mm in the first generation, and it falls with the standard deviation. Assuming that the standard deviation decreases by three per cent per generation and the heritability by six, the gain of generation $n$ is $0.49 \times 0.94^{n-1} \times 1.02 \times 0.97^{n-1}$.
:::

::: esercizio From the requirement to the surface [avanzato]
The colony requires 24,000 kg of cereals per local year, the yield is 1.84 kg per square metre per generation and the generations are 1.8 per year. What surface is needed, and what yield would make the 2,800 m² given over to production sufficient?
>>> soluzione
The annual yield per square metre is $1.84 \times 1.8 = 3.31$ kg, so $24{,}000/3.31 = 7250$ m² are needed. With the 2,800 m² available the production covers $2800 \times 3.31 = 9270$ kg, that is, thirty-nine per cent of the requirement.
:::
