---
unit: variabili-discrete-4
titolo: Occupancy, attempts, collisions
sottotitolo: How much space and how much luck a computer needs
volume: Numerantia, galaxy of mathematics
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## The problem {#problema}

::: problema Collisions in a hash table
A program arranges a thousand keys in a thousand drawers. For each key it calculates a drawer number with a rule that looks random, and puts it there. How many drawers stay empty? How many keys end up in company?
:::

This is how the fastest archives in computers work, the hash tables: the place is calculated instead of searched for. The price is collisions. The same question, under other names, returns when messages are spread among servers, when two different files have the same fingerprint, when many blood samples are analysed in one go. The distributions of the previous lessons give numerical answers before the machine is built.

## The idea in words {#idea}

::: idea Rain on the tiles
Throwing objects at random into containers resembles rain on a tiled floor. When as many drops have fallen as there are tiles, some have caught three and many are dry. Chance distributes in clumps, and perfect uniformity is extremely rare.
:::

Each tile receives one drop on average, and the actual number follows almost exactly the Poisson distribution with mean one: a great many drops, each with a tiny probability of falling exactly there.

The analogy has two limits.

- Rain ignores the tiles that are already wet. A program can choose: by looking at two drawers and using the emptier it greatly reduces the clumps.
- A calculation rule is fixed and can be studied by someone who wants to trick it. Chance is a good model as long as no one chooses the keys on purpose.

## The guided experiment {#esperimento}

::: previsione Fraction of empty slots
A thousand random keys in a thousand drawers. How many stay empty, roughly?
( ) None or very few.
( ) About $100$.
(x) About $370$.
( ) About $500$.
>>> esito
A drawer stays empty if all the thousand keys miss it: $\left(1-\tfrac1{1000}\right)^{1000}\approx e^{-1}\approx 0.368$. With one switch per drawer the mean is about $368$. More than a third of the space is unused, while elsewhere the keys crowd together.
:::

::: laboratorio leggi
{"legge":"poisson","m":1,"intervallo":[0,0]}
---
Each bar is the share of drawers with $0,1,2,\dots$ keys. The mean is the number of keys per drawer. Read the share of drawers with two or more keys, then halve the mean, as if the drawers were doubled.
:::

With one key per drawer on average, $0.3679$ of the drawers are empty, the same number have a single key, and $0.2642$ have two or more. Halving the load, the empty ones rise to $0.6065$ and the crowded ones drop to $0.0902$. The extra space buys speed: designers choose the load by looking at these bars, and many libraries enlarge the table when the load exceeds about $0.7$.

## The formalism {#formalismo}

Let $n$ be the objects, $m$ the containers, $c=\tfrac nm$ the **load**.

::: legge Occupancy of a container
If every object chooses a container at random, independently, the number of objects in a fixed container is binomial with $n$ trials and $p=\tfrac1m$. For large $m$ it is close to Poisson with mean $c$, and the mean share of empty containers is $\left(1-\tfrac1m\right)^n\approx e^{-c}$.
:::

::: legge First collision
The probability that $n$ objects all fall in different containers is about $e^{-n^2/(2m)}$, when $n$ is much smaller than $m$. The first collision becomes likely around $n\approx\sqrt m$.
:::

A structure that exploits collisions instead of fearing them is the **Bloom filter**. It is a row of $m$ bits, all zero. To remember a word we turn on the $k$ bits indicated by $k$ different rules. To ask whether a word is present we look at its $k$ bits: if one is off the word is certainly new; if they are all on it has probably been seen before.

