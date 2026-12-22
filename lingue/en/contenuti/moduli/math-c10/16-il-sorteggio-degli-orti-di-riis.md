---
id: m16
titolo: The draw for the Riis allotments
sottotitolo: [sottotitolo] The colony reopens the abandoned greenhouses as family allotments and assigns them by lot; classical probability says that every family has the same chances, the complement counts the families left out for years in a row, a badly mixed urn betrays fairness, and the drawing of lots enters the history of democracy from Athens to citizens’ assemblies
tipo: societa
livello: base
minuti: 30
luogo: sito:serre-abbandonate
concetti: classical probability; combinations; independence; union and complement; conditional probability
fonti: [fonti] Matematica di base, course book, chapter “Combinatoria, probabilità e statistica”, paragraphs “Conteggio di esiti e configurazioni”, “Modelli di probabilità” and “Condizionamento e indipendenza”; Aristotle, Politics, book IV; Stephen E. Fienberg, Randomization and social affairs: the 1970 draft lottery, Science, volume 171, 1971
---
## [tit] The greenhouses to be reopened {#serre}

The Domus vitreae Riis were abandoned five years ago, after a parasitic fungus had destroyed three crops in a row. In the broken frames some of the crops of that time survive, run wild. The council of {{colonia}} has decided to repair them and to divide them into twelve family allotments, each cultivated by one family for one season. The families that have asked for an allotment are forty. The council proposes assigning them by lot, and asks Annunziata Varchi’s class to prepare a note explaining the method to the colony’s assembly.

## [tit] The same chances for all {#equita}

The draw is made with forty identical tokens, one per family, mixed in an urn; twelve are drawn. Every group of twelve families has the same probability of coming out, and the possible groups are $\binom{40}{12}$, more than five billion. The groups that contain a given family, for example Ippolito Gualandi’s, are obtained by choosing the other eleven from the remaining thirty-nine, and they are $\binom{39}{11}$. The probability of obtaining an allotment is their ratio:

$$\frac{\binom{39}{11}}{\binom{40}{12}}=\frac{12}{40}=0.3.$$

The result can also be obtained without calculation, by symmetry: twelve places among forty families in identical conditions give each of them twelve chances in forty. This is where the fairness of the draw lies: before the draw every family has the same probability, and nobody can influence the outcome.

## [tit] Three seasons in a row {#stagioni}

Ippolito observes that the families left out would want at least a guarantee for the following years. If every season the same draw is repeated, independently, a family is left without an allotment in one season with probability 0.7, and for three seasons in a row with probability $0.7^3=0.343$. By the complement, the probability of obtaining at least one allotment in three seasons is $1-0.343\approx0.66$. Out of forty families, about fourteen would be left out for three years, even though every year they had the same chances as the others.

The class proposes a variant: whoever has already cultivated an allotment leaves the urn until all the families have had their turn. In the first season twelve families out of forty are drawn, in the second twelve out of the twenty-eight remaining, in the third twelve out of the sixteen left. In three seasons thirty-six families out of forty have an allotment, and the probability for each rises to $36/40=0.9$. The probability of obtaining the allotment in the second season, knowing that one was left out in the first, is $12/28\approx0.43$: the rule changes the conditional probabilities, and leaves every family the same overall probability.

## [tit] A badly mixed urn {#urna}

A draw is fair only if its mechanism is. Annunziata tells the class about an episode studied by statisticians. In December 1969 the United States used a draw to establish the order of the call to arms: the 366 days of the year, enclosed in capsules, were drawn from a container, and those born on the days drawn first were called first. The capsules had been put in month by month, and the mixing was insufficient: those born in the last months of the year received on average lower call numbers than the others. The analysis published by Stephen Fienberg in 1971 showed that so systematic a difference could hardly have arisen by chance. The following year the procedure was changed.

For the allotments the class proposes three precautions. The tokens must be identical to the touch. The urn should be shaken for a long time, in public, and the drawing entrusted to a blindfolded person. The list of the numbers associated with the families should be made public before the draw, so that nobody can change it afterwards.

## [tit] A die for forty families {#dado}

Ippolito proposes making the draw with dice, which everyone can check. Two dice give 36 equally probable pairs, fewer than the forty families; the sum of the two dice, moreover, is far from equal probability. Three throws of a die give instead $6^3=216$ ordered triples, all with the same probability. The class numbers the triples from 1 to 216 and keeps only the first 200, that is five blocks of forty: triple number $t$ indicates the family that corresponds to the remainder of the division of $t$ by 40, counting the remainder zero as family 40. Every family receives exactly five triples. If a triple beyond the two hundredth comes up, the three throws are repeated. The rejection happens with probability $16/216\approx0.074$ and leaves fairness intact, because the accepted triples are still equally probable and every family owns the same number of them. A family already drawn that comes up again is skipped, and the throws are repeated.

## [tit] When the claims are different {#titoli}

The draw treats all the families in the same way, and it is right when their requests carry the same weight. At the assembly someone points out that ten families have worked on the repair of the pipes, and proposes giving them two tokens each. With fifty tokens, at the first draw one of those families comes out with probability $2/50$, one of the others with probability $1/50$: the weighted draw is still random, and turns a choice of value into a probability. The calculation says how much each extra token weighs; the decision on who deserves an extra token belongs to the assembly.

## [tit] The drawing of lots in history {#storia}

In classical Athens most public offices, including the members of the Council of Five Hundred and the jurors of the courts, were assigned by lot, with stone machines called kleroteria. Aristotle, in the Politics, writes that the assignment of offices by lot is considered democratic, and election oligarchic. Today the drawing of lots chooses the juries of many countries, and assemblies of citizens drawn by lot discuss difficult questions: in Ireland, between 2016 and 2017, an assembly of 99 citizens chosen at random, with a sampling that respected the composition of the population by age, sex and region, discussed the law on abortion before the referendum of 2018.

## What remains {#bilancio}

A draw with identical and well mixed tokens gives every participant the same probability, which by symmetry is the number of places divided by the number of participants. Repeated independently, it leaves some families out for years in a row, and a rotation rule can reduce this risk without giving up randomness. Fairness depends on the physical mechanism as much as on the formula. When the requests have different weights, the weighted draw translates a political decision into probabilities, and the decision still has to be discussed. The class’s note is read out at the assembly, and the draw is set for the first day of the new season.

## Check questions {#controllo}

::: esercizio [blocco] Two families together [base]
What is the probability that Ippolito’s family and that of a neighbour of his both obtain an allotment, in the draw of twelve allotments among forty families?
>>> soluzione
$\dfrac{\binom{38}{10}}{\binom{40}{12}}=\dfrac{12\cdot11}{40\cdot39}=\dfrac{132}{1560}\approx0.085$. It is less than $0.3^2=0.09$, because the two draws depend on each other.
:::

::: esercizio [blocco] Four seasons [base]
With independent draws, what is the probability of being left without an allotment for four seasons in a row?
>>> soluzione
$0.7^4\approx0.24$.
:::

::: esercizio [blocco] The double token [base]
With ten families with two tokens and thirty with one token, what is the probability that the first token drawn belongs to a family with two tokens?
>>> soluzione
The tokens of the families with two tokens are 20 out of 50: the probability is $20/50=0.4$, against a share of families of $10/40=0.25$.
:::
