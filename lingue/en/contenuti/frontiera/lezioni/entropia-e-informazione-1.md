---
unit: entropia-e-informazione-1
titolo: Surprise and entropy
sottotitolo: Measuring surprise, and finding out that it is measured in yes-or-no questions
volume: Numerantia, galaxy of mathematics
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## The problem {#problema}

::: problema Binary questions and logarithm
I am thinking of a number between $1$ and $100$ and I answer only yes or no. How many questions do you need, in the worst case? And if you knew that nine times out of ten I think of $7$, what would you ask first?
:::

In the first game it pays to halve: “is it greater than $50$?”. Every answer removes half of the possibilities, and seven questions are enough, because $2^7=128$. In the second game the best question is “is it $7$?”, and almost always the game ends there. The possible numbers are the same hundred; what has changed is how much there is to discover. This lesson builds the quantity that measures that “how much”, entropy, and measures it in questions.

## The idea in words {#idea}

::: idea Surprise counts the halves
An event of probability $\tfrac12$ carries one unit of information, one **bit**: the answer to a balanced question. An event of probability $\tfrac14$ carries two, one of probability $\tfrac18$ carries three. Surprise counts how many times certainty has been halved. **Entropy** is the mean surprise: how much we expect to learn by looking at the result.
:::

An editor chooses headlines in the same way. “The Sun will rise tomorrow” is worth nothing, because everybody knew. “Total eclipse tomorrow” is worth the front page. The weight of a piece of news grows with its improbability.

The analogy has two limits.

- The editor also weighs importance. Entropy ignores meaning: the number drawn in a lottery and the result of a clinical test are worth the same if they have the same probability.
- Surprise depends on the reader. The probabilities describe what an observer knows, and for whoever has already heard the news the surprise is zero.

## The guided experiment {#esperimento}

::: previsione Information of a biased coin
A coin gives heads nine times out of ten, and you know it. How much information does each toss carry on average, compared with a fair coin that carries one bit?
( ) One bit: the possible results are still two.
( ) About $0.9$ bits.
(x) About $0.47$ bits.
( ) About $0.1$ bits.
>>> esito
Heads surprises little, $0.15$ bits, and happens often. Tails surprises a lot, $3.32$ bits, and happens rarely. The mean is $0.9\cdot 0.15+0.1\cdot 3.32\approx 0.47$. A thousand tosses of this coin can be told in about $470$ binary digits.
:::

::: laboratorio entropia
{"p":[4,2,1,1]}
---
The four symbols have probabilities $\tfrac12$, $\tfrac14$, $\tfrac18$ and $\tfrac18$. What is the shortest questioning strategy? Read it in the tree, going down from the top. Then make the weights equal and watch what happens to the entropy.
:::

With the starting weights we ask first “is it A?”, then “is it B?”, then “is it C?”. The mean is $\tfrac12\cdot1+\tfrac14\cdot2+\tfrac14\cdot3=1.75$ questions, equal to the entropy. With four equally likely symbols we always need two, the maximum. As one weight approaches the whole total the entropy drops to zero: when the result is certain, looking at it teaches nothing.

## The formalism {#formalismo}

::: definizione Surprise and entropy
The **surprise** of an event of probability $p$ is $s(p)=\log_2\dfrac1p$ bits. The **entropy** of a variable that takes the values $x_i$ with probabilities $p_i$ is the mean surprise: $H(X)=\sum_ip_i\log_2\dfrac1{p_i}$. The terms with $p_i=0$ are zero.
:::

The logarithm to base $2$ answers the question “how many times must I double $1$ to reach this number?”. For probabilities it counts the times we must halve.

