---
unit: variabili-discrete-3
titolo: Choice of the probability model
sottotitolo: Breaking a count into yes or no questions
volume: Numerantia, galaxy of mathematics
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## The problem {#problema}

::: problema Coupon collector's problem
Every packet of biscuits contains a sticker, chosen at random among six. How many packets must be bought, on average, to complete the set? Six is the minimum. Twelve? Twenty?
:::

Tackled head on, the problem is discouraging: we would have to write the probability of finishing after six, seven, eight packets, and add up a complicated series. There is a short way that does not need the distribution. We break the number we want into simple parts, calculate the mean of each and add them. Linearity guarantees the result even when the parts influence one another. Beside this trick we need a second tool: a few questions to ask in order to understand which distribution describes a count.

## The idea in words {#idea}

::: idea A switch for every possibility
To count how many things happen we give each a switch, worth one if the thing happens and zero otherwise. The count is the sum of the switches that are on. The mean of a switch is simply the probability that it turns on, and the mean of the count is the sum of these probabilities.
:::

It is like asking every tenant of a building whether they are at home, without wondering who goes out with whom. If each is at home half the time, on average half the building is at home, even when families move as a block.

The analogy has two limits.

- The mean ignores the links between tenants, the variance feels them all. If families move as a block the number of people at home swings much more.
- The mean alone leaves open the question about the shape. For the probabilities of the single values we need to know the distribution.

## The guided experiment {#esperimento}

::: previsione Mean number of fixed points
A hundred guests leave their hats at the entrance. On the way out the hats are returned completely at random. How many guests, on average, get their own?
( ) Almost zero.
(x) One.
( ) Ten.
( ) Fifty.
>>> esito
One switch per guest: it turns on with probability $\tfrac1{100}$. The sum of the hundred means is $100\cdot\tfrac1{100}=1$. With a million guests the answer would be the same. The switches are linked, because if ninety-nine have their own hat so has the hundredth, and the mean takes no notice.
:::

::: laboratorio leggi
{"legge":"geometrica","p":0.5,"intervallo":[1,2]}
---
You already have three stickers out of six: every packet brings a new one with probability $\tfrac12$. The geometric distribution says how many packets are needed for the next. Read the mean, then lower $p$ as if the album were filling up, down to $0.1667$ for the last sticker.
:::

With three stickers missing the mean is two packets, and in three cases out of four two are enough. For the last sticker the mean rises to six. The album fills up fast at the beginning and with exasperating slowness at the end: the six mean waits are $1$, $1.2$, $1.5$, $2$, $3$ and $6$, and their sum, $14.7$, is the answer to the problem. The last sticker alone costs as much as the first four together and a little more.

## The formalism {#formalismo}

::: definizione Indicator
The **indicator** of an event $A$ is the variable $\mathbf 1_A$ that equals $1$ if $A$ happens and $0$ otherwise. We have $E(\mathbf 1_A)=P(A)$.
:::

::: legge Expected value of a count
If $N$ is the number of events that happen among $A_1,\dots,A_n$, then $E(N)=P(A_1)+\dots+P(A_n)$, whatever the dependence between the events.
:::

