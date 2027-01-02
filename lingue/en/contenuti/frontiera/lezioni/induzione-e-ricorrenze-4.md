---
unit: induzione-e-ricorrenze-4
titolo: Loan repayment, tilings, populations
sottotitolo: Writing a recurrence by looking at the last step, and letting it say how much is paid, how many ways there are, how fast things grow
volume: Numerantia, galaxy of mathematics
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## The problem {#problema}

::: problema Amortisation of a loan
A bank lends $150\,000$ euros at $3\%$ a year, to be repaid in $25$ years with monthly instalments all equal. Dividing the capital by $300$ months the instalment would be $500$ euros. How much is really paid, and why so much more?
:::

Two things happen every month: the debt grows by $0.25\%$ and decreases by the instalment. One month's debt depends only on that of the month before, so there is a recurrence, and we know how to solve recurrences. The same happens with problems that have nothing to do with money: in how many ways a corridor is paved, how many passwords avoid two adjacent symbols, how a population grows. The real work is finding the rule, and there is a trick that almost always works.

## The idea in words {#idea}

::: idea Look at the last step
To count or calculate something of length $n$, ask **how it can end**. The final cases are few, and once the last piece is removed the same problem remains, shorter. Write the rule by adding the cases, check the first values by hand, and solve.
:::

To know in how many ways one can reach a square it is enough to know by which streets one enters it, and in how many ways one can reach the beginning of each. Counting like this avoids following every route from the start.

The analogy has two limits.

- The streets must be distinct: a route counted both from one street and from another would give too large a total.
- The method gives a rule, and the meaning of the first terms must be decided separately. The case of length zero often has **one** way, that of doing nothing.

## The guided experiment {#esperimento}

::: previsione Ways to climb a staircase by ones and twos
A staircase has $10$ steps. At every stride one climbs one of them, or two. In how many ways can it be climbed?
( ) $10$
( ) $55$
(x) $89$
( ) $1024$
>>> esito
The last stride is of one or of two. In the first case we were on step $9$, in the second on $8$: $s_{10}=s_9+s_8$. With $s_0=s_1=1$ we find $1,1,2,3,5,8,13,21,34,55,89$. They are the Fibonacci numbers, shifted by one place. $1024=2^{10}$ would count ten free choices, and here the strides have different lengths.
:::

::: laboratorio ricorrenze
{"vista":"lineare","p":1,"q":1,"inizio":[1,1],"quanti":11,"scelte":[{"nome":"staircase, strides of 1 and 2","p":1,"q":1,"inizio":[1,1],"quanti":11},{"nome":"2 × n corridor","p":1,"q":2,"inizio":[1,1],"quanti":11},{"nome":"long-lived rabbits, few young","p":0.5,"q":1,"inizio":[1,1],"quanti":16}]}
---
The second example counts the ways to cover a corridor of height $2$ and length $n$ with standing $2\times1$ tiles, pairs of lying tiles, and $2\times2$ slabs. Why is the second weight $2$? In the third change the first weight: for which value does the population stop growing?
:::

In the corridor the last stretch is a standing tile, which leaves $n-1$, or a $2\times2$ square filled in **two** ways, which leaves $n-2$: $c_n=c_{n-1}+2c_{n-2}$. The formula is $c_n=\tfrac{2^{n+1}+(-1)^n}3$, and the growth doubles at every step. In the third example the dominant root is $1$ when the first weight is zero, and then the terms repeat.

## The formalism {#formalismo}

The debt. Let $D_n$ be the debt after $n$ instalments, $i$ the monthly rate, $R$ the instalment.

::: legge Repayment in constant instalments
$D_n=(1+i)D_{n-1}-R$, hence $D_n=\dfrac Ri+\left(D_0-\dfrac Ri\right)(1+i)^n$. Imposing $D_N=0$: $\;R=\dfrac{D_0\,i}{1-(1+i)^{-N}}$.
:::

It is a first-order recurrence with fixed point $\tfrac Ri$: the debt for which the instalment pays exactly the interest, and nothing else. Starting below it, the debt moves away from it faster and faster, downwards.