::: lettura Entropy is an area
{"w":400,"h":264,"items":[{"t":"line","p":[38,222,364,222],"c":"muted","w":1.6},{"t":"rect","p":[44,164,155.0,58],"c":"force","r":2,"parte":"t"},{"t":"line","p":[44,230,196.0,230],"c":"force","w":4,"parte":"p"},{"t":"text","p":[121.5,252],"s":"½","size":18,"c":"force","parte":"p"},{"t":"text","p":[121.5,156],"s":"1 bit","size":16,"c":"force2","parte":"s"},{"t":"rect","p":[199.0,106,77.5,116],"c":"force2","r":2,"parte":"t"},{"t":"line","p":[199.0,230,273.5,230],"c":"force","w":4,"parte":"p"},{"t":"text","p":[237.8,252],"s":"¼","size":18,"c":"force","parte":"p"},{"t":"text","p":[237.8,98],"s":"2 bits","size":16,"c":"force2","parte":"s"},{"t":"rect","p":[276.5,48,38.8,174],"c":"force3","r":2,"parte":"t"},{"t":"line","p":[276.5,230,312.2,230],"c":"force","w":4,"parte":"p"},{"t":"text","p":[295.9,252],"s":"⅛","size":18,"c":"force","parte":"p"},{"t":"text","p":[295.9,40],"s":"3","size":16,"c":"force2","parte":"s"},{"t":"rect","p":[315.2,48,38.8,174],"c":"accent","r":2,"parte":"t"},{"t":"line","p":[315.2,230,351.0,230],"c":"force","w":4,"parte":"p"},{"t":"text","p":[334.6,252],"s":"⅛","size":18,"c":"force","parte":"p"},{"t":"text","p":[334.6,40],"s":"3","size":16,"c":"force2","parte":"s"}]}
---
$$H(X)=\parte{t}{\sum_i}\;\parte{p}{p_i}\;\parte{s}{\log_2\frac1{p_i}}$$

[p] $p_i$ : the base of the rectangle: how often it happens
[s] $\log_2\tfrac1{p_i}$ : the height: how much it surprises, in bits
[t] $\sum_i$ : the area of all the rectangles together
:::

Two facts guide every calculation. Entropy lies between zero and $\log_2n$, where $n$ is the number of possible values. It is zero when one value is certain, and reaches $\log_2n$ when the values are equally likely.

| Phenomenon | Values | Entropy in bits |
|---|---|---|
| fair coin | $2$ | $1$ |
| coin $90\%$, $10\%$ | $2$ | $0.47$ |
| die | $6$ | $2.58$ |
| eight random letters out of $26$ | $26^8$ | $37.6$ |
| rain in a desert, $1\%$ | $2$ | $0.08$ |

The table shows the difference between surprise and entropy. In the desert rain, when it comes, surprises by $6.6$ bits. The weather forecast there, on average, teaches very little.

::: approfondimento Origin of the term entropy
Claude Shannon introduced this measure in 1948, while studying Bell's telephones. The same formula had appeared seventy years earlier in the physics of Boltzmann and Gibbs, where it counts the microscopic ways in which a gas can present itself: hence the name. The link is substantial. The entropy of a gas, divided by a constant, is the information missing to someone who knows only its temperature, volume and pressure. Shannon added an operational reading, surprising for physicists: that number is the smallest quantity of digits with which to describe the result, and the third lesson of the station proves it.
:::

## The proofs {#dimostrazione}

**Why the logarithm.** We ask three things of surprise: that it decreases when $p$ grows, that it is zero for $p=1$, and that for independent events it adds up, $s(pq)=s(p)+s(q)$. From the third follows $s(p^n)=n\,s(p)$ for every whole $n$, then for every rational exponent, and by monotonicity for every real exponent. Writing $p=2^{-u}$ with $u=\log_2\tfrac1p$ we get $s(p)=u\,s\!\left(\tfrac12\right)$. Setting $s\!\left(\tfrac12\right)=1$ is the choice of the unit, the bit. $\square$

**The minimum number of questions in the worst case.** With $k$ yes-or-no answers the possible sequences are at most $2^k$. If two different numbers produce the same sequence, the questions confuse them. Hence $2^k\ge n$, that is $k\ge\log_2n$. For $n=100$ we have $\log_2100\approx 6.64$, and $7$ questions are needed. $\square$

