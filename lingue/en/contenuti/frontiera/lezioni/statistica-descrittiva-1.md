---
unit: statistica-descrittiva-1
titolo: Measures of location and spread
sottotitolo: Mean, median and spread: what remains of many data
volume: Cogitastra, galaxy of data and AI
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## The problem {#problema}

::: problema Equal means and different distributions
An office has three counters. At each of them the mean wait is ten minutes, and the sign at the entrance states it proudly. At counter A you almost always wait ten minutes. At counter B half of the people are out within five, and somebody stays for almost an hour. At counter C the wait is either very short or long, never in between. Which one do you choose, and what is missing from the sign?
:::

A list of data contains everything and shows nothing. Summarising it means choosing a few figures that keep what is needed and let the rest go. The choice always has a price, and the first skill of those who work with data is knowing what has been lost along the way.

## The idea in words {#idea}

::: idea Where they are, and how much they spread
Two questions are enough to begin. **Where is the centre?** The mean answers with the balance point, the median with whoever stands halfway along the queue. **How far are the data from the centre?** If little, the centre speaks for everyone. If a lot, the centre describes a person whom perhaps nobody has ever met.
:::

Imagine a weightless graduated rod, with a pebble for each datum resting on its value. The mean is the point at which the rod balances on a finger. A single pebble, very far away, is enough to move the finger, like a light person sitting at the far end of a seesaw. The median counts the pebbles on either side, without caring about distances.

The analogy has two limits.

- The rod suggests that the centre is a place where data are found. At counter C the balance point falls in empty space.
- The pebbles are all alike. In real data some values represent more people than others, and must be weighted.

## The guided experiment {#esperimento}

::: previsione Sensitivity of the mean to extreme values
In a bar there are nine people with a yearly income between twenty and forty thousand euros. Someone who earns ten million walks in. What happens to the mean and to the median of the incomes?
( ) Both rise a lot.
(x) The mean exceeds a million, the median barely moves.
( ) The mean barely moves, the median exceeds a million.
( ) Both stay almost still: it is only one person.
>>> esito
The sum grows by ten million and is divided by ten: the mean goes from about thirty thousand to more than a million, an income that nobody in the bar has. The median moves forward by half a place in the queue. This is why the incomes of a country are usually told with the median.
:::

::: laboratorio dati
{"vista":"punti","x":[0,60],"passo":1,"unita":"min","scelte":[{"nome":"Counter A","valori":[8,9,9,10,10,10,10,11,11,12]},{"nome":"Counter B","valori":[2,2,3,4,5,5,6,8,15,50]},{"nome":"Counter C","valori":[1,2,3,4,5,15,16,17,18,19]}]}
---
Go from one counter to another and check that the mean stays ten. Then, at counter B, take the largest datum from $50$ to $20$: which numbers change, and which stay still? Touch the drawing to add or remove a wait.
:::

By moving a single value the mean falls from $10$ to $7$ and the standard deviation shrinks to less than half, while the median and the quartiles stay where they were. The three counters have the same mean and are three different experiences: one predictable, one almost always quick with a few disasters, one that tosses a coin.

## The formalism {#formalismo}

::: definizione Mean and median
Given the data $x_1,\dots,x_n$, the **mean** is $\bar x=\dfrac1n\sum_{i=1}^nx_i$. The **median** is the central value of the data in increasing order; with $n$ even we take the mean of the two central values.
:::

::: definizione Variance and standard deviation
The **deviation** of a datum is $x_i-\bar x$. The **variance** is $s^2=\dfrac1{n-1}\sum_i(x_i-\bar x)^2$, and the **standard deviation** is $s=\sqrt{s^2}$, which has the same unit as the data.
:::

The square serves two purposes: it removes the signs, otherwise the deviations added together would always give zero, and it makes the large ones weigh more. Dividing by $n-1$ instead of $n$ corrects a small systematic error, explained in the station on estimation; with many data the difference is negligible.