::: lettura When the filter is wrong
{"w":430,"h":202,"items":[{"t":"rect","vuoto":true,"p":[22,128,25,30],"c":"body","r":4},{"t":"text","p":[34.5,149],"s":"0","size":15,"c":"muted"},{"t":"rect","vuoto":true,"p":[50,128,25,30],"c":"force","r":4},{"t":"text","p":[62.5,149],"s":"1","size":15,"c":"force"},{"t":"rect","vuoto":true,"p":[78,128,25,30],"c":"force","r":4},{"t":"text","p":[90.5,149],"s":"1","size":15,"c":"force"},{"t":"rect","vuoto":true,"p":[106,128,25,30],"c":"body","r":4},{"t":"text","p":[118.5,149],"s":"0","size":15,"c":"muted"},{"t":"rect","vuoto":true,"p":[134,128,25,30],"c":"force","r":4},{"t":"text","p":[146.5,149],"s":"1","size":15,"c":"force"},{"t":"rect","vuoto":true,"p":[162,128,25,30],"c":"body","r":4},{"t":"text","p":[174.5,149],"s":"0","size":15,"c":"muted"},{"t":"rect","vuoto":true,"p":[190,128,25,30],"c":"body","r":4},{"t":"text","p":[202.5,149],"s":"0","size":15,"c":"muted"},{"t":"rect","vuoto":true,"p":[218,128,25,30],"c":"force","r":4},{"t":"text","p":[230.5,149],"s":"1","size":15,"c":"force"},{"t":"rect","vuoto":true,"p":[246,128,25,30],"c":"force","r":4},{"t":"text","p":[258.5,149],"s":"1","size":15,"c":"force"},{"t":"rect","vuoto":true,"p":[274,128,25,30],"c":"body","r":4},{"t":"text","p":[286.5,149],"s":"0","size":15,"c":"muted"},{"t":"rect","vuoto":true,"p":[302,128,25,30],"c":"force","r":4},{"t":"text","p":[314.5,149],"s":"1","size":15,"c":"force"},{"t":"rect","vuoto":true,"p":[330,128,25,30],"c":"body","r":4},{"t":"text","p":[342.5,149],"s":"0","size":15,"c":"muted"},{"t":"rect","vuoto":true,"p":[358,128,25,30],"c":"force","r":4},{"t":"text","p":[370.5,149],"s":"1","size":15,"c":"force"},{"t":"rect","vuoto":true,"p":[386,128,25,30],"c":"body","r":4},{"t":"text","p":[398.5,149],"s":"0","size":15,"c":"muted"},{"t":"text","p":[110,38],"s":"word seen","size":15,"c":"accent","parte":"k"},{"t":"arrow","p":[110,50,62.5,124],"c":"accent","w":2.4,"parte":"k"},{"t":"arrow","p":[110,50,146.5,124],"c":"accent","w":2.4,"parte":"k"},{"t":"arrow","p":[110,50,258.5,124],"c":"accent","w":2.4,"parte":"k"},{"t":"text","p":[300,38],"s":"new word","size":15,"c":"force3","parte":"v"},{"t":"arrow","p":[300,50,202.5,124],"c":"force3","w":2.4,"parte":"v"},{"t":"arrow","p":[300,50,314.5,124],"c":"force3","w":2.4,"parte":"v"},{"t":"arrow","p":[300,50,370.5,124],"c":"force3","w":2.4,"parte":"v"},{"t":"text","p":[214,186],"s":"one bit off is enough to say “new”","size":14,"c":"muted"}]}
---
$$P(\text{false yes})\approx\Big(1-\parte{v}{e^{-kn/m}}\Big)^{\parte{k}{k}}$$

[v] $e^{-kn/m}$ : the probability that a bit is still off after $kn$ switchings
[k] $k$ : the bits to check: they must all be on by chance
:::

With ten bits per word and $k=7$ the errors are about eight in a thousand: $\left(1-e^{-0.7}\right)^7\approx 0.0082$. The words themselves, of any length, can be thrown away. Browsers have used filters of this kind to recognise dangerous addresses in an instant, checking in full only the few that were flagged.

| Question | Distribution | Number to remember |
|---|---|---|
| empty drawers at load $1$ | Poisson, mean $1$ | $37\%$ |
| first collision | birthdays | $n\approx 1.2\sqrt m$ |
| transmissions until success | geometric | $\tfrac1p$ |
| places for peak traffic | Poisson, tail | mean plus $2$ or $3$ square roots of the mean |

::: approfondimento Distribution of the bombs on London
During the bombing of 1944 many Londoners were convinced that the missiles preferred certain districts. After the war R. D. Clarke divided the southern area of the city into $576$ equal squares and counted $537$ hits, on average $0.93$ per square. The Poisson distribution predicted $227$ untouched squares, $211$ hit once, $99$ twice, $31$ three times and about ten more often; the counts were $229$, $211$, $93$, $35$ and $8$. The clumps were those of pure chance: the missiles were incapable of aiming at a district. The human eye sees patterns in random blots, and comparison with a distribution is the way to defend ourselves.
:::

## The proofs {#dimostrazione}

**The empty ones.** A container is missed by one object with probability $1-\tfrac1m$, by all with probability $\left(1-\tfrac1m\right)^n$. The indicators give on average $m\left(1-\tfrac1m\right)^n$ empty ones, and $\left(1-\tfrac1m\right)^m\to e^{-1}$. $\square$