## Worked examples {#esempi}

::: esempio Fault search with the fewest tests
One of eight computers has broken down. Experience gives probabilities $\tfrac12$, $\tfrac14$, $\tfrac18$, $\tfrac1{16}$ to the first four and $\tfrac1{64}$ to each of the others. How many checks are needed on average, if each check can rule out a whole group?

**Without using experience.** Eight cases, three halvings: always $3$ checks.

**The entropy.** $\tfrac12\cdot1+\tfrac14\cdot2+\tfrac18\cdot3+\tfrac1{16}\cdot4+4\cdot\tfrac1{64}\cdot6=2$ bits.

**The strategy.** We check the first, then the second, the third, the fourth; if they are all healthy four equal cases remain, and two more checks are enough. Mean: $2$. Knowing where machines break saves a third of the work.
:::

::: esempio Twelve-coin problem
Among twelve identical coins one is false, lighter or heavier. With a two-pan balance, how many weighings are needed at least?

**What we are looking for.** Twelve coins times two possibilities: $24$ cases, $\log_224\approx 4.58$ bits.

**What a weighing gives.** Three results: left, right, balance. At most $\log_23\approx 1.58$ bits.

**The calculation.** $\tfrac{4.58}{1.58}\approx 2.89$: two weighings are impossible, and three are just enough. The first must have three equally likely outcomes: four coins against four.
:::

The program measures the entropy of a text by counting its letters, and compares it with that of letters all equally frequent.

```python The entropy of letters
from collections import Counter
from math import log2

def entropy(text):
    count = Counter(text)
    n = len(text)
    return sum(k / n * log2(n / k) for k in count.values())

sentences = [
    "in the middle of the field grows an oak",
    "aaaaaaaaaaaaaaab",
    "abcdefghijklmnop",
]
for f in sentences:
    f = f.replace(" ", "")
    letters = len(set(f))
    print(f"{entropy(f):.3f} bits out of a maximum of {log2(letters):.3f}")
>>> uscita
3.849 bits out of a maximum of 4.000
0.337 bits out of a maximum of 1.000
4.000 bits out of a maximum of 4.000
```

The sentence uses some letters more than others and stays below the maximum. The second line is almost predictable, the third reaches four bits.

## Common mistakes {#errori}

::: errore Entropy confused with disorder
A desk buried in paper can have very low entropy for someone who knows where every sheet is. The quantity belongs to a probability distribution, that is to a state of knowledge.
:::

::: errore Logarithm of the number of cases
$\log_2n$ holds only with equally likely cases. With different probabilities it is an upper bound, often very far away: a coin that gives heads ninety-nine times out of a hundred has two cases and $0.08$ bits.
:::

::: errore Bits of information and binary digits
A file can take up eight million binary digits and contain little information, for example an all-black image. The same word denotes a digit and a unit of measurement.
:::

## Exercises {#esercizi}

::: esercizio Information of three events [base]
How many bits of surprise are carried by events of probability $\tfrac18$, $\tfrac1{1000}$ and $1$?
>>> soluzione
**The three values.** $3$ bits; $\log_21000\approx 9.97$ bits; $0$ bits.
---
**A useful reference.** A thousand is almost $2^{10}$: every factor of a thousand is worth about ten bits.
:::

::: esercizio Entropy of a weather forecast [base]
Sun, clouds, rain and snow have probabilities $\tfrac12$, $\tfrac14$, $\tfrac18$, $\tfrac18$. Calculate the entropy and find a questioning strategy that reaches it.
>>> soluzione
**The entropy.** $\tfrac12\cdot1+\tfrac14\cdot2+\tfrac18\cdot3+\tfrac18\cdot3=1.75$ bits.
---
**The questions.** “Is it sunny?”, “is it cloudy?”, “is it raining?”. Each splits what remains into two equally likely parts, and the mean is $1.75$.
:::

