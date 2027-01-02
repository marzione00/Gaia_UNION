---
unit: spiegabilita-e-limiti-2
titolo: Shapley values
sottotitolo: How much each measurement counted in the answer for one person
volume: Cogitastra, galaxy of data and AI
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## The problem {#problema}

::: problema Division of a shared cost
Three friends go home in the same taxi. One lives nearby, one halfway, the third far away. At the end the meter says $42$ euros. How much should each pay, so that none feels cheated?
:::

It is the same question we ask a model: the answer for this person differs from the average, three measurements contributed to it together, and we want to say how much belongs to each. The parts help or hinder each other, and dividing becomes a choice.

## The idea in words {#idea}

::: idea Getting in one at a time
Let the friends get in one at a time, and let each pay the **increase** she causes. If the one who lives far away gets in first she pays everything, and the others travel free. If she gets in last she pays less. The order decides, and no order is fairer than the others. So we try them all, and take the mean.
:::

For a model the “friends” are the measurements. Whoever is still outside the taxi is a measurement whose value is unknown, and in its place we use that of any person.

The analogy has two limits.

- The cost of a ride can only grow. A measurement may push the answer down, and then its credit is negative.
- On the “empty seat” in the taxi we all agree. For an unknown measurement we must choose whom to compare with, and the choice changes the numbers.

## The guided experiment {#esperimento}

A model estimates the probability of surviving for each of the $2201$ people aboard the Titanic, from class, sex and age. On average it answers $32.3\%$. For an adult woman in third class it answers $44.9\%$.

::: previsione Contribution dependent on the order
If the first thing we learn is “third class”, the estimate falls by $9.3$ points. And if we already know she is a woman, by how much does it fall on learning the class?
( ) Again by $9.3$: the class is the same.
( ) By less, because the women survived.
(x) By $30$.
( ) It rises.
>>> esito
The weight of the class depends on what we already know. For men the class shifted little, because they died almost everywhere. Among women it separated those who almost always survived, in first class, from those who survived less than one time in two, in third.
:::

::: laboratorio lente
{"vista":"merito"}
---
Start from the mean of the six orders, then choose one order at a time. Which measurement changes most? Try a first-class woman too: how much credit does the class get, now?
:::

## The formalism {#formalismo}

**The value of a group of measurements.** For a set $S$ of known measurements, $v(S)$ is the average answer of the model when those measurements are fixed at the person's values and the others come, all together, from people taken at random. So $v(\varnothing)$ is the average answer and $v(\text{all})$ the one for the person.

::: lettura From the mean to the person
{"w":424,"h":206,"items":[{"t":"rect","p":[24,120.4,52,55.599999999999994],"c":"muted","r":2,"parte":"b"},{"t":"rect","p":[105,46.3,52,74.10000000000001],"c":"force3","r":2,"parte":"s"},{"t":"rect","p":[186,46.3,52,51.60000000000001],"c":"force2","r":2,"parte":"s"},{"t":"rect","p":[267,97.9,52,3],"c":"force2","r":2,"parte":"s"},{"t":"rect","p":[348,98.8,52,77.2],"c":"accent","r":2,"parte":"r"},{"t":"line","p":[76,120.4,105,120.4],"c":"ax","w":1.4,"dash":true},{"t":"line","p":[157,46.3,186,46.3],"c":"ax","w":1.4,"dash":true},{"t":"line","p":[238,97.9,267,97.9],"c":"ax","w":1.4,"dash":true},{"t":"line","p":[319,98.8,348,98.8],"c":"ax","w":1.4,"dash":true},{"t":"text","p":[50,113.4],"s":"32.3","size":15.5,"c":"ax","parte":"b"},{"t":"text","p":[131,39.3],"s":"+43.1","size":15.5,"c":"force3","parte":"s"},{"t":"text","p":[212,39.3],"s":"−30.0","size":15.5,"c":"force2","parte":"s"},{"t":"text","p":[293,90.9],"s":"−0.5","size":15.5,"c":"force2","parte":"s"},{"t":"text","p":[374,91.8],"s":"44.9","size":15.5,"c":"accent","parte":"r"},{"t":"text","p":[50,196],"s":"mean","size":14.5,"c":"ax"},{"t":"text","p":[131,196],"s":"woman","size":14.5,"c":"ax"},{"t":"text","p":[212,196],"s":"third cl.","size":14.5,"c":"ax"},{"t":"text","p":[293,196],"s":"adult","size":14.5,"c":"ax"},{"t":"text","p":[374,196],"s":"answer","size":14.5,"c":"ax"}]}
---
One order of arrival: sex, class, age. Every step is the credit that goes to a measurement **in that order**.

