---
unit: probabilita-e-teorema-di-bayes-3
titolo: Trees, tables, likelihood ratios
sottotitolo: Three ways of writing the same calculation, and one that can be done in the head
volume: Numerantia, galaxy of mathematics
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## The problem {#problema}

::: problema Monty Hall problem
In a game show there are three doors: behind one there is a car, behind the others a goat. The contestant chooses one. The host, who knows where the car is, opens one of the other two and shows a goat; then offers the chance to change door. Is it worth accepting?
:::

When the question appeared in an American magazine, in 1990, thousands of letters of protest arrived against the correct answer, some signed by mathematicians. Reasoning in words slips easily. An orderly method makes it safe: we list the hypotheses, write how probable each makes what has happened, multiply, compare. The lesson proposes three forms of this method and says when to use each.

## The idea in words {#idea}

::: idea A clue is a multiplier
Instead of asking how probable a hypothesis is, let us ask how much more probable it is than another. A clue changes this ratio in a very simple way: it multiplies it. If a fact is ten times more expected when the hypothesis is true than when it is false, the ratio grows ten times, whatever value it starts from.
:::

A balance with two pans works like this. Every clue adds a weight on one side or the other, and its weight is the same with the pans empty or already loaded. At the end we look at which way it tilts and by how much.

The analogy has two limits.

- On the balance weights add, and ratios multiply. With logarithms the two operations become the same.
- Two equal weights are worth twice one. Two clues born of the same cause are worth little more than a single one, and the product rule requires them to be independent under each hypothesis.

## The guided experiment {#esperimento}

::: previsione Advantage of switching doors
The contestant chose door 1, the host opened door 3. With what probability is the car behind door 2?
( ) $\tfrac12$: two doors remain.
( ) $\tfrac13$, as at the beginning.
(x) $\tfrac23$.
( ) It depends on how many contestants have already played.
>>> esito
If the car is behind 1, the host can open 2 or 3, and opens 3 half the time. If it is behind 2, he is forced to open 3. The observed fact is twice as expected under the second hypothesis, so door 2 is twice as probable as door 1: $\tfrac23$ against $\tfrac13$.
:::

::: laboratorio bayes
{"storia":"allarme","prima":2,"vero":98,"falso":3}
---
A plant has a fault on two days in a hundred. The alarm sounds in ninety-eight faults in a hundred and on three normal days in a hundred. Before reading the answer, calculate in your head: the starting ratio is $2:98$, the clue multiplies by $\tfrac{98}{3}$.
:::

The final ratio is $2\cdot 98:98\cdot 3$, that is $2:3$, and the probability $\tfrac{2}{2+3}=40\%$. The laboratory confirms it. A second independent alarm would multiply again by $\tfrac{98}{3}$: $196:9$, about $95.6\%$. With ratios every step is a multiplication, and the return to probability is made only once, at the end.

## The formalism {#formalismo}

::: definizione Odds and likelihood ratio
The **odds** of a hypothesis $H$ are $\dfrac{P(H)}{P(H^c)}$. The **likelihood ratio** of a fact $E$ is $\Lambda=\dfrac{P(E\mid H)}{P(E\mid H^c)}$.
:::

From the odds $q$ we return to the probability with $\tfrac{q}{1+q}$: $3:1$ corresponds to $\tfrac34$, $1:4$ to $\tfrac15$.

::: legge Bayes' theorem in odds form
$\dfrac{P(H\mid E)}{P(H^c\mid E)}=\dfrac{P(H)}{P(H^c)}\cdot\dfrac{P(E\mid H)}{P(E\mid H^c)}$. If $E_1,\dots,E_n$ are independent both given $H$ and given $H^c$, their ratios multiply.
:::