::: esercizio Search for a false coin among nine [medio]
Among nine coins one is false and lighter. How many weighings are needed at least? Find the strategy.
>>> soluzione
**The bound.** $\tfrac{\log_29}{\log_23}=2$ weighings.
---
**The first.** Three coins against three: the three outcomes indicate which group of three holds the false one, with probability $\tfrac13$ each.
---
**The second.** One coin against one, within the group found.
:::

::: esercizio Optimal question strategy for a die [medio]
A die has entropy $2.585$ bits. Find the questioning strategy with the lowest mean and compare it with the entropy. Why does a gap remain?
>>> soluzione
**The strategy.** “Is it greater than $3$?” leaves three faces. Among three faces we ask about one: with probability $\tfrac13$ we finish at once, otherwise one more question is needed. Mean: $1+\tfrac13\cdot1+\tfrac23\cdot2=\tfrac83\approx 2.667$.
---
**The gap.** Three equal faces can only be split into one and two: the question is unbalanced and carries less than one bit. Guessing many dice together, the gap per die shrinks as much as we like.
:::

::: esercizio Entropy of a geometric distribution [avanzato]
A coin is tossed until the first heads, and we want to know how many tosses were needed. Calculate the entropy for a fair coin. Then, for a coin with probability of heads $0.1$, find the most useful first question.
>>> soluzione
**Fair coin.** $P(N=k)=2^{-k}$ has surprise $k$: $H=\sum_kk\,2^{-k}=2$ bits. The possible values are infinite and the entropy is finite.
---
**Unbalanced coin.** Asking “was it the first?” carries only $0.47$ bits. It is better to ask “at most $m$ tosses?”, with $1-0.9^m$ close to $\tfrac12$.
---
**The value.** For $m=7$ the probability is $0.522$, for $m=6$ it is $0.469$: we ask about seven, and the answer is worth $0.999$ bits.
---
**The total.** Every toss carries $0.469$ bits and on average there are ten: $H=\tfrac{0.469}{0.1}\approx 4.69$ bits. Going one toss at a time we would need ten questions on average.
:::

## Did you get it? {#domande}

::: domanda Question of maximum information
Among yes-or-no questions, which teaches the most on average?
( ) The one whose answer is almost certainly “no”. | “Yes” would surprise a lot and rarely happens: the mean is low.
(x) The one with “yes” and “no” equally likely. | It is worth a whole bit, the maximum for two answers.
( ) The one that concerns more possible values. | What counts is the total probability of those values, whatever their number.
:::

::: domanda Entropy and number of cases
An urn goes from $64$ to $128$ balls, all different. The entropy of the draw:
( ) Doubles. | It goes from $6$ to $7$: the logarithm turns doublings into sums.
( ) Stays the same. | The equally likely cases have increased.
(x) Grows by one bit. | One more question is needed to halve once more.
:::

::: domanda Dependence on prior knowledge
Two people are waiting for the same result. One knows last month's data, the other does not. For whom is the entropy greater?
(x) Usually for the one who knows less. | On average data reduce uncertainty; the probabilities describe what each one knows.
( ) It is equal: the result is the same. | The result is equal, the assigned probabilities are different.
( ) For the one who knows the data, because they have more information. | Whoever already has the information has less to discover.
:::

## Summary and links {#sintesi}

::: sintesi What to take away
- The surprise of an event is $\log_2\tfrac1p$ bits: it counts the halvings.
- Entropy is the mean surprise, the mean number of balanced questions.
- It goes from zero, certain result, to $\log_2n$, equally likely cases.
- It describes the knowledge of the observer, and ignores meaning.
:::

**Before this lesson**: [Variance and the main discrete distributions](unit:variabili-discrete-2).

**After this lesson**: [Entropy, divergence, information](unit:entropia-e-informazione-2).

**Further reading**: J. Gleick, *The Information*; C. E. Shannon and W. Weaver, *The Mathematical Theory of Communication*.
