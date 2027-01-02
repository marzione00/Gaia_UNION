---
unit: variabili-discrete-1
titolo: Random variables and expected value
sottotitolo: Weights on a rod, a point of balance, and what a ticket is really worth
volume: Numerantia, galaxy of mathematics
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## The problem {#problema}

::: problema Expected winnings of a lottery
At the village fair a hundred tickets are sold at two euros. One wins fifty euros, five win ten euros, the others nothing. What is the fair price of a ticket? And how much can the organiser expect to earn?
:::

The result of a ticket is a number, zero or ten or fifty, chosen by chance with known probabilities. Objects of this kind are everywhere: the points in a match, the defective parts in a box, the attempts before guessing a combination. Two lists are enough to describe them, the possible values and their weights. To sum them up with a single number we need one more idea, which a carpenter knows well: the point where a loaded rod stays balanced.

## The idea in words {#idea}

::: idea The point of balance
Let us mark the possible values on a light rod and hang from each a weight equal to its probability. The rod stays horizontal if it is supported at one precise point: this is the **expected value**. A small weight far away can shift it as much as a large weight nearby.
:::

The expected value is also what we obtain on average by repeating the trial many times. Buying a thousand tickets at a thousand identical fairs, about ten would win fifty euros and about fifty would win ten: a thousand euros in all, one euro per ticket.

The analogy has two limits.

- The pivot of the rod is a point we can touch. The expected value can be a number that never comes up, such as three and a half for a die.
- The balanced rod hides how far away the weights are. Two rods with the same pivot can have their weights gathered at the centre or at the ends, and a second measure is needed to tell them apart.

## The guided experiment {#esperimento}

::: previsione Fair price of a game
A stall pays in euros the score of a die. What price makes the game fair, that is even after a great many plays?
( ) $3$ euros, the central value.
(x) $3.50$ euros.
( ) $6$ euros, because it is possible to win six.
( ) None: it depends on luck.
>>> esito
The six values have the same weight $\tfrac16$, and the mean is $\tfrac{1+2+3+4+5+6}{6}=\tfrac{21}{6}=3.5$. In no single play do we win three and a half euros: the fair price concerns the series, and the single play stays unpredictable.
:::

::: laboratorio leggi
{"legge":"binomiale","n":10,"p":0.3,"intervallo":[3,3]}
---
Ten shots at the basket, each successful three times out of ten. Every bar is the probability of a number of baskets. The green triangle is the pivot. Move $p$ in steps and follow the pivot and the variance.
:::

The pivot is at $10p$: three baskets with $p=0.3$, five with $p=0.5$, nine with $p=0.9$. The variance, which measures how spread out the weights are, behaves differently: $2.1$, then $2.5$, then $0.9$. With an infallible or a disastrous player the result is almost certain; uncertainty is greatest halfway. The most probable value, too, coincides here with the pivot, and its probability is only $0.267$: three times out of four we get something else.

## The formalism {#formalismo}

::: definizione Discrete random variable
A **random variable** $X$ associates a number with every outcome. It is discrete if its values can be listed, $x_1,x_2,\dots$ Its **probability mass function** is $p(x)=P(X=x)$, with $p(x)\ge 0$ and $\sum_x p(x)=1$.
:::

::: definizione Expected value
$E(X)=\sum_x x\,p(x)$, when the sum of the absolute values $\sum_x|x|\,p(x)$ is finite.
:::

::: lettura The rod of the fair
{"w":430,"h":182,"items":[{"t":"rect","p":[50,92,361.0,8],"c":"body","r":4},{"t":"line","p":[62.0,96,62.0,122],"c":"force","w":2,"parte":"z"},{"t":"rect","vuoto":true,"p":[38.0,122,48,44],"c":"force","r":3,"parte":"z"},{"t":"text","p":[62.0,149],"s":"0.94","size":14,"c":"force","parte":"z"},{"t":"text","p":[52.0,83],"s":"0 €","size":15,"c":"force","a":"end","parte":"z"},{"t":"line","p":[129.0,96,129.0,122],"c":"force2","w":2,"parte":"d"},{"t":"rect","vuoto":true,"p":[118.0,122,22,22],"c":"force2","r":3,"parte":"d"},{"t":"text","p":[147.0,139],"s":"0.05","size":14,"c":"force2","a":"start","parte":"d"},{"t":"text","p":[129.0,83],"s":"10 €","size":15,"c":"force2","parte":"d"},{"t":"line","p":[397.0,96,397.0,122],"c":"force3","w":2,"parte":"c"},{"t":"rect","vuoto":true,"p":[390.5,122,13,13],"c":"force3","r":3,"parte":"c"},{"t":"text","p":[383.5,139],"s":"0.01","size":14,"c":"force3","a":"end","parte":"c"},{"t":"text","p":[397.0,83],"s":"50 €","size":15,"c":"force3","parte":"c"},{"t":"arrow","p":[68.7,34,68.7,90],"c":"accent","w":3,"parte":"m"},{"t":"text","p":[78.7,36],"s":"balance at 1","size":14.5,"c":"accent","a":"start","parte":"m"}]}
---
$$E(X)=\parte{z}{0\cdot 0.94}+\parte{d}{10\cdot 0.05}+\parte{c}{50\cdot 0.01}=\parte{m}{1}$$

