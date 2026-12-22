---
id: m09
titolo: From the interrupted game to the law of large numbers
sottotitolo: [sottotitolo] At the first expedition’s observatory, the history of the calculus of probability: the problem of points from Pacioli to Pascal and Fermat, the dice of the chevalier de Méré, Huygens’ treatise, Jacob Bernoulli’s law of large numbers, de Moivre’s curve, Bayes’ essay and Graunt’s mortality tables
tipo: scoperta
livello: base
minuti: 30
luogo: sito:osservatorio
concetti: classical probability; binomials and Pascal's triangle; relative frequency and the law of large numbers; Bayes' formula; binomial distribution; mean, median and mode
fonti: [fonti] Matematica di base, course book, chapter “Combinatoria, probabilità e statistica”, paragraphs “Modelli di probabilità”, “Condizionamento e indipendenza”, “Prove ripetute e modello binomiale” and “Probabilità teorica e frequenza osservata”; Luca Pacioli, Summa de arithmetica, geometria, proportioni et proportionalità, Venice 1494; Girolamo Cardano, Liber de ludo aleae, in the first volume of the Opera omnia, Lyon 1663; letters of Blaise Pascal and Pierre de Fermat of 1654, in Fermat’s Varia opera, Toulouse 1679; Christiaan Huygens, De ratiociniis in ludo aleae, 1657; Jacob Bernoulli, Ars conjectandi, Basel 1713; Thomas Bayes, An essay towards solving a problem in the doctrine of chances, Philosophical Transactions, volume 53, 1763; John Graunt, Natural and political observations made upon the bills of mortality, London 1662
c-dm1: 1-pow(5/6,4)
c-dm2: 1-pow(35/36,24)
---
## [tit] The collapsed observatory {#osservatorio}

The Observatorium Paora was built by the first expedition, and was left when the colony {{colonia}} had its own. From here the length of the year was measured, {{year|0}} Earth days, and the distance from the star. The dome has collapsed and the telescope has been taken to the colony; the pillars and a stone table remain. Leopoldo Cicognani, who in the radio room keeps the statistics of the communications, brings Annunziata Varchi’s class here to tell how the calculus of probability was born. He chooses the observatory for a precise reason: astronomers were among the first to ask themselves how to combine many imperfect measurements of the same quantity.

## [tit] An interrupted game {#posta}

The oldest problem in the story is the problem of points, that of the interrupted game. Two players stake the same sum on a series of games: the stake is won by the first to reach a fixed number of victories. The match is interrupted before the end. How should the stake be divided? Luca Pacioli discussed the problem in the Summa of 1494, and proposed dividing it in proportion to the games already won. Cardano and Tartaglia criticised his solution, without arriving at a convincing rule. The defect of Pacioli’s proposal is that it looks at the past: a fair division must take account of what each player still needs in order to win.

Leopoldo proposes an example. The series is won with three victories; Selma has two, Aldo one, and the match stops. Pacioli’s rule would give Selma two thirds of the stake. To win, Aldo must win the next two games; Selma leaves him that possibility with probability $\tfrac12\cdot\tfrac12=\tfrac14$. Selma therefore has three chances in four of winning, and the fair division assigns her three quarters of the stake.

## [tit] Galileo and the three dice {#galileo}

Between Cardano and Pascal stands a short text by Galileo Galilei, Sopra le scoperte dei dadi, probably composed around 1620 and published only in the eighteenth century. Players had noticed that, when three dice are thrown, the sum 10 came up a little more often than the sum 9, although both are obtained with six ways of writing the number as a sum of three faces. Galileo showed that the ways have to be counted on ordered triples: the equally probable triples are 216, and the sum 10 collects 27 of them, the sum 9 only 25. A decomposition such as $3+3+3$ corresponds to a single triple, while $1+2+6$ produces six of them. It is the same mistake that Ippolito found in the register of the Excubitorium Ismar, where the sums of two dice were treated as equally probable.

## [tit] Pascal and Fermat {#lettere}

In 1654 Antoine Gombaud, chevalier de Méré, submitted to Blaise Pascal some questions about gambling, among them the problem of points. Pascal wrote about it to Pierre de Fermat, and the letters that the two exchanged between July and October of that year are considered the birth certificate of the calculus of probability. Fermat imagined playing in any case all the games that might still be needed, even when the series ends earlier: in Leopoldo’s example they are two, with four equally probable outcomes, and Selma wins in three. Pascal reasoned backwards, starting from the situations close to the end and assigning to each situation the mean value of the two that may follow it; for the general cases he used the arithmetical triangle that in many countries bears his name and in Italy that of Tartaglia.