**The first collision.** All different: $\prod_{k=0}^{n-1}\left(1-\tfrac km\right)$. With $1-x\approx e^{-x}$ the product is about $e^{-n(n-1)/(2m)}$. It equals $\tfrac12$ when $n^2\approx 2m\ln 2$, that is $n\approx 1.18\sqrt m$. $\square$

**The best number of rules.** Let $q=e^{-kn/m}$ be the share of bits off, so $k=-\tfrac mn\ln q$. The error is $(1-q)^k$, and its logarithm $k\ln(1-q)=-\tfrac mn\ln q\,\ln(1-q)$. The product $\ln q\,\ln(1-q)$ is symmetric when $q$ and $1-q$ are swapped, and reaches its maximum at $q=\tfrac12$. The best choice is therefore $k=\tfrac mn\ln 2$, with half the bits on. With ten bits per word $k\approx 6.9$. $\square$

## Worked examples {#esempi}

::: esempio Dimensioning of a switchboard
A switchboard receives three calls a minute on average, and each lasts one minute. How many lines are needed so that the traffic of a minute exceeds them less than one time in a hundred?

**The distribution.** Poisson with mean $3$: we need the smallest $c$ with $P(X\le c)\ge 0.99$.

**The values.** $P(X\le 7)\approx 0.988$ and $P(X\le 8)\approx 0.996$: eight lines.

**The reading.** With three lines, as many as the mean, the traffic would exceed them one time in three. Sizing on the mean is the commonest mistake.
:::

::: esempio Reliability with repeated attempts
A message arrives with probability $0.9$. The program tries again up to a maximum of three sendings. How likely is it to fail completely, and how many sendings does it make on average?

**The failure.** $0.1^3=0.001$.

**The sendings.** The first is always there, the second one time in ten, the third one in a hundred: $1+0.1+0.01=1.11$.

**The reading.** Eleven hundredths of extra traffic take reliability from nine tenths to nine hundred and ninety-nine thousandths, if the errors are independent. If the network is down, trying again at once is of little use: it is better to wait longer and longer between attempts.
:::

::: esempio Collisions between $64$-bit fingerprints
An archive identifies a billion files with fingerprints of $64$ bits. How likely is it that two different files have the same fingerprint? And with $128$ bits?

**With 64.** $m=2^{64}\approx 1.8\cdot 10^{19}$ and $\tfrac{n^2}{2m}\approx\tfrac{10^{18}}{3.7\cdot 10^{19}}\approx 0.027$: almost three cases in a hundred.

**With 128.** $\tfrac{10^{18}}{6.8\cdot 10^{38}}\approx 1.5\cdot 10^{-21}$: negligible.

**The rule.** A fingerprint of $b$ bits stands up to about $2^{b/2}$ objects before collisions become likely.
:::

A real Bloom filter, with a thousand words and ten bits per word, tested on ten thousand words never seen.

```python A Bloom filter
from hashlib import sha256
from math import exp

M, K, N = 10_000, 7, 1000
bit = bytearray(M)

def places(word):                      # K positions taken from the hash
    h = sha256(word.encode()).digest()
    return [int.from_bytes(h[4 * i:4 * i + 4], "big") % M for i in range(K)]

for i in range(N):
    for p in places(f"w{i}"):
        bit[p] = 1

false_yes = sum(all(bit[p] for p in places(f"x{i}")) for i in range(10_000))
print("missed:", sum(not all(bit[p] for p in places(f"w{i}")) for i in range(N)))
print("bits on:", round(sum(bit) / M, 3))
print("false yes:", false_yes / 10_000, "predicted:", round((1 - exp(-K * N / M)) ** K, 4))
>>> uscita
missed: 0
bits on: 0.501
false yes: 0.0084 predicted: 0.0082
```

No stored word is lost, half of the bits are on, and the errors are those predicted by the formula.

## Common mistakes {#errori}

::: errore Dimensioning based on the mean
The mean says how much work arrives in a year. The service jams in the minutes above the mean, which are almost half. We design by looking at the tail of the distribution.
:::

::: errore Uniformity expected from chance
A distribution without clumps is suspicious. True chance leaves gaps and clusters, and the Poisson distribution says how many.
:::

::: errore Collision with a fixed element and any collision
That a fixed file has a twin among $n$ is an event of probability about $\tfrac nm$. That any two coincide has probability about $\tfrac{n^2}{2m}$, much larger.
:::

## Exercises {#esercizi}