[z] $0\cdot 0.94$ : ninety-four tickets without a prize: a lot of weight, no shift
[d] $10\cdot 0.05$ : the five ten-euro prizes shift the pivot by half a euro
[c] $50\cdot 0.01$ : the single prize, far and light, shifts it by another half euro
[m] $1$ : the pivot: the mean win of a ticket
:::

A ticket costs two euros and returns one on average. The net gain is $Y=X-2$, with $E(Y)=1-2=-1$. For the organiser the calculation is certain, because all the tickets are sold: the income is $200$ euros and the prizes cost $100$.

| Summary | What it says | What it hides |
|---|---|---|
| expected value | the mean of a long series | how much each trial varies |
| most probable value | the most frequent single outcome | everything else |
| median | the value that splits the probabilities in half | how far away the extremes are |

For the ticket the three summaries are $1$, $0$ and $0$. Whoever buys usually looks at the largest prize, which is a fourth number.

::: approfondimento House edge in roulette
In European roulette the numbers are $37$, from $0$ to $36$, and the red ones $18$. Betting one euro on red we win one euro with probability $\tfrac{18}{37}$ and lose it with probability $\tfrac{19}{37}$: the expected value is $-\tfrac1{37}$, about $-2.7$ cents. Any single evening can end well for the player. The casino, instead, collects hundreds of thousands of bets, and its mean tightens around the expected value: for the house, gambling is an almost predictable business. The same happens to insurance companies. The difference between the two sides lies in the number of trials, and a later lesson explains how fast the mean settles.
:::

## The proofs {#dimostrazione}

**The balance.** Let $m=E(X)$. The sum of the moments about $m$ is $\sum_x(x-m)\,p(x)=\sum_x x\,p(x)-m\sum_x p(x)=m-m\cdot 1=0$. The weights on the right and those on the left compensate, and $m$ is the only point with this property, because about another point $c$ the sum equals $m-c$. $\square$

**The best prediction.** We want to announce a number $c$ before the trial, paying afterwards the square of the error $(X-c)^2$. The mean cost is $\sum_x(x-c)^2p(x)$. Writing $x-c=(x-m)+(m-c)$ and expanding, the cross term is $2(m-c)\sum_x(x-m)p(x)=0$, and what remains is $\sum_x(x-m)^2p(x)+(m-c)^2$. The first term is fixed, the second vanishes for $c=m$. The expected value is the prediction that minimises the mean squared error, and the cost that remains is the **variance** read in the laboratory. $\square$

## Worked examples {#esempi}

::: esempio Fair insurance premium
In a year a house worth $200\,000$ euros burns down with probability one in $2000$. The insurance costs $180$ euros. Is it a bargain?

**The expected loss.** $200\,000\cdot\tfrac1{2000}=100$ euros a year.

**The comparison.** On average we pay $80$ euros more than the risk covered. With the expected value alone we would decline.

**What is missing.** A family has a single house and such a large loss would ruin it: for them the mean over a thousand years is irrelevant. The company has a hundred thousand houses, and for it the mean is almost a certainty. Both sides can gain.
:::

::: esempio Distribution of the maximum of two dice
Two dice are thrown and the higher score, $M$, is kept. What is its mean?

**The weights.** $M\le k$ when both dice are at most $k$: $\tfrac{k^2}{36}$. Hence $P(M=k)=\tfrac{k^2-(k-1)^2}{36}=\tfrac{2k-1}{36}$: $\tfrac1{36},\tfrac3{36},\tfrac5{36},\tfrac7{36},\tfrac9{36},\tfrac{11}{36}$.

**The mean.** $\tfrac{1+6+15+28+45+66}{36}=\tfrac{161}{36}\approx 4.47$.

**The reading.** Being able to choose between two dice is worth almost one extra point compared with a single one.
:::

::: esempio Games with the same mean and different risk
Game A always pays $1$ euro. Game B pays $1000$ euros with probability $\tfrac1{1000}$, otherwise nothing. What sets them apart?

**The mean.** $1$ in both.

**The spread.** In A the variance is $0$. In B it is $(1000-1)^2\cdot\tfrac1{1000}+(0-1)^2\cdot\tfrac{999}{1000}=998.001+0.999=999$.

**The experience.** Playing B a hundred times we are left empty-handed with probability $0.999^{100}\approx 0.905$. The mean promises one euro per play, and nine players out of ten see nothing.
:::

## Common mistakes {#errori}

::: errore Expected value confused with the most probable value
The expected win at the fair is one euro, and no ticket pays one euro. “Expected” means average, in a long series.
:::

::: errore Mean without the weights
$\tfrac{0+10+50}{3}=20$ treats the three prizes as equally probable. Every value must be multiplied by its probability.
:::

