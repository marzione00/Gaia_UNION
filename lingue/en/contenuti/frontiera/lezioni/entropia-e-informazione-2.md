---
unit: entropia-e-informazione-2
titolo: Entropy, divergence, information
sottotitolo: Three linked measures, and the inequality from which almost all the others follow
volume: Numerantia, galaxy of mathematics
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## The problem {#problema}

::: problema Information of rain about the delay
It rains three days out of ten, and when it rains the train is late more often. Looking out of the window you learn something about the delay. How much, in bits? And does the delay of the train say as much about the rain?
:::

In the previous lesson entropy measured a single variable. With two variables three new questions appear. How much uncertainty is there in the pair? How much remains about the second after seeing the first? How much do they have in common? A fourth concerns those who make forecasts: how much do we pay if we believe probabilities different from the true ones? The four answers are linked by simple identities, and a single inequality governs them.

## The idea in words {#idea}

::: idea Two overlapping bars
Draw the uncertainty of $X$ as a bar and that of $Y$ as another. If the variables are independent the bars stand side by side, and the pair is as long as the sum. If they are linked the bars overlap. The common part is the **mutual information**: how much we learn about one by looking at the other, equal in both directions.
:::

Two friends tell the story of the same evening. The first account brings its own information; the second adds only what the first had left out. The repeated part is the common one, and it stays the same if they speak in the opposite order.

The analogy has two limits.

- The friends may lie or contradict each other. Here the two variables have a known joint distribution, and the overlap is calculated from it.
- With three variables the drawing of the bars breaks down: there are triples in which every pair has zero overlap and the third variable is determined by the other two. The last exercise builds one.

## The guided experiment {#esperimento}

::: previsione Comparison of two forecasters
In a certain place it is sunny nine days out of ten. Forecaster A always says “$50\%$”. Forecaster B always says “$99.99\%$ sun”. Who is surprised more, on average, by the days that come?
( ) A, who says something useless.
(x) B, who is too sure.
( ) They are equal.
>>> esito
A pays one bit every day. B pays almost nothing on sunny days and $13.3$ bits on rainy ones: on average $1.33$ bits. Whoever said “$90\%$” would pay $0.47$, the minimum possible. A forecast that gives zero to a possible event pays an infinite price the first time it happens.
:::

::: laboratorio entropia
{"p":[4,2,1,1],"q":[1,1,1,1]}
---
At the top the true distribution, below the prediction, which now treats all symbols in the same way. How many bits are wasted? Move $q$ to reduce the waste, then try taking to zero the prediction of a symbol that exists.
:::

The starting waste is $0.25$ bits per symbol: $2$ spent against $1.75$ unavoidable. It drops to zero only when the two distributions coincide, from whatever side we approach. It is a compass: whoever builds a model can measure the waste on the data and move in the direction in which it decreases, even if the true distribution is unknown.

## The formalism {#formalismo}

::: definizione Joint entropy, conditional entropy, mutual information
$H(X,Y)$ is the entropy of the pair, calculated on the joint table. $H(Y\mid X)=\sum_xP(x)\,H(Y\mid X=x)$ is the mean uncertainty that remains about $Y$ after seeing $X$. The **mutual information** is $I(X;Y)=H(Y)-H(Y\mid X)$.
:::

::: definizione Cross-entropy and divergence
If the data follow $p$ and we reason with $q$, the mean surprise is the **cross-entropy** $H(p,q)=\sum_ip_i\log_2\dfrac1{q_i}$. The waste is the **Kullback-Leibler divergence** $D(p\,\|\,q)=H(p,q)-H(p)=\sum_ip_i\log_2\dfrac{p_i}{q_i}$.
:::

