---
id: m02
titolo: The seeds of the Isca greenhouses
sottotitolo: An applied chapter on models that depend on the present or on data, starting from the light and the seeds of a pressurised greenhouse; Markov chains with their stationary distribution, Bayesian updating with the predictive probability, then Bertrand’s paradox, the distribution function with the density, correct sampling in a disc and the Monte Carlo method
tipo: capitolo
livello: applica
minuti: 50
luogo: sito:serre
concetti: Markov chains and stationary distribution; Bayesian updating and predictive probability; Bertrand paradox; distribution function and density; sampling models and simulation; Monte Carlo method
fonti: Matematica di base, course book, advanced topic P07 “Probabilità, informazione e fenomeni collettivi”, paragraphs “Dipendere soltanto dallo stato presente”, “Aggiornare un’ipotesi dopo ogni osservazione”, “Una corda scelta a caso: il paradosso di Bertrand”, “Estremi, distanze e punti medi definiscono esperimenti diversi”, “La legge della distanza rende visibile la differenza” and “Calcolare un’area mediante punti casuali”, and problems AV-P07.01, AV-P07.02 and AV-P07.05; the greenhouse, the seeds and the models of the sky are invented
---
## Clear days and dusty days {#markov}

In the Isca greenhouses five growers produce a part of the food of the colony {{colonia}}. At this distance the star gives about three quarters of the energy that the Earth receives from the Sun, enough for the crops, and the year lasts so long that the greenhouses follow seasons of their own. Ercolino Sgambati, one of the growers, regulates the backup lamps according to the sky: on dusty days the light falls, and the lamps are switched on. Speranza Cavalcanti takes the class to the greenhouse, and Ercolino shows the model he uses to predict the sky of the following days.

The model distinguishes two states, clear and dusty, and assigns the probabilities of the next day on the basis of the present day alone: after a clear day, the next is clear with probability 0.8 and dusty with probability 0.2; after a dusty day, it is clear with probability 0.3 and dusty with probability 0.7. It is a Markov chain, with transition matrix
$$P=\begin{pmatrix}0.8&0.2\\0.3&0.7\end{pmatrix},$$
in which every row adds up to one. Once the present is known, the history of the previous days adds no information. Ercolino makes clear that the numbers come from a first year of observations, and that the model is a simplification.

If $q_n$ is the probability that day $n$ is clear, total probability gives
$$q_{n+1}=0.8\,q_n+0.3\,(1-q_n)=0.3+0.5\,q_n.$$
The fixed point of the recurrence is $q=0.6$, and the solution is $q_n=0.6+(q_0-0.6)\,2^{-n}$. Whatever today’s sky, after a few days the probability of a clear day approaches 0.6: after five days the deviation has been reduced to a thirty-second of the initial one. The vector $(0.6;0.4)$ is the stationary distribution, which satisfies $\pi P=\pi$. Zelinda Rocchetti observes that the sky goes on changing afterwards too, and Speranza confirms: what is stationary is the overall probabilities, and the passages between clear and dusty continue. In some chains convergence is lacking. With the matrix that always exchanges the two states, the distribution $(1/2;1/2)$ is stationary, and yet starting from a clear day the days alternate with certainty, and the probabilities do not converge. For a finite chain, convergence is ensured if every state can reach every other and the returns to a state can happen after numbers of steps without a common divisor greater than one.

Ercolino uses the model for the lamps too. The probability of passing from a clear day to a clear one after two days is read in the square of the matrix: $0.8\cdot0.8+0.2\cdot0.3=0.70$. A series of dusty days ends every day with probability 0.3, so its length follows a geometric law with mean $1/0.3=10/3$ days; a clear series lasts on average $1/0.2=5$ days. Alternating clear series of 5 days and dusty series of $10/3$ days, the dusty fraction is $(10/3)/(5+10/3)=0.4$, the same as in the stationary distribution. Over a month of 30 days the backup lamps stay on for about 12 days on average, and Ercolino sizes the batteries on dusty series much longer than the mean, because a geometric law with a mean of three days and a third produces every so often series of ten days: the probability that a dusty series exceeds ten days is $0.7^{10}\approx0.028$.

## A batch of seeds to be judged {#bayes}

Ercolino has received a batch of seeds from a neighbouring greenhouse. Batches are of two types: good, in which every seed germinates with probability $3/4$, and poor, in which it germinates with probability $1/4$. Before sowing he considers the two types equally probable. He plants one seed at a time and updates his judgement with Bayes’ formula. After $h$ germinated seeds and $t$ failures, the probabilities of that sequence under the two hypotheses are $(3/4)^h(1/4)^t$ and $(1/4)^h(3/4)^t$, whose ratio is $3^{h-t}$. The posterior probabilities are therefore in the ratio
$$\frac{P(\text{good}\mid\text{data})}{P(\text{poor}\mid\text{data})}=3^{h-t}.$$
Every germinated seed multiplies the odds by three, every failed seed divides them by three. After two germinations and one failure, the probability that the batch is good is $3/4$. Ercolino decides to sow the whole batch when the probability of the good batch exceeds 0.99, that is when the odds exceed 99. Five more germinations than failures are needed, because $3^4=81$ still gives $81/82\approx0.988$, while $3^5=243$ gives $243/244\approx0.996$. With a batch that really is good the difference between germinations and failures grows on average by half a seed at every trial, and the threshold is usually reached after about ten seeds.

Zelinda asks what, then, is the probability that the next seed germinates, and proposes $3/4$. Speranza corrects her: $3/4$ is the probability that the batch is good, while the outcome of the next seed requires another calculation. To predict the next seed we have to average over the two hypotheses still possible:
$$\tfrac34\cdot\tfrac34+\tfrac14\cdot\tfrac14=\tfrac58.$$
It is the predictive probability. The final result depends only on the number of germinations and of failures, whatever their order, because likelihoods are multiplied; this holds because the type of the batch stays constant and the seeds germinate independently, once the type is known.

