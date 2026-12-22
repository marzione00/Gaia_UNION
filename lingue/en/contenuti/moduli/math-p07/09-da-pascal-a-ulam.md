---
id: m09
titolo: From Pascal to Ulam
sottotitolo: How the ideas of this planet entered mathematics: the interrupted game of Pascal and Fermat with Huygens’ expected value, the regularity of frequencies from Jacob Bernoulli to de Moivre and Laplace, Bayes’ probability of causes, Buffon’s needle and Bertrand’s chords, Markov chains and Pólya’s walk, Shannon’s information with the codes of Kraft and Huffman, and the Monte Carlo method
tipo: scoperta
livello: base
minuti: 35
luogo: sito:spedizione
concetti: expected value and linearity; law of large numbers; central limit theorem; Bayesian updating and predictive probability; Bertrand paradox; Markov chains and stationary distribution; aleatory walk; self-information and entropy; prefix codes and Huffman's algorithm; Monte Carlo method
fonti: Matematica di base, course book, advanced topic P07 “Probabilità, informazione e fenomeni collettivi”; B. Hayes, “First Links in the Markov Chain”, American Scientist 101 (2013); N. Metropolis, “The Beginning of the Monte Carlo Method”, Los Alamos Science 15 (1987); R. Eckhardt, “Stan Ulam, John von Neumann, and the Monte Carlo Method”, Los Alamos Science 15 (1987); I. Pivkina, “Discovery of Huffman Codes”, MAA Convergence; C. E. Shannon, “A Mathematical Theory of Communication”, Bell System Technical Journal 27 (1948)
---
## A choice made with few data {#campo}

Twenty-six years ago six people lived for some months in this camp, to decide where the colony {{colonia}} would arise. They measured the soil, the water and the radiation at a limited number of points, and from the samples they had to deduce which site was the best. Of their modules the bent shells remain, covered with dust. Speranza Cavalcanti brings the class here to tell the story of the ideas met on the planet, and Zelinda Rocchetti asks her to begin from the problem that each idea had to solve.

## An interrupted game {#pascal}

In 1654 Blaise Pascal and Pierre de Fermat exchanged a series of letters about a problem that was going around among gamblers: how to divide the stake of a game interrupted before the end, when one of the players is ahead. Both arrived at the same rule by different roads. The stake is divided in proportion to the probabilities that each would have had of winning if the game had continued. In 1657 Christiaan Huygens published a short treatise on games of dice, in which the value of a bet was calculated as the mean of the winnings weighted with their probabilities: it is the expected value, the first concept with which the class worked in the command node.

## The regularity of frequencies {#bernoulli}

Jacob Bernoulli worked for twenty years on a different question: does a frequency observed in many trials really approach the probability? His answer, a first law of large numbers, came out in 1713 in the “Ars Conjectandi”, published by his nephew Nicolaus eight years after his death. In 1733 Abraham de Moivre, a French Huguenot who lived in London giving private lessons, showed that binomial probabilities, for many trials, follow a bell-shaped curve. Pierre-Simon Laplace extended the result and gathered it in 1812 in the “Théorie analytique des probabilités”; the general version of the central limit theorem was completed only in the twentieth century. In the middle of the nineteenth century Irénée-Jules Bienaymé and then Pafnuty Chebyshev found the inequality on the variance, which makes the proof of Bernoulli’s law short.

## From consequences to causes {#bayes}

Thomas Bayes, an English Presbyterian minister, asked himself how to go back from a number of observed successes to the probability that had produced them. His essay was found among his papers after his death by Richard Price, who presented it to the Royal Society in 1763. Laplace arrived independently at the same idea and turned it into a general method. It is the argument with which Ercolino Sgambati, in the Isca greenhouses, judges a batch of seeds after every germination.

## Needles and chords {#buffon}

Georges-Louis Leclerc, Count of Buffon, naturalist and director of the royal botanical garden in Paris, proposed the problem of the needle thrown on a floor of parallel boards and published it in 1777, in the “Essai d’arithmétique morale”. It was the first example of a probability calculated with geometry, and later some used it to estimate $\pi$ by counting the drops. In 1889 Joseph Bertrand, in his “Calcul des probabilités”, showed with the chords of a circle that the words “at random” are not enough to define a probability when there are infinitely many outcomes. The difficulty was settled in 1933, when Andrey Kolmogorov founded probability on axioms, requiring the space of outcomes and the measure used on it always to be specified.

## Chains and walks {#markov}

Andrey Markov, in St Petersburg, wanted to show that the law of large numbers also holds for trials that depend on one another. In 1906 he introduced the sequences that today bear his name, and in January 1913 he presented to the Academy of Sciences an analysis of the first twenty thousand letters of Pushkin’s “Eugene Onegin”: he classified them into vowels and consonants and showed that the probability of a vowel depends on the preceding letter. Vowels were about 43 per cent. In 1921 George Pólya proved that a walker who moves at random on a grid returns with certainty to the starting point if the grid has one or two dimensions, while in three dimensions there is a positive probability of never returning.

## Measuring information {#shannon}

In 1948 Claude Shannon, an engineer at Bell Laboratories, published “A Mathematical Theory of Communication”. In it he defined the entropy of a source and proved that no code can compress messages, on average, below that threshold. The following year Leon Kraft, in a thesis defended at the Massachusetts Institute of Technology, stated the inequality on the lengths of prefix codes. In 1951 Robert Fano offered the students of his course on information theory a choice: sit the final examination or write a report on the most efficient binary code. David Huffman chose the report and found the algorithm that builds the tree from below, better than the method that Fano himself had worked out with Shannon; he published it in 1952.

## Chance as a tool of calculation {#montecarlo}

In 1946 Stanisław Ulam, convalescing after an illness, was playing solitaire and asked himself with what probability a solitaire laid out with 52 cards came out. The exact calculation was prohibitive, and it occurred to him to play many games and count the successes. He talked about it with John von Neumann, who saw at once how to apply the idea to the diffusion of neutrons, a problem studied at Los Alamos. Nicholas Metropolis proposed the name, Monte Carlo, recalling an uncle of Ulam’s who used to ask relatives for money to go to the casino. The method was born together with the first electronic computers, which made it possible to generate thousands of trials quickly.

## What remains {#bilancio}

Almost every idea was born of a practical problem: an interrupted game, a frequency to be justified, a cause to be deduced, a text to be analysed, a message to be transmitted, a calculation that was too long. Speranza points out that the first expedition, with few samples of soil and water, found itself in front of a question similar to that of Bayes and of Bernoulli: how far one can trust what the data suggest.

## Check questions {#controllo}

::: esercizio The divided stake [base]
Two players play for whoever first wins three games, each won by one of the two with equal probability. The first leads 2 to 1 when play is interrupted. How should the stake be divided according to the rule of Pascal and Fermat?
>>> soluzione
The second wins only by winning the next two games, with probability $\frac14$. The first must receive $\frac34$ of the stake, the second $\frac14$.
:::

::: esercizio Markov’s vowels [base]
Out of twenty thousand letters, about how many were vowels, if they represented 43 per cent?
>>> soluzione
About $0.43\cdot20{,}000=8600$ vowels.
:::

::: esercizio A Buffon estimate [medio]
With needles half as long as the distance between the boards, the probability of crossing is $1/\pi$. If in 1000 drops 320 crossings are counted, what estimate of $\pi$ is obtained?
>>> soluzione
$\pi\approx1000/320=3.125$.
:::
