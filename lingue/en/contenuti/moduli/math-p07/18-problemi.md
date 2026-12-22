---
id: m18
titolo: Problems
sottotitolo: Fifteen problems on three levels, from a count of defective modules to a source encoded in pairs, by way of a step of the walk, a source with five states, a sky in two days, a code to be completed, a sum written in the coefficients, a code chosen by the weights, a batch judged with different initial odds, a flash of photons, an area to be estimated, a generic threshold for the chords, two protocols to be told apart, a code tuned the wrong way round and a sky with three states
tipo: problemi
livello: applica
minuti: 90
luogo: base
concetti: expected value and linearity; variance and independence; aleatory walk; generating polynomials and convolution; Chebyshev's inequality; central limit theorem; Markov chains and stationary distribution; Bayesian updating and predictive probability; self-information and entropy; prefix codes and Huffman's algorithm; Kraft's inequality and the entropy bound; relative divergence; Bertrand paradox; distribution function and density; Monte Carlo method
fonti: Matematica di base, course book, advanced topic P07 “Probabilità, informazione e fenomeni collettivi”, problems AV-P07.01, AV-P07.03, AV-P07.04 and AV-P07.06; original problems written for this planet
---
## The data {#dati}

Some problems take up situations met in the colony {{colonia}} and at the nearby sites: the panels of the command node, the sky of the Isca greenhouses, Ercolino Sgambati’s seeds, the states of the crust at the Seli outpost, the photon counter of the Semar observatory, Bertrand’s chords tried out in the Soldu mine. The others are abstract problems. In the greenhouses’ model a clear day is followed by a clear one with probability 0.8, a dusty day by a clear one with probability 0.3. The batches of seeds are good, with every seed germinating with probability $3/4$, or poor, with probability $1/4$. Logarithms are in base 2, unless otherwise stated.

## How to check a result {#verifica}

A distribution is checked by verifying that the probabilities are between 0 and 1 and add up to one; a transition matrix, that every row adds up to one. A stationary distribution is checked by multiplying it by the matrix. An expected value or a variance obtained with generating polynomials is compared with the direct calculation. A prefix code is checked with Kraft’s inequality, and its mean length must turn out to be between the entropy and the entropy plus one. A Bayesian update is verified by repeating it with natural frequencies on an imagined population, and a predictive probability must stay between the probabilities predicted by the single hypotheses.

The basic level asks you to apply a definition or a formula. The intermediate level combines two steps, for example an update and a prediction. The advanced level asks you to choose the model, to check its hypotheses and to discuss the behaviour of the result as the parameters vary. Speranza Cavalcanti’s advice is to estimate the order of magnitude of the answer mentally before every calculation, and to compare it with the final result.

## Basic level {#base}

::: esercizio Defective modules [base]
A batch of 25 living modules contains each defective module with probability 0.08, independently of the others. Work out the expected value, the variance and the standard deviation of the number of defective modules.
>>> soluzione
The expected value is $25\cdot0.08=2$, the variance $25\cdot0.08\cdot0.92=1.84$, the standard deviation about $1.36$.
:::

::: esercizio Two steps ahead [base]
A robot moves forwards or backwards by one metre with equal probability, at every cycle and independently. What is the probability that after four cycles it is two metres ahead of its starting point?
>>> soluzione
Three forward steps and one backward step are needed: $\binom43/2^4=4/16=1/4$.
:::

::: esercizio A source with five states [base]
A source emits five symbols with probabilities $\frac14$, $\frac14$, $\frac14$, $\frac18$, $\frac18$. Work out the entropy and propose a prefix code that attains it.
>>> soluzione
$H=3\cdot\frac14\cdot2+2\cdot\frac18\cdot3=2.25$ bits. The words 00, 01, 10, 110, 111 have lengths equal to the self-informations, and the mean length is $2.25$ bits.
:::