## A beam thrown at random {#bertrand}

In the greenhouse there is a circular tank, and Zelinda proposes a game: a straight beam laid at random across the tank, how often will it cut a chord longer than the side of the inscribed equilateral triangle? Speranza shows that the question has no answer yet. For a circle of radius one, a chord whose midpoint is at distance $r$ from the centre has length $2\sqrt{1-r^2}$, and exceeds the side $\sqrt3$ exactly when $r<1/2$. It remains to say how the chord is chosen, and the class tries three procedures.

If we choose two independent end points uniform on the circle, the chord exceeds the side when the second end falls in an arc equal to a third of the circle: probability $1/3$. If we choose a uniform direction and a distance $R$ from the centre uniform between 0 and 1, the probability is $P(R<1/2)=1/2$. If we choose the midpoint uniformly in the disc, the probability is the ratio between the area of the disc of radius $1/2$ and that of the unit disc: $1/4$. They are the three answers of Bertrand’s paradox. No calculation is wrong; the three procedures assign different probabilities to the same families of chords, and the words “at random” are not enough to choose among them. For Zelinda’s beam we would have to describe how it is really thrown. If the beam arrives from far away, with any direction and a lateral displacement distributed uniformly with respect to the tank, the distance of its line from the centre is uniform, and the right procedure is the second.

## The law of the distance {#distribuzione}

To compare the three procedures without fixing the threshold, Speranza uses the distribution function of the distance of the midpoint, $F_R(t)=P(R\le t)$ for $t$ between 0 and 1. With the uniform distance it is $t$; with the midpoint uniform in the disc it is $t^2$, because the disc of radius $t$ has area $\pi t^2$; with uniform end points it is $\frac2\pi\arcsin t$. The three functions are 0 at 0 and 1 at 1, and at $t=1/2$ they give again $1/2$, $1/4$ and $1/3$. Their derivatives are the densities, $1$, $2t$ and $2/(\pi\sqrt{1-t^2})$: the third grows without limit near the edge, and the total probability is still one, because a density is a probability per unit length.

The difference becomes concrete when a program is written. With two numbers $U$ and $V$ uniform between 0 and 1, the point with polar coordinates $(U,2\pi V)$ realises the uniform distance, and crowds the points near the centre. For a point uniform in the disc the radius $\sqrt U$ has to be used: indeed $P(\sqrt U\le t)=P(U\le t^2)=t^2$. Zelinda concludes that a simulation program is a model, and that an error in the formula for the radius changes the answer from $1/4$ to $1/2$, however many points are generated.

## An area measured with random points {#montecarlo}

Ercolino needs to know the area of a bed with an irregular outline, to dose the fertiliser. Speranza proposes the Monte Carlo method and first tries it on a known case: independent points uniform in the unit square fall in the quarter disc $x^2+y^2\le1$ with probability $\pi/4$. Counting the fraction of inner points and multiplying it by 4 we obtain an estimate of $\pi$, with expected value $\pi$ and variance $16p(1-p)/N\le4/N$. In a trial with 144 points, 111 fall in the quarter disc, and the estimate is $4\cdot111/144\approx3.08$: with such a small sample the deviation from $\pi$ is about six hundredths, compatible with the predicted standard deviation, $\sqrt{2.70/144}\approx0.14$.

The standard deviation of the estimate decreases like $1/\sqrt N$: for an error ten times smaller a hundred times as many points are needed. Chebyshev guarantees $P(|\hat\pi_N-\pi|\ge\varepsilon)\le4/(N\varepsilon^2)$, a cautious estimate that does not require the normal curve. Ercolino applies the method to the bed, enclosed in a rectangle of 2 by 3 metres: out of 1000 points generated at random in the rectangle, 618 fall inside the bed, and the estimated area is $6\cdot0.618\approx3.7$ square metres, with a standard deviation of about $6\sqrt{0.618\cdot0.382/1000}\approx0.09$ square metres. For the fertiliser it is enough.

## Check questions {#controllo}

::: esercizio The sky in three days’ time [base]
If today is a dusty day, what is the probability that in three days’ time it will be clear?
>>> soluzione
With $q_0=0$ we have $q_3=0.6-0.6\cdot2^{-3}=0.6-0.075=0.525$.
:::

::: esercizio Three germinations and one failure [medio]
After three germinated seeds and one failed, work out the probability that the batch is good and the predictive probability that the fifth seed germinates.
>>> soluzione
The odds are $3^{3-1}=9$, so the probability of the good batch is $9/10$. The predictive probability is $\frac9{10}\cdot\frac34+\frac1{10}\cdot\frac14=\frac{28}{40}=0.7$.
:::

::: esercizio A chord longer than one [medio]
In a circle of radius one, work out in Bertrand’s three procedures the probability that a chord is longer than 1.
>>> soluzione
We need $2\sqrt{1-r^2}>1$, that is $r<\sqrt3/2$. The probabilities are $\frac2\pi\arcsin\frac{\sqrt3}2=\frac2\pi\cdot\frac\pi3=\frac23$, then $\frac{\sqrt3}2\approx0.866$ and $\frac34$.
:::

::: esercizio A sampling to be corrected [medio]
A program returns the point with polar coordinates $(U,2\pi V)$. What is the probability that it falls in the disc of radius $1/4$? What has to be changed to obtain points uniform in the unit disc?
>>> soluzione
$P(U\le1/4)=1/4$, while for points uniform in area $(1/4)^2=1/16$ would be needed. It is enough to use the radius $\sqrt U$ in place of $U$.
:::
