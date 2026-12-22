---
id: m08
titolo: Six errors in the Ismar register
sottotitolo: [sottotitolo] In the notebook of an outpost abandoned after a storm surge, six mistakes of probability and statistics: the storm that is “due” after calm days, the conditional probability turned round, incompatible events multiplied, the order counted twice, the sums of two dice believed equally probable and the mean taken for the typical value
tipo: errore
livello: base
minuti: 30
luogo: sito:abbandonato
concetti: independence; conditional probability; union and complement; combinations; classical probability; mean, median and mode
fonti: [fonti] Matematica di base, course book, chapter “Combinatoria, probabilità e statistica”, paragraphs “Ordine e ripetizione”, “Modelli di probabilità”, “Condizionamento e indipendenza”, “Probabilità teorica e frequenza osservata” and “Scegliere una conclusione proporzionata ai dati”
---
## [tit] The outpost and the storm surge {#mareggiata}

The Excubitorium Ismar was abandoned twenty-four years ago, after a storm surge had flooded the lower floors; the salt air corroded the systems, and the instruments that remained are covered with dust. Fiorenza Malatesta, the researcher of the Excubitorium Riva, recovered from the upper floor the notebook of the researchers, who were studying the storm surges and the frequency of storms on the coast of {{colonia}}, and entrusted it to Annunziata Varchi.

The pages are carefully written, and yet six mistakes are hidden in them. Annunziata asks the class to find them, explain them and give for each one the check that would have revealed it. Ippolito Gualandi takes notes.

## [tit] First mistake: the storm that is due {#giocatore}

One page notes that in that season a storm arrived on average one day in five, and that after eight calm days in a row the probability of a storm on the following day “must be very high, because the average has to be recovered”. If the days were independent, the probability would stay one fifth, whatever the history of the previous days: independent trials have no memory, and the law of large numbers concerns the frequency over many days, without any compulsory compensation. If instead the days were not independent, the conditional probabilities obtained from the register would be needed, and nothing guarantees that after a calm run a storm becomes more probable. The check is to ask whether the model attributes a memory to the trials.

## [tit] Second mistake: the conditional probability turned round {#rovesciata}

The notebook reports that 90% of the great storm surges had been preceded by a rapid drop in pressure, and concludes that, when the pressure drops rapidly, the probability of a great storm surge is 90%. The two statements are conditional probabilities in opposite directions: the first is the probability of the drop, knowing that there was a storm surge; the second that of the storm surge, knowing that there was a drop. In the register of the same notebook the rapid drops in pressure are 40, the great storm surges 10, and 9 storm surges follow a drop: the probability of a storm surge after a drop is $9/40$, about 22%. The check is to write down the two events and ask which reference group is in the denominator.

## [tit] Third mistake: incompatible events multiplied {#incompatibili}

To work out the probability that a storm arrives “by day or by night”, the author multiplies the two probabilities, 0.6 and 0.4, and obtains 0.24. For the union of two incompatible events the probabilities are added, and the result is 1, as it must be, because a storm arrives either by day or by night. The product holds for the intersection of independent events, and two incompatible events with positive probability always turn out to be dependent, because their intersection has probability zero while the product of the two probabilities is positive. The check is common sense about the result: an event that includes all the possible cases has probability 1.

## [tit] Fourth mistake: the order counted as well {#ordine}

To form a team of three people from nine researchers, the notebook counts $9\cdot8\cdot7=504$ teams. The product counts the ordered triples: each team appears $3!=6$ times, once for each order in which its members can be listed. The teams are $504/6=84=\binom93$. The check is a reduced list: with three researchers, Aldo, Benno and Carla, the notebook’s formula would give $3\cdot2\cdot1=6$ teams of three people, while there is only one possible team.

## [tit] Fifth mistake: sums believed equally probable {#dadi}

For an evening game, the author works out the probability that two dice give the sum 12: the possible sums go from 2 to 12, they are eleven, and the probability would be $1/11$. The eleven sums are not equally probable. The equally probable outcomes are the 36 ordered pairs, and the sum 12 comes from the pair $(6,6)$ alone: probability $1/36$. The check is to draw the table of the 36 pairs and count the squares of each sum: 7 occupies six of them, 2 and 12 only one.

## [tit] Sixth mistake: the mean as the typical value {#media}

The last page sums up the height of the storm surges of ten years: ten yearly maxima, 1.2, 1.1, 1.3, 1.0, 1.2, 1.4, 1.1, 1.3, 1.2 and 4.8 metres, the last in the year of the great storm surge that caused the outpost to be abandoned. The author writes that “the typical storm surge reaches 1.6 metres”, the mean. In nine years out of ten the maximum stayed between 1.0 and 1.4 metres, and no year came close to 1.6: the mean was dragged upwards by the exceptional value. The median, 1.2 metres, describes the typical year better, and the value of 4.8 metres should be reported separately, as a rare event. The check is to compare mean and median: when they differ a great deal, the distribution is skewed, and a single number is not enough.

## Where the errors come from {#origine}

Annunziata groups the mistakes into three families. The first and the second concern conditioning: attributing memory to independent trials, swapping the two directions of a conditional probability. The third and the fifth concern the model: using the wrong rule for combining events, believing outcomes equally probable when they are not. The fourth and the sixth concern counting and summing up data: counting the order where it does not matter, reducing a skewed distribution to its mean. In all cases the check is the same: write down the model, try a small case, ask whether the result makes sense.

## What remains {#bilancio}

Independent trials have no memory. A conditional probability and its inverse have different denominators, and they can be very far apart. The probabilities of incompatible events are added, those of independent events are multiplied for the intersection. In counting groups the order has to be divided out. The formula of favourable cases over possible ones requires equally probable cases. In a skewed distribution the mean moves away from the typical value, and the median describes it better. Fiorenza returns the notebook to the colony’s archive, with the class’s corrections attached.

## Check questions {#controllo}

::: esercizio [blocco] A conditional probability from the register [base]
With the data of the second mistake, what is the probability of a rapid drop in pressure before a storm surge? And the probability of a storm surge without a drop, among all the storm surges?
>>> soluzione
$P(\text{drop}\mid\text{storm surge})=9/10=90\%$. Storm surges without a drop: $1/10=10\%$.
:::

::: esercizio [blocco] Teams of four [base]
How many teams of four people can be formed from nine researchers?
>>> soluzione
$\binom94=\dfrac{9\cdot8\cdot7\cdot6}{4!}=\dfrac{3024}{24}=126$.
:::

::: esercizio [blocco] Mean and median [base]
Work out the mean and the median of the ten yearly maxima of the sixth mistake, without the value of 4.8 metres.
>>> soluzione
The nine values add up to 10.8: mean 1.2 metres. In order, the fifth value is 1.2: the median too is 1.2 metres.
:::
