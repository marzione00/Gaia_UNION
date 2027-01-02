---
unit: combinatoria-3
titolo: Inclusion and exclusion
sottotitolo: The same set counted in two ways gives an identity; overlapping sets require taking away and putting back
volume: Numerantia, galaxy of mathematics
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## The problem {#problema}

::: problema Cardinality of the union of three sets
Among those enrolled in a course, $42$ know Python, $35$ Java, $30$ C. Fifteen know Python and Java, twelve Python and C, ten Java and C, six all three. How many know at least one language?
:::

$42+35+30=107$ is too many: those who know two languages have been counted twice. Taking away the pairs, $107-37=70$, we overdo it the other way, because those who know all three came in three times and went out three times. Put the six back: $76$. Counting overlapping sets is a game of excesses and corrections, and it can be made exact for any number of sets.

## The idea in words {#idea}

::: idea Looking at the same thing from two sides
If two different counts concern the same set, the results are equal. It seems obvious, and it is one of the strongest weapons of mathematics: by choosing the two points of view well we obtain an equality between formulas that would be laborious to prove with algebra. When the count is done element by element, we ask each one: **how many times have you been counted?**
:::

In a table with the marks of a class one can add by rows, student by student, or by columns, subject by subject. The total at the bottom right is the same, and bookkeepers use it to discover mistakes.

The analogy has two limits.

- The table is already written. In a problem it must be invented: decide which are the rows, which the columns, and what to put in the cells.
- A table has two ways of being read. A set may have many, and finding the useful one takes experience.

## The guided experiment {#esperimento}

::: previsione Multiples of at least one given number
Among the numbers from $1$ to $100$, how many are divisible by at least one of $2$, $3$ and $5$?
( ) $103$
( ) $71$
(x) $74$
( ) $50$
>>> esito
The multiples are $50$, $33$ and $20$: the sum exceeds a hundred, and this alone says that some are counted more than once. Take away the multiples of $6$, $10$ and $15$, which are $16+10+6=32$, and put back the three multiples of $30$: $103-32+3=74$.
:::

::: laboratorio contare
{"vista":"insiemi","scelte":[{"nome":"multiples of 2, 3, 5","n":100,"divisori":[2,3,5]},{"nome":"the three languages","quanti":[42,35,30,15,12,10,6],"nomi":["Python","Java","C"]},{"nome":"multiples of 2, 4, 3","n":100,"divisori":[2,4,3]}]}
---
Every zone shows how many elements belong to it alone. Choose a zone and follow its elements through the three counts: how many times do they come in with the first sum, how many go out, how many come back? In the third example some zones are empty. Which ones, and why?
:::

Whoever is in one zone only comes in once. Whoever is in two comes in twice and goes out once: the balance is $1$. Whoever is in three comes in three times, goes out three times, comes back once: again $1$. Every element of the union is counted exactly once, and the formula is proved. In the third example the multiples of $4$ are all among those of $2$, so outside the circle of $2$ the one of $4$ is empty.

## The formalism {#formalismo}

::: legge Inclusion–exclusion principle
For finite sets $A_1,\dots,A_m$: $\;|A_1\cup\dots\cup A_m|=S_1-S_2+S_3-\dots\pm S_m$, where $S_j$ is the sum of the sizes of all intersections of $j$ sets.
:::

