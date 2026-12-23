---
id: m08
titolo: The registers of the Isli outpost
sottotitolo: Six mistakes found in the registers of an abandoned outpost, each with its correction; a series of clear days believed capable of calling for dust, two sensors treated as independent, a Chebyshev inequality used where it says nothing, an ambiguous code, a short word assigned to the wrong message and a Monte Carlo estimate with too many digits
tipo: errore
livello: base
minuti: 35
luogo: sito:abbandonato
concetti: Markov chains and stationary distribution; variance and independence; Chebyshev's inequality; prefix codes and Huffman's algorithm; Monte Carlo method
fonti: Matematica di base, course book, advanced topic P07 “Probabilità, informazione e fenomeni collettivi”, paragraphs “Valore atteso e varianza come medie del modello”, “Una disuguaglianza che controlla le frequenze”, “Dipendere soltanto dallo stato presente”, “Decodificare senza separatori” and “Calcolare un’area mediante punti casuali”; the registers and the mistakes are invented
---
## Instruments under the dust {#avamposto}

The Isli outpost was abandoned twenty-one years ago, after a swarm of meteoroids had pierced two of its modules: the planet’s thin air slows incoming bodies little, and repairing the modules would have cost more than building a new outpost. The instruments have stayed in their places, covered by the dust of the salt flat. Speranza Cavalcanti obtains permission from the colony {{colonia}} to recover the paper registers, and Feliciano Zambelli accompanies the class to check the computers left there. In the notebooks there are predictions of the sky, calculations on the sensors and coding trials for the radio link. Speranza proposes reading them as an exercise: identify the mistakes, understand where they come from and correct them.

## First mistake: dust that keeps us waiting {#giocatore}

One page reports six clear days in a row, followed by the note: “dust has been absent for too long, tomorrow it is almost certain”. The outpost used a model of the sky similar to that of the Isca greenhouses, in which the next day depends only on the present one: after a clear day, the next is clear with probability 0.8. According to that model the series of six days changes nothing, and the probability of a dusty day is still 0.2.

Zelinda Rocchetti recognises the mistake made at the gaming table, when one believes that a coin that has come up heads many times must make up for it with a tail. Speranza adds a remark. If a researcher had had good reasons for believing that long clear series end more often than short ones, a different model should have been built, with states that count the days gone by; the prediction in the register contradicts the model that the outpost itself used.

## Second mistake: two sensors on the same panel {#sensori}

To measure the temperature of a panel the researchers had mounted two sensors side by side, each with an error of standard deviation 0.4 degrees. In the register the mean of the two readings is accompanied by a standard deviation of $0.4/\sqrt2\approx0.28$ degrees. The calculation holds for independent errors, which partly compensate each other. Feliciano discovers, however, that the two sensors were powered by the same circuit and calibrated on the same day, so their errors tend to move together.

Speranza writes the complete formula: the variance of the sum contains the term $2\operatorname{Cov}(X,Y)$, which vanishes only for uncorrelated errors. In the extreme case of identical errors, the mean of two readings has the same error as a single reading, 0.4 degrees. The correction requires the covariance to be estimated, for example by comparing the two sensors with a third, independent one.

## Third mistake: an inequality that is silent {#chebyshev}

A researcher wanted to know how often daily evaporation departed from the mean by at least 1 millimetre, knowing that the standard deviation was 1.6 millimetres. Applying Chebyshev the researcher had obtained $1.6^2/1^2=2.56$, and had written: “probability of 256 per cent, the model is wrong”.

The model was innocent. The inequality gives an upper limit, and an upper limit greater than 1 is true but empty of content, because every probability is already at most 1. Chebyshev says something only for deviations larger than the standard deviation: for a deviation of 4 millimetres, for example, the limit is $2.56/16=0.16$. For small deviations a more precise knowledge of the distribution is needed, or a direct count of the days in the register.

## Fourth mistake: a code that is read in two ways {#ambiguo}

To transmit three states of the crust, dry, damp and fractured, a notebook proposes the words 0, 1 and 01, chosen because they are the shortest possible. When the message 01 arrives, the colony’s receiver stays uncertain between a dry crust followed by a damp one and a fractured crust. The word 0 is the beginning of the word 01, and the code lacks the prefix property. Kraft’s inequality confirms it: the lengths 1, 1, 2 give $\frac12+\frac12+\frac14>1$, and no prefix code can have them. A correct choice is 0, 10, 11.

## Fifth mistake: the shortest word to the rare message {#allarme}

Another notebook assigns the one-digit word to the fracture alarm, the most important message, and words of two and three digits to the frequent states. With the probabilities $\frac12$, $\frac14$, $\frac18$ and $\frac18$ for dry, damp, pool and fracture, the notebook’s code, with lengths 3, 2, 3 and 1, has mean length $\frac32+\frac12+\frac38+\frac18=2.5$ bits, more than the 2 bits of a fixed-length code and much more than Huffman’s $\frac74$ bits.

Feliciano observes that the intention was reasonable: the alarm was meant to arrive quickly. Speranza distinguishes the two aims. The minimum mean length is obtained by assigning the short words to the probable outcomes, regardless of their importance. If the delay of the alarm counts, it is best to deal with it separately, for example with a reserved channel or with a transmission priority, and to encode the rest according to the frequencies.

## Sixth mistake: digits that the sample does not know {#cifre}

The last page gives the area of a stretch of salt flat, measured with the Monte Carlo method: out of 200 points generated at random in a rectangle of 50 square metres, 87 fell in the stretch, and the register writes “area 21.750 square metres”. The frequency $0.435$, however, has a standard deviation of about $\sqrt{0.435\cdot0.565/200}\approx0.035$, that is about 1.8 square metres on the area. The honest result is about 22 square metres, with an uncertainty of 2: the digits after the decimal point are noise of the sample. For one reliable decimal place an uncertainty twenty times smaller would be needed, and so about four hundred times as many points.

## Where the errors come from {#origine}

Zelinda gathers the mistakes into two families. The first, the second and the sixth come from a probabilistic model applied halfway: the Markov hypothesis, independence, the size of the sample are forgotten. The third, the fourth and the fifth come from a formula used outside its purpose: an upper limit read as a value, shortness mistaken for decodability, importance mistaken for probability. Speranza adds that the registers were written in a hurry, by people who worked with difficult instruments in an exposed place, and that rereading them serves for recognising the same steps in one’s own work.

## Check questions {#controllo}

::: esercizio The day after the series [base]
With the greenhouses’ model, if today is clear after six clear days, what is the probability that tomorrow is clear? And if today were dusty after six clear days?
>>> soluzione
Only the present day counts: 0.8 in the first case, 0.3 in the second.
:::

::: esercizio Uncorrelated sensors [base]
With two independent sensors, each with standard deviation 0.4 degrees, what standard deviation does the mean have? And with four independent sensors?
>>> soluzione
$0.4/\sqrt2\approx0.28$ degrees with two sensors, $0.4/\sqrt4=0.2$ degrees with four.
:::

::: esercizio The correct mean length [medio]
With the probabilities $\frac12$, $\frac14$, $\frac18$, $\frac18$, what mean length does the code 0, 10, 11 have for the first three states with the fracture joined to the pool in a single message? Why is the comparison with $\frac74$ incorrect?
>>> soluzione
The three messages have probabilities $\frac12$, $\frac14$, $\frac14$ and lengths 1, 2, 2: the mean is $1.5$ bits. The code transmits less information, because it confuses pool and fracture, and so it cannot be compared with a code that distinguishes them.
:::