::: lettura The balanced rod
{"w":432,"h":190,"items":[{"t":"rect","p":[20,114,392,7],"c":"body","r":3},{"t":"circle","p":[38.8,107,6.5],"c":"force","parte":"x"},{"t":"circle","p":[38.8,93,6.5],"c":"force","parte":"x"},{"t":"circle","p":[46.2,107,6.5],"c":"force","parte":"x"},{"t":"circle","p":[53.6,107,6.5],"c":"force","parte":"x"},{"t":"circle","p":[61.0,107,6.5],"c":"force","parte":"x"},{"t":"circle","p":[61.0,93,6.5],"c":"force","parte":"x"},{"t":"circle","p":[68.4,107,6.5],"c":"force","parte":"x"},{"t":"circle","p":[83.2,107,6.5],"c":"force","parte":"x"},{"t":"circle","p":[135.0,107,6.5],"c":"force","parte":"x"},{"t":"circle","p":[394.0,107,6.5],"c":"force2","parte":"x"},{"t":"line","p":[24.0,124.0,24.0,132.0],"c":"muted","w":1.4},{"t":"text","p":[24.0,148.0],"s":"0","size":13.5,"c":"muted"},{"t":"line","p":[98.0,124.0,98.0,132.0],"c":"muted","w":1.4},{"t":"text","p":[98.0,148.0],"s":"10","size":13.5,"c":"muted"},{"t":"line","p":[172.0,124.0,172.0,132.0],"c":"muted","w":1.4},{"t":"text","p":[172.0,148.0],"s":"20","size":13.5,"c":"muted"},{"t":"line","p":[246.0,124.0,246.0,132.0],"c":"muted","w":1.4},{"t":"text","p":[246.0,148.0],"s":"30","size":13.5,"c":"muted"},{"t":"line","p":[320.0,124.0,320.0,132.0],"c":"muted","w":1.4},{"t":"text","p":[320.0,148.0],"s":"40","size":13.5,"c":"muted"},{"t":"line","p":[394.0,124.0,394.0,132.0],"c":"muted","w":1.4},{"t":"text","p":[394.0,148.0],"s":"50","size":13.5,"c":"muted"},{"t":"poly","pts":[[98.0,152],[85.0,176],[111.0,176]],"close":true,"fill":true,"c":"accent","parte":"m"},{"t":"text","p":[120.0,172],"s":"mean 10","size":16,"c":"accent","a":"start","parte":"m"},{"t":"line","p":[61.0,40,61.0,120],"c":"force3","w":2.6,"dash":true,"parte":"d"},{"t":"text","p":[69.0,46],"s":"median 5","size":16,"c":"force3","a":"start","parte":"d"}]}
---
$$\parte{m}{\bar x}=\frac{\parte{x}{2+2+3+4+5+5+6+8+15+50}}{10}=\parte{m}{10}\qquad\parte{d}{\text{median}=5}$$

[x] $x_1,\dots,x_{10}$ : the waits at counter B, one dot per person
[m] $\bar x$ : the balance point, pulled to the right by the far datum
[d] $\text{median}$ : five people on one side and five on the other
:::

| | What it minimises | How far one datum can move it | When it pays |
|---|---|---|---|
| mean | the sum of the squared deviations | as far as you like | the total matters: costs, consumption, energy |
| median | the sum of the distances | at most to the neighbouring datum | the typical case matters: incomes, waits, prices |

The mean has an advantage that the median envies: knowing the means and the sizes of two groups, we immediately obtain that of the joint group, $\bar x=\dfrac{n_1\bar x_1+n_2\bar x_2}{n_1+n_2}$. With medians we have to go back to the data.

::: approfondimento Adolphe Quetelet and the average man
In $1835$ the Belgian astronomer Adolphe Quetelet applied to people the tools born for the measurements of the sky. He collected heights, weights, marriages, crimes, and proposed the “average man”, in whom he saw the model of which every individual would be an imperfect copy. The idea was enormously successful and left a misunderstanding. For the measurements of a star the mean approaches a value that really exists. For the heights of a people the mean describes the people, and the variety around it is the phenomenon to be understood.
:::

## The proofs {#dimostrazione}

**The mean minimises the sum of squares.** For every $c$ we write $x_i-c=(x_i-\bar x)+(\bar x-c)$. Squaring and adding, the double product contains $\sum_i(x_i-\bar x)=0$ and disappears:

$$\sum_i(x_i-c)^2=\sum_i(x_i-\bar x)^2+n(\bar x-c)^2.$$

The second term is positive for every $c\ne\bar x$. $\square$

**The median minimises the sum of distances.** Move $c$ to the right by a small stretch $h$. The distances from the data on the left grow by $h$, those from the data on the right decrease by $h$. The sum falls as long as more data remain on the right than on the left, and stops falling when the two sides are even. $\square$