::: lettura How many times each is counted
{"w":400,"h":290,"items":[{"t":"poly","pts":[[244.0,106.0],[243.6,98.0],[242.6,90.0],[240.9,82.2],[238.5,74.5],[235.4,67.1],[231.7,60.0],[227.4,53.2],[222.5,46.9],[217.1,40.9],[211.1,35.5],[204.8,30.6],[198.0,26.3],[190.9,22.6],[183.5,19.5],[175.8,17.1],[168.0,15.4],[160.0,14.4],[152.0,14.0],[144.0,14.4],[136.0,15.4],[128.2,17.1],[120.5,19.5],[113.1,22.6],[106.0,26.3],[99.2,30.6],[92.9,35.5],[86.9,40.9],[81.5,46.9],[76.6,53.2],[72.3,60.0],[68.6,67.1],[65.5,74.5],[63.1,82.2],[61.4,90.0],[60.4,98.0],[60.0,106.0],[60.4,114.0],[61.4,122.0],[63.1,129.8],[65.5,137.5],[68.6,144.9],[72.3,152.0],[76.6,158.8],[81.5,165.1],[86.9,171.1],[92.9,176.5],[99.2,181.4],[106.0,185.7],[113.1,189.4],[120.5,192.5],[128.2,194.9],[136.0,196.6],[144.0,197.6],[152.0,198.0],[160.0,197.6],[168.0,196.6],[175.8,194.9],[183.5,192.5],[190.9,189.4],[198.0,185.7],[204.8,181.4],[211.1,176.5],[217.1,171.1],[222.5,165.1],[227.4,158.8],[231.7,152.0],[235.4,144.9],[238.5,137.5],[240.9,129.8],[242.6,122.0],[243.6,114.0],[244.0,106.0]],"close":true,"c":"force","w":2.6,"parte":"u"},{"t":"poly","pts":[[340.0,106.0],[339.6,98.0],[338.6,90.0],[336.9,82.2],[334.5,74.5],[331.4,67.1],[327.7,60.0],[323.4,53.2],[318.5,46.9],[313.1,40.9],[307.1,35.5],[300.8,30.6],[294.0,26.3],[286.9,22.6],[279.5,19.5],[271.8,17.1],[264.0,15.4],[256.0,14.4],[248.0,14.0],[240.0,14.4],[232.0,15.4],[224.2,17.1],[216.5,19.5],[209.1,22.6],[202.0,26.3],[195.2,30.6],[188.9,35.5],[182.9,40.9],[177.5,46.9],[172.6,53.2],[168.3,60.0],[164.6,67.1],[161.5,74.5],[159.1,82.2],[157.4,90.0],[156.4,98.0],[156.0,106.0],[156.4,114.0],[157.4,122.0],[159.1,129.8],[161.5,137.5],[164.6,144.9],[168.3,152.0],[172.6,158.8],[177.5,165.1],[182.9,171.1],[188.9,176.5],[195.2,181.4],[202.0,185.7],[209.1,189.4],[216.5,192.5],[224.2,194.9],[232.0,196.6],[240.0,197.6],[248.0,198.0],[256.0,197.6],[264.0,196.6],[271.8,194.9],[279.5,192.5],[286.9,189.4],[294.0,185.7],[300.8,181.4],[307.1,176.5],[313.1,171.1],[318.5,165.1],[323.4,158.8],[327.7,152.0],[331.4,144.9],[334.5,137.5],[336.9,129.8],[338.6,122.0],[339.6,114.0],[340.0,106.0]],"close":true,"c":"force2","w":2.6,"parte":"u"},{"t":"poly","pts":[[292.0,188.0],[291.6,180.0],[290.6,172.0],[288.9,164.2],[286.5,156.5],[283.4,149.1],[279.7,142.0],[275.4,135.2],[270.5,128.9],[265.1,122.9],[259.1,117.5],[252.8,112.6],[246.0,108.3],[238.9,104.6],[231.5,101.5],[223.8,99.1],[216.0,97.4],[208.0,96.4],[200.0,96.0],[192.0,96.4],[184.0,97.4],[176.2,99.1],[168.5,101.5],[161.1,104.6],[154.0,108.3],[147.2,112.6],[140.9,117.5],[134.9,122.9],[129.5,128.9],[124.6,135.2],[120.3,142.0],[116.6,149.1],[113.5,156.5],[111.1,164.2],[109.4,172.0],[108.4,180.0],[108.0,188.0],[108.4,196.0],[109.4,204.0],[111.1,211.8],[113.5,219.5],[116.6,226.9],[120.3,234.0],[124.6,240.8],[129.5,247.1],[134.9,253.1],[140.9,258.5],[147.2,263.4],[154.0,267.7],[161.1,271.4],[168.5,274.5],[176.2,276.9],[184.0,278.6],[192.0,279.6],[200.0,280.0],[208.0,279.6],[216.0,278.6],[223.8,276.9],[231.5,274.5],[238.9,271.4],[246.0,267.7],[252.8,263.4],[259.1,258.5],[265.1,253.1],[270.5,247.1],[275.4,240.8],[279.7,234.0],[283.4,226.9],[286.5,219.5],[288.9,211.8],[290.6,204.0],[291.6,196.0],[292.0,188.0]],"close":true,"c":"force3","w":2.6,"parte":"u"},{"t":"text","p":[104,92],"s":"1","c":"ax","size":20,"parte":"u"},{"t":"text","p":[296,92],"s":"1","c":"ax","size":20,"parte":"u"},{"t":"text","p":[200,248],"s":"1","c":"ax","size":20,"parte":"u"},{"t":"text","p":[188,70],"s":"2","c":"force","size":17,"parte":"s"},{"t":"text","p":[212,70],"s":"−1","c":"force4","size":17,"parte":"d"},{"t":"text","p":[124,172],"s":"2","c":"force","size":17,"parte":"s"},{"t":"text","p":[148,172],"s":"−1","c":"force4","size":17,"parte":"d"},{"t":"text","p":[252,172],"s":"2","c":"force","size":17,"parte":"s"},{"t":"text","p":[276,172],"s":"−1","c":"force4","size":17,"parte":"d"},{"t":"text","p":[174,139],"s":"3","c":"force","size":17,"parte":"s"},{"t":"text","p":[198,139],"s":"−3","c":"force4","size":17,"parte":"d"},{"t":"text","p":[225,139],"s":"+1","c":"force3","size":17,"parte":"t"}]}
---
$$\parte{u}{|A\cup B\cup C|}=\parte{s}{S_1}-\parte{d}{S_2}+\parte{t}{S_3}$$