::: lettura The waits of the album
{"w":430,"h":248,"items":[{"t":"rect","vuoto":true,"p":[46,169,40,27],"c":"force","r":3,"parte":"a"},{"t":"text","p":[66,161],"s":"1","size":15,"c":"force","parte":"a"},{"t":"text","p":[66,215],"s":"1st","size":14,"c":"muted"},{"t":"rect","vuoto":true,"p":[106,163.6,40,32.4],"c":"accent","r":3,"parte":"t"},{"t":"text","p":[126,155.6],"s":"1.2","size":15,"c":"accent","parte":"t"},{"t":"text","p":[126,215],"s":"2nd","size":14,"c":"muted"},{"t":"rect","vuoto":true,"p":[166,155.5,40,40.5],"c":"accent","r":3,"parte":"t"},{"t":"text","p":[186,147.5],"s":"1.5","size":15,"c":"accent","parte":"t"},{"t":"text","p":[186,215],"s":"3rd","size":14,"c":"muted"},{"t":"rect","vuoto":true,"p":[226,142,40,54],"c":"accent","r":3,"parte":"t"},{"t":"text","p":[246,134],"s":"2","size":15,"c":"accent","parte":"t"},{"t":"text","p":[246,215],"s":"4th","size":14,"c":"muted"},{"t":"rect","vuoto":true,"p":[286,115,40,81],"c":"accent","r":3,"parte":"t"},{"t":"text","p":[306,107],"s":"3","size":15,"c":"accent","parte":"t"},{"t":"text","p":[306,215],"s":"5th","size":14,"c":"muted"},{"t":"rect","vuoto":true,"p":[346,34,40,162],"c":"force3","r":3,"parte":"z"},{"t":"text","p":[366,26],"s":"6","size":15,"c":"force3","parte":"z"},{"t":"text","p":[366,215],"s":"6th","size":14,"c":"muted"},{"t":"line","p":[30,196,410,196],"c":"ax","w":1.6},{"t":"text","p":[36,237],"s":"mean packets for each new sticker","size":14,"c":"muted","a":"start"}]}
---
$$E(T)=\parte{a}{\frac66}+\frac65+\frac64+\frac63+\frac62+\parte{z}{\frac61}=\parte{t}{14.7}$$

[a] $\tfrac66$ : the first sticker is always new: one packet
[z] $\tfrac61$ : for the last we need exactly that one: probability $\tfrac16$, wait six
[t] $14.7$ : the sum of the six geometric waits
:::

Four questions, in order, are enough to choose the distribution.

1. Is the number of trials fixed beforehand, and are successes counted? Independent trials with the same $p$: binomial.
2. Are successes counted by drawing without replacement, from a small set? Hypergeometric.
3. Do we continue up to the first success? Geometric.
4. Are rare independent events counted over a time or a space? Poisson.

::: definizione Hypergeometric distribution
From $N$ objects, $K$ of them special, $n$ are drawn without replacement. The number $X$ of special objects drawn has $P(X=k)=\dfrac{\binom Kk\binom{N-K}{n-k}}{\binom Nn}$ and mean $n\,\tfrac KN$.
:::

The mean is the same as that of the binomial with $p=\tfrac KN$: the indicators say so, since they ignore the dependence. The variance is smaller by the factor $\tfrac{N-n}{N-1}$, because every draw removes a possibility from the next ones. With $n=N$ everything is drawn, and the uncertainty disappears.

::: approfondimento Counting the absent elements
Indicators also solve problems in which the object to count is an absence. How many different stickers do we have after $m$ packets? Each sticker is missing with probability $\left(\tfrac56\right)^m$, so on average we have $6\left(1-\left(\tfrac56\right)^m\right)$: with twelve packets about $5.3$. The same calculation says how many bird species have been seen after a certain number of sightings, how many different words a text contains, how many places of a table stay empty. Ecologists use it in reverse: from the number of species seen only once they estimate how many remain to be discovered.
:::

## The proofs {#dimostrazione}

**The mean of a count.** $N=\mathbf 1_{A_1}+\dots+\mathbf 1_{A_n}$. By linearity $E(N)=\sum_iE(\mathbf 1_{A_i})$, and $E(\mathbf 1_{A_i})=1\cdot P(A_i)+0\cdot(1-P(A_i))=P(A_i)$. $\square$

**The album of $n$ stickers.** When $j$ are missing, a packet brings a new one with probability $\tfrac jn$, and the wait is geometric with mean $\tfrac nj$. The total has mean $\sum_{j=1}^n\tfrac nj=n\left(1+\tfrac12+\dots+\tfrac1n\right)$. $\square$

**The variance of the hats.** With $I_i$ the indicator of guest $i$, $E(N^2)=\sum_iE(I_i)+\sum_{i\ne j}E(I_iI_j)$. The two guests $i$ and $j$ both have their own hat with probability $\tfrac1{n(n-1)}$, and the ordered pairs are $n(n-1)$. Hence $E(N^2)=1+1=2$ and $\operatorname{Var}(N)=2-1^2=1$. Mean and variance are equal, as in a Poisson distribution with mean one, which $N$ indeed approaches as $n$ grows. $\square$