A dice problem is also attributed to the chevalier. Betting on at least one six in four throws of a die was advantageous; betting on at least one double six in twenty-four throws of two dice seemed equivalent to him, and yet he lost. The calculation goes through the complement: the first probability is $1-(5/6)^4\approx{{dm1|3}}$, the second $1-(35/36)^{24}\approx{{dm2|3}}$. The difference is small, and many games are needed for it to emerge from experience.

## [tit] Huygens, Bernoulli and de Moivre {#trattati}

Christiaan Huygens, who in Paris had heard about the letters without being able to read them, published in 1657 the De ratiociniis in ludo aleae, the first printed treatise on the subject: in it he introduced the expected value of a game as a measure of its fairness. Cardano’s treatise, written in the previous century, came out only in 1663, long after its author’s death, and had little influence.

Jacob Bernoulli worked for twenty years on the Ars conjectandi, published in Basel in 1713, eight years after his death. The book contains the first proof of the law of large numbers: when a trial with a fixed probability is repeated many times, the relative frequency of success approaches the probability, in the sense that the probability of a deviation greater than a chosen threshold becomes as small as we like. In this result Bernoulli saw the bridge between the probabilities calculated on games and those obtained from observation, where equally probable cases are missing.

Abraham de Moivre, in 1733, studied the binomial distribution for a large number of trials and showed that its probabilities are arranged along a bell-shaped curve, the same that today is called normal or Gaussian. The result gave a practical way of estimating how far the observed frequency can depart from the expected one.

## [tit] Bayes and causes {#bayes}

Thomas Bayes, a Presbyterian minister who died in 1761, left among his papers an essay that his friend Richard Price read to the Royal Society in December 1763 and had printed in the Philosophical Transactions. The essay faced the inverse question: having observed some successes and some failures, what can be said about the unknown probability that produced them? From that question comes the formula that today bears his name, and which Pierre-Simon Laplace developed independently and systematically in the following decades, up to the Théorie analytique des probabilités of 1812.

## [tit] Counting London’s dead {#graunt}

While Pascal and Fermat were discussing games, statistics was being born elsewhere. John Graunt, a London merchant, studied the city’s weekly bills of mortality and in 1662 published the Natural and political observations: in them he counted the causes of death, noted that more boys than girls were born, estimated the population of London and built a first table of survival at different ages. The probabilities of games and the frequencies of registers met in the following century, when insurance companies and astronomers needed both: Adrien-Marie Legendre in 1805 and Carl Friedrich Gauss in 1809 published the method of least squares, which combines many imperfect observations of a planet into a single estimate.

## What remains {#bilancio}

Probability was born of questions of fairness: how to divide a stake, which bet is worth making. Pascal and Fermat’s answer looked at the future cases still possible, counted with the arithmetical triangle. Huygens gave the expected value its form, Bernoulli proved that the frequency approaches the probability, de Moivre measured how far it can depart from it, Bayes turned the question round, from the observed effects back to their causes. Graunt showed that the registers of a city follow regularities too. Leopoldo ends by recalling that the registers of the radio room of {{colonia}} descend directly from Graunt’s bills.

## Check questions {#controllo}

::: esercizio [blocco] A match further from the end [base]
The series is won with four victories; Selma has three, Aldo two. How should the stake be divided?
>>> soluzione
Aldo must win two games in a row: probability $1/4$. Three quarters of the stake go to Selma, one quarter to Aldo.
:::

::: esercizio [blocco] The chevalier’s dice [base]
What is the probability of obtaining at least one six in three throws of a die? Is the bet worth making?
>>> soluzione
$1-(5/6)^3=1-125/216=91/216\approx0.421$. The probability is less than a half, and the even bet is unfavourable.
:::

::: esercizio [blocco] Fermat’s method [base]
With the three-victory series, Selma has one and Aldo none. Using Fermat’s method, how many games should be imagined and what division is obtained?
>>> soluzione
Selma needs two victories, Aldo three: within at most four games the series ends. The $2^4=16$ outcomes are equally probable; Aldo wins if he obtains at least three victories out of four, in $\binom43+\binom44=5$ cases. $11/16$ of the stake go to Selma, $5/16$ to Aldo.
:::