[s] $S_1$ : $|A|+|B|+|C|$: whoever is in two sets comes in twice, whoever is in three comes in three times
[d] $S_2$ : the three pairs: they remove once whoever is in two, three times whoever is in the centre
[t] $S_3$ : the centre, put back once
[u] $1$ : the balance, equal in every zone
:::

The principle is often used for the elements that **avoid** all the properties: they are the total minus the union. It works well when the intersections are easy to count, as for multiples, or when they depend only on how many sets are intersected.

Counting in two ways produces identities. Each of the following reads as two descriptions of the same set.

| Identity | What is counted |
|---|---|
| $\sum_k\binom nk=2^n$ | the subsets: by size, or element by element |
| $\sum_kk\binom nk=n\,2^{n-1}$ | the teams with a captain: first the team, or first the captain |
| $\binom nm\binom mk=\binom nk\binom{n-k}{m-k}$ | committees of $m$ people with $k$ directors |
| $\sum_j\binom mj\binom n{k-j}=\binom{m+n}k$ | groups of $k$ from $m$ women and $n$ men, split according to how many are women |
| $\binom kk+\binom{k+1}k+\dots+\binom nk=\binom{n+1}{k+1}$ | subsets of $k+1$ numbers, split according to the largest |

Another form of the same spirit is the generalised **pigeonhole principle**. If $N$ objects are in $m$ drawers, the mean is $\tfrac Nm$, and at least one drawer contains $\lceil N/m\rceil$ of them: if all were below the mean, the total would be less than $N$. Fewer than $200\,000$ hairs grow on a head. In a city with $1.4$ million inhabitants there are therefore at least seven with the same number of hairs, and nobody will ever know who.

::: approfondimento Proofs by double counting
An algebraic proof of $\sum_kk\binom nk=n2^{n-1}$ takes a few lines of simplifications, and in the end one is convinced without knowing why. The proof with the captain can be told aloud: on the left choose a team of $k$ people and then its captain; on the right choose the captain and then, for each of the other $n-1$ people, whether they belong. The teams with a captain are the same. Mathematicians call proofs of this kind **bijective**, and look for them even for formulas already proved, because they reveal a reason. Some are still missing: there are identities known to be true for decades, verified with algebra or by computer, for which nobody has found a correspondence that makes them evident.
:::

## The proofs {#dimostrazione}