::: lettura Where the instalment goes
{"w":420,"h":236,"items":[{"t":"poly","pts":[[44,38],[384,38],[384,188],[44,188]],"close":true,"c":"force","w":2.6,"parte":"r"},{"t":"poly","pts":[[44.0,108.9],[50.8,110.0],[57.6,111.1],[64.4,112.2],[71.2,113.3],[78.0,114.4],[84.8,115.6],[91.6,116.8],[98.4,118.0],[105.2,119.2],[112.0,120.4],[118.8,121.6],[125.6,122.9],[132.4,124.2],[139.2,125.5],[146.0,126.8],[152.8,128.1],[159.6,129.5],[166.4,130.9],[173.2,132.3],[180.0,133.7],[186.8,135.1],[193.6,136.6],[200.4,138.1],[207.2,139.6],[214.0,141.1],[220.8,142.7],[227.6,144.3],[234.4,145.9],[241.2,147.5],[248.0,149.2],[254.8,150.8],[261.6,152.5],[268.4,154.3],[275.2,156.0],[282.0,157.8],[288.8,159.6],[295.6,161.5],[302.4,163.3],[309.2,165.2],[316.0,167.1],[322.8,169.1],[329.6,171.1],[336.4,173.1],[343.2,175.1],[350.0,177.2],[356.8,179.3],[363.6,181.4],[370.4,183.6],[377.2,185.8],[384.0,187.6]],"c":"force2","w":3,"parte":"i"},{"t":"text","p":[118,160],"s":"interest","c":"force2","size":17,"parte":"i"},{"t":"text","p":[260,84],"s":"reduces the debt","c":"force3","size":17,"parte":"c"},{"t":"text","p":[214.0,28],"s":"constant instalment","c":"force","size":15,"parte":"r"},{"t":"line","p":[57.6,40.0,57.6,109.1],"c":"force3","w":1.6,"dash":true,"parte":"c"},{"t":"line","p":[84.8,40.0,84.8,113.6],"c":"force3","w":1.6,"dash":true,"parte":"c"},{"t":"line","p":[112.0,40.0,112.0,118.4],"c":"force3","w":1.6,"dash":true,"parte":"c"},{"t":"line","p":[139.2,40.0,139.2,123.5],"c":"force3","w":1.6,"dash":true,"parte":"c"},{"t":"line","p":[166.4,40.0,166.4,128.9],"c":"force3","w":1.6,"dash":true,"parte":"c"},{"t":"line","p":[193.6,96,193.6,134.6],"c":"force3","w":1.6,"dash":true,"parte":"c"},{"t":"line","p":[220.8,96,220.8,140.7],"c":"force3","w":1.6,"dash":true,"parte":"c"},{"t":"line","p":[248.0,96,248.0,147.2],"c":"force3","w":1.6,"dash":true,"parte":"c"},{"t":"line","p":[275.2,96,275.2,154.0],"c":"force3","w":1.6,"dash":true,"parte":"c"},{"t":"line","p":[302.4,96,302.4,161.3],"c":"force3","w":1.6,"dash":true,"parte":"c"},{"t":"line","p":[329.6,96,329.6,169.1],"c":"force3","w":1.6,"dash":true,"parte":"c"},{"t":"line","p":[356.8,40.0,356.8,177.3],"c":"force3","w":1.6,"dash":true,"parte":"c"},{"t":"text","p":[44.0,208],"s":"0","c":"muted","size":14},{"t":"text","p":[112.0,208],"s":"5","c":"muted","size":14},{"t":"text","p":[180.0,208],"s":"10","c":"muted","size":14},{"t":"text","p":[248.0,208],"s":"15","c":"muted","size":14},{"t":"text","p":[316.0,208],"s":"20","c":"muted","size":14},{"t":"text","p":[384.0,208],"s":"25","c":"muted","size":14},{"t":"text","p":[214.0,228],"s":"years","c":"muted","size":14}]}
---
$$\parte{r}{R}=\parte{i}{i\,D_{n-1}}+\parte{c}{\big(D_{n-1}-D_n\big)}$$

[r] $R$ : the instalment, always the same: the height of the rectangle
[i] $i\,D_{n-1}$ : the month's interest, on the remaining debt: it decreases
[c] $D_{n-1}-D_n$ : the part that reduces the debt: it grows like $(1+i)^n$
:::

