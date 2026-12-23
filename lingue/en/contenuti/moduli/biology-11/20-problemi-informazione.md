---
id: m20
titolo: Fourteen problems on DNA and expression
sottotitolo: From Chargaff’s rules to the response time
tipo: problemi
livello: applica
minuti: 60
luogo: sito:relitto
concetti: DNA; Chargaff's rules; genetic code; messenger RNA; response time; contamination; semiconservative replication
fonti: J. R. Morris et al., Biology: How Life Works, 2nd ed., §3.1-4.2, 12.1; Book of the galaxy, chapter “DNA, genetic code and expression”, section “Exercises”
c-gr: g/9.81
c-co2p: 100*co2
c-albp: 100*albedo
---

The wreck of the first landing module, still on the ice two kilometres from {{colonia}}, serves as an equipment store, and its inner bulkhead has written on it the problems used for training.

## Reference data {#dati}

| Quantity | Value on {{pianeta}} |
|---|---|
| surface gravity | {{g|2}} m/s², equal to {{gr|3}} times that of the Earth |
| atmospheric pressure | {{pBar|3}} bar |
| carbon dioxide | {{co2p|1}}% |
| mean temperature | {{Tc|1}} °C |
| fraction of light reflected | {{albp|0}}% |
| length of the year | {{year|1}} terrestrial days |

| Constant or parameter | Value |
|---|---|
| mean molar mass of a base pair | 650 g/mol |
| distance between adjacent pairs | 0.34 nm |
| Avogadro constant | 6.022×10²³ mol⁻¹ |
| accumulation of ice | 0.80 cm per local year |
| half-life of DNA in the ice | 1,200 local years |
| speed of the fork in bacteria | 1,000 pairs per second |

## How to tackle them {#metodo}

The problems are solved with six relations, and recognising which one is needed is half the work.

| Relation | When it is used |
|---|---|
| Chargaff’s rules | percentages of bases are required |
| length equal to pairs times 0.34 nm | the DNA is compared with its container |
| mass equal to pairs times 650 divided by Avogadro | a mass is required |
| steady-state level equal to α divided by δ | the question is how many copies of messenger |
| response time equal to ln2 divided by δ | the question is how long it takes |
| age equal to depth divided by accumulation | the topic is ice cores |

**First step.** Check whether the quantity required concerns the DNA, the RNA or the ice, because the three families of formulas do not mix.

**Second step.** Check the units, in particular the distinction between local and terrestrial years, which on this planet stand in the ratio {{year|1}} to 365.

**Third step.** Check the orders of magnitude: a mass of DNA is always tiny, a stretched length is always much greater than the container, and a response time is of the order of minutes.

## Recurring mistakes {#ricorrenti}

The register of the letters lists the mistakes that appear most often in the corrections, with the check that intercepts them.

| Mistake | How to notice it |
|---|---|
| confusing local and terrestrial years | the result differs by a factor of 1.53 |
| using the mass of a base instead of a pair | the mass comes out roughly halved |
| adding the accuracies instead of multiplying them | the final error comes out greater than that of each step |
| applying the response time to the production | the result depends on α, which does not appear in it |
| treating the steady-state level as a maximum | one obtains a value that is reached and then exceeded |

The third row concerns the calculation of the accuracy on several levels: three independent checks with errors of $10^{-5}$, $10^{-2}$ and $10^{-2}$ give a final error of $10^{-9}$, because the probabilities multiply.

The fifth row describes a misunderstanding of the model: the steady-state level is an equilibrium value, so the curve tends to it without exceeding it, and a solution that goes beyond it contains a sign error.

| Final check | What it verifies |
|---|---|
| order of magnitude | the result is plausible |
| units | the quantity is the one required |
| limiting case | the formula behaves well at zero and at infinity |

The third row is the check that the laboratory requires for the advanced problems: setting the time to zero the level must vanish, and at long times it must tend to the steady-state value.

## Problems {#esercizi}

::: esercizio The four percentages [base]
In a sample guanine is 22 per cent. What are the other three percentages?
>>> soluzione
Cytosine is also 22, so adenine and thymine share the remaining 56, that is, 28 each.
:::

::: esercizio The stretched length [base]
How long, when stretched out, is a chromosome of 2.5×10⁸ pairs?
>>> soluzione
$2.5\times10^{8} \times 0.34\ \text{nm} = 8.5\times10^{7}\ \text{nm} = 8.5$ cm.
:::

