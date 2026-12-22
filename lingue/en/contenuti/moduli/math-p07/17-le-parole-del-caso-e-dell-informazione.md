---
id: m17
titolo: The words of chance and information
sottotitolo: A reasoned glossary of the terms met in the modules of the planet, from the expected value to the Monte Carlo method, with the meaning of every term, an example taken from the places visited and the most frequent misunderstanding
tipo: glossario
livello: base
minuti: 25
luogo: base
concetti: expected value and linearity; variance and independence; aleatory walk; generating polynomials and convolution; Chebyshev's inequality; law of large numbers; central limit theorem; Markov chains and stationary distribution; Bayesian updating and predictive probability; bits and fixed-length codes; self-information and entropy; prefix codes and Huffman's algorithm; Kraft's inequality and the entropy bound; relative divergence; Bertrand paradox; distribution function and density; sampling models and simulation; Monte Carlo method
fonti: Matematica di base, course book, advanced topic P07 “Probabilità, informazione e fenomeni collettivi”, paragraphs from “Valore atteso e varianza come medie del modello” to “Calcolare un’area mediante punti casuali”
---
Throughout the path Zelinda Rocchetti kept a notebook in which, beside every new term, she wrote the place where she had met it and the mistake she had come close to making. With Speranza Cavalcanti she has drawn from it thirty entries for the school of the colony {{colonia}}: each gives the meaning of the term, an example taken from the planet and, when needed, the misunderstanding to avoid.

## How the entries are ordered {#ordine}

The five groups follow the course of the path, from the means of a single variable to simulations. The first gathers the terms that describe the centre and the spread, the second those of the sums of many trials, the third the models that change with time or with data. The fourth concerns information and codes, the fifth probabilities on infinite sets and calculation with random numbers. Every entry uses only terms explained before it, in the same group or in an earlier one.

## Centre and spread {#medie}

**Expected value.** The mean of the values of a variable, weighted with their probabilities. For a die it is $7/2$, a result that no throw can give: the expected value describes the mean of many trials, and the single outcome may be far from it.

**Linearity of the expected value.** The property by which the mean of a sum is the sum of the means, even for dependent variables. It allows the dirty panels of the command node to be counted by adding forty contributions of 0.15, or the colony’s expected perforations by adding surfaces and years.

**Variance.** The mean of the square of the deviation from the mean. It measures the spread in squared units: for a trial that succeeds with probability $p$ it is $p(1-p)$. Doubling a variable makes its variance four times as large.

**Standard deviation.** The square root of the variance, expressed in the same units as the variable. For the photon count of the Semar observatory it is about the square root of the mean: 10 expected photons typically oscillate by about 3.

**Independence.** Two variables are independent if the probability of every pair of values is the product of the probabilities. Two sensors mounted on the same circuit, as at the Isli outpost, may seem separate and go wrong together.

**Covariance.** The mean of the product of the deviations of two variables, $E[XY]-E[X]E[Y]$. It appears in the variance of a sum and vanishes for independent variables. The neighbouring cores of the Tori mine had positive covariance, and were worth less than their number.

## Sums of many trials {#somme}

**Random walk.** The position of someone who takes independent random steps, added one after another. After $n$ steps the mean grows like $n$ and the spread like $\sqrt n$: the grain of the Osrin barchans is dominated by chance for a few days and by the wind for many.

**Generating polynomial.** The polynomial whose coefficients are the probabilities of the values of an integer variable. The derivative at 1 gives the mean, the second derivative allows the variance to be obtained. A polynomial with negative coefficients, or with a sum different from one, describes an impossible variable.

**Convolution.** The operation that gives the distribution of the sum of two independent variables, by adding the products of the probabilities of the compatible pairs. It corresponds to the product of the generating polynomials, as for the cracks counted by the two sensors under the Osza monolith.

**Chebyshev’s inequality.** The estimate $P(|X-\mu|\ge\varepsilon)\le\sigma^2/\varepsilon^2$. It holds for every variable with finite variance and is often very cautious. A limit greater than 1, like the one calculated for the evaporation of the Isli outpost, is true but empty of content.

**Law of large numbers.** The statement that the frequency of an event in many independent trials approaches its probability. It concerns frequencies: the absolute number of excess successes may grow, and a long series of clear days does not call for dust.

**Central limit theorem.** The result by which the sum of many independent terms with finite variance, brought back to mean zero and standard deviation one, follows the normal curve. It describes the centre of the distribution well; in the tails, as for the falls of the caps of the Silal chimneys, the relative error may be large.

## Models that change {#modelli}

**Markov chain.** A sequence of states in which the probability of the next depends only on the present. The sky of the Isca greenhouses, clear or dusty, is an example. The property concerns the model, which can be checked with data as at the Lira station.