$$\parte{b}{v(\varnothing)}+\parte{s}{\phi_1+\phi_2+\phi_3}=\parte{r}{f(x)}$$

[b] where we start : the average answer over all the people of comparison
[s] the steps : they change with the order, and their sum is always the same
[r] where we get to : the answer for this person
:::

The **Shapley value** is the mean of the steps over all the orders. Collecting the orders in which the set $S$ has already arrived before $j$:

$$\phi_j=\sum_{S\not\ni j}\frac{|S|!\,(n-|S|-1)!}{n!}\,\big(v(S\cup\{j\})-v(S)\big).$$

::: legge Uniqueness of the Shapley values
There is only one way of dividing $v(\text{all})-v(\varnothing)$ that respects four requirements together: the sum adds up; those who contribute equally receive the same; whoever never adds anything receives zero; adding two games adds the credits.
:::

**What it costs.** There are $2^n$ sets: with three measurements $8$, with thirty more than a billion. So we draw orders at random and take the mean, with an error that falls like $\tfrac1{\sqrt m}$. For trees there is an exact and fast calculation.

**Other explanations for a single case.**

- **A straight line nearby.** We try the model on many cases similar to the given one and fit a line to those answers: its coefficients are the explanation.
- **The derivative.** For a network we compute how much the answer would change by moving every input slightly, and on an image we draw a map of it.

::: approfondimento Lloyd Shapley and predictive models
The mathematician Lloyd Shapley found the formula in $1953$, studying games in which the participants form alliances. In $2012$ he received the Nobel prize in economics, for another work, the one on stable matching. The idea of using his value to explain models spread after $2017$. In the meantime it had served to divide the costs of a runway among aircraft of different sizes, and to measure the power of a state in a voting council.
:::

## The proofs {#dimostrazione}

**The sum adds up.** In a fixed order the steps are $v(S_1)-v(\varnothing)$, $v(S_2)-v(S_1)$, and so on: they cancel in pairs and what remains is $v(\text{all})-v(\varnothing)$. It is true for every order, so also for the mean. $\square$

**The weights of the formula.** The orders in which the elements of $S$ arrive first, then $j$, then the others, are $|S|!\,(n-|S|-1)!$ out of $n!$. The sum of the weights over all $S$ is $1$: for every size $k$ there are $\binom{n-1}k$ sets, and $\binom{n-1}k\tfrac{k!\,(n-k-1)!}{n!}=\tfrac1n$, for $n$ possible sizes. $\square$

**Why it is the only one.** Consider the game worth $1$ if all the members of a group $T$ are present, and $0$ otherwise. Whoever is outside $T$ never adds anything and receives zero; those inside contribute like the others, so $\tfrac1{|T|}$. Every game is a combination of these, and the fourth rule obliges us to combine the credits too. $\square$

**A linear model.** If $f(x)=b_0+\sum_jb_jx_j$, knowing $x_j$ changes the average answer by $b_j(x_j-\bar x_j)$, whatever is already known. All the steps of $j$ are equal, and $\phi_j=b_j(x_j-\bar x_j)$. $\square$

## Worked examples {#esempi}

::: esempio Shapley values of a shared ride
On their own the three friends would pay $6$, $12$ and $42$ euros, and the houses are on the same road. How is the bill of $42$ divided?

**By stretches of road.** The first stretch, worth $6$, serves all three: $2$ each. The second, another $6$, serves two: $3$ each. The last, worth $30$, only one.

**The bill.** $2$, $5$ and $35$, which make $42$.

**The reading.** The mean over the six orders gives the same numbers. Each pays an equal share of what she uses.
:::