::: esercizio The sky in two days’ time [base]
A chain with two states $A$ and $B$ has a transition matrix with rows $(0.9;0.1)$ and $(0.4;0.6)$. Starting from $A$, what is the probability of being in $A$ after two steps? What is the stationary distribution?
>>> soluzione
$0.9\cdot0.9+0.1\cdot0.4=0.85$. The balance of the flows $0.1\,\pi_A=0.4\,\pi_B$ gives $\pi_A=0.8$ and $\pi_B=0.2$.
:::

::: esercizio A code to be completed [base]
A binary prefix code already has the words 0, 100 and 101. How many other words of length 3 can be added? Check with Kraft.
>>> soluzione
There remain 110 and 111, two words. The lengths 1, 3, 3, 3, 3 give $\frac12+4\cdot\frac18=1$, and the tree is full.
:::

## Intermediate level {#medio}

::: esercizio The sum written in the coefficients [medio]
Two independent variables $X$ and $Y$ take the values 0, 1, 2 with probabilities $\frac12$, $\frac13$, $\frac16$. Find the generating polynomial of $X+Y$, the probability that the sum is 2, the expected value and the variance, both with independence and with the derivatives.
>>> soluzione
$G_X(z)=(3+2z+z^2)/6$, and $G_{X+Y}=(9+12z+10z^2+4z^3+z^4)/36$. So $P(X+Y=2)=10/36=5/18$. For one variable $E[X]=\frac13+\frac26=\frac23$ and $E[X^2]=\frac13+\frac46=1$, from which $\operatorname{Var}X=\frac59$; for the sum the expected value is $\frac43$ and the variance $\frac{10}9$. With the derivatives: $G'(1)=(12+20+12+4)/36=\frac43$, $G''(1)=(20+24+12)/36=\frac{14}9$, and $\frac{14}9+\frac43-\frac{16}9=\frac{10}9$.
:::

::: esercizio A code chosen by the weights [medio]
A source emits $A$, $B$, $C$, $D$ with probabilities 0.4, 0.3, 0.2, 0.1. Build a Huffman code, work out its mean length and compare it with the entropy. Why is equality impossible?
>>> soluzione
We join 0.1 and 0.2, then the node 0.3 with $B$, finally the node 0.6 with $A$. The lengths are 1, 2, 3, 3, for example 0, 10, 110, 111, with mean $0.4+0.6+0.6+0.3=1.9$ bits. The entropy is about $1.846$ bits. Equality would require $p_i=2^{-\ell_i}$ for every symbol, that is probabilities that are powers of $\frac12$, and 0.4, 0.3, 0.2, 0.1 are not.
:::

::: esercizio Different initial odds [medio]
Ercolino judges a new supplier more uncertain and assigns to the good batch an initial probability of $\frac14$. After three germinations and one failure, work out the probability of the good batch and the predictive probability of the next germination.
>>> soluzione
The initial odds are $\frac13$; the data multiply them by $3^{3-1}=9$, and they become 3. The probability of the good batch is $\frac34$, and the predictive one $\frac34\cdot\frac34+\frac14\cdot\frac14=\frac58$, between $\frac14$ and $\frac34$.
:::

::: esercizio A flash of photons [medio]
In an exposure 900 photons are expected. 960 photons are recorded. How many standard deviations is the excess? What does Chebyshev guarantee, and what does the normal curve suggest?
>>> soluzione
The standard deviation is $\sqrt{900}=30$, and the excess is 2 standard deviations. Chebyshev guarantees that a deviation of at least 2 standard deviations, in either of the two directions, has a probability of at most $\frac14$. The normal curve assigns to an upward excess of at least 2 standard deviations a probability of about 0.023.
:::

::: esercizio An area to be estimated [medio]
With the Monte Carlo method we want to estimate the fraction $p\approx0.3$ of a rectangle occupied by a figure, with a standard deviation of the estimate of at most 0.01. How many points are needed? And for a standard deviation of 0.001?
>>> soluzione
We need $p(1-p)/N\le10^{-4}$, that is $N\ge0.21\cdot10^4=2100$. For 0.001 we need $N\ge210{,}000$, a hundred times as many.
:::