Counting the ways. The rule of the last step produces recurrences of different orders, according to how far back the final cases look.

| Problem | How it can end | Rule |
|---|---|---|
| words of $0$ and $1$ without two adjacent $1$s | with $0$, or with $01$ | $w_n=w_{n-1}+w_{n-2}$ |
| staircase with strides of $1$, $2$, $3$ | with one of the three strides | $s_n=s_{n-1}+s_{n-2}+s_{n-3}$ |
| $n$ letters in envelopes, all wrong | letter $n$ swapped with another, or in a chain | $d_n=(n-1)(d_{n-1}+d_{n-2})$ |
| comparisons to sort $n$ elements by merging | merging two halves | $T(n)=2\,T(n/2)+n$ |

In the last row the index halves, instead of decreasing by one. It is brought back to the known case by setting $n=2^k$ and $b_k=T(2^k)$: then $b_k=2b_{k-1}+2^k$, and the solution $b_k=k\,2^k$ gives $T(n)=n\log_2n$. The number of halvings, $\log_2n$, multiplies the work of one level.

::: approfondimento Fibonacci's rabbit problem
In the *Liber abaci*, written in 1202, Leonardo of Pisa asks how many pairs of rabbits there will be in a year starting from one, if every pair produces another every month from its second month of life, and none dies. The pairs of month $n$ are those of the month before, plus a new one for every pair that already existed two months before: here is the rule. The model is naive on purpose, and little is needed to make it useful. Divide the individuals into age classes, give each a fertility and a probability of survival, and the calculation becomes a multiplication by a matrix, introduced by Patrick Leslie in the 1940s. The largest eigenvalue says whether the population grows or dies out, and the eigenvector the stable proportion between young and adults. Demographers and biologists who protect rare species still use this scheme. Indian mathematicians knew the same sequence many centuries earlier, counting the lines of verse made of short and long syllables: it is the problem of the staircase with strides of one and two.
:::

## The proofs {#dimostrazione}

**The debt formula.** From $x=(1+i)x-R$ we obtain the fixed point $x=\tfrac Ri$. The deviation $e_n=D_n-\tfrac Ri$ satisfies $e_n=(1+i)e_{n-1}$, hence $e_n=(1+i)^ne_0$. Setting $D_N=0$: $\tfrac Ri\big((1+i)^N-1\big)=D_0(1+i)^N$, and dividing by $(1+i)^N$ we find $R$. $\square$

**The wrong envelopes.** Letter $n$ ends up in an envelope $j\neq n$: $n-1$ choices. If letter $j$ goes into envelope $n$, the two have been swapped and $n-2$ letters remain to be misplaced: $d_{n-2}$ ways. Otherwise letter $j$ must avoid envelope $n$, which for it plays the role of its own: $n-1$ letters remain, each with one forbidden envelope, $d_{n-1}$ ways. $\square$

## Worked examples {#esempi}

::: esempio Computation of a constant instalment
$D_0=150\,000$, $i=0.0025$, $N=300$.

**The instalment.** $\dfrac{375}{1-1.0025^{-300}}\approx711.32$ euros.

**The total.** $300$ instalments make about $213\,395$ euros: $63\,395$ of interest.

**The first instalment.** The first month's interest is $375$ euros, more than half of the instalment. After a year the debt has come down to about $145\,908$.

**The threshold.** With an instalment of $375$ euros the debt would stay still forever.
:::

::: esempio Binary words without consecutive ones
How many words of $n$ binary digits avoid two consecutive $1$s? And what share are they, for $n=10$?

**The rule.** It ends in $0$: the rest is any good word of $n-1$ digits. It ends in $1$: before it there is a $0$, and the rest has $n-2$.

**The first ones.** $w_0=1$ (the empty word), $w_1=2$, then $3,5,8,13,21,34,55,89,144$.

**The share.** $\tfrac{144}{1024}\approx14\%$, and it falls by about a fifth for every extra digit, because $\tfrac\varphi2\approx0.81$.
:::

::: esempio Derangements
Ten people pick up a hat at random. With what probability does nobody find their own?