::: lettura The part counted twice
{"w":404,"h":262,"items":[{"t":"rect","p":[46,34,132.2,38],"c":"force","r":4,"parte":"x"},{"t":"text","p":[46,25],"s":"H(X) = 0.881","size":16,"c":"force","parte":"x","a":"start"},{"t":"rect","p":[142.9,100,215.9,38],"c":"force2","r":4,"parte":"y"},{"t":"text","p":[250.8,91],"s":"H(Y) = 1.439","size":16,"c":"force2","parte":"y"},{"t":"rect","p":[46,208,312.8,38],"c":"force3","r":4,"parte":"c"},{"t":"text","p":[202.4,199],"s":"H(X, Y) = 2.085","size":16,"c":"force3","parte":"c"},{"t":"line","p":[142.9,30,142.9,150],"c":"accent","w":1.8,"dash":true},{"t":"line","p":[178.2,30,178.2,150],"c":"accent","w":1.8,"dash":true},{"t":"text","p":[160.6,170],"s":"I(X; Y) = 0.235","size":16,"c":"accent"}]}
---
$$I(X;Y)=\parte{x}{H(X)}+\parte{y}{H(Y)}-\parte{c}{H(X,Y)}$$

[x] $H(X)$ : the uncertainty about the rain, $0.881$ bits
[y] $H(Y)$ : the uncertainty about the delay, $1.439$ bits
[c] $H(X,Y)$ : the uncertainty about the pair, $2.085$ bits
:::

::: legge Gibbs' inequality
$D(p\,\|\,q)\ge 0$, and it is zero only if $p=q$.
:::

From this line follow, with a good choice of $p$ and $q$, the properties used every day.

| Property | What it says |
|---|---|
| $H(X)\le\log_2n$ | the greatest uncertainty is the uniform one |
| $H(X,Y)=H(X)+H(Y\mid X)$ | the pair is discovered one piece at a time |
| $H(Y\mid X)\le H(Y)$ | on average, knowing helps |
| $I(X;Y)\ge 0$ | it is zero only for independent variables |
| $H(g(X))\le H(X)$ | reprocessing data creates no information |

Divergence resembles a distance and behaves differently: swapping $p$ and $q$ changes the value. For a fair coin believed to be $90/10$ it is $0.737$ bits; for a $90/10$ coin believed to be fair it is $0.531$.

::: approfondimento Landauer's principle
In 1961 Rolf Landauer observed that forgetting has a physical price. Erasing a bit of memory reduces the possible states of an object from two to one, and that entropy must end up in the environment as heat: at least $kT\ln2$, that is $2.9\cdot 10^{-21}$ joules at room temperature. Today's processors spend thousands of times as much for every operation. The limit was measured in the laboratory in 2012 on a single particle. Operations that can be run backwards escape this tax, at least in principle: it is one of the reasons why in quantum computing the gates are all reversible.
:::

## The proofs {#dimostrazione}

**Gibbs' inequality.** For every $t>0$ we have $\ln t\le t-1$, with equality only at $t=1$: the tangent line lies above the curve. With $t=\tfrac{q_i}{p_i}$ we get $-\sum p_i\ln\tfrac{p_i}{q_i}=\sum p_i\ln\tfrac{q_i}{p_i}\le\sum p_i\left(\tfrac{q_i}{p_i}-1\right)\le 1-1=0$. Hence $D\ge 0$, and it is zero only if all the ratios are $1$. $\square$

**The maximum is the uniform one.** With $q_i=\tfrac1n$ we find $D(p\,\|\,q)=\log_2n-H(p)\ge 0$. $\square$

**Chain rule.** From $P(x,y)=P(x)\,P(y\mid x)$, taking $\log_2$ of the reciprocal, the surprise of the pair is the sum of the two surprises. Averaging, $H(X,Y)=H(X)+H(Y\mid X)$. $\square$

**Mutual information is a divergence.** Substituting the chain rule in the definition, $I(X;Y)=\sum P(x,y)\log_2\tfrac{P(x,y)}{P(x)P(y)}$: the waste of whoever treats two linked variables as independent. By Gibbs it is positive or zero, and the formula is symmetric in $X$ and $Y$. $\square$

## Worked examples {#esempi}

::: esempio Mutual information from the table
Without rain the cells are $0.50$, $0.15$, $0.05$; with rain $0.05$, $0.10$, $0.15$, for delays of $0$, $10$, $20$ minutes. How much does the rain say about the delay?

**The marginals.** Rain $0.7$ and $0.3$: $H(X)=0.881$. Delays $0.55$, $0.25$, $0.20$: $H(Y)=1.439$.