**Mean and median are as close as the spread allows.** Let $m$ be the median and let $\sigma^2=\tfrac1n\sum_i(x_i-\bar x)^2$. Then

$$|\bar x-m|\le\frac1n\sum_i|x_i-m|\le\frac1n\sum_i|x_i-\bar x|\le\sigma.$$

The first step says that the absolute value of a mean does not exceed the mean of the absolute values, the second uses the previous point, the third the inequality between mean and mean of squares. $\square$

## Worked examples {#esempi}

::: esempio Measures of location and spread compared
The waits at counter A are $8,9,9,10,10,10,10,11,11,12$; at counter C they are $1,2,3,4,5,15,16,17,18,19$. Calculate mean, median and standard deviation.

**The means.** The sums are $100$ in both cases: $\bar x=10$.

**The medians.** In A the two central values are $10$ and $10$. In C they are $5$ and $15$, and their mean is $10$: a wait that nobody had.

**The deviations.** In A the squared deviations add up to $4+1+1+0+0+0+0+1+1+4=12$, so $s=\sqrt{12/9}\approx 1.15$. In C they add up to $2(81+64+49+36+25)=510$, so $s=\sqrt{510/9}\approx 7.53$.

**The reading.** Mean and median are identical at the two counters. Only the spread tells them apart, and the double hump of C is seen only by drawing the data.
:::

::: esempio Weighted mean
A course has two classes. The first, $30$ students, has mean $24$; the second, $10$ students, has mean $28$. What is the mean of the course?

**The temptation.** $\tfrac{24+28}2=26$ treats the two groups as if they were equal.

**The calculation.** The total points are $30\cdot 24+10\cdot 28=1000$, divided among $40$ students: $25$.

**The reading.** The mean of the total lies between the means of the groups, closer to that of the large group.
:::

The program summarises the three counters with Python's `statistics` library. The function `stdev` divides by $n-1$.

```python Three counters compared
from statistics import mean, median, stdev

waits = {
    "A": [8, 9, 9, 10, 10, 10, 10, 11, 11, 12],
    "B": [2, 2, 3, 4, 5, 5, 6, 8, 15, 50],
    "C": [1, 2, 3, 4, 5, 15, 16, 17, 18, 19],
}
for name, v in waits.items():
    short = sum(x <= 5 for x in v)
    print(name, f"{mean(v):5.1f} {median(v):5.1f} {stdev(v):6.2f}", short)
>>> uscita
A  10.0  10.0   1.15 0
B  10.0   5.0  14.56 6
C  10.0  10.0   7.53 5
```

The columns are mean, median, standard deviation and number of waits within five minutes. The first is the same for all; each of the others tells a difference.

## Common mistakes {#errori}

::: errore Mean confused with typical value
At counter B eight people out of ten wait less than the mean. With very asymmetric data the majority lies on one side, and the mean describes the total divided into equal parts.
:::

::: errore Mean of the group means
If the groups have different sizes we must weight. The same holds for percentages: $50\%$ of two and $10\%$ of a thousand do not give $30\%$ of something.
:::

::: errore Location without spread
A river one metre deep on average can drown whoever crosses it. Beside every centre we must write how far the data move away from it, and with which measure.
:::

## Exercises {#esercizi}

::: esercizio Summary measures of five temperatures [base]
The temperatures of five days are $18,21,19,25,17$ degrees. Calculate mean, median and standard deviation.
>>> soluzione
**The mean.** The sum is $100$, so $\bar x=20$.
---
**The median.** In order: $17,18,19,21,25$. In the centre there is $19$.
---
**The deviation.** The squared deviations are $4,1,1,25,9$, in all $40$. $s=\sqrt{40/4}\approx 3.16$ degrees.
:::

::: esercizio Reconstruction of a datum from the mean [base]
Six measurements have mean $12$. Five of them are $10,11,12,12,14$. What is the sixth? Does the median change when it is added to the other five?
>>> soluzione
**The sixth.** The total must be $72$, and the five known ones add up to $59$: $13$ is missing.
---
**The median.** With five data it is $12$. With $10,11,12,12,13,14$ the two central ones are $12$ and $12$: it stays $12$.
:::