## Worked examples {#esempi}

::: esempio Mean number of alternations
A fair coin is tossed ten times. On average, how many times does the result change with respect to the previous toss?

**The switches.** One for each pair of neighbouring tosses: there are nine.

**The probability.** Two neighbouring tosses differ with probability $\tfrac12$.

**The mean.** $\tfrac92=4.5$. People who invent a “random” sequence usually put in six or seven, and give themselves away.
:::

::: esempio Probability of a two-number match
On each wheel of the Italian lottery $5$ numbers are drawn from $90$. Whoever plays two numbers wins if both come up, and receives $250$ times the stake. How likely is it, and what does one euro return on average?

**The distribution.** Hypergeometric: $\binom52$ winning pairs out of $\binom{90}{2}$. $\tfrac{10}{4005}=\tfrac1{400.5}$.

**The return.** $\tfrac{250}{400.5}\approx 0.62$ euros for every euro played.

**The comparison.** Roulette returns $0.97$. A large rare prize hides a loss better.
:::

::: esempio Hypergeometric distribution for an inspection
In a batch of $50$ parts $4$ are defective. Five are inspected. How likely is it to find none?

**Exact.** $\dfrac{\binom{46}{5}}{\binom{50}{5}}=\dfrac{46\cdot45\cdot44\cdot43\cdot42}{50\cdot49\cdot48\cdot47\cdot46}\approx 0.647$.

**With the binomial.** $0.92^5\approx 0.659$: close, because five out of fifty is few.

**The reading.** In two cases out of three the batch passes the inspection with four defective parts inside. A small sample sees little.
:::

The program buys packets for twenty thousand albums and compares the mean with the formula.

```python The album, simulated and calculated
import random

def packets(n):
    seen, count = set(), 0
    while len(seen) < n:
        seen.add(int(random.random() * n))
        count += 1
    return count

random.seed(6)
trials = [packets(6) for _ in range(20000)]
mean = sum(trials) / len(trials)
formula = sum(6 / j for j in range(1, 7))
print(f"{mean:.1f} {formula:.1f}")
print("more than 20 packets:", round(sum(t > 20 for t in trials) / 20000, 2))
print("album of 100:", round(sum(100 / j for j in range(1, 101))))
>>> uscita
14.7 14.7
more than 20 packets: 0.15
album of 100: 519
```

An album of a hundred stickers takes more than five hundred packets on average. This is why friends swap.

## Common mistakes {#errori}

::: errore Full distribution computed unnecessarily
If the question asks only for a mean number, indicators avoid almost all the work. The full distribution is needed for questions such as “how likely is it to exceed twenty?”.
:::

::: errore Covariances omitted from the variance
$\operatorname{Var}(N)=\sum\operatorname{Var}(I_i)$ holds for independent events. In the other cases we add the terms with the pairs, as in the calculation of the hats.
:::

::: errore Fixed quantity and random quantity
“Ten tosses, how many heads?” and “how many tosses for ten heads?” look alike. In the first the number of trials is fixed, in the second the number of successes, and the distributions differ.
:::

## Exercises {#esercizi}

::: esercizio Recognition of four distributions [base]
Name the distribution. (a) Telephone calls in an hour to a small office. (b) Aces in five cards from a pack of $52$. (c) Penalties scored out of eight, each with probability $0.75$. (d) Competitions entered until one is won.
>>> soluzione
**(a)** Poisson: many people, each with a small probability of calling.
---
**(b)** Hypergeometric, with $N=52$, $K=4$, $n=5$.
---
**(c)** Binomial with $n=8$, if the shots are independent. **(d)** Geometric, if the probability stays the same.
:::

