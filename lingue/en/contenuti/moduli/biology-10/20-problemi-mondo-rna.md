---
id: m20
titolo: Fourteen problems on the RNA world
sottotitolo: From the fraction of exact copies to the error threshold
tipo: problemi
livello: applica
minuti: 60
luogo: sito:relitto
concetti: error threshold; copying accuracy; sequence space; geometric growth; template copying
fonti: M. Eigen, Naturwissenschaften 58, 465 (1971); J. Attwater et al., Nature Chemistry 5, 1011 (2013); Book of the galaxy, chapter “The RNA world”, section “Exercises”
c-gr: g/9.81
c-co2p: 100*co2
---

The wreck of the landing module on the eastern plain serves as a store for the samples of the current season, and its inner wall has written on it the problems that the laboratory uses for training.

The fourteen problems cover the whole chapter in order of increasing level.

## Reference data {#dati}

| Quantity | Value on {{pianeta}} |
|---|---|
| surface gravity | {{g|2}} m/s², equal to {{gr|3}} times that of the Earth |
| atmospheric pressure | {{pBar|3}} bar |
| carbon dioxide | {{co2p|1}}% |
| global mean temperature | {{Tc|1}} °C |
| length of the day | {{dayH|1}} h |
| length of the year | {{year|1}} days |

| Constant or parameter | Value |
|---|---|
| mean molar mass of a nucleotide in RNA | 320 g/mol |
| accuracy in eutectic ice | 0.972 |
| accuracy of the polymerase ribozyme | 0.989 |
| frequency of ribozymes in the space of sequences | 10⁻¹³ |
| Avogadro constant | 6.022×10²³ mol⁻¹ |

## How to tackle them {#metodo}

The problems of this collection are all solved with five relations, and recognising which one is needed is half the work.

| Relation | When it is used |
|---|---|
| fraction of exact copies equal to the accuracy raised to the length | the question is how many copies are correct |
| error threshold | the question is what length is conserved |
| concentration factor equal to one hundred divided by the liquid fraction in per cent | the topic is partial freezing |
| number of sequences equal to four raised to the length | the topic is the space of sequences |
| product of the frequency of the functional ones and the size of the library | the question is how many active molecules will emerge |

**First step.** Identify the quantity required, because many formulas contain the same letters with different meanings: the letter that stands for the length appears both in the fraction of exact copies and in the threshold, with opposite roles.

**Second step.** Check the units. Copying rates are given in nucleotides per day, durations in local or terrestrial days, and the planet has a year of {{year|1}} terrestrial days.

**Third step.** Check the order of magnitude before writing the result. A fraction of exact copies always lies between zero and one, a threshold length is of the order of tens or hundreds, and the mass of a complete library grows so quickly that at eighty nucleotides it exceeds the mass of this planet.

**Fourth step.** In the advanced problems, declare the assumptions. The problem on the length that the veins can reach requires an assumption on how many half-lives the reaction remains useful for, and the result depends on that choice.

The register of the copies notes that the most frequent mistakes in the corrections are two: confusing the accuracy per nucleotide with the fraction of exact copies, and forgetting that the threshold sets an upper limit and makes no prediction.

## Problems {#esercizi}

::: esercizio Exact copies [base]
With accuracy 0.98, what fraction of the copies of a molecule of 50 nucleotides is exact?
>>> soluzione
$0.98^{50} = 0.364$, that is, thirty-six per cent.
:::

::: esercizio Mass of a molecule [base]
What is the mass of an RNA molecule of 200 nucleotides?
>>> soluzione
$200 \times 320/(6.022\times10^{23}) = 1.06\times10^{-19}$ g.
:::

::: esercizio The space of sequences [base]
How many different sequences of 25 nucleotides exist?
>>> soluzione
$4^{25} = 1.13\times10^{15}$.
:::

::: esercizio Copying rate [base]
A copying adds 36 nucleotides in 274 days. How many would it add in a terrestrial year?
>>> soluzione
$36 \times 365/274 = 48$ nucleotides.
:::