**The pair.** From the six cells $H(X,Y)=2.085$.

**The information.** $0.881+1.439-2.085=0.235$ bits. The window removes a sixth of the uncertainty about the train, and the train says the same $0.235$ bits about the rain to someone in a windowless room.
:::

::: esempio Increase of entropy after an observation
With the same data, can the uncertainty about the delay increase after looking outside?

**Dry day.** Delays with probabilities $\tfrac57$, $\tfrac{3}{14}$, $\tfrac1{14}$: $1.095$ bits.

**Rainy day.** Probabilities $\tfrac16$, $\tfrac13$, $\tfrac12$: $1.459$ bits, more than the initial $1.439$.

**The mean.** $0.7\cdot 1.095+0.3\cdot 1.459=1.204$. A single clue can muddle things; on average clues help.
:::

::: esempio Mutual information and zero correlation
$X$ is $-1$, $0$ or $1$ with equal probability, and $Y=X^2$. What are the covariance and the mutual information?

**The covariance.** $E(X^3)-E(X)E(X^2)=0$.

**The information.** Knowing $X$ we know $Y$, hence $H(Y\mid X)=0$ and $I=H(Y)=h\!\left(\tfrac13\right)\approx 0.918$ bits, the maximum possible for this $Y$.

**The reading.** Covariance sees straight-line relations. Mutual information sees any dependence, and many more data are needed to estimate it.
:::

With $h(p)$ we denote the entropy of a coin with probability $p$. The program calculates the mutual information from any table of weights.

```python The information in a table
from math import log2

def information(table):
    total = sum(map(sum, table))
    p = [[x / total for x in row] for row in table]
    rows = [sum(row) for row in p]
    columns = [sum(column) for column in zip(*p)]
    return sum(x * log2(x / (r * c))
               for row, r in zip(p, rows)
               for x, c in zip(row, columns) if x > 0)

print("rain and train ", round(information([[50, 15, 5], [5, 10, 15]]), 3))
print("two coins      ", round(information([[1, 1], [1, 1]]), 3))
print("X and X squared ", round(information([[0, 1], [1, 0], [0, 1]]), 3))
>>> uscita
rain and train  0.235
two coins       0.0
X and X squared  0.918
```

## Common mistakes {#errori}

::: errore Divergence understood as a distance
It lacks symmetry, and it lacks the triangle inequality. Before calculating it we must decide which one is the truth and which one is the model: $D(p\,\|\,q)$ averages according to $p$.
:::

::: errore Mutual information read as a cause
It is symmetric, hence unable to indicate a direction. The delay of the train informs about the rain without causing it.
:::

::: errore Zero probability in a model
An event never seen in the data can happen tomorrow. A model that gives it zero pays an infinite price; we use a small positive value, chosen sensibly.
:::

## Exercises {#esercizi}

::: esercizio Information of a die about the sum [base]
The entropy of one die is $2.585$ bits, that of the sum of two dice is $3.274$. What is the entropy of the pair? How much uncertainty remains about the pair, once the sum is known?
>>> soluzione
**The pair.** The dice are independent: $5.170$ bits.
---
**The rest.** The sum depends on the pair, hence $H(\text{pair}\mid S)=5.170-3.274=1.896$ bits.
:::

::: esercizio Divergence between two coins [base]
A coin is fair and someone believes it is $\tfrac34$, $\tfrac14$. What is the waste?
>>> soluzione
**The calculation.** $\tfrac12\log_2\tfrac{1/2}{3/4}+\tfrac12\log_2\tfrac{1/2}{1/4}=\tfrac12(-0.585)+\tfrac12\cdot1\approx 0.208$ bits per toss.
---
**A use.** After a hundred tosses the right explanation is on average $2^{20.8}$ times more credible than the other, about two million: divergence says how quickly data unmask a model.
:::

::: esercizio Mutual information of a binary channel [medio]
$X$ is a fair bit. $Y$ is the received copy, wrong one time in ten. What is $I(X;Y)$? And if the error happens one time in two?
>>> soluzione
**The remaining uncertainty.** Having seen $Y$, the bit sent is equal with probability $0.9$: $H(X\mid Y)=h(0.1)=0.469$.
---
**The information.** $1-0.469=0.531$ bits. One error in ten costs almost half of the information.
---
**The extreme case.** With error $\tfrac12$, $h=1$ and $I=0$: the copy is a coin tossed separately.
:::