::: lettura The tree of the three doors
{"w":440,"h":242,"items":[{"t":"line","p":[46,132,150,44],"c":"force","w":2.4,"parte":"p"},{"t":"text","p":[206,49],"s":"car behind 1","size":14.5,"c":"ax"},{"t":"line","p":[46,132,150,132],"c":"force","w":2.4,"parte":"p"},{"t":"text","p":[206,137],"s":"car behind 2","size":14.5,"c":"ax"},{"t":"line","p":[46,132,150,220],"c":"force","w":2.4,"parte":"p"},{"t":"text","p":[206,225],"s":"car behind 3","size":14.5,"c":"ax"},{"t":"text","p":[92,74],"s":"1/3","size":14,"c":"force","parte":"p"},{"t":"text","p":[92,124],"s":"1/3","size":14,"c":"force","parte":"p"},{"t":"text","p":[92,198],"s":"1/3","size":14,"c":"force","parte":"p"},{"t":"circle","p":[46,132,5],"c":"ax"},{"t":"line","p":[262,44,352,16],"c":"muted","w":1.8},{"t":"text","p":[308,23.0],"s":"1/2","size":14,"c":"muted"},{"t":"text","p":[362,21],"s":"opens 2","size":14.5,"c":"muted","a":"start"},{"t":"line","p":[262,44,352,72],"c":"accent","w":2.6,"parte":"m"},{"t":"text","p":[308,76.0],"s":"1/2","size":14,"c":"accent","parte":"m"},{"t":"text","p":[362,77],"s":"opens 3","size":14.5,"c":"accent","a":"start","parte":"m"},{"t":"line","p":[262,132,352,132],"c":"force3","w":2.6,"parte":"v"},{"t":"text","p":[308,125.0],"s":"1","size":14,"c":"force3","parte":"v"},{"t":"text","p":[362,137],"s":"opens 3","size":14.5,"c":"force3","a":"start","parte":"v"},{"t":"line","p":[262,220,352,220],"c":"muted","w":1.8},{"t":"text","p":[308,213.0],"s":"1","size":14,"c":"muted"},{"t":"text","p":[362,225],"s":"opens 2","size":14.5,"c":"muted","a":"start"}]}
---
$$P(2\mid \text{opens\ 3})=\frac{\parte{p}{\frac13}\cdot\parte{v}{1}}{\parte{p}{\frac13}\cdot\parte{m}{\frac12}+\parte{p}{\frac13}\cdot\parte{v}{1}+\frac13\cdot 0}=\frac23$$

[p] $\tfrac13$ : the confidence in each door before the host moves
[m] $\tfrac12$ : the car is behind the chosen door, and the host opens one of the others at random
[v] $1$ : the car is behind 2, and 3 is the only door he can open
:::

| Form | When it suits | How to read the result |
|---|---|---|
| table of a thousand cases | to explain to someone | one column, share of right cases |
| tree | experiments in stages, several hypotheses | one branch divided by the sum of the compatible branches |
| odds | two hypotheses, many clues | a product, then $\tfrac{q}{1+q}$ |

The procedure is always the same.

1. List disjoint hypotheses that cover all the cases.
2. Assign to each its starting confidence.
3. Write how probable each makes exactly the observed fact.
4. Multiply, and divide by the sum.

::: approfondimento Alan Turing and the weight of evidence
During the Second World War, at Bletchley Park, Alan Turing and I. J. Good had to decide which hypotheses about the cipher machine deserved hours of computation. They measured every clue with the base ten logarithm of the likelihood ratio and called the unit a *ban*; a tenth of a ban was about the smallest weight that the mind perceives. The clues became points to be added on a sheet, and the hypothesis was accepted once a threshold fixed in advance had been passed. The same scheme, under other names, today guides clinical trials that can be stopped early and quality control in factories.
:::

## The proofs {#dimostrazione}

**The formula.** By Bayes' theorem $P(H\mid E)=\tfrac{P(E\mid H)P(H)}{P(E)}$ and $P(H^c\mid E)=\tfrac{P(E\mid H^c)P(H^c)}{P(E)}$. Dividing the first by the second, $P(E)$ cancels: this is the advantage of odds. $\square$

**Several clues.** If $E_1$ and $E_2$ are independent given $H$, $P(E_1\cap E_2\mid H)=P(E_1\mid H)P(E_2\mid H)$, and the same holds given $H^c$. The ratio of the products is the product of the ratios. $\square$

**The order does not matter.** Updating with $E_1$ and then with $E_2$, or with both together, leads to the same odds, because the product is commutative. Someone who arrives late and reads the clues in another order reaches the same conclusion. $\square$

## Worked examples {#esempi}

::: esempio Variant with an uninformed host
In the variant the host has forgotten where the car is and opens one of the other two doors at random. A goat appears. Is it worth changing?

**The observed fact.** “He opened 3 and there was a goat.” If the car is behind 1: he opens 3 with probability $\tfrac12$, and finds a goat. If it is behind 2: again $\tfrac12$. If it is behind 3: impossible.

