---
id: m14
titolo: The borders of the models among the Silal chimneys
sottotitolo: Six situations in which the tools of the path stop working or call for caution; measurements that depend on the same cause, a distribution without finite variance, a chain that oscillates for ever, the normal curve in the tails, an integer chosen at random and the slowness of the Monte Carlo method
tipo: limiti
livello: approfondisci
minuti: 45
luogo: raro:camini
concetti: law of large numbers; central limit theorem; Markov chains and stationary distribution; Bertrand paradox; distribution function and density; Monte Carlo method
fonti: Matematica di base, course book, advanced topic P07 “Probabilità, informazione e fenomeni collettivi”, paragraphs “Una disuguaglianza che controlla le frequenze”, “La curva normale emerge dopo un cambio di scala”, “Dipendere soltanto dallo stato presente”, “Una corda scelta a caso: il paradosso di Bertrand” and “Calcolare un’area mediante punti casuali”; the measurements at the chimneys are invented
---
## Pinnacles with a cap {#camini}

The Silal chimneys are eleven pinnacles of soft rock, up to 23 metres high, each protected at the top by a cap of harder rock. As long as the cap holds the column beneath stays standing; when it falls, the column wears away quickly and becomes a cone of debris. The sand-laden wind digs mostly at the base, where the grains bounce most often, and many pinnacles become thinner towards the bottom. Speranza Cavalcanti brings the class here from the colony {{colonia}} for a last examination of the tools: in which situations do the law of large numbers, the normal curve, Markov chains and simulation methods stop working?

## First limit: eleven pinnacles and a single wind {#dipendenza}

Zelinda Rocchetti wants to estimate how fast the wind wears away the base of the pinnacles. She measures the thinning over a year on all eleven and takes the mean, convinced that the uncertainty is reduced by a factor $\sqrt{11}$ with respect to a single measurement. Speranza points out that the pinnacles were struck by the same wind: a year of storms wears them all more, a calm year wears them all less. The part of the oscillation due to the common wind is the same for all, and no mean over pinnacles in the same year reduces it.

The law of large numbers requires measurements with independent oscillations, or at least weakly correlated ones. To eliminate the effect of the common wind many years of measurements are needed, and different years can be considered almost independent. With eleven pinnacles and a single year the difference between the pinnacles is measured well; the mean speed of erosion stays as uncertain as the wind of that year.

## Second limit: a mean that does not settle {#cauchy}

On the top of the highest pinnacle a signal lamp is mounted, 23 metres above the ground. One night the bracket comes loose, and the lamp tilts each time in a random direction, with an angle $\theta$ distributed uniformly between the downward vertical and the horizontal, on one side or the other. The beam strikes the ground, supposed flat, at a distance $x=23\tan\theta$ from the base, measured along a straight line. Half of the time the point falls within 23 metres; in about 6 per cent of the cases beyond 230 metres, and every so often kilometres away.

Zelinda writes down many positions and works out their mean, expecting it to settle near zero by symmetry. The mean instead jumps irregularly even after thousands of measurements. The distribution of $x$ is called the Cauchy distribution, and its expected value is missing, because the tails decrease too slowly. The mean of $n$ measurements has exactly the same distribution as a single measurement. Chebyshev’s inequality and the law of large numbers require a finite variance, and here it is missing. The median of the measurements, by contrast, settles correctly around zero.

## Third limit: a chain that oscillates {#periodica}

On the crest between two pinnacles a grain of sand is pushed by gusts that arrive, for a certain period, alternately from the west and from the east, and move it each time onto the other side. The Markov chain that describes it exchanges the two states at every step with certainty. The distribution $(\frac12;\frac12)$ is stationary, and yet a grain that started from the western side is in the west after every even number of gusts and in the east after every odd number: the probabilities oscillate between 0 and 1 and do not converge.