::: esempio Contribution of class for a passenger
For the third-class woman: $v(\varnothing)=32.3$; class only $23.0$; sex only $75.4$; class and sex $45.4$; age only $31.4$; class and age $22.6$; sex and age $74.9$; everything $44.9$. How much credit does the class get?

**The steps of the class.** $-9.3$ if it comes first; $-30.0$ after the sex; $-8.8$ after the age; $-30.0$ last.

**The weights** are $\tfrac13,\tfrac16,\tfrac16,\tfrac13$: $\phi=\tfrac{-9.3\cdot2-30.0-8.8-30.0\cdot2}6\approx-19.6$.

**The reading.** The sex gets $+32.8$ points and the age $-0.6$: the sum, $12.6$, takes us from $32.3$ to $44.9$.
:::

::: esempio Contributions in the presence of interaction
An alarm rings only if there is smoke **and** heat. The model is $1$ with both, $0$ otherwise, and usually both are missing. Today there are both: how is the credit divided?

**The values.** $v(\varnothing)=0$, smoke $0$, heat $0$, together $1$.

**The credit.** $\phi=\tfrac{0+1}2=\tfrac12$ each.

**The reading.** Whoever reads “half and half” may believe in two effects that add up. The two numbers hide the **and**: to see it we need to look at the values of the groups.
:::

```python All the orders, or a few at random
from itertools import permutations
from random import Random

def steps(v, order):
    S, credit = frozenset(), {}
    for j in order:
        credit[j] = v(S | {j}) - v(S)
        S |= {j}
    return credit

def mean(v, n, orders):
    all_steps = [steps(v, o) for o in orders]
    return [round(sum(m[j] for m in all_steps) / len(all_steps), 2) for j in range(n)]

rides = [6, 12, 42]
print(mean(lambda S: max((rides[j] for j in S), default=0), 3, permutations(range(3))))

ship = {(): 32.3, (0,): 23.0, (1,): 75.4, (0, 1): 45.4, (2,): 31.4, (0, 2): 22.6, (1, 2): 74.9, (0, 1, 2): 44.9}
print(mean(lambda S: ship[tuple(sorted(S))], 3, permutations(range(3))))

long_rides = [5 * k for k in range(1, 13)]
r = Random(3)
for m in (10, 100, 10000):
    drawn = [r.sample(range(12), 12) for _ in range(m)]
    f = mean(lambda S: max((long_rides[j] for j in S), default=0), 12, drawn)
    print(m, f[0], f[5], f[11])
>>> uscita
[2.0, 5.0, 35.0]
[-19.57, 32.78, -0.62]
10 0.0 0.0 20.0
100 0.65 4.4 15.3
10000 0.4 3.4 15.45
```

The first two lines are exact. The last ones estimate the share of the first, sixth and twelfth of twelve friends. All the orders would be $479$ million; the right values are $0.42$, $3.27$ and $15.52$.

## Common mistakes {#errori}

::: errore Contribution interpreted as a cause
A credit of $+32.8$ to the sex says how the model went from the mean to the answer. Why the women survived is told by history: the order to board women and children first, and those who enforced it.
:::

::: errore Neglected reference population
Credits measure the distance from a mean. If the mean is over all passengers the sex counts a lot; if it is over the women alone its credit is zero. A chart of credits without the comparison group is incomplete.
:::

::: errore Zero contribution and indirect discrimination
A model that ignores a person's origin and uses the neighbourhood will give zero credit to origin. If almost only one group lives in the neighbourhood, the decision depends on origin all the same.
:::

## Exercises {#esercizi}

::: esercizio Shapley values for two partners [base]
On their own two craftspeople earn $10$ and $20$ a day, together $50$. How are the earnings divided according to Shapley? Why does dividing in proportion to what they earn alone give a different result?
>>> soluzione
**The steps.** For the first $10$ if they arrive first, $50-20=30$ if they arrive second: mean $20$. For the second $20$ and $40$: mean $30$.
---
**In proportion** it would be $16.7$ and $33.3$. Shapley splits in half the extra $20$ that arise only from being together.
:::

