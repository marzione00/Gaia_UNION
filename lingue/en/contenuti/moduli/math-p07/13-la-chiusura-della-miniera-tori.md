---
id: m13
titolo: The closing of the Tori mine
sottotitolo: A case study on the decision to close a silicate mine, reconstructed with the drill cores of the last year; the mean of a sample and its error, Chebyshev and the normal curve, the Bayesian comparison between a vein that can still be worked and one that has run out, and the weight of the correlation between neighbouring cores
tipo: caso
livello: approfondisci
minuti: 45
luogo: sito:miniera-abbandonata
concetti: expected value and linearity; variance and independence; Chebyshev's inequality; central limit theorem; Bayesian updating and predictive probability; sampling models and simulation
fonti: Matematica di base, course book, advanced topic P07 “Probabilità, informazione e fenomeni collettivi”, paragraphs “Valore atteso e varianza come medie del modello”, “Una disuguaglianza che controlla le frequenze”, “La curva normale emerge dopo un cambio di scala” and “Aggiornare un’ipotesi dopo ogni osservazione”; the drillings, the grades and the costs are invented
---
## Machines standing still in a gallery {#miniera}

The Tori mine was closed eleven years ago, when the vein of silicates for glass and semiconductors seemed to have run out. Sending the ore away from the planet requires reaching the escape velocity, 12 kilometres per second, and with a poor vein the cost of transport exceeded the value of the load. In the galleries there are still empty tanks, stacked containers and machines that nobody has switched on again. Vitaliano Scognamiglio, who today directs the Soldu mine, was then a young technician at the Tori mine and has kept the registers of the drillings. Speranza Cavalcanti proposes that the class reconstruct the decision with the tools of the path, to understand whether it was taken for the right reasons.

## The data of the last year {#dati}

For years the grade of the vein, that is the fraction of usable silicate in a drill core, had been on average 0.30, with a standard deviation of 0.12 from one core to another. To cover the costs a mean grade of at least 0.22 was needed. In the last year the technicians took 40 cores from the working face, and the mean turned out to be 0.19. Zelinda Rocchetti sums up the question: is a sample of 40 cores with mean 0.19 enough to conclude that the true grade has fallen below the threshold?

If the cores were independent, the mean would have standard deviation $0.12/\sqrt{40}\approx0.019$. The deviation from the threshold, 0.03, would be about 1.6 standard deviations, and the deviation from the historical grade, 0.11, almost six.

## Two estimates of the surprise {#sorpresa}

Chebyshev’s inequality gives the most cautious guarantee: if the true grade were 0.22, the probability of a mean at least 0.03 away would be at most
$$\frac{0.12^2}{40\cdot0.03^2}=0.4.$$
A guarantee so weak leaves the question open. With 40 cores the mean is a sum of many terms, and the normal curve describes its distribution well: the probability of a mean equal to or less than 0.19 with a true grade of 0.22 is about 0.057. The result is suspicious, and yet it would occur by chance about once in eighteen times.

## Two hypotheses compared {#bayes}

The mine’s council reasoned in a different way, and Vitaliano remembers the minutes. The geologists had formulated two hypotheses: the vein could still be workable, with a mean grade of 0.26 in the digging area, or have run out, with a grade of 0.16. Before the drillings they judged the first hypothesis more probable, with probability 0.7. The datum to be assessed was the observed mean of 0.19.

With the normal curve and the standard deviation of 0.019, the ratio between the likelihoods of the two hypotheses is
$$\frac{\exp\!\big(-(0.19-0.16)^2/(2\cdot0.019^2)\big)}{\exp\!\big(-(0.19-0.26)^2/(2\cdot0.019^2)\big)}\approx255$$
in favour of the vein having run out. Multiplied by the initial odds, $0.3/0.7$, it gives odds of about 110 to 1, that is a probability of the workable vein of less than one per cent. The council had estimated that another year of digging would cost one budget unit and, with a vein still workable, would return three; it was worth continuing only with a probability of the workable vein greater than a third. With less than one per cent, closing was the obvious choice.

## Cores too close together {#correlazione}

Zelinda asks where the cores had been taken. Vitaliano answers that they all came from the working face, a few metres from one another, because drilling further away cost too much. Speranza recognises the weak point of the argument. Neighbouring cores cross the same portion of rock, and their grades tend to be similar: if one is poor, its neighbours probably are too. The variance of the mean of correlated cores contains the covariance terms, which the previous calculation had ignored.

Speranza supposes a correlation of 0.2 between any two cores of the sample. The variance of the mean becomes
$$\frac{0.12^2}{40}\big(1+39\cdot0.2\big)\approx0.0032,$$
with a standard deviation of about 0.056, three times that of the independent calculation. The 40 cores are worth about as much as four and a half independent cores. With this standard deviation the ratio between the likelihoods falls to about 1.9, the odds in favour of the vein having run out to about 0.8, and the probability of the workable vein rises to about 0.55, above the threshold of a third. With the data of that time, and with a modest correlation, the correct decision would have been to go on digging, or to take cores further away before deciding.

## What happened afterwards {#dopo}

Three years after the closing, a prospecting team from the colony {{colonia}} drilled six cores along the extension of the vein, hundreds of metres from one another, far enough apart to be treated as independent. The mean was 0.15, with a standard deviation of the mean of $0.12/\sqrt6\approx0.049$. Starting from the corrected odds after the drillings at the face, about 0.8 in favour of the vein having run out, the new ratio between the likelihoods, about 12, takes the odds to about 10 to 1, and the probability of the workable vein to about 9 per cent. The vein really had run out.

Vitaliano comments that the mine closed at the right moment for a wrong reason. Speranza distinguishes the outcome from the quality of the decision: a decision is judged by the information available and by the way it was used, and the council’s treated as independent measurements that were not so, attributing to the data a certainty that they did not have. With a different outcome, the same mistake would have led to abandoning a rich vein.

## What the case teaches {#lezione}

The class gathers three lessons. The first concerns sampling: the number of measurements counts less than their independence, and cores taken close together may be worth much less than their number. The second concerns the tools: Chebyshev gives safe and weak guarantees, the normal curve gives precise estimates under stronger hypotheses, and Bayesian updating combines the data with the initial knowledge. The third concerns decisions: the expected value of an action depends on the probabilities of the hypotheses, and an error in the variance can overturn the choice.

## Check questions {#controllo}

::: esercizio The mean of a hundred cores [base]
With independent cores and standard deviation 0.12, what standard deviation does the mean of a hundred cores have?
>>> soluzione
$0.12/\sqrt{100}=0.012$.
:::

::: esercizio The effective size [medio]
With a correlation of 0.1 between any two cores, to how many independent cores are 40 correlated cores equivalent? And 400?
>>> soluzione
The effective size is $n/(1+(n-1)\rho)$: for 40 cores $40/4.9\approx8.2$, for 400 cores $400/40.9\approx9.8$. Increasing the number of neighbouring cores is of little use: the effective size never exceeds $1/\rho=10$.
:::

::: esercizio The threshold of the decision [medio]
With a cost of one unit and a return of three units if the vein is workable, for which probability of the workable vein is the expected value of continuing positive?
>>> soluzione
The expected value is $3p-1$, positive for $p>1/3$.
:::