**Transition matrix.** The table of the probabilities of passing from one state to each other; every row adds up to one. It is estimated by dividing the counts of the pairs of consecutive states by the totals of the rows. Adding by columns gives a result without meaning.

**Stationary distribution.** A distribution of the states that the matrix leaves unchanged, $\pi P=\pi$. For the sky of Isca it is $(0.6;0.4)$. What is stationary is the overall probabilities: the single passages between the states continue, like the tracers in the Fenpe polygons.

**Periodicity.** The situation in which returns to a state happen only after multiples of an integer greater than one. In a periodic chain, like the grain that changes side at every gust, the probabilities oscillate and do not converge, even if a stationary distribution exists.

**Bayesian updating.** The calculation of the probability of a hypothesis after an observation, with Bayes’ formula. In the Isca greenhouses every germinated seed multiplies by three the odds of the good batch. When base rates are neglected, a test on the seeds seems much more reliable than it is.

**Predictive probability.** The probability of the next outcome, obtained by averaging over the hypotheses still possible, weighted with their updated probabilities. After two germinations and one failure it is $5/8$, different from the probability $3/4$ that the batch is good.

## Information and codes {#codici}

**Bit.** The unit of information corresponding to a choice between two possibilities. To distinguish $N$ messages with words of equal length $\lceil\log_2N\rceil$ bits are needed: two for the four states of the crust at the Seli outpost, three for five states.

**Self-information.** The quantity $\log_2(1/p)$ associated with an outcome of probability $p$. It measures how unexpected the outcome was in the model adopted: a rare alarm brings a lot of information, and a daily alarm little, whatever their practical importance.

**Entropy.** The mean of the self-informations of a source. It is $7/4$ bits for the states of the crust at Seli, zero for a source that always repeats the same symbol, $\log_2m$ for $m$ equally probable outcomes. It is the lower limit for the mean length of every prefix code.

**Prefix code.** A code in which no word is the beginning of another, and which can therefore be read without separators. The code 0, 10, 110, 111 is one; the code 0, 1, 01 of the Isli registers is ambiguous.

**Huffman’s algorithm.** The procedure that builds a prefix code of minimum mean length by repeatedly joining the two least probable symbols. For the Elpa probe it gives 1.75 bits per pressure difference. It is optimal among symbol-by-symbol codes, and encoding blocks of symbols can do better.

**Kraft’s inequality.** The condition $\sum_i2^{-\ell_i}\le1$ on the lengths of the words of a binary prefix code, which is also sufficient for building one. The lengths 1, 1, 2 violate it, and no prefix code with three words can have them.

## Infinity and simulation {#simulazione}

**Relative divergence.** The quantity $\sum_ip_i\log_2(p_i/q_i)$, greater than or equal to zero and zero only for equal distributions. It measures the cost, in bits per symbol, of an ideal code tuned to $q$ and used on data with distribution $p$. If the two distributions are exchanged the value changes.

**Bertrand’s paradox.** The three answers, $1/3$, $1/2$ and $1/4$, to the same question about a chord chosen at random in a circle. The words “at random” have to be replaced by the description of the procedure, as the rods thrown in the Soldu mine show.

**Distribution function.** The function $F(t)=P(X\le t)$, increasing from 0 to 1. It compares different models without fixing a threshold: for the distance of a chord from the centre it is $t$, $t^2$ or $\frac2\pi\arcsin t$ according to the procedure.

**Density.** The derivative of the distribution function, that is the probability per unit length. It may exceed 1 and even grow without limit near an end point; the value of a density at a point is not the probability of that point, which for a continuous variable is zero.

**Sampling.** The generation of random outcomes with a chosen distribution, starting from uniform numbers. For a point uniform in the disc the radius has to be taken as $\sqrt U$: using $U$ the points crowd towards the centre.

**Monte Carlo method.** The calculation of a quantity through the frequency of random outcomes, like the area of Ercolino Sgambati’s bed or the value of $\pi$. The error decreases like $1/\sqrt N$: for one more digit a hundred times as many points are needed.

## To check the entries {#verifica}

::: esercizio Two entries to be told apart [base]
Explain with an example from the planet the difference between the probability that the batch of seeds is good and the predictive probability of the next germination.
>>> soluzione
After two germinations and one failure, the probability that the batch is good is $3/4$. The predictive probability of the next germination is $\frac34\cdot\frac34+\frac14\cdot\frac14=\frac58$, because even a good batch fails one seed in four and a poor batch makes one in four germinate.
:::

::: esercizio The entry that is needed [base]
A technician adds the standard deviations of a hundred independent exposures of the photon counter. Which entry of the glossary points out the mistake, and what standard deviation should have been obtained starting from 3.2 photons per exposure?
>>> soluzione
The entries on independence and variance: for independent exposures the variances are added. The total variance is $100\cdot3.2^2\approx1000$, and the standard deviation about 32, instead of 320.
:::