::: esercizio Chain rule for entropy [medio]
$X$ is uniform between $1$ and $8$, and $Y$ says whether it is even. Calculate $H(X)$, $H(Y)$, $I(X;Y)$ and $H(X\mid Y)$. What changes if $Y$ says whether $X$ is equal to $8$?
>>> soluzione
**Even or odd.** $H(X)=3$, $H(Y)=1$, $I=1$, $H(X\mid Y)=2$: four equal cases remain.
---
**Is it eight?** $H(Y)=h\!\left(\tfrac18\right)\approx 0.544$, $I=0.544$ and $H(X\mid Y)\approx 2.456$. If $Y$ depends on $X$, the information is the whole entropy of $Y$.
:::

::: esercizio Three-way dependence without pairwise dependence [avanzato]
$X$ and $Y$ are fair and independent bits, and $Z$ is $1$ when they differ, $0$ when they are equal. Calculate $I(X;Y)$, $I(X;Z)$, $I(Y;Z)$ and the information that the pair $(X,Y)$ gives about $Z$. What is $I(X;Y)$ for someone who already knows $Z$?
>>> soluzione
**The pairs.** Once $X$ is known, $Z$ depends on $Y$ and is still a fair bit: $I(X;Z)=0$, and likewise $I(Y;Z)=0$. By assumption $I(X;Y)=0$.
---
**The whole pair.** $(X,Y)$ determines $Z$: a whole bit.
---
**Knowing $Z$.** Knowing whether they are equal, from $X$ we get $Y$: the information goes from $0$ to $1$ bit. A third piece of data can create a link where there was none.
---
**Where it is used.** It is the principle of the perfect cipher: $X$ the message, $Y$ the key, $Z$ the ciphertext. Whoever sees only $Z$ knows nothing about $X$. The fourth lesson returns to the case.
:::

## Did you get it? {#domande}

::: domanda Meaning of zero information
$I(X;Y)=0$. What can we conclude?
( ) Only that the correlation is zero. | The conclusion is stronger: it rules out every kind of link.
( ) That $X$ and $Y$ have the same distribution. | Two equal and separate coins give zero, and so do a coin and a die.
(x) That $X$ and $Y$ are independent. | It is the case of equality in Gibbs' inequality.
:::

::: domanda Data processing inequality
From a photograph a retouched version is made with a program, using no other data. The information about the scene:
(x) Can only stay the same or decrease. | Processing makes what was already there easier to read.
( ) Increases, if the program is good. | A good program brings out; to add true details other data are needed.
( ) Increases only if the image grows in size. | More pixels calculated from the same pixels contain the same information.
:::

::: domanda Cross-entropy and model choice
On the same data model A has cross-entropy $1.9$ bits, model B $1.6$. The true entropy is unknown. Which has the smaller divergence?
( ) It is impossible to say without the true entropy. | The true entropy is the same for both and cancels in the difference.
(x) B, by $0.3$ bits. | Cross-entropy and divergence differ by an amount common to the two models.
( ) A, because it spends more. | Spending more means wasting more.
:::

## Summary and links {#sintesi}

::: sintesi What to take away
- $H(X,Y)=H(X)+H(Y\mid X)$: uncertainties are discovered in sequence and add up.
- Mutual information is the common part, symmetric, zero only for independent variables.
- Divergence is the waste of whoever reasons with $q$ while the data follow $p$.
- Everything follows from $D\ge 0$.
:::

**Before this lesson**: [Surprise and entropy](unit:entropia-e-informazione-1); [Joint and conditional distributions](unit:variabili-congiunte-1).

**After this lesson**: [Lossless coding](unit:entropia-e-informazione-3).

**Further reading**: T. M. Cover and J. A. Thomas, *Elements of Information Theory*, chapter 2; D. J. C. MacKay, *Information Theory, Inference, and Learning Algorithms*, chapters 2 and 8.