::: esercizio The threshold [base]
With selective advantage 10 and accuracy 0.98, what is the maximum length?
>>> soluzione
$L < \ln 10/0.02 = 2.303/0.02 = 115$ nucleotides.
:::

::: esercizio Concentration by freezing [medio]
A brine freezes until it leaves 0.8 per cent of liquid. What concentration does a solute initially at 2×10⁻⁶ mol/L reach?
>>> soluzione
The concentration factor is $100/0.8 = 125$, so the final concentration is $2.5\times10^{-4}$ mol/L.
:::

::: esercizio Parabolic growth [medio]
At long times a parabolic replicator grows as the square of time. If after 4 units of time it has 20 molecules, how many does it have after 25 units?
>>> soluzione
The ratio of the squares is $(25/4)^2 = 39$, so there are $20 \times 39 = 780$ molecules.
:::

::: esercizio Expected functional ones [medio]
A library of 5×10¹⁴ molecules is selected for a ribozyme of frequency 10⁻¹³. How many functional molecules are expected?
>>> soluzione
$5\times10^{14} \times 10^{-13} = 50$ molecules.
:::

::: esercizio Two regimes compared [medio]
In the veins 31 per cent of the templates remain after one year, in the fractures 4 per cent. After how many years would the veins drop to 4 per cent, assuming exponential decay?
>>> soluzione
From $0.31^{n} = 0.04$ it follows that $n = \ln 0.04/\ln 0.31 = 2.75$ local years.
:::

::: esercizio The weight of selection [medio]
How large must the selective advantage be for a molecule of 100 nucleotides to be conserved with accuracy 0.97?
>>> soluzione
What is needed is $s > 1/0.97^{100} = 1/0.0476 = 21$.
:::

::: esercizio Accuracy needed [avanzato]
A polymerase ribozyme of 200 nucleotides must copy itself with selective advantage 5. What accuracy per nucleotide is needed, and what error rate does it correspond to?
>>> soluzione
From the threshold $L < \ln s/(1-q)$ it follows that $1-q < \ln 5/200 = 8.05\times10^{-3}$, so $q > 0.992$. The maximum error rate is about eight errors every thousand nucleotides, better than the accuracy of 0.989 of the 2013 ribozyme.
:::

::: esercizio From the rate to the length [avanzato]
In the veins copying proceeds at 0.13 nucleotides per day and the templates decay with a half-life of 160 days. Estimate the maximum length that can be reached.
>>> soluzione
Copying stops when the templates run out. Assuming that the useful reaction lasts about three half-lives, that is, 480 days, after which one eighth of the templates remains, the length that can be reached is $0.13 \times 480 = 62$ nucleotides.
:::

::: esercizio The comparison between environments [avanzato]
The veins give 36 nucleotides in one year with accuracy 0.972, the fractures 26 with accuracy 0.975. Which environment conserves more information, assuming selective advantage 5?
>>> soluzione
The threshold in the veins is $\ln 5/0.028 = 57$ nucleotides, in the fractures $\ln 5/0.025 = 64$. Both observed lengths are below the respective threshold, so in both cases the information is conserved. The useful comparison is between observed length and threshold: in the veins the ratio is $36/57 = 0.63$, in the fractures $26/64 = 0.41$.
:::

::: esercizio From the library to the planet [avanzato]
What mass of RNA would be needed to contain one copy of every sequence of 60 nucleotides, and how does it compare with the mass of the atmosphere of this planet, equal to 9.5×10¹⁶ kg?
>>> soluzione
The sequences are $4^{60} = 1.33\times10^{36}$. Each molecule has a mass of $60 \times 320/(6.022\times10^{23}) = 3.19\times10^{-20}$ g, so the total mass is $1.33\times10^{36} \times 3.19\times10^{-20} = 4.2\times10^{16}$ g, that is, $4.2\times10^{13}$ kg. The ratio to the mass of the atmosphere is $4.2\times10^{13}/9.5\times10^{16} = 4.4\times10^{-4}$, so a complete library of sixty nucleotides would weigh less than half a thousandth of the atmosphere, that is, forty-two billion tonnes. The case of one hundred nucleotides is off the scale: the complete library would weigh more than forty million Suns.
:::