**The recurrence.** $d_1=0$, $d_2=1$, $d_3=2(1+0)=2$, $d_4=3(2+1)=9$, $d_5=44$, $\dots$, $d_{10}=1\,334\,961$.

**The probability.** $\tfrac{d_{10}}{10!}\approx0.36788$.

**The surprise.** It is $\tfrac1e$ up to the seventh digit, and stays so with a thousand people. The reason comes from the inclusion–exclusion principle, in the station on combinatorics.
:::

The program simulates the loan month by month, and checks one of the counting rules by listing all the cases.

```python The loan and the words
from itertools import product

D0, i, N = 150_000, 0.03 / 12, 300
R = D0 * i / (1 - (1 + i)**-N)

def months(instalment):
    D, n = D0, 0
    while D > 0.005 and n < 5000:
        D, n = D * (1 + i) - instalment, n + 1
    return n

print(f"instalment {R:.2f}, months {months(R)}")
for instalment in (400, 600, 800, 1000):
    n = months(instalment)
    print(f"{instalment:5} euros: {n:4} months, paid about {n * instalment}")

count = [sum("11" not in "".join(w) for w in product("01", repeat=n)) for n in range(10)]
print(count, all(count[n] == count[n - 1] + count[n - 2] for n in range(2, 10)))
>>> uscita
instalment 711.32, months 300
  400 euros: 1111 months, paid about 444400
  600 euros:  393 months, paid about 235800
  800 euros:  254 months, paid about 203200
 1000 euros:  189 months, paid about 189000
[1, 2, 3, 5, 8, 13, 21, 34, 55, 89] True
```

With $400$ euros a month one gets rid of the debt in more than ninety years, paying three times as much: the instalment barely exceeds the threshold of $375$. With $800$ almost four years are saved.

## Common mistakes {#errori}

::: errore Double counting in a tiling
In the corridor, saying "the last $2\times2$ square is filled in three ways: slab, two lying, two standing" counts twice the configurations that end with a standing tile. The final cases must exclude one another.
:::

::: errore Wrong initial value
$s_0=0$ for the staircase would give $s_2=1$ instead of $2$. Zero steps are climbed in one way only, by standing still, and the check on the first cases reveals it at once.
:::

::: errore Annual rate and monthly rate
$3\%$ a year divided by twelve gives $0.25\%$ a month, which compounded makes $1.0025^{12}-1\approx3.04\%$. Banks declare both numbers, with different names: it is worth knowing which one we are reading.
:::

## Exercises {#esercizi}

::: esercizio Climbs with steps of up to three [base]
With strides of $1$, $2$ or $3$ steps, in how many ways is a staircase of $7$ steps climbed?
>>> soluzione
**The first values.** $s_0=1$, $s_1=1$, $s_2=2$.
---
**The rule.** Sum of the previous three: $4,7,13,24,44$.
---
**The answer.** $s_7=44$.
:::

::: esercizio Accumulation by monthly deposits [base]
$100$ euros are paid at the end of every month into an account that yields $0.2\%$ a month. Write the recurrence and calculate the balance after $10$ years.
>>> soluzione
**The rule.** $S_n=1.002\,S_{n-1}+100$, $S_0=0$.
---
**The formula.** Fixed point $-50\,000$, hence $S_n=50\,000\,(1.002^n-1)$.
---
**After $120$ months.** $50\,000\,(1.270944-1)\approx13\,547$ euros, of which $12\,000$ paid in.
:::

::: esercizio Tilings with coloured tiles [medio]
A strip of $n$ cells is covered with tiles of length $1$, red or blue, and tiles of length $2$, green. Find the recurrence, the first five values, and the speed of growth.
>>> soluzione
**The last tile.** Red or blue: $2t_{n-1}$. Green: $t_{n-2}$. Hence $t_n=2t_{n-1}+t_{n-2}$.
---
**The values.** $1,2,5,12,29$.
---
**The growth.** $x^2=2x+1$, dominant root $1+\sqrt2\approx2.414$: $\tfrac{29}{12}\approx2.417$.
:::