**The comparison.** Doors 1 and 2 make the fact equally probable: $\tfrac12$ and $\tfrac12$. Changing makes no difference.

**The lesson.** The same goat behind the same door carries different information according to the rule that showed it. In the third step of the method we must write the complete fact, including the way it was obtained.
:::

::: esempio Updating over three possible coins
A coin is fair with probability $0.9$, two-headed with probability $0.05$, biased so as to give heads eight times out of ten with probability $0.05$. Three tosses give three heads. What is each hypothesis worth now?

**The products.** Fair: $0.9\cdot 0.125=0.1125$. Two-headed: $0.05\cdot 1=0.05$. Biased: $0.05\cdot 0.512=0.0256$.

**The sum.** $0.1881$. The probabilities become about $0.598$, $0.266$, $0.136$.

**The reading.** Three heads are enough to take the suspicions from $10\%$ to $40\%$, and leave the fair coin in the lead.
:::

::: esempio Updating after a failed search
A fault can be in module A with probability $0.6$, in module B with probability $0.4$. A check of A discovers it, if it is there, eight times out of ten. The check is negative. Where should we look now?

**The odds.** Start $6:4$. The negative result has probability $0.2$ if the fault is in A and $1$ if it is in B: the ratio is $0.2$.

**The product.** $6\cdot 0.2:4=1.2:4=3:10$, that is $\tfrac{3}{13}\approx 23\%$ for A and $77\%$ for B.

**The reading.** Silence too is a clue. Wrecks on the sea bed have been sought with the same method: every zone explored in vain loses confidence in proportion to the quality of the search.
:::

The program applies the four steps to the three coins, one toss at a time.

```python Updating three hypotheses
hypotheses = {"fair": 0.5, "two-headed": 1.0, "biased": 0.8}
confidence = {"fair": 0.9, "two-headed": 0.05, "biased": 0.05}

for toss in "HHHHHT":
    for h, p in hypotheses.items():                  # how probable h makes the toss
        confidence[h] *= p if toss == "H" else 1 - p
    total = sum(confidence.values())
    for h in confidence:
        confidence[h] /= total
    print(toss, "  ".join(f"{h} {v:.3f}" for h, v in confidence.items()))
>>> uscita
H fair 0.833  two-headed 0.093  biased 0.074
H fair 0.733  two-headed 0.163  biased 0.104
H fair 0.598  two-headed 0.266  biased 0.136
H fair 0.444  two-headed 0.395  biased 0.162
H fair 0.298  two-headed 0.529  biased 0.173
T fair 0.811  two-headed 0.000  biased 0.189
```

After five heads the two-headed coin is the most probable. A single tail rules it out for ever: its likelihood is zero, and no later toss can give it confidence back.

## Common mistakes {#errori}

::: errore Incompletely described event
“Behind 3 there is a goat” and “the host, knowing everything, opened 3” are different facts, with different likelihoods. The method returns the answer to the question that was written into it.
:::

::: errore Initial probabilities equal to zero or one
An initial confidence of zero stays zero whatever happens, and one of one stays one. Whoever wants to learn from the data always leaves a small margin to the inconvenient hypotheses.
:::

::: errore Sum of the odds
Two clues worth $10$ and $5$ give a factor of $50$. What adds is the logarithms of the ratios, or Turing's bans.
:::

## Exercises {#esercizi}

::: esercizio Conversion between odds and probabilities [base]
Write the probabilities $0.2$ and $0.9$ as odds. Write the odds $3:1$ and $1:99$ as probabilities.
>>> soluzione
**As odds.** $0.2:0.8=1:4$ and $0.9:0.1=9:1$.
---
**As probabilities.** $\tfrac34=0.75$ and $\tfrac1{100}=0.01$.
:::

::: esercizio Evidence with a ratio of ten [base]
A hypothesis has probability $1\%$. A clue arrives that is ten times more expected if it is true. What is it worth afterwards? And if it had started from $50\%$?
>>> soluzione
**From one in a hundred.** $1:99$ becomes $10:99$, that is $\tfrac{10}{109}\approx 9.2\%$.
---
**From one half.** $1:1$ becomes $10:1$, that is $\tfrac{10}{11}\approx 90.9\%$.
---
**The comparison.** The same clue, the same multiplication, opposite conclusions.
:::