::: esercizio The mass of a genome [base]
What is the mass of a genome of 3.0×10⁹ pairs?
>>> soluzione
$3.0\times10^{9} \times 650/(6.022\times10^{23}) = 3.2\times10^{-12}$ g.
:::

::: esercizio The age of a core [base]
To what age does a depth of 12 m correspond?
>>> soluzione
$1200\ \text{cm}/0.80 = 1500$ local years.
:::

::: esercizio The steady-state level [base]
With a production of 8 transcripts per minute and a half-life of 6 minutes, what is the steady-state level?
>>> soluzione
$\delta = \ln 2/6 = 0.1155$ per minute, so $m_\infty = 8/0.1155 = 69$ copies.
:::

::: esercizio The duration of the replication [medio]
A bacterial chromosome of 3.8×10⁶ pairs is copied by two forks. How long does it take?
>>> soluzione
Each fork copies $1.9\times10^{6}$ pairs at 1,000 per second, that is, 1,900 seconds, equal to 32 minutes.
:::

::: esercizio The remaining DNA [medio]
What fraction of the initial DNA remains in a sample 3,600 local years old?
>>> soluzione
Three half-lives, so $0.5^{3} = 0.125$, that is, twelve and a half per cent.
:::

::: esercizio The response time [medio]
Two genes have messengers with half-lives of 3 and 30 minutes. Which one responds first, and by how much?
>>> soluzione
The first, because the response time is $\ln 2/\delta$ and is equal to the half-life itself: 3 minutes against 30, that is, ten times faster.
:::

::: esercizio Compaction [medio]
Human DNA stretched out measures 2.1 m and fits into a nucleus of 6 µm. What is the linear compaction factor?
>>> soluzione
$2.1\ \text{m}/6\times10^{-6}\ \text{m} = 3.5\times10^{5}$.
:::

::: esercizio The cells in the ice [medio]
From 0.45 ng of DNA per gram of ice, how many bacterial genomes of 4.6×10⁶ pairs?
>>> soluzione
The mass of a genome is $5.0\times10^{-15}$ g, so $4.5\times10^{-10}/5.0\times10^{-15} = 9.0\times10^{4}$ genomes per gram.
:::

::: esercizio The modern fraction [avanzato]
A sample has fragments with a mean length of 420 bases. Knowing that ancient material has 120 and recent material 3,800, what is the modern fraction?
>>> soluzione
Treating the mean length as a weighted mean, $420 = 120(1-x) + 3800x$, hence $x = 300/3680 = 0.082$, that is, eight point two per cent. The estimate assumes that the two populations have fixed lengths, while in reality both have a distribution, so the result is indicative.
:::

::: esercizio The cost of the flow [avanzato]
A gene maintains 150 copies of messenger with a half-life of 4 minutes. How many transcripts does it produce in an hour, and how many would it produce with a life of 40 minutes?
>>> soluzione
In the steady state the production is the level times the degradation constant: $\alpha = 150 \times \ln 2/4 = 26$ per minute, that is, 1,560 in an hour. With a life of 40 minutes $150 \times \ln 2/40 = 2.6$ per minute would be needed, that is, 156 in an hour, ten times fewer for the same level.
:::

::: esercizio The cumulative accuracy [avanzato]
With an accuracy of 10⁻⁹ per pair, how many errors are to be expected in copying a genome of 3.0×10⁹ pairs, and what does it imply for a population of 10¹² cells?
>>> soluzione
The expected errors per copying are $3.0\times10^{9} \times 10^{-9} = 3$, so every daughter cell carries on average three new substitutions. In a population of $10^{12}$ cells, every division introduces $3\times10^{12}$ new substitutions spread over the whole population.
:::

::: esercizio From the ice to the mass [avanzato]
A glacial basin of 8.0×10³ km² and 150 m of thickness contains 0.21 ng of DNA per gram. What mass of DNA is this, and how many times the mass of DNA dispersed by the colony in five years, estimated at 0.42 kg?
>>> soluzione
The volume is $8.0\times10^{3}\ \text{km}^2 \times 0.150\ \text{km} = 1.2\times10^{3}\ \text{km}^3 = 1.2\times10^{12}\ \text{m}^3$. With an ice density of 917 kg/m³ the mass is $1.1\times10^{15}$ kg, that is, $1.1\times10^{18}$ g. The DNA contained is $1.1\times10^{18} \times 2.1\times10^{-10}\ \text{g} = 2.3\times10^{8}$ g, that is, $2.3\times10^{5}$ kg, about half a million times the DNA dispersed by the colony.
:::