::: esercizio Occupancy with half as many keys [base]
In $1000$ drawers $500$ keys are placed at random. How many stay empty on average? How many contain exactly one key?
>>> soluzione
**The empty ones.** Load $0.5$: $1000\,e^{-0.5}\approx 607$.
---
**With one key.** $1000\cdot 0.5\,e^{-0.5}\approx 303$.
:::

::: esercizio Redundancy for high availability [base]
A server is reachable with probability $0.99$. How many independent servers are needed for at least one to be reachable with probability $0.99999$?
>>> soluzione
**The condition.** $0.01^k\le 0.00001$, that is $10^{-2k}\le 10^{-5}$.
---
**The number.** $k\ge 2.5$: three servers.
:::

::: esercizio Dimensioning of a Bloom filter [medio]
With the best choice of $k$ the error of a Bloom filter is $\left(\tfrac12\right)^k$ with $k=\tfrac mn\ln 2$. How many bits per word are needed for an error of $1\%$? How much memory for a million words?
>>> soluzione
**The rules.** $2^{-k}=0.01$: $k=\log_2 100\approx 6.64$.
---
**The bits.** $\tfrac mn=\tfrac{k}{\ln 2}\approx\tfrac{6.64}{0.693}\approx 9.6$.
---
**The memory.** $9.6$ million bits, about $1.2$ megabytes, whatever the length of the words.
:::

::: esercizio Pooled sample testing [medio]
A disease affects two people in a hundred. The samples of ten people are mixed and a single analysis is made; if it is positive all ten are analysed. How many analyses are needed on average per group?
>>> soluzione
**The positive group.** $1-0.98^{10}\approx 0.183$.
---
**The mean.** $1+10\cdot 0.183=2.83$ analyses instead of ten: a saving of $72\%$.
---
**The history.** The idea is Robert Dorfman's, who proposed it in 1943 for examining recruits.
:::

::: esercizio Optimal group size [avanzato]
In the previous problem, what group size $g$ minimises the mean number of analyses per person? Find also an approximate rule for a small frequency $p$.
>>> soluzione
**The function.** $f(g)=\tfrac1g+1-(1-p)^g$.
---
**The approximation.** For small $gp$, $1-(1-p)^g\approx gp$, and $\tfrac1g+gp$ is smallest for $g=\tfrac1{\sqrt p}$. With $p=0.02$: $g\approx 7.1$.
---
**The exact values.** $f(7)\approx 0.2747$, $f(8)\approx 0.2742$, $f(9)\approx 0.2774$: the best is $8$.
---
**The reading.** Around the minimum the curve is flat, so seven, eight or nine do almost equally well.
:::

## Did you get it? {#domande}

::: domanda Error types of a Bloom filter
A Bloom filter answers that a word is new. What can we conclude?
(x) It is certainly new. | If it had been inserted, all its bits would be on, and a bit that is on stays on.
( ) It is probably new. | The uncertainty concerns the opposite answer, “already seen”.
( ) Nothing, because the filter can be wrong. | It errs in one direction only.
:::

::: domanda Doubling the fingerprint length
A fingerprint goes from $32$ to $64$ bits. The number of objects that can be handled before a likely collision:
( ) Doubles. | It is the bits that double; the number of possible fingerprints is squared.
(x) Goes from about $2^{16}$ to about $2^{32}$. | It is the square root of the number of possible fingerprints.
( ) Goes from $2^{32}$ to $2^{64}$. | These are the possible fingerprints; the collision comes much earlier.
:::

::: domanda Saturation of a switchboard
With a mean of three calls a minute and three lines, how often does the traffic of a minute exceed the lines?
( ) Never, because the mean is three. | The mean hides the more crowded minutes.
( ) About two times in three. | This is the probability of having at most three calls.
(x) About one time in three. | $1-P(X\le 3)\approx 1-0.647=0.353$.
:::

## Summary and links {#sintesi}

::: sintesi What to take away
- Objects at random in containers: Poisson occupancy, with mean equal to the load.
- The first collision comes around the square root of the number of containers.
- A Bloom filter trades memory for a small probability of error, in one direction only.
- We design on the tail of the distribution, after checking that the events really are independent.
:::

**Before this lesson**: [Choice of the probability model](unit:variabili-discrete-3).

**After this lesson**: [Probability density](unit:variabili-continue-1).

**Further reading**: M. Mitzenmacher and E. Upfal, *Probability and Computing*, chapter 5; W. Feller, *An Introduction to Probability Theory and Its Applications*, volume 1, chapter VI.