::: errore Function applied to the mean
The mean square of a die is $\tfrac{1+4+9+16+25+36}{6}=\tfrac{91}{6}\approx 15.2$, while $3.5^2=12.25$. In general $E(X^2)$ exceeds $E(X)^2$, and the difference is precisely the variance.
:::

## Exercises {#esercizi}

::: esercizio Normalisation of a distribution [base]
$X$ equals $1$, $2$, $3$ with probabilities $0.2$, $0.5$ and $k$. Find $k$, the expected value and the most probable value.
>>> soluzione
**The weight.** $k=1-0.7=0.3$.
---
**The mean.** $0.2+1.0+0.9=2.1$. The most probable value is $2$.
:::

::: esercizio Number of heads in two tosses [base]
Two fair coins are tossed and the heads are counted. Write the probability mass function and calculate the expected value.
>>> soluzione
**The weights.** $P(0)=\tfrac14$, $P(1)=\tfrac12$, $P(2)=\tfrac14$: “one head” gathers two outcomes.
---
**The mean.** $0+\tfrac12+\tfrac24=1$.
:::

::: esercizio Expected return of a bet [medio]
A game returns three times the stake with probability $0.3$, otherwise it keeps it. How much is lost on average by betting $10$ euros? What probability would make the game fair?
>>> soluzione
**The mean return.** $30\cdot 0.3=9$ euros: one euro is lost for every ten bet.
---
**Fairness.** $30p=10$, that is $p=\tfrac13$.
:::

::: esercizio Newsvendor problem [medio]
A newsstand sells $1$, $2$ or $3$ copies of a magazine with probabilities $0.3$, $0.5$, $0.2$. Each copy costs $2$ euros, sells at $5$, and unsold copies are thrown away. How many copies should be ordered?
>>> soluzione
**One copy.** It is always sold: $5-2=3$ euros.
---
**Two copies.** Mean sales $1\cdot 0.3+2\cdot 0.7=1.7$: gain $8.5-4=4.5$.
---
**Three copies.** Mean sales $0.3+1.0+0.6=1.9$: gain $9.5-6=3.5$.
---
**The rule.** Two copies. The third would be sold with probability $0.2$: it yields one euro on average and costs two.
:::

::: esercizio St Petersburg paradox [avanzato]
A coin is tossed until heads comes up. If this happens at toss $k$ the win is $2^k$ euros. What is the mean win? And if the bank owns only $2^{20}$ euros, just over a million, and pays at most those?
>>> soluzione
**Without limits.** $\sum_{k\ge 1}2^k\cdot\tfrac1{2^k}=1+1+1+\dots$: the sum grows without end, and there is no expected value.
---
**With the limit.** The first twenty terms give $20$. All the cases beyond the twentieth, with probability $\tfrac1{2^{20}}$, pay $2^{20}$: another euro. In all $21$ euros.
---
**The reading.** A million euros in the till is worth a fair price of twenty-one euros. The infinity came from wins that nobody can pay.
:::

## Did you get it? {#domande}

::: domanda Meaning of the expected value
A game has an expected value of $2$ euros per play. What can we state?
( ) In every play we win about $2$ euros. | The expected value may be far from every possible win.
( ) After ten plays we shall have $20$ euros. | $20$ is the mean of the total; the actual total varies around it.
(x) Over a great many plays the mean gain approaches $2$ euros. | This is the meaning of the expected value, made precise by the law of large numbers.
:::

::: domanda Change of the expected value
$X$ has expected value $10$. The value $20$, with probability $0.1$, is replaced by $50$. What is the new expected value?
(x) $13$. | The weight $0.1$ moves by $30$, and the pivot by $0.1\cdot 30=3$.
( ) $40$. | The pivot moves by $30$ only if all the weights move.
( ) $10$: what counts is the most probable value. | Every value contributes with its own weight, even if it is rare.
:::

::: domanda Expected value with a rare prize
A game costs $1$ euro and pays $500$ with probability $\tfrac1{400}$. Whom does it favour?
( ) The bank, because almost everyone loses. | Almost everyone loses one euro, and the winner takes away more than the sum lost by the others.
( ) Nobody: it is fair. | It would be fair with a prize of $400$ euros.
(x) The player, on average. | $\tfrac{500}{400}=1.25$ euros returned for every euro spent.
:::

## Summary and links {#sintesi}

::: sintesi What to take away
- A discrete variable is a list of values with their weights, which add up to one.
- The expected value is the point of balance of the weights and the mean of a long series.
- It is the prediction with the smallest mean squared error.
- The same mean can hide very different games: a measure of the spread is needed too.
:::

**Before this lesson**: [Events, rules, independence](unit:probabilita-e-teorema-di-bayes-2).

**After this lesson**: [Variance and the main discrete distributions](unit:variabili-discrete-2).

**Further reading**: F. Mosteller, *Fifty Challenging Problems in Probability*; J. K. Blitzstein and J. Hwang, *Introduction to Probability*, the chapter on expectation.