## Advanced level {#avanzato}

::: esercizio A generic threshold for the chords [avanzato]
In a circle of radius one, find in Bertrand’s three procedures the probability that a chord exceeds a length $\lambda$, with $0<\lambda<2$. Check the case $\lambda=1$ and the behaviour at the ends.
>>> soluzione
The chord exceeds $\lambda$ when the distance of the midpoint from the centre is less than $t=\sqrt{1-\lambda^2/4}$. The probabilities are $\frac2\pi\arcsin t$, $t$ and $t^2=1-\lambda^2/4$. For $\lambda=1$ we obtain $\frac23$, $\frac{\sqrt3}2$ and $\frac34$. As $\lambda$ tends to 0, $t$ tends to 1 and the three probabilities tend to 1; as $\lambda$ tends to 2, $t$ tends to 0 and the probabilities tend to 0.
:::

::: esercizio Two protocols to be told apart [avanzato]
$N$ independent chords are generated with uniform distance or with the midpoint uniform in the disc. The first procedure is chosen if the frequency of the chords longer than $\sqrt3$ exceeds $\frac38$, the second otherwise. With Chebyshev, find an $N$ that makes the probability of error at most 0.01 in both models.
>>> soluzione
In the first model $p=\frac12$, and an error requires a deviation of at least $\frac18$: the probability is at most $\frac{1/4}{N/64}=\frac{16}N$, which has to be less than 0.01, so $N\ge1600$. In the second $p=\frac14$, variance per trial $\frac3{16}$, and the limit is $\frac{12}N$, which requires $N\ge1200$. $N=1600$ is enough.
:::

::: esercizio A code tuned the wrong way round [avanzato]
The code 0, 10, 110, 111 was built for the probabilities $\frac12$, $\frac14$, $\frac18$, $\frac18$, but the source emits the same symbols with probabilities $\frac18$, $\frac18$, $\frac14$, $\frac12$. Work out the mean length, the entropy and the divergence, and check that the mean length is their sum.
>>> soluzione
$L=\frac18+\frac28+\frac34+\frac32=2.625$ bits. The entropy is $\frac74$ bits, because the probabilities are the same in another order. The divergence is $\frac18\log_2\frac14+\frac18\log_2\frac12+\frac14\log_22+\frac12\log_24=-\frac14-\frac18+\frac14+1=0.875$ bits, and $1.75+0.875=2.625$. The equality holds because the lengths of the code coincide with $\log_2(1/q_i)$.
:::

::: esercizio A source encoded in pairs [avanzato]
A binary source emits 0 with probability 0.8 and 1 with probability 0.2, independently. Compare the entropy per symbol with the mean length of a Huffman code applied to the single symbols and to the pairs.
>>> soluzione
The entropy is $h(0.2)\approx0.722$ bits. On the single symbols words of one digit are needed, 1 bit per symbol. The pairs have probabilities 0.64, 0.16, 0.16, 0.04; Huffman joins 0.04 and 0.16, then the node 0.2 with the other 0.16, and assigns lengths 1, 2, 3, 3. The mean is $0.64+0.32+0.48+0.12=1.56$ bits per pair, that is $0.78$ bits per symbol.
:::

::: esercizio A sky with three states [avanzato]
A finer model of the sky distinguishes clear, hazy and dusty, with rows of the transition matrix $(0.7;0.2;0.1)$, $(0.3;0.4;0.3)$ and $(0.1;0.3;0.6)$. Find the stationary distribution and the mean duration of a series of dusty days.
>>> soluzione
The equations $\pi_L=0.7\pi_L+0.3\pi_V+0.1\pi_P$, $\pi_V=0.2\pi_L+0.4\pi_V+0.3\pi_P$ and $\pi_L+\pi_V+\pi_P=1$ give $\pi=(\frac{15}{38};\frac{11}{38};\frac{12}{38})$, about $(0.39;0.29;0.32)$. A dusty series ends every day with probability 0.4, and lasts on average $1/0.4=2.5$ days.
:::
