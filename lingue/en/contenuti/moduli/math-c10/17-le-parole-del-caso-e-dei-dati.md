---
id: m17
titolo: The words of chance and data
sottotitolo: [sottotitolo] A reasoned glossary of the terms met in the modules of the planet, from the product principle to the standard deviation, with the definition of each term, a short example and the most frequent mistake
tipo: glossario
livello: base
minuti: 25
luogo: base
concetti: product rule for counting; permutations of k objects; permutations; permutations with repetition; combinations; combinations with repetition; binomials and Pascal's triangle; sample space and events; classical probability; union and complement; conditional probability; independence; Bayes' formula; binomial distribution; relative frequency and the law of large numbers; frequency distributions and histograms; mean, median and mode; variance and standard deviation; conclusions proportionate to the data
fonti: [fonti] Matematica di base, course book, chapter “Combinatoria, probabilità e statistica”, paragraphs from “Conteggio di esiti e configurazioni” to “Ripasso e collegamenti”; unit “Combinatorics, probability and statistics” of the guided path
---
For the school of {{colonia}} Annunziata Varchi has collected in thirty entries the words that Ippolito Gualandi noted in the margin during the year, from the codes of the radio room to the filters of the mine, from the readings of the tide staff to the draw for the allotments. Each entry gives a definition, an example taken from the modules and, where the class often went wrong, the mistake to avoid.

## How the entries are ordered {#ordine}

The entries follow the path of the chapter, from counting to the reading of data. The first group collects the ways of counting, the second the binomial and the language of events, the third conditioning. The fourth group concerns repeated trials and the link between probability and frequency, the fifth the summing up of data and their interpretation. Each group contains six entries.

## [tit] Counting {#contare}

**Product principle.** If a choice is made up of successive steps, with $n_1$ possibilities for the first, $n_2$ for the second and so on, the overall choices are $n_1n_2\cdots$. The three-digit codes of the radio room are $10\cdot10\cdot10=1000$. It holds when the number of possibilities at each step is always the same, whatever the choice made before.

**Arrangements.** The ordered sequences of $k$ distinct elements chosen from $n$, in number $n(n-1)\cdots(n-k+1)$. The codes with three different digits are $10\cdot9\cdot8=720$. With repetition allowed they become $n^k$.

**Permutations.** The ways of ordering $n$ distinct objects, in number $n!$. Five messages can be queued in $5!=120$ ways. By convention $0!=1$, and the convention makes the formulas consistent.

**Permutations with repetition.** The ways of ordering $n$ objects some of which are equal, obtained by dividing $n!$ by the factorials of the multiplicities. The anagrams of ALLARME are $7!/(2!\,2!)=1260$. Forgetting the division counts the same word several times.

**Combinations.** The subsets of $k$ elements chosen from $n$, without order, in number $\binom nk=\dfrac{n!}{k!\,(n-k)!}$. The teams of three researchers out of nine are 84. The typical mistake is counting the ordered triples, six times as many.

**Combinations with repetition.** The ways of choosing $k$ elements from $n$ types, with repetition allowed and without order, in number $\binom{n+k-1}{k}$; they are counted by the method of stars and bars. Distributing three equal shifts among four operators can be done in $\binom63=20$ ways.

## [tit] The binomial and events {#eventi}

**Binomial coefficient.** The number $\binom nk$, which counts combinations and appears in the expansion of $(a+b)^n$ as the coefficient of $a^{n-k}b^k$. The symmetry $\binom nk=\binom n{n-k}$ holds: choosing who goes in is equivalent to choosing who stays out.

**Pascal’s triangle.** The table of the binomial coefficients, in which every inner number is the sum of the two above it, $\binom nk=\binom{n-1}{k-1}+\binom{n-1}k$. Row $n$ has sum $2^n$, the number of subsets of a set of $n$ elements, and counts the paths of a random walk.

**Sample space.** The set of all the possible outcomes of an experiment; an event is one of its subsets. For two distinguishable dice the space has 36 ordered pairs, and the event “sum 7” contains six of them. Choosing outcomes that are not equally probable, such as the eleven sums, leads to wrong probabilities.

**Complementary event.** The event formed by the outcomes that do not belong to the given event, with probability $P(\bar A)=1-P(A)$. For “at least one” it is almost always best to go through the complement “none”: at least one six in four throws has probability $1-(5/6)^4\approx0.518$.

**Incompatible events.** Events that cannot occur together, that is with empty intersection; for them $P(A\cup B)=P(A)+P(B)$. In general $P(A\cup B)=P(A)+P(B)-P(A\cap B)$. Two incompatible events with positive probabilities are always dependent.

**Classical probability.** The ratio between favourable cases and possible cases, valid when the outcomes are equally probable. Twelve allotments among forty families give each a probability of $12/40$. The formula loses its meaning when equal probability is missing, as in a badly mixed urn.