::: esercizio Pairs with the same birthday [base]
In a class of $30$ people, how many pairs on average celebrate on the same day?
>>> soluzione
**The switches.** One per pair: $\binom{30}{2}=435$, each on with probability $\tfrac1{365}$.
---
**The mean.** $\tfrac{435}{365}\approx 1.19$.
:::

::: esercizio Mean number of inversions [medio]
Ten numbered books are lined up at random. An inversion is a pair in which the larger number comes before the smaller. How many are there on average?
>>> soluzione
**The pairs.** $\binom{10}{2}=45$, and each is inverted with probability $\tfrac12$.
---
**The mean.** $22.5$.
---
**The use.** It is the mean number of neighbour swaps that insertion sort makes: in general $\tfrac{n(n-1)}4$.
:::

::: esercizio Cost of half a collection [medio]
An album has $100$ stickers. How many packets are needed on average to have $50$ different ones? And for the other $50$? Use $1+\tfrac12+\dots+\tfrac1{100}\approx 5.187$ and $1+\tfrac12+\dots+\tfrac1{50}\approx 4.499$.
>>> soluzione
**The first half.** The missing ones go from $100$ to $51$: $100\,(5.187-4.499)\approx 69$ packets.
---
**The second.** $100\cdot 4.499\approx 450$.
---
**The comparison.** More than six times as many for the same number of stickers.
:::

::: esercizio Updates of the maximum in a list [avanzato]
A program runs through a list of $n$ different numbers in random order and keeps the maximum found so far. How many times does it update it, on average, counting the first? Calculate the value for $n=1000$, knowing that $1+\tfrac12+\dots+\tfrac1{1000}\approx 7.485$.
>>> soluzione
**The switch.** At place $k$ there is an update if the number is the largest among the first $k$.
---
**The probability.** The largest of the first $k$ is in each of the $k$ places with the same probability: $\tfrac1k$.
---
**The mean.** $1+\tfrac12+\dots+\tfrac1n$. For a thousand numbers about $7.5$ updates.
---
**The reading.** The same sum as the album. Sporting records too become ever rarer for this reason, with athletes of equal ability.
:::

## Did you get it? {#domande}

::: domanda Linearity without independence
Does the formula $E(N)=\sum P(A_i)$ require the events to be independent?
( ) Yes, otherwise we count twice. | The risk of counting twice concerns the probability of the union; here we want precisely the number of events.
(x) No, it always holds. | It comes from linearity, which has no assumptions.
( ) Only if they are disjoint. | If they were disjoint $N$ would be at most one.
:::

::: domanda Draws without replacement
From an urn with $10$ balls, $5$ white, five are drawn. Compared with drawing with replacement, the number of white balls has:
( ) The same mean and a larger variance. | Every white ball drawn makes the next one less likely, and this curbs the extremes.
( ) A smaller mean. | Every draw, taken alone, gives a white ball with probability $\tfrac12$.
(x) The same mean and a smaller variance. | The factor is $\tfrac{N-n}{N-1}=\tfrac59$.
:::

::: domanda Waiting for the last sticker
A single sticker out of six is missing. Ten useless packets have already been bought. How many more are needed on average?
(x) Six. | The geometric wait has no memory.
( ) Fewer than six, because by now it must come up. | The packets ignore those already opened.
( ) Sixteen. | Sixteen is the mean of the total, including the ten already bought.
:::

## Summary and links {#sintesi}

::: sintesi What to take away
- For a mean number: one indicator per possibility, then we add the probabilities.
- Dependence changes the variance and leaves the mean intact.
- To choose the distribution we ask what is fixed and what is counted.
- Completing a collection of $n$ objects takes $n\left(1+\tfrac12+\dots+\tfrac1n\right)$ trials on average.
:::

**Before this lesson**: [Variance and the main discrete distributions](unit:variabili-discrete-2).

**After this lesson**: [Occupancy, attempts, collisions](unit:variabili-discrete-4).

**Further reading**: M. Mitzenmacher and E. Upfal, *Probability and Computing*, chapter 2; R. L. Graham, D. E. Knuth and O. Patashnik, *Concrete Mathematics*, the chapter on discrete probability.