::: esercizio Recurrence of a ternary algorithm [medio]
An algorithm solves a problem of size $n$ by dividing it into $3$ parts of size $\tfrac n3$, plus work $n$. Solve $T(n)=3T(\tfrac n3)+n$, $T(1)=0$, for $n=3^k$. What changes if only $2$ parts have to be solved?
>>> soluzione
**The substitution.** $b_k=T(3^k)$: $b_k=3b_{k-1}+3^k$. Dividing by $3^k$, $c_k=c_{k-1}+1$, hence $c_k=k$.
---
**The result.** $T(n)=n\log_3n$.
---
**With two parts.** $b_k=2b_{k-1}+3^k$. Try $b_k=\alpha3^k+\beta2^k$: $\alpha=\tfrac23\alpha+1$ gives $\alpha=3$, and $b_0=0$ gives $\beta=-3$. Hence $T(n)<3n$: the work is concentrated at the first level.
:::

::: esercizio Limiting fraction of derangements [avanzato]
From $d_n=(n-1)(d_{n-1}+d_{n-2})$ derive that $d_n-n\,d_{n-1}=(-1)^n$, and deduce that $\dfrac{d_n}{n!}=1-\dfrac1{1!}+\dfrac1{2!}-\dots+\dfrac{(-1)^n}{n!}$.
>>> soluzione
**A quantity that changes sign.** Let $u_n=d_n-n\,d_{n-1}$. From the rule $u_n=-d_{n-1}+(n-1)d_{n-2}=-u_{n-1}$.
---
**The first value.** $u_2=d_2-2d_1=1$, hence $u_n=(-1)^n$.
---
**Divide by $n!$.** $\dfrac{d_n}{n!}=\dfrac{d_{n-1}}{(n-1)!}+\dfrac{(-1)^n}{n!}$: at every step one term is added.
---
**The limit.** It is the series of $e^x$ at $x=-1$, and the remainder is less than $\tfrac1{(n+1)!}$: for $n=10$ the agreement with $\tfrac1e$ reaches the seventh digit. $\square$
:::

## Did you get it? {#domande}

::: domanda Effect of a larger instalment
For the same loan the monthly instalment is increased a little. What happens to the total interest?
( ) It increases, because more is paid every month. | More is paid, and for much less time.
(x) It decreases, and the time shortens. | The debt comes down sooner, and interest is computed on a smaller debt.
( ) It stays the same: it depends only on the rate. | It depends on the rate and on how long the debt lasts.
:::

::: domanda Recurrence for constrained words
How many sequences of letters $A$ and $B$ of length $n$ avoid three $B$s in a row? The right rule is:
( ) $b_n=b_{n-1}+b_{n-2}$ | It is the one that avoids two $B$s in a row.
(x) $b_n=b_{n-1}+b_{n-2}+b_{n-3}$ | It ends in $A$, in $AB$ or in $ABB$.
( ) $b_n=2b_{n-1}-1$ | The sequences to discard grow with $n$: a single one is not enough.
:::

::: domanda Stationary debt
With a monthly rate of $0.5\%$ and an instalment of $600$ euros, which debt would stay constant forever?
( ) $3000$ euros | It is $600$ divided by $0.2$: the rate is another.
( ) None: by paying, the debt always comes down. | If the instalment covers only the interest, the debt stays as it is.
(x) $120\,000$ euros | $\tfrac Ri=\tfrac{600}{0.005}$: the month's interest is exactly $600$.
:::

## Summary and links {#sintesi}

::: sintesi What to take away
- To find the rule ask how the object to be counted can end, with cases that exclude one another.
- Case zero and the first values are checked by hand.
- Debt repaid by instalments is $D_n=(1+i)D_{n-1}-R$, and the instalment comes from the fixed point.
- If the index is divided, set $n=2^k$ and go back to a known recurrence.
:::

**Before this lesson**: [Linear recurrences](unit:induzione-e-ricorrenze-3).

**After this lesson**: [Principles of counting](unit:combinatoria-1), [Dynamical systems and stochastic matrices](unit:autovalori-4).

**Further reading**: R. Graham, D. Knuth and O. Patashnik, *Concrete Mathematics*, chapter 7; H. Caswell, *Matrix Population Models*.
