---
id: m20
titolo: Fourteen problems on genetic drift
sottotitolo: From the variance of one generation to the molecular clock
tipo: problemi
livello: applica
minuti: 60
luogo: sito:relitto
concetti: genetic drift; variance of the frequency; heterozygosity; fixation; effective population; harmonic mean; coalescence; substitution rate; divergence
fonti: J. R. Morris et al., Biology: How Life Works, 2nd ed., §21.5; M. Kimura, Nature 217, 624 (1968); Book of the galaxy, chapter “Genetic drift”, section “Exercises”
c-gr: g/9.81
c-co2p: 100*co2
c-fluxp: 100*flux
---

The wreck of the descent module, left four hundred metres from the external hatch, serves as a store for the containers of medium, and the internal bulkhead carries the problems used for the training written on it.

## Reference data {#dati}

| Quantity | Value on {{pianeta}} |
|---|---|
| surface gravity | {{g|2}} m/s², equal to {{gr|3}} times that of the Earth |
| atmospheric pressure | {{pBar|4}} bar |
| carbon dioxide | {{co2p|1}}% |
| light received | {{fluxp|0}}% of the terrestrial value |
| mean temperature | {{Tc|1}} °C |
| length of the year | {{year|1}} terrestrial days |

| Parameter of the programme | Value |
|---|---|
| parallel lines | 100 |
| effective size per line | 50 |
| mutation rate | 1.4×10⁻⁹ per site per generation |
| generations per day | 5.9 |
| initial heterozygosity of the lines | 0.50 |

## How to tackle them {#metodo}

| Relation | When it is used |
|---|---|
| variance equal to p(1−p)/2N | the shift of one generation is asked for |
| cumulative dispersion, root of t·p(1−p)/2N | the shift after many generations is asked for |
| heterozygosity, H₀(1−1/2N) raised to t | the residual variability is asked for |
| equilibrium, 4Nμ/(1+4Nμ) | the variability at steady state is asked for |
| probability of fixation, equal to p | the outcome of a line is asked for |
| harmonic mean | the sizes vary over time |
| coalescence time, 2N | one looks backwards |
| divergence, 2μt | two separated lines are compared |

**First passage.** To establish whether the question concerns one generation, many generations or the equilibrium, because the three families of formulas do not mix.

**Second passage.** To tell the census size apart from the effective one, always using the second in the formulas.

**Third passage.** To check the orders of magnitude: a frequency stays between zero and one, a heterozygosity too, and a dispersion does not exceed 0.5.

## Recurring mistakes {#ricorrenti}

The register of the lines lists the mistakes that appear most often in the corrections, with the check that catches each one.

| Mistake | How to notice it |
|---|---|
| using the census size instead of the effective one | the result differs by orders of magnitude |
| confusing variance per generation and cumulative dispersion | the root of the number of generations is missing |
| using the arithmetic mean instead of the harmonic one | the effective size turns out too large |
| applying the cumulative dispersion beyond the saturation | one obtains a value above 0.5 |
| exchanging 2N and 4N in the formulas | the result differs by a factor of two |

The fifth row concerns a distinction that the register considers worthy of a rule: the factor twice the size appears where the copies are counted, the factor four times the size where coalescence and mutation, or selection, appear together.

| Formula | Factor | Reason |
|---|---|---|
| loss of heterozygosity | 2N | number of copies |
| coalescence time | 2N | number of copies |
| heterozygosity at equilibrium | 4N | coalescence plus mutation on the two branches |
| threshold of neutrality | 4N | coalescence plus selection |
| mean time of fixation | 4N | complete path of the frequencies |

The table resolves the most frequent mistake, and the register notes that learning it by heart costs less than deriving it every time.

| Final check | What it verifies |
|---|---|
| order of magnitude | a frequency stays between zero and one |
| size used | it is the effective one |
| limiting case | with N unlimited drift vanishes |
| sign | the variability decreases over time |

The third row is required in the problems of an advanced level: by letting the size tend to infinity, every formula of drift has to give back the deterministic result, and checking it catches the errors of inversion.

## Problems {#esercizi}

::: esercizio The shift in one generation [base]
In a population of 200 effective individuals with p = 0.4, what dispersion after one generation?
>>> soluzione
$\sigma = \sqrt{0.4 \times 0.6/400} = \sqrt{6\times10^{-4}} = 0.0245$.
:::

::: esercizio The residual heterozygosity [base]
With N = 50 and H₀ = 0.5, what heterozygosity after 100 generations?
>>> soluzione
$H = 0.5 \times (1-1/100)^{100} = 0.5 \times 0.366 = 0.183$.
:::

