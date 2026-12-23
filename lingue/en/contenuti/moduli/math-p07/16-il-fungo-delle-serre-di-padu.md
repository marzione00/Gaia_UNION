---
id: m16
titolo: The fungus of the Padu greenhouses
sottotitolo: The choices of a community facing a parasitic fungus, read with probability; three harvests lost in a row, a test on batches of seeds with its false positives, the base rate that changes the meaning of a result, the second test, the cost of errors and the way of communicating a risk
tipo: societa
livello: base
minuti: 35
luogo: sito:serre-abbandonate
concetti: Bayesian updating and predictive probability; expected value and linearity; variance and independence
fonti: Matematica di base, course book, advanced topic P07 “Probabilità, informazione e fenomeni collettivi”, paragraphs “Valore atteso e varianza come medie del modello” and “Aggiornare un’ipotesi dopo ogni osservazione”; G. Gigerenzer and U. Hoffrage, “How to Improve Bayesian Reasoning Without Instruction: Frequency Formats”, Psychological Review 102 (1995); the test, the frequencies and the costs are invented
---
## Broken frames and wild plants {#serre}

The Padu greenhouses were abandoned sixteen years ago, after a parasitic fungus had destroyed three harvests in a row. The light of the star was enough for the crops, but the water to irrigate them came from the colony {{colonia}}, and when the harvests failed the community decided to concentrate the water in the nearer greenhouses. Among the broken frames some of the plants that were grown there survive, gone wild. Speranza Cavalcanti brings the class here with Ercolino Sgambati, a grower from the Isca greenhouses, because the fungus is still a concern: its spores last a long time, and a contaminated batch of seeds could carry it into the active greenhouses.

## Three harvests in a row {#raccolti}

Zelinda Rocchetti asks whether three lost harvests could have been bad luck. Ercolino tells her that, in the colony’s greenhouses, a harvest fails for ordinary causes about one time in ten. If the failures were independent, the probability of three consecutive failures would be $0.1^3=0.001$, one case in a thousand. Speranza adds a caution: with many greenhouses and many years, a series of three failures occurs sooner or later somewhere, and the probability of seeing it at least once grows with the number of occasions. At Padu, however, the three harvests had been destroyed by the same fungus, identified under the microscope: the common cause made the failures dependent, and chance did not hold up as an explanation.

## A test for the seeds {#test}

After Padu was abandoned, the colony’s biologists developed a test for the spores of the fungus in batches of seeds. The test recognises a contaminated batch in 95 per cent of cases; in a healthy batch it mistakenly gives a positive result in 2 per cent of cases. It is estimated that about one batch in a hundred is contaminated. Ercolino receives a positive result for a batch destined for the Isca greenhouses, and the class discusses what it means.

Zelinda proposes destroying the batch, because the test is rarely wrong. Speranza asks the class to count. Imagine ten thousand batches. A hundred are contaminated, and the test flags 95 of them. The 9900 healthy batches produce 2 per cent of positives, that is 198. In all the positives are 293, and only 95 are really contaminated: the probability that a positive batch is contaminated is about $95/293\approx0.32$. Bayes’ formula gives the same result,
$$P(\text{contaminated}\mid\text{positive})=\frac{0.95\cdot0.01}{0.95\cdot0.01+0.02\cdot0.99}\approx0.32.$$

Zelinda is surprised: a test that is wrong twice in a hundred produces a wrong positive two times out of three. Speranza explains that the reason is the base rate. Healthy batches are so numerous that even a small fraction of errors produces more positives than the contaminated batches do. If contamination affected one batch in twenty, the same test would give a probability of about 0.71.

## Counting instead of calculating {#frequenze}

Ercolino observes that the calculation with the ten thousand batches was easier to follow than the formula. Speranza cites a study published in 1995 by Gerd Gigerenzer and Ulrich Hoffrage: when information is presented as natural frequencies, that is as counts on an imagined population, many more people arrive at the correct answer than when the same information is given as percentages and conditional probabilities. For a community that has to decide together, the form in which a risk is communicated counts as much as the calculation.

Zelinda adds an example of misleading communication: saying that a new procedure “halves the false positives”, taking them from 2 to 1 per cent, or that it “reduces them by one percentage point” describes the same fact in ways that sound very different. The relative risk and the absolute risk should be given together.

## The second test {#secondo}

The rule adopted by the colony requires the test to be repeated on another sample of seeds from the same batch. If the two tests go wrong independently, the second positive result updates the starting probability, 0.32:
$$\frac{0.95\cdot0.32}{0.95\cdot0.32+0.02\cdot0.68}\approx0.96.$$
Ercolino asks whether the tests really are independent. Speranza recognises the weak point: if the false positive depends on a feature of the batch, for example on another harmless fungus with similar spores, the two tests will tend to go wrong together, and the second positive will add much less information. The hypothesis of independence has to be checked with batches whose state is known.

## The cost of errors {#costi}

The decision about the batch also depends on how much it costs to be wrong. Destroying a healthy batch means losing the seeds and a season of work; sowing a contaminated batch may cost the whole greenhouse, as happened at Padu. Ercolino estimates that the second error is at least fifty times as serious as the first. With a probability of contamination of 0.32 after the first test, the expected cost of sowing is $0.32\cdot50=16$ units, while destruction costs $0.68$ units, the value of the batch if it were healthy. It is best to destroy it, or at least to repeat the test before sowing.

Speranza stresses that the numbers do not decide by themselves. Who establishes the ratio between the two costs? Who pays for the seeds destroyed? The growers of Isca and of Marten share the water and the risk: a contaminated batch in one greenhouse threatens the others too. Probability supplies the expected consequences of every choice; the choice remains with the community, which has to discuss the values at stake.

## What remains {#bilancio}

The Padu greenhouses teach three things. A series of improbable events calls for a search for a common cause before bad luck is invoked. The meaning of a positive result depends on the base rate, and counts on an imagined population make the calculation accessible to everyone. A decision under uncertainty combines probabilities and costs, and the estimate of the costs is a question that concerns the whole community.

## Check questions {#controllo}

::: esercizio A thousand batches [base]
Out of a thousand batches, with contamination of 1 per cent, sensitivity of 95 per cent and false positives of 2 per cent, how many positives are expected and how many are really contaminated?
>>> soluzione
The contaminated batches are 10, and the test flags about 9.5 of them. The healthy batches are 990, with about 19.8 false positives. The positives are about 29, of which about 9.5 contaminated.
:::

::: esercizio A negative test [medio]
With the same numbers, what is the probability that a batch with a negative test is contaminated?
>>> soluzione
The contaminated negatives are $0.05\cdot100=5$ out of ten thousand batches, the healthy negatives $0.98\cdot9900=9702$. The probability is $5/9707\approx0.0005$, about five in ten thousand.
:::

::: esercizio Three failures in ten greenhouses [medio]
In ten independent greenhouses, each with probability 0.001 of losing three consecutive harvests in a certain three-year period, what is the probability that at least one greenhouse suffers the series?
>>> soluzione
$1-0.999^{10}\approx0.010$, about ten times the probability for a single greenhouse.
:::