::: esercizio Shapley values of a linear model [base]
$f(x)=2+3x_1-x_2$, with means $\bar x_1=1$ and $\bar x_2=4$. For the case $(3;2)$ find the average answer, the two credits and the answer. Does the sum add up?
>>> soluzione
**The mean.** $2+3-4=1$. **The credits.** $3(3-1)=6$ and $-1(2-4)=2$.
---
**The answer.** $2+9-2=9=1+6+2$.
:::

::: esercizio Division among four people [medio]
Four people, on their own, would pay $4$, $8$, $14$ and $20$. How much does each pay? Check the sum. What happens if a fifth person lives next to the first?
>>> soluzione
**By stretches.** $\tfrac44=1$; then $1+\tfrac43\approx 2.33$; then $2.33+\tfrac62=5.33$; finally $5.33+6=11.33$. The sum is $20$.
---
**The fifth** divides the first stretch in five: they pay $0.8$ like the first, and all the others pay $0.2$ less.
:::

::: esercizio Dependence on the reference [medio]
A model gives $f=20+50s-20c$, with $s=1$ for a woman and $c=1$ for third class. Among all passengers $\bar s=0.2$ and $\bar c=0.5$; among women alone $\bar s=1$ and $\bar c=0.4$. Find base and credits for a third-class woman in the two comparisons.
>>> soluzione
**With everyone.** Base $20+10-10=20$; sex $50\cdot0.8=40$; class $-20\cdot0.5=-10$. Total $50$.
---
**With women.** Base $20+50-8=62$; sex $0$; class $-20\cdot0.6=-12$. Total $50$.
---
**The reading.** The answer is the same, and the story told is another: “she survived because she was a woman” or “she was at greater risk than the others because she was in third class”.
:::

::: esercizio Estimation with random orders [avanzato]
With $n=20$ measurements how many sets are there? If the steps of a measurement have deviation $10$ points among the orders, how many random orders are needed for a typical error of $0.5$ points? How many answers of the model does that cost, if every $v(S)$ requires $100$ people of comparison? How is the number reduced for measurements that count little?
>>> soluzione
**The sets.** $2^{20}=1\,048\,576$.
---
**The orders.** $\tfrac{10}{\sqrt m}=0.5$ gives $m=400$. Every order evaluates $20$ new sets: $400\cdot20\cdot100=800\,000$ answers for a single person.
---
**The weak measurements** have small steps that vary little, so a small error already with few orders: we can stop earlier, and spend more on the strong ones.
:::

## Did you get it? {#domande}

::: domanda Sum of the contributions
The credits of all the measurements for one person, added up, give…
(x) the difference between their answer and the average answer. | We start from the mean and arrive at the person.
( ) the answer of the model for that person. | The starting point is missing.
( ) one. | They are points of the answer, and may be negative.
:::

::: domanda Interpretation of a negative contribution
The age has credit $-0.6$ for the third-class woman. It means that…
( ) age counts little for everyone. | For a girl of the same class the credit is $+16.7$.
( ) if she were younger she would certainly survive. | The credit speaks of this person compared with the mean, and of a tiny effect.
(x) knowing that she is an adult lowers the estimate very slightly, on average over the orders. | Almost everyone aboard was an adult: the news shifts little.
:::

::: domanda Reason for averaging over the orders
Why not choose a single order, for example from the most important measurement to the least important?
( ) Because the sum would be wrong. | The sum adds up in every order.
( ) Because it costs more. | It would cost much less.
(x) Because two measurements with the same role would receive different credits just because of the turn. | The mean treats equally those who contribute equally.
:::

## Summary and links {#sintesi}

::: sintesi What to take away
- Explaining a case means dividing among the measurements the distance from the mean.
- In a fixed order every measurement receives the step it causes; Shapley takes the mean of all the orders.
- It is the only division that respects four reasonable requirements together.
- The numbers depend on the comparison group, hide the combined effects and speak about the model.
:::

**Before this lesson**: [Variable importance and explanations](unit:spiegabilita-e-limiti-1).

**After this lesson**: [Adversarial examples](unit:spiegabilita-e-limiti-3).

**Further reading**: L. Shapley, “A Value for n-Person Games”, 1953; S. Lundberg, S.-I. Lee, “A Unified Approach to Interpreting Model Predictions”, 2017; M. Ribeiro, S. Singh, C. Guestrin, “Why Should I Trust You?”, 2016.