Convergence to the stationary distribution requires that returns to a state can happen after numbers of steps without a common divisor greater than one. A small probability that the grain stays where it is is enough to break the periodicity and restore convergence. The fraction of time spent on each side, however, converges to $\frac12$ in the periodic chain too: the stationary distribution keeps its meaning of long-run frequency.

## Fourth limit: the tails of the bell {#code}

In recent decades the caps of the pinnacles have fallen on average twice every ten years, and Zelinda models the number of falls in a decade as a count of rare and independent events, with mean 2 and variance 2. She wants the probability of at least seven falls in a decade, and uses the normal curve with mean 2 and standard deviation $\sqrt2$, obtaining about seven in ten thousand. The exact calculation for a count of rare events with mean 2 gives about 45 in ten thousand, six times as much.

The normal curve approximates well the central part of the distribution of a sum of many terms, while in the tails the relative error may be large. With a mean of 2 the count is very asymmetrical, because it cannot go below zero and can go up a long way, and the symmetrical bell underestimates extreme events. It is precisely the tails, in this case, that matter to whoever has to decide whether to make safe the path between the pinnacles.

## Fifth limit: a number chosen at random {#interi}

A classmate of Zelinda’s proposes a game: choose at random a positive integer, each with the same probability, and ask how often it is even. Speranza shows that the request is impossible. If every integer had the same probability $c$, the sum of the probabilities of all the integers would be infinite for $c>0$ and zero for $c=0$, while it must be 1. On an infinite set of outcomes a uniform probability may be missing altogether, or exist in several ways, as Bertrand’s chords show.

The question can be given a meaning in another way: the fraction of even numbers between 1 and $N$ tends to $\frac12$ as $N$ grows. This density is a limit of frequencies, different from a probability in the sense of the path; for example, additivity over infinitely many parts fails for it.

## Sixth limit: the slowness of the square root {#montecarlo}

To estimate the volume of debris of a collapsed cone, Zelinda uses the Monte Carlo method, which by construction has an error proportional to $1/\sqrt N$. For one more decimal place a hundred times as many points are needed; for an error of one ten-thousandth, with a standard deviation of the order of $0.5$ per point, about twenty-five million are needed. For an integral in a single variable the trapezium rule, with a thousand points, often reaches the same precision, because its error decreases like $1/N^2$ for regular functions.

The advantage of the Monte Carlo method emerges in many dimensions, where regular grids require a number of points that grows as a power with exponent equal to the number of variables, while the error of the simulation stays $1/\sqrt N$. For the cone of debris, which depends on three coordinates, the precisions of the two methods are still comparable; for problems with tens of variables simulation is often the only way.

## What remains {#bilancio}

The six limits show the hypotheses to be checked before using each tool: independence of the measurements, finite variance, absence of periodicity, size of the counts with respect to the tails of interest, existence of a well-defined probability on the outcomes, number of variables involved. Speranza adds that every limit has a way out: measurements in different years, the median in place of the mean, a small probability of staying still, exact calculation in the tails, densities, deterministic methods in few dimensions.

## Check questions {#controllo}

::: esercizio The tilted lamp [base]
With the lamp at 23 metres and the angle uniform, what is the probability that the beam falls within 23 metres of the base?
>>> soluzione
We need $|\tan\theta|\le1$, that is $|\theta|\le45^\circ$: half of the interval of 180 degrees. The probability is $\frac12$.
:::

::: esercizio No falls in a decade [base]
For a count of rare events with mean 2, the probability of no event is $e^{-2}$. How much is it?
>>> soluzione
$e^{-2}\approx0.135$.
:::

::: esercizio An almost periodic chain [medio]
The grain changes side with probability 0.9 and stays where it is with probability 0.1. Starting from the west, write the probability that it is in the west after $n$ gusts.
>>> soluzione
With $w_{n+1}=0.1\,w_n+0.9\,(1-w_n)=0.9-0.8\,w_n$ and fixed point $\frac12$, we have $w_n=\frac12+\frac12(-0.8)^n$. The probabilities oscillate around $\frac12$ with decreasing amplitude and converge.
:::