::: esercizio Likelihood ratios of a test [medio]
A test recognises $95$ ill people in a hundred and is negative for $90$ healthy ones in a hundred. Calculate the likelihood ratio of the positive and of the negative, and use them for a person with initial probability $30\%$.
>>> soluzione
**The ratios.** Positive: $\tfrac{0.95}{0.10}=9.5$. Negative: $\tfrac{0.05}{0.90}\approx 0.056$.
---
**After a positive.** $3\cdot 9.5:7=28.5:7$, that is $\tfrac{28.5}{35.5}\approx 80\%$.
---
**After a negative.** $\tfrac{3}{18}:7=1:42$, that is $\tfrac1{43}\approx 2.3\%$.
:::

::: esercizio Monty Hall problem with four doors [medio]
There are four doors. The contestant chooses 1, the informed host opens a goat among the other three. With what probability does one win by staying, and by moving to one of the two doors still closed?
>>> soluzione
**The fact.** The host opens 4. If the car is behind 1 he chooses among three doors: $\tfrac13$. If it is behind 2 he chooses between two, 3 and 4: $\tfrac12$. The same for 3.
---
**The weights.** $\tfrac13:\tfrac12:\tfrac12=2:3:3$.
---
**The answer.** Staying: $\tfrac28=\tfrac14$. Changing, choosing one of the two: $\tfrac38$.
:::

::: esercizio Number of pieces of evidence for a given certainty [avanzato]
A hypothesis starts from odds of $1:1000$. Every clue, independent of the others, is worth $5$ if favourable. How many are needed, all favourable, to exceed $100:1$? How many tenths of a ban does each bring?
>>> soluzione
**The condition.** $\tfrac{5^n}{1000}>100$, that is $5^n>10^5$.
---
**The number.** $n>\tfrac{5}{\log_{10}5}\approx\tfrac{5}{0.699}\approx 7.15$: we need $8$.
---
**In bans.** Each clue brings about $7$ tenths of a ban, and the distance to cover is $5$ bans, that is $50$ tenths.
---
**The check.** $5^7=78\,125$ stops below $100\,000$; $5^8=390\,625$ exceeds it.
:::

## Did you get it? {#domande}

::: domanda Unit likelihood ratio
A fact has a likelihood ratio of $1$. What happens to the confidence in the hypothesis?
( ) It becomes $50\%$. | Odds multiplied by one stay the same, whatever they were.
(x) It stays as it was. | The fact is equally expected in the two cases and says nothing about the difference.
( ) It becomes certain. | Certainty would need a fact that is impossible if the hypothesis is false, with an infinite ratio.
:::

::: domanda Large ratio and final probability
A piece of evidence is a thousand times more expected if the accused is guilty. Before the evidence the odds of guilt were $1:10\,000$. Now they are:
(x) $1:10$, about $9\%$. | $\tfrac{1000}{10\,000}=\tfrac1{10}$: the evidence is strong and the start very far away.
( ) $1000:1$, or $99.9\%$. | This would be the result starting from $1:1$.
( ) $1:1000$. | The odds must be multiplied by a thousand, and here they have been multiplied only by ten.
:::

::: domanda Independence of two testimonies
Two witnesses tell the same version. When is it legitimate to multiply their likelihood ratios?
( ) Always, because they are two people. | If they have talked to each other, the second account repeats the first.
( ) When they say the same thing word for word. | Perfect identity suggests an agreement, that is a dependence.
(x) When, whether the hypothesis is true or false, the two accounts are independent. | It is the condition of the law, to be checked in both cases.
:::

## Summary and links {#sintesi}

::: sintesi What to take away
- Final odds equal initial odds times likelihood ratio.
- The ratio says how much more a fact is expected under one hypothesis than under the other.
- The fact must be written in full, with the rule that produced it.
- Clues independent under each hypothesis multiply, in any order.
- An initial confidence of zero is a door closed for ever.
:::

**Before this lesson**: [Events, rules, independence](unit:probabilita-e-teorema-di-bayes-2).

**After this lesson**: [Bayesian classification and decision thresholds](unit:probabilita-e-teorema-di-bayes-4).

**Further reading**: S. B. McGrayne, *The Theory That Would Not Die*, the history of the theorem; D. J. C. MacKay, *Information Theory, Inference, and Learning Algorithms*, chapter 3.