::: esercizio The probability of fixation [base]
A new mutation appears in a population of 500 effective individuals. What probability of fixation?
>>> soluzione
$1/2N = 1/1000 = 0.001$, that is, one in a thousand.
:::

::: esercizio The coalescence time [base]
In a population of 400 effective individuals, after how many generations do two copies coalesce on average?
>>> soluzione
$2N = 800$ generations.
:::

::: esercizio The threshold of neutrality [base]
Below which coefficient does an allele behave as neutral in a population of 250 effective individuals?
>>> soluzione
Below $1/4N = 0.001$, that is, one thousandth.
:::

::: esercizio The harmonic mean [medio]
Four generations with sizes 2,000, 2,000, 20 and 2,000. What effective size?
>>> soluzione
$N_e = 4/(3/2000 + 1/20) = 4/0.0515 = 78$, that is, close to the minimum value instead of to the mean of 1,505.
:::

::: esercizio The halving time [medio]
How many generations to halve the heterozygosity in a population of 120 effective individuals?
>>> soluzione
$1.39 \times 120 = 167$ generations, or directly $\ln 2/\ln(1-1/240) = 166$.
:::

::: esercizio The equilibrium with mutation [medio]
With N = 2×10⁵ and μ = 1.4×10⁻⁹, what heterozygosity at equilibrium?
>>> soluzione
$4N\mu = 1.1\times10^{-3}$, so $H = 1.1\times10^{-3}/(1+1.1\times10^{-3}) = 1.1\times10^{-3}$.
:::

::: esercizio The divergence [medio]
Two lines separate and proceed for 5,000 generations. What divergence expected per site?
>>> soluzione
$d = 2\mu t = 2 \times 1.4\times10^{-9} \times 5000 = 1.4\times10^{-5}$ differences per site.
:::

::: esercizio The lines fixed [medio]
One hundred lines start from p = 0.3. How many are expected to be fixed at the end, and with what standard deviation?
>>> soluzione
Thirty lines, with a standard deviation of $\sqrt{100 \times 0.3 \times 0.7} = 4.6$.
:::

::: esercizio From the variance to the size [avanzato]
Fifty lines started from p = 0.5 show after 30 generations a variance of the frequencies of 0.0625. What effective size, and with what uncertainty?
>>> soluzione
From the inverse formula, $N_e = t\,p_0(1-p_0)/2\operatorname{Var} = 30 \times 0.25/(2 \times 0.0625) = 60$. The relative uncertainty with fifty lines is about twenty per cent, so the estimate is $60 \pm 12$. The result has to be compared with an independent estimate, because the method overestimates in the presence of contamination between lines.
:::

::: esercizio The comparison between two populations [avanzato]
Two cultures have effective sizes of 50 and 5×10⁵. Which coefficient of selection is neutral in the first and selected in the second, and by how much do the two thresholds differ?
>>> soluzione
The thresholds are $1/4N$, that is, $5\times10^{-3}$ and $5\times10^{-7}$. A coefficient between the two values, for example $10^{-5}$, behaves as neutral in the first and as selected in the second. The two thresholds differ by four orders of magnitude, so the band of coefficients whose fate depends on the population is extremely wide, and it comprises most of the real effects.
:::

::: esercizio The periodic bottleneck [avanzato]
A culture grows from 100 to 10⁸ cells in 20 generations and is then diluted back to 100. What effective size per cycle?
>>> soluzione
The sizes of the series double at every generation starting from one hundred, so the sum of the inverses is dominated by the first terms and is about $2/100 = 0.02$. The harmonic mean over twenty generations turns out to be $20/0.02 = 1000$, that is, ten times the minimum size and one hundred thousand times smaller than the maximum.
:::

::: esercizio From the divergence to the time [avanzato]
Two lines of the programme show a divergence of 1.1×10⁻⁵ per site. For how many generations have they been separated, and how many local days do they correspond to?
>>> soluzione
From $d = 2\mu t$ it follows that $t = 1.1\times10^{-5}/(2 \times 1.4\times10^{-9}) = 3930$ generations. With 5.9 generations per local day they correspond to 666 local days, that is, a little over eight local years. The value exceeds the age of the programme, equal to six local years, so the two lines already differed at the moment of the founding: the divergence measured comprises the one inherited from the starting strains, and the calculation shows how a molecular clock applied without knowing the initial condition overestimates the time of separation.
:::