## [tit] Conditioning {#condizionamento}

**Conditional probability.** The probability of $A$ knowing that $B$ has occurred, $P(A\mid B)=P(A\cap B)/P(B)$, with $P(B)>0$. It narrows the reference group to the outcomes of $B$. Swapping $P(A\mid B)$ and $P(B\mid A)$ is the most frequent mistake: nine storm surges out of ten follow a drop in pressure, and only nine drops out of forty bring a storm surge.

**Independence.** Two events are independent if $P(A\cap B)=P(A)\,P(B)$, that is if knowing that one has occurred leaves the probability of the other unchanged. Two independent alarm stations, with probabilities 0.9 and 0.8 of reporting a storm, both miss it with probability $0.1\cdot0.2=0.02$. Independence is a hypothesis to be justified, and it is lost when the failures have a common cause.

**Total probability.** The probability of an event obtained by adding the contributions of incompatible cases that cover all the possibilities, $P(A)=\sum_iP(A\mid B_i)P(B_i)$. In the mine the probability that a filter is faulty combines the two suppliers with their shares.

**Bayes’ formula.** The rule that inverts conditioning, $P(B\mid A)=P(A\mid B)P(B)/P(A)$. It updates an initial probability in the light of an observation: in the lagoon, every day of sonar without result lowers the probability of the sector explored and raises that of the others.

**Prior probability.** The probability assigned before the observation, also called base rate when it concerns the frequency of a condition in a population. Ignoring it is the mistake of the acceptance test: an accurate test on rare faults produces many false alarms.

**False positive.** A result that signals a condition that is absent, like a storm alarm with a calm sea. Its frequency depends on the accuracy of the test and on the base rate, and it should be distinguished from the probability that an alarm is true.

## [tit] Repeated trials and frequencies {#frequenze}

**Binomial distribution.** The distribution of the number of successes in $n$ independent trials with the same probability $p$, $P(X=k)=\binom nkp^k(1-p)^{n-k}$. It describes the wrong bits in a word of eight bits. It requires independence and constant probability, hypotheses that are lost with errors in bursts.

**Expected value.** The mean of the possible values weighted with their probabilities; for the binomial distribution it is $np$. Christiaan Huygens used it to measure the fairness of a game. The expected value may be a number that is never observed, such as 0.6 faulty filters in a box.

**Relative frequency.** The ratio between the number of times an event has occurred and the number of trials. Two failures out of ten beds give a frequency of 0.2. On a few cases the frequency may be very far from the probability.

**Law of large numbers.** The result, proved by Jacob Bernoulli, by which the relative frequency of an event approaches its probability when the independent trials become many. It concerns the frequencies over many trials and leaves the probability of the next trial unchanged.

**Gambler’s fallacy.** The mistaken idea that after a run of equal outcomes the opposite outcome becomes more probable, so as to “recover the average”. With independent trials the probability stays the same after any run.

**Random walk.** A succession of steps in directions chosen at random; in one dimension, after $n$ steps of length $\ell$ the mean displacement is zero and the typical distance is $\sqrt n\,\ell$. It models the diffusion of the gas in the travertine pools.

## [tit] Data and conclusions {#dati}

**Histogram.** The graph of a frequency distribution grouped into classes, with adjacent rectangles. With classes of different widths the height must be the density, frequency divided by width, so that the area represents the frequency.

**Mean.** The sum of the values divided by their number. It is sensitive to extreme values: a single storm surge shifts the mean of eleven readings by seven centimetres.

**Median.** The central value of the ordered data, or the mean of the two central ones if the data are even in number. It depends only on the order, and resists extreme values; when it lies far from the mean it signals a skewed distribution.

**Mode.** The value, or the class, that appears most often. It is the only measure of position suited to non-numerical data, and it has no meaning when the values are all different.

**Standard deviation.** The square root of the variance, which is the mean of the squares of the deviations from the mean; it is measured in the same units as the data. By squaring the deviations it gives great weight to distant values: two failed beds multiply the standard deviation of the crops by more than four.

**Biased sample.** A sample chosen in such a way that some cases are more likely to enter it than others, for example the readings taken only on calm days or the boulders still standing. The conclusions drawn from a biased sample should be limited to the cases it represents.

## To check the entries {#verifica}

::: esercizio [blocco] Counting with the entries [base]
How many anagrams does the Italian word MAREA, tide, have? How many teams of two people can be formed from six?
>>> soluzione
MAREA has five letters with the A repeated twice: $5!/2!=60$ anagrams. The teams are $\binom62=15$.
:::

::: esercizio [blocco] Mean, median and mode [base]
Work out the mean, median and mode of the values 3, 5, 5, 6, 11.
>>> soluzione
Mean $30/5=6$, median 5, mode 5. The value 11 raises the mean above the median.
:::