::: esercizio Linear transformation of the measures [medio]
A series of temperatures has mean $20\,^\circ\mathrm C$ and standard deviation $5\,^\circ\mathrm C$. In degrees Fahrenheit $y=1.8\,x+32$. What are the mean, standard deviation and variance of the converted series?
>>> soluzione
**The mean.** It follows the same formula: $1.8\cdot 20+32=68\,^\circ\mathrm F$.
---
**The standard deviation.** Adding $32$ moves data and mean together and leaves the deviations unchanged; multiplying by $1.8$ stretches them: $9\,^\circ\mathrm F$.
---
**The variance.** $9^2=81$, that is $1.8^2=3.24$ times the $25$ square degrees we started from.
:::

::: esercizio Running update of the mean [medio]
A counter knows only how many measurements it has seen, $n$, and their mean $\bar x_n$. $x_{n+1}$ arrives. Write the new mean without rereading the data, and apply it: after nine measurements of mean $10$ a $20$ arrives.
>>> soluzione
**The formula.** $\bar x_{n+1}=\dfrac{n\bar x_n+x_{n+1}}{n+1}=\bar x_n+\dfrac{x_{n+1}-\bar x_n}{n+1}$.
---
**The application.** $10+\tfrac{20-10}{10}=11$.
---
**The reading.** The mean moves towards the new datum by a fraction $\tfrac1{n+1}$ of the distance: the more data it has seen, the less it lets itself be surprised. For the median a similar rule is missing, because the queue must be remembered.
:::

::: esercizio Chebyshev's inequality for data [avanzato]
Let $\sigma^2=\tfrac1n\sum_i(x_i-\bar x)^2$. Prove that the share of data with $|x_i-\bar x|\ge k\sigma$ is at most $\tfrac1{k^2}$. How many data of counter B lie beyond two standard deviations?
>>> soluzione
**The inequality.** Let $q$ be the number of far data. In the sum of squares they contribute at least $q\,k^2\sigma^2$, so $n\sigma^2\ge q\,k^2\sigma^2$ and $\tfrac qn\le\tfrac1{k^2}$.
---
**Counter B.** The squared deviations add up to $1908$, so $\sigma=\sqrt{190.8}\approx 13.8$ and two standard deviations are $27.6$. Only $50$ is farther from $10$: one datum in ten, within the allowed maximum of $\tfrac14$.
---
**The link.** It is Chebyshev's inequality from the station on limit theorems, applied to the law that gives every datum the same weight.
:::

## Did you get it? {#domande}

::: domanda Mean and median in skewed data
In a city the mean of house prices is much higher than the median. What does this suggest?
( ) More than half of the houses cost more than the mean. | The opposite happens: half of them cost less than the median, which is already below the mean.
(x) A few extremely expensive houses raise the mean. | The median counts them like any other house, the mean feels how much they cost.
( ) There is a calculation error: the two figures should coincide. | They coincide when the data are symmetric around the centre.
:::

::: domanda Effect of a shift
A company adds a hundred euros to every salary. What changes?
(x) Mean and median rise by a hundred, the standard deviation stays the same. | All the data move together, and the distances between them stay as they were.
( ) Only the mean increases. | The median moves by the same amount too.
( ) The mean and the standard deviation increase by a hundred. | The deviations from the mean stay the same, because the mean moves too.
:::

::: domanda Choice of the measure to report
You want to inform those who enter an office where waits are often short and sometimes very long. Which sentence is more useful?
( ) “Maximum wait: fifty minutes.” | The maximum depends on a single person, and will grow as we keep observing.
(x) “Half of the people are out within five minutes, nine out of ten within fifteen.” | It gives the typical case and how badly it can go.
( ) “Mean wait: ten minutes.” | Almost nobody will wait ten minutes.
:::

## Summary and links {#sintesi}

::: sintesi What to take away
- The mean is the balance point and feels every datum; the median splits the queue in half and ignores distances.
- The standard deviation measures the typical distance from the mean, in the same unit as the data.
- A centre without its spread says little, and sometimes deceives.
- To join different groups we weight the means with the sizes.
:::

**Before this lesson**: [Random variables and expected value](unit:variabili-discrete-1), for the expected value of a variable; [Orthogonal projection](unit:ortogonalita-e-minimi-quadrati-1), where the mean is a projection.

**After this lesson**: [Quantiles, deviations, skewness](unit:statistica-descrittiva-2).

**Further reading**: D. Spiegelhalter, *The Art of Statistics*, the first two chapters; D. Freedman, R. Pisani and R. Purves, *Statistics*, the chapters on mean and standard deviation.
