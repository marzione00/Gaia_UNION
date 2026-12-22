---
id: m14
titolo: The Terfen boulder and rare events
sottotitolo: [sottotitolo] A boulder balanced for millennia says that strong earthquakes are rare, and the limits of the calculus of probability become visible: zero events in a few years say little, the rule of three gives an upper limit, a pedestal that wears away makes the past different from the present, tremors arrive in clusters and fallen boulders disappear from the sample
tipo: limiti
livello: approfondisci
minuti: 35
luogo: raro:masso
concetti: relative frequency and the law of large numbers; independence; binomial distribution; union and complement; conclusions proportionate to the data
fonti: [fonti] Matematica di base, course book, chapter “Combinatoria, probabilità e statistica”, paragraphs “Condizionamento e indipendenza”, “Prove ripetute e modello binomiale”, “Probabilità teorica e frequenza osservata” and “Scegliere una conclusione proporzionata ai dati”; the age of the pedestal and the seismic data of the colony are invented
c-n50: 1-pow(1-3/4000,50)
c-m50: 1-pow(1-3/1000,50)
c-thr: 0.2*g
---
## [tit] A boulder that has not fallen {#masso}

The Saxum Terfen weighs about 358 t and stands balanced on a pedestal that the sand-laden wind has worn away more at the bottom, where the grains bounce more often. It stays in equilibrium as long as the vertical through its centre of gravity falls inside the support. A horizontal acceleration of the ground equal to an appreciable fraction of g would be enough to overturn it, and that fraction depends only on the shape of the boulder. For a rigid block the threshold is about $g\,b/h$, where $b$ is the horizontal distance between the centre of gravity and the edge of the support and $h$ the height of the centre of gravity above that edge.

The geologists of {{colonia}} have measured the shape of the boulder and estimate that an earthquake with an acceleration greater than about a fifth of g would make it fall. With methods for dating exposed surfaces they also estimate that the boulder has been balanced for about four thousand years. On Earth balanced rocks are used in just this way, in seismic regions, to say how strongly the ground has shaken in the last few thousand years. Annunziata Varchi brings the class here to discuss what can be learned from an event that has never happened, and where the calculus of probability begins to lose its grip.

## [tit] Zero events in eighteen years {#zero}

In eighteen years of recordings the colony’s seismograph has measured only accelerations far from the threshold. Ippolito Gualandi proposes estimating the yearly probability of a strong earthquake with the observed frequency: zero out of eighteen, that is zero. The relative frequency of a rare event, on a small sample, says little: an event with a yearly probability of one in a hundred is absent for eighteen years in a row with probability $0.99^{18}\approx0.83$.

A more honest answer is an upper limit. If the yearly probability were $p$, and the years were independent, the probability of zero events in $n$ years would be $(1-p)^n$. For $p=3/n$ this probability is about $e^{-3}\approx0.05$, whatever $n$ is, provided it is large. It is the rule of three: after zero events in $n$ trials, probabilities greater than $3/n$ would make the observed result very unlikely, and they can be excluded with a confidence of about 95%. For the seismograph the limit is $3/18\approx0.17$ a year: a strong earthquake every six years would still be compatible with the register. Eighteen years are enough to exclude very little.

## [tit] Four thousand years of a boulder {#millenni}

The boulder lengthens the series. If it has been balanced for four thousand years, no earthquake has exceeded its threshold in that period, and the rule of three gives a limit of $3/4000\approx0.00075$ a year, about once every 1300 years. In fifty years, the lifetime of a generation of the colony’s buildings, the probability of at least one event with that limit would be $1-(1-0.00075)^{50}\approx{{n50|3}}$, a little less than 4%.

Here the first serious limit comes in. The pedestal has worn away over time, and four thousand years ago it was wider: the boulder was more stable, and its threshold higher. The record of those millennia excludes very strong earthquakes; for the present threshold only the years in which the pedestal already had roughly today’s shape count. If they were a thousand, the limit would rise to $3/1000$ a year, and the probability in fifty years to about {{m50|2}}. A model with constant probability applied to a system that changes mixes different epochs.

## [tit] Tremors in clusters {#grappoli}

The rule of three and the binomial distribution assume independent years, with the same probability. Earthquakes violate this hypothesis: a strong tremor is often followed by aftershocks in the following weeks, and faults build up stress for centuries before releasing it. A register may show quiet decades and then three tremors in a month. For clustered events the number of events per year has a spread much larger than the binomial one, and the observed frequency approaches the probability much more slowly than the law of large numbers promises for independent trials.

The same happens with storms: Annunziata recalls the notebook of the Excubitorium Ismar, where the author attributed to the days a memory they did not have. Here the risk is the opposite: treating as independent events that do have a memory.

## [tit] The missing boulders {#mancanti}

Ippolito observes that there are three other balanced boulders in the area, and proposes concluding that the rocks here are particularly stable. The balanced boulders that we see are the survivors: the fallen ones lie in pieces at the foot of the walls and escape anyone who counts only those still standing. The sample is selected by the very outcome that is to be studied. For the geologists this selection is the starting point of the method, because the survival of fragile boulders is the information about earthquakes; for a conclusion about the stability of the rocks the same sample is biased, and the fallen blocks would have to be counted too, and their fall dated.

## [tit] Too precise a number {#precisione}

The last observation concerns the form of the answer. Writing that the yearly probability is 0.00075 suggests a precision that the data lack. The age of the boulder is uncertain, the threshold depends on measurements of the shape, the hypothesis of constant probability is debatable. A sentence such as “probably less than once every thousand years, with large uncertainties” communicates better what is known. Moreover, a yearly probability for a unique event, such as the fall of this boulder, is hard to check with a frequency: the boulder falls only once, and the number describes a model, with its hypotheses.

## What remains {#bilancio}

Zero events in a small sample leave a wide range of probabilities open, and the rule of three gives the upper limit, about $3/n$. A long natural record, such as that of a balanced boulder, lengthens the sample a great deal, provided that the system has stayed similar to itself. Clustered events violate independence, and the frequencies converge slowly. A sample of survivors answers some questions well and others badly. A probability for a rare event is communicated with its order of magnitude and with the hypotheses that support it. The boulder is still standing, and the class returns to the colony with a more modest and more solid answer.

## Check questions {#controllo}

::: esercizio [blocco] The thousand-year event [avanzato]
An event has a yearly probability of 0.001, and the years are independent. What is the probability that it happens at least once in fifty years? And in a thousand years?
>>> soluzione
$1-0.999^{50}\approx0.049$ and $1-0.999^{1000}\approx0.632$. In a thousand years the “thousand-year event” is absent with a probability of about 37%.
:::

::: esercizio [blocco] The rule of three [avanzato]
Check that for $n=100$ and $p=0.03$ the probability of zero events is close to 5%. What happens with $p=0.01$?
>>> soluzione
$0.97^{100}\approx0.048$. With $p=0.01$: $0.99^{100}\approx0.366$, and zero events in a hundred trials would be an entirely ordinary result.
:::

::: esercizio [blocco] The threshold of the boulder [avanzato]
The centre of gravity of the boulder is 3.0 m above the edge of the pedestal, and the vertical through it is 0.6 m from that edge. Estimate the threshold of acceleration and compare it with a fifth of g. On this planet, how much is it in metres per second squared?
>>> soluzione
$b/h=0.6/3.0=0.2$: the threshold is $0.2\,g$, a fifth of g. With $g={{g|2}}$ m/s² it is about {{thr|2}} m/s².
:::