**Inclusion–exclusion.** Let $x$ be an element that is in exactly $r\ge1$ of the sets. In $S_j$ it appears $\binom rj$ times, as many as the choices of $j$ sets among its $r$. Its contribution to the right-hand side is $\binom r1-\binom r2+\dots\pm\binom rr$. By the binomial theorem $0=(1-1)^r=1-\binom r1+\binom r2-\dots$, hence the contribution is $1$. Every element of the union counts once, the others zero. $\square$

**All the envelopes wrong.** Let $A_i$ be the set of orderings in which letter $i$ is in its place. An intersection of $j$ of them has $(n-j)!$ elements, and there are $\binom nj$ of them: $S_j=\tfrac{n!}{j!}$. The orderings that avoid them all are $n!\left(1-\tfrac1{1!}+\tfrac1{2!}-\dots\pm\tfrac1{n!}\right)$, the result that the previous station obtained with a recurrence. $\square$

## Worked examples {#esempi}

::: esempio Number of primes below one hundred
A composite number less than or equal to $100$ has a prime divisor at most $10$: one of $2,3,5,7$.

**The sums.** $S_1=50+33+20+14=117$, $S_2=16+10+7+6+4+2=45$, $S_3=3+2+1+0=6$, $S_4=0$.

**The union.** $117-45+6=78$ numbers divisible by at least one of the four.

**The corrections.** $22$ numbers remain. Among them is $1$, to be removed; $2,3,5,7$ are missing, to be added: $22-1+4=25$ primes.
:::

::: esempio Number of surjective functions
$5$ different presents to $3$ children, and nobody must be left without. In how many ways?

**Without constraint.** Every present chooses its child: $3^5=243$.

**Who is left out.** $A_i$: child $i$ has no presents. $S_1=3\cdot2^5=96$, $S_2=3\cdot1^5=3$, $S_3=0$.

**The result.** $243-96+3=150$. These are the surjective functions from $5$ to $3$ elements.
:::

::: esempio Hockey-stick identity
Calculate $\binom22+\binom32+\binom42+\dots+\binom{10}2$ without adding.

**The set.** The trios of numbers between $1$ and $11$.

**First count.** $\binom{11}3=165$.

**Second count.** If the largest is $m+1$, the other two are chosen among the first $m$: $\binom m2$ ways. Adding for $m$ from $2$ to $10$ gives the sum we want. $\square$
:::

The program applies the principle to any number of divisors and compares it with the direct count.

```python Taking away and putting back
from itertools import combinations
from math import factorial, lcm

def union(N, divisors):
    total = 0
    for j in range(1, len(divisors) + 1):
        S = sum(N // lcm(*c) for c in combinations(divisors, j))
        total += S if j % 2 else -S
    return total

for divisors in ([2, 3, 5], [2, 3, 5, 7], [4, 6, 10]):
    direct = sum(any(n % d == 0 for d in divisors) for n in range(1, 1001))
    print(divisors, union(1000, divisors), direct)

for n in (4, 10):
    print(n, sum((-1)**j * factorial(n) // factorial(j) for j in range(n + 1)))
>>> uscita
[2, 3, 5] 734 734
[2, 3, 5, 7] 772 772
[4, 6, 10] 366 366
4 9
10 1334961
```

With divisors that have common factors, like $4,6,10$, the intersection is found with the least common multiple: multiplying them would give a wrong number. The last two lines are the wrong envelopes, $9$ and $1\,334\,961$.

## Common mistakes {#errori}

::: errore Inclusion-exclusion stopped at the pairs
$|A|+|B|+|C|$ minus the three intersections removes the centre altogether. The element-by-element check reveals it: balance $3-3=0$.
:::

::: errore Exclusive intersection and full intersection
"Fifteen know Python and Java" includes those who also know C. The zones of the drawing with exactly two languages are smaller: $15-6=9$.
:::

::: errore Double counting of different sets
Before writing the equality check that the two counts describe **the same** objects. Counting teams on the left and teams with a captain on the right produces a false identity.
:::

## Exercises {#esercizi}

::: esercizio Union of two sets [base]
In a group of $80$ people $50$ speak English, $30$ French and $12$ neither language. How many speak both? How many only English?
>>> soluzione
**At least one.** $80-12=68$.
---
**Both.** $50+30-68=12$.
---
**Only English.** $50-12=38$.
:::

::: esercizio Pigeonhole principle [base]
How many people are needed to be certain that at least two have their birthday in the same month? And at least four?
>>> soluzione
**At least two.** $13$, one more than the months.
---
**At least four.** With $36$ people they may be three per month. $37$ are needed.
:::

::: esercizio Words with at least one symbol of each type [medio]
How many words of $4$ symbols from the alphabet $\{a,b,c,1,2\}$ contain at least one letter and at least one digit? And how many contain each of the three letters at least once?
>>> soluzione
**The first.** All $5^4=625$; without letters $2^4=16$; without digits $3^4=81$; without anything $0$: $625-97=528$.
---
**The second.** If a given letter is missing $4$ symbols remain: $S_1=3\cdot4^4=768$, $S_2=3\cdot3^4=243$, $S_3=2^4=16$.
---
**The balance.** $625-768+243-16=84$. The check: one doubled letter, $3\cdot\tfrac{4!}{2!}=36$, or one digit, $2\cdot4!=48$.
:::

::: esercizio Combinatorial proof of an identity [medio]
Prove, by counting in two ways, that $\binom{2n}2=2\binom n2+n^2$. Then find the analogous formula for $\binom{3n}2$.
>>> soluzione
**The set.** The pairs among $2n$ people, split into $n$ in a red shirt and $n$ in a blue one.
---
**The cases.** Same colour: $\binom n2$ for the reds and as many for the blues. Different colours: $n\cdot n$. $\square$
---
**With three colours.** $3\binom n2+3n^2$: three groups, and three pairs of groups.
:::

::: esercizio Arrangements without adjacent couples [avanzato]
Three couples sit in a row on $6$ chairs. In how many ways is nobody next to their own partner?
>>> soluzione
**The sets.** $A_i$: couple $i$ is adjacent. An adjacent couple is treated as a block, which can be turned in $2$ ways.
---
**The intersections.** One block and four people: $2\cdot5!=240$. Two blocks: $4\cdot4!=96$. Three: $8\cdot3!=48$.
---
**The sums.** $S_1=3\cdot240=720$, $S_2=3\cdot96=288$, $S_3=48$.
---
**The result.** $720-(720-288+48)=240$: a third of the orderings.
:::

## Did you get it? {#domande}

::: domanda Count of an element common to four sets
An element is in exactly four sets. How many times is it counted in $S_2$?
( ) $4$ | It is the count in $S_1$.
( ) $2$ | $2$ is the number of sets per intersection.
(x) $6$ | The pairs of sets that contain it: $\binom42$.
:::

::: domanda Consistency of survey data
A survey of $100$ people declares: $70$ use the train, $60$ the bus, $20$ both. What can we deduce?
(x) The data contain a mistake. | The union would have $110$ people, more than the total.
( ) Everyone uses at least one means. | It would take a union of $100$.
( ) $10$ people use nothing. | $70+60-20$ exceeds $100$: the count goes beyond the total.
:::

::: domanda Sum of the binomial coefficients
$\binom n0+\binom n1+\dots+\binom nn=2^n$ because:
( ) The coefficients double from one row to the next. | The sum doubles; the single ones do not.
( ) Every coefficient is a power of two. | $\binom42=6$ refutes it.
(x) Both sides count the subsets of a set with $n$ elements. | On the left by size, on the right deciding element by element.
:::

## Summary and links {#sintesi}

::: sintesi What to take away
- Two counts of the same set give the same answer: it is a way of proving identities.
- $|A\cup B\cup C|=S_1-S_2+S_3$, and the signs alternate for any number of sets.
- To check a formula follow one element and look at the balance.
- With $N$ objects in $m$ drawers, one contains at least $\lceil N/m\rceil$.
:::

**Before this lesson**: [Arrangements, combinations, coefficients](unit:combinatoria-2).

**After this lesson**: [Probability, security, testing](unit:combinatoria-4), [Modular powers and the Chinese remainder theorem](unit:aritmetica-modulare-3).

**Further reading**: A. Benjamin and J. Quinn, *Proofs that Really Count*; M. Aigner and G. Ziegler, *Proofs from THE BOOK*.
