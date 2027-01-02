---
unit: algoritmo-di-shor-3
titolo: Continued fractions and period extraction
sottotitolo: How a hidden denominator is recognised, and how the algorithm closes
volume: Quantumbra, galaxy of quantum
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## The problem {#problema}

::: problema Period from a single reading
The quantum machine has worked on $n=21$ with nine control qubits, and has given one reading: $427$. The period you are looking for is written in there. Where?
:::

[We know](unit:algoritmo-di-shor-2) that $427$ is close to a multiple of $\tfrac{512}r$, that is that $\tfrac{427}{512}$ is close to a fraction $\tfrac kr$ with a small denominator. The denominator is the period, the numerator came out at random. We must therefore solve an ancient problem: given a fraction with large numbers, find the simple one next to it.

The tool is more than three centuries old, is called a continued fraction, and is entirely ordinary. It consists of the same divisions as Euclid's algorithm.

## The idea in words {#idea}

::: idea The clockmaker's gears
A clockmaker must build two wheels that turn in the ratio $\tfrac{427}{512}$. Nobody cuts wheels with $512$ teeth. He then looks for two small numbers with an almost equal ratio, and finds $\tfrac56$: the error is less than one in a thousand. In the seventeenth century Christiaan Huygens designed his planetarium this way, with continued fractions.
:::

For the clockmaker $\tfrac56$ is a compromise. For us it is the truth, and $\tfrac{427}{512}$ is its approximation, forced by the finite number of qubits.

The analogy has two limits.

- The clockmaker can choose among many fractions, according to the precision wanted. Here the denominator must be smaller than $n$, and with a long enough register the good fraction is only one.
- No wheel hides anything. If the numerator $k$ has a factor in common with $r$, the fraction simplifies and shows only a divisor of the period.

## The guided experiment {#esperimento}

In the laboratory the reading $y$ is chosen. The table shows the fractions obtained by stopping the divisions at each row, and the one chosen is the last with denominator smaller than $21$.

::: previsione Partial denominator from a reading
$y=171$ comes out. $\tfrac{171}{512}\approx0.334$. What does the method propose?
( ) The period $6$.
(x) The denominator $3$, which is a divisor of the period.
( ) Nothing: the reading is too far away.
( ) The denominator $512$.
>>> esito
$\tfrac{171}{512}$ is close to $\tfrac26$, which simplifies to $\tfrac13$. The method finds $3$, and $2^3=8$ differs from $1$ modulo $21$: the check unmasks the error. Trying the double we have $2^6\equiv1$, and the period is found.
:::

::: laboratorio periodo
{"vista":"frazioni","n":21,"base":2,"qubit":9,"lettura":427,"seme":1}
---
Try the readings close to $427$: up to what distance does the fraction stay $\tfrac56$? Then try $256$ and $0$. Finally draw a few readings at random: how many give the period at once, how many a divisor of it, how many nothing?
:::

In the table there is almost always a row in which the whole part suddenly becomes large. The fraction of the previous row is the good one: a large number means that the approximation was already excellent.

## The formalism {#formalismo}

A **continued fraction** is obtained by separating the whole part and inverting the rest, several times:

$$\frac{427}{512}=0+\cfrac1{1+\cfrac1{5+\cfrac1{42+\cfrac12}}}.$$

The numbers $0,1,5,42,2$ are the quotients of Euclid's divisions between $427$ and $512$. Stopping at each level we have the **convergents**: $0$, $1$, $\tfrac56$, $\tfrac{211}{253}$, and finally the starting fraction.

::: lettura The convergents get closer
{"w":448,"h":158,"items":[{"t":"line","p":[28,92,420,92],"c":"muted","w":1.6},{"t":"line","p":[28.0,84,28.0,100],"c":"muted","w":1.6},{"t":"text","p":[28.0,120],"s":"0","size":14.5,"c":"muted","parte":"a"},{"t":"line","p":[93.33333333333333,84,93.33333333333333,100],"c":"muted","w":1.6},{"t":"text","p":[93.33333333333333,120],"s":"1/6","size":14.5,"c":"muted","parte":"a"},{"t":"line","p":[158.66666666666666,84,158.66666666666666,100],"c":"muted","w":1.6},{"t":"text","p":[158.66666666666666,120],"s":"2/6","size":14.5,"c":"muted","parte":"a"},{"t":"line","p":[224.0,84,224.0,100],"c":"muted","w":1.6},{"t":"text","p":[224.0,120],"s":"3/6","size":14.5,"c":"muted","parte":"a"},{"t":"line","p":[289.3333333333333,84,289.3333333333333,100],"c":"muted","w":1.6},{"t":"text","p":[289.3333333333333,120],"s":"4/6","size":14.5,"c":"muted","parte":"a"},{"t":"line","p":[354.6666666666667,84,354.6666666666667,100],"c":"muted","w":1.6},{"t":"text","p":[354.6666666666667,120],"s":"5/6","size":14.5,"c":"force2","parte":"r"},{"t":"line","p":[420.0,84,420.0,100],"c":"muted","w":1.6},{"t":"text","p":[420.0,120],"s":"1","size":14.5,"c":"muted","parte":"a"},{"t":"circle","p":[354.9,92,6.5],"c":"force","parte":"y"},{"t":"text","p":[354.921875,26],"s":"427/512","size":15.5,"c":"force","parte":"y"},{"t":"line","p":[354.921875,34,354.921875,84],"c":"force","w":1.4,"dash":true,"parte":"y"},{"t":"poly","pts":[[28.0,86.0],[47.6,79.7],[67.2,73.6],[86.8,67.8],[106.4,62.5],[126.0,57.7],[145.6,53.6],[165.2,50.4],[184.8,48.0],[204.4,46.5],[224.0,46.0],[243.6,46.5],[263.2,48.0],[282.8,50.4],[302.4,53.6],[322.0,57.7],[341.6,62.5],[361.2,67.8],[380.8,73.6],[400.4,79.7],[420.0,86.0]],"c":"accent","w":2,"parte":"p"},{"t":"poly","pts":[[420.0,86.0],[416.7,82.6],[413.5,79.2],[410.2,76.0],[406.9,73.1],[403.7,70.4],[400.4,68.2],[397.1,66.4],[393.9,65.1],[390.6,64.3],[387.3,64.0],[384.1,64.3],[380.8,65.1],[377.5,66.4],[374.3,68.2],[371.0,70.4],[367.7,73.1],[364.5,76.0],[361.2,79.2],[357.9,82.6],[354.7,86.0]],"c":"accent","w":2,"parte":"p"},{"t":"text","p":[153.44,30],"s":"first convergent, second, third","size":14.5,"c":"accent","parte":"p"},{"t":"text","p":[354.6666666666667,146],"s":"denominator: the period","size":14.5,"c":"force2","parte":"r"}]}
---
$$\frac{p_m}{q_m}=\frac{c_m\,p_{m-1}+p_{m-2}}{c_m\,q_{m-1}+q_{m-2}},\qquad\parte{y}{\frac yQ}:\quad\parte{p}{\frac01,\ \frac11},\ \parte{r}{\frac56},\ \dots$$

[y] $\tfrac yQ$ : the reading divided by the number of places, $\tfrac{427}{512}$
[p] $\tfrac01,\tfrac11$ : the first convergents, one on each side
[r] $\tfrac56$ : the last with denominator smaller than $n$: the candidate
[a] $\tfrac j6$ : the other possible fractions, at distance $\tfrac16$
:::

::: legge Convergent criterion
If $\Bigl|\dfrac yQ-\dfrac kr\Bigr|<\dfrac1{2r^2}$, then $\dfrac kr$, in lowest terms, is one of the convergents of $\dfrac yQ$.
:::

A reading close to a peak is at most half a place away from $k\tfrac Qr$, so $\tfrac yQ$ is at most $\tfrac1{2Q}$ away from $\tfrac kr$. With $Q\ge n^2>r^2$ the condition is satisfied: this is why the first register has twice the bits of $n$.

**How much work it is.** For a key of $2048$ bits the reading has $4096$ bits. The divisions are on average about $2400$, and an ordinary computer runs them in a few thousandths of a second. Each row is obtained from the two previous ones, so a few numbers in memory are enough.

**If the fraction has been simplified.** The denominator found is $\tfrac r{\gcd(k,r)}$. Three remedies, all ordinary:

- try the first multiples of the denominator, checking each time whether $a^{q}\equiv1$;
- make another reading, and take the least common multiple of the two denominators;
- change base, if the number is small and the attempt costs little.

::: legge Shor's algorithm
To factor $n$, odd and with at least two different prime factors: choose $a$ at random and check $\gcd(a,n)=1$; make one or more quantum readings; the continued fractions give $r$; if $r$ is even and $a^{r/2}\not\equiv-1$, the factors are $\gcd(a^{r/2}\pm1,n)$. Otherwise start again. On average a few rounds are enough, and the result is verified with a multiplication.
:::

::: approfondimento Frequency of favourable numerators
The probability that $k$ has no factors in common with $r$ is $\tfrac{\varphi(r)}r$, where $\varphi$ is Euler's function. It falls very slowly as $r$ grows, like the inverse of a logarithm of a logarithm: even in the worst case, for numbers of six hundred digits it stays above one in fifteen. With two readings the least common multiple is $r$ with probability always greater than $\tfrac6{\pi^2}\approx61\%$, whatever $r$ is. More recent versions of the algorithm, due to Martin Ekerå, obtain the factors from a single run almost always, with slightly longer ordinary work at the end.
:::

## The proofs {#dimostrazione}

**No fraction with a small denominator beats a convergent.** Let $x=\tfrac yQ$, with convergents $\tfrac{p_m}{q_m}$. We take a fraction $\tfrac pq$ with $q_m\le q<q_{m+1}$. We prove that $|qx-p|\ge|q_mx-p_m|$. Two successive convergents satisfy $p_{m+1}q_m-p_mq_{m+1}=\pm1$, so there are integers $u,v$ with $p=up_m+vp_{m+1}$ and $q=uq_m+vq_{m+1}$. If $v=0$ the inequality is obvious. If $v\neq0$, from $q<q_{m+1}$ it follows that $u$ is nonzero and has sign opposite to $v$. Also $q_mx-p_m$ and $q_{m+1}x-p_{m+1}$ have opposite signs, because the convergents alternate on the two sides of $x$. The two addends of $qx-p=u(q_mx-p_m)+v(q_{m+1}x-p_{m+1})$ then have the same sign, and the sum is at least as large as the first.

**The law.** Let $\tfrac pq=\tfrac kr$ be in lowest terms, with $\bigl|x-\tfrac pq\bigr|<\tfrac1{2q^2}$, and suppose it differs from $\tfrac{p_m}{q_m}$. Then

$$\frac1{q\,q_m}\le\Bigl|\frac pq-\frac{p_m}{q_m}\Bigr|\le\Bigl|x-\frac pq\Bigr|+\frac{|q_mx-p_m|}{q_m}<\frac1{2q^2}+\frac1{2q\,q_m}.$$

It follows that $\tfrac1{q_m}<\tfrac1q$, that is $q<q_m$, against the hypothesis. $\square$

## Worked examples {#esempi}

::: esempio Convergents of $\tfrac{427}{512}$
Find the convergents and the period for $n=21$, $a=2$.

**The divisions.** $427=0\cdot512+427$; $512=1\cdot427+85$; $427=5\cdot85+2$; $85=42\cdot2+1$; $2=2\cdot1$.

**The convergents.** $\tfrac01$, $\tfrac11$, $\tfrac{5\cdot1+0}{5\cdot1+1}=\tfrac56$, $\tfrac{42\cdot5+1}{42\cdot6+1}=\tfrac{211}{253}$.

**The check.** $2^6=64\equiv1$: $r=6$. Then $2^3=8$, and the factors are $\gcd(7,21)=7$ and $\gcd(9,21)=3$.
:::

::: esempio Combination of two partial denominators
Again with $r=6$ unknown, $171$ and $256$ come out. What is obtained?

**The first.** $\tfrac{171}{512}$ has convergents $0,\tfrac12,\tfrac13,\dots$: denominator $3$.

**The second.** $\tfrac{256}{512}=\tfrac12$: denominator $2$.

**Together.** The period is a multiple of $3$ and of $2$: the smallest candidate is $6$, and the check confirms it. Two partial clues make a complete one.
:::

::: esempio Period for $n=391$
$n=391$, $a=2$, eighteen controls, $Q=262\,144$. $y=110\,220$ comes out. Which period?

**The quotients.** $0,2,2,1,1,1,4,92,\dots$: the $92$ says to stop before it.

**The convergents.** $\tfrac12,\tfrac25,\tfrac37,\tfrac5{12},\tfrac8{19},\tfrac{37}{88}$. The candidate is $88$.

**The factors.** $2^{88}\equiv1$ and $2^{44}\equiv254$: as [in the first lesson](unit:algoritmo-di-shor-1), $23$ and $17$.
:::

```python The whole algorithm, with the readings drawn at random
from math import ceil, gcd, lcm, pi, sin
from random import Random

rng = Random(11)

def reading(Q, r):
    """One reading of the first register: the quantum machine, replaced by its law."""
    start = rng.randrange(r)
    m, u = ceil((Q - start) / r), rng.random()
    for y in range(Q):
        t = pi * (r * y % Q) / Q
        u -= m / Q if t == 0 else sin(m * t) ** 2 / (m * Q * sin(t) ** 2)
        if u < 0:
            return y
    return Q - 1

def denominator(y, Q, n):
    """The last convergent of y/Q with denominator smaller than n."""
    a, b, q0, q1 = y, Q, 1, 0
    while b:
        c = a // b
        if c * q1 + q0 >= n:
            break
        a, b, q0, q1 = b, a - c * b, q1, c * q1 + q0
    return q1

def factor(n):
    Q, readings = 2 ** (n * n - 1).bit_length(), 0
    while True:
        a, r = rng.randrange(2, n - 1), 1
        if gcd(a, n) > 1:
            continue
        true = next(k for k in range(1, n) if pow(a, k, n) == 1)       # needed only to simulate
        while pow(a, r, n) != 1:
            readings += 1
            r = lcm(r, denominator(reading(Q, true), Q, n))
            if r > n:                                  # a distant reading has spoiled the count
                r = 1
        b = pow(a, r // 2, n)
        if r % 2 == 0 and b != n - 1:
            return readings, a, r, sorted((gcd(b - 1, n), gcd(b + 1, n)))

for n in (15, 21, 35, 77, 91):
    trials = [factor(n) for _ in range(40)]
    readings, a, r, f = trials[0]
    mean = sum(p[0] for p in trials) / 40
    print(f"n = {n}: a = {a:2}, r = {r:2}, {f[0]} x {f[1]:2}   readings on average {mean:.1f}")
>>> uscita
n = 15: a = 11, r =  2, 3 x  5   readings on average 1.9
n = 21: a = 19, r =  6, 3 x  7   readings on average 2.9
n = 35: a = 13, r =  4, 5 x  7   readings on average 2.4
n = 77: a =  3, r = 30, 7 x 11   readings on average 3.9
n = 91: a = 73, r = 12, 7 x 13   readings on average 2.9
```

The average number of readings stays at a few units even as $n$ grows. What grows is the work inside each one.

## Common mistakes {#errori}

::: errore Denominator accepted without verification
A reading far from the peaks, or an unlucky numerator, give a wrong number that looks like the right one. The check $a^q\equiv1\pmod n$ costs an instant.
:::

::: errore Use of the last convergent
The last is $\tfrac yQ$ itself, with a power of $2$ as denominator. The useful one is the last with denominator smaller than $n$.
:::

::: errore Control register too short
With $Q$ smaller than $n^2$ there can be two fractions compatible with the same reading, and the method chooses at random. Variants with shorter registers exist, and they combine several readings with heavier ordinary computation.
:::

## Exercises {#esercizi}

::: esercizio Convergents of $\tfrac{85}{512}$ [base]
Find the convergents of $\tfrac{85}{512}$ and the proposed period, with $n=21$.
>>> soluzione
**The divisions.** $512=6\cdot85+2$, $85=42\cdot2+1$, $2=2\cdot1$: quotients $0,6,42,2$.
---
**The convergents.** $0$, $\tfrac16$, $\tfrac{42}{253}$, $\tfrac{85}{512}$. The last with denominator smaller than $21$ is $\tfrac16$: period $6$.
:::

::: esercizio Period from the multiple of a denominator [base]
$341$ out of $512$ comes out. Which denominator is found? How do we get to the period?
>>> soluzione
**The convergents.** Quotients $0,1,1,1,170,\dots$: $0,1,\tfrac12,\tfrac23$. Denominator $3$.
---
**The check.** $2^3=8\not\equiv1$. With the double, $2^6\equiv1$. The reading was close to $\tfrac46$.
:::

::: esercizio Success probability with one or two readings [medio]
For $r=6$ and readings all on the peaks, with $k$ uniform between $0$ and $5$: with what probability does one reading give $6$? And the least common multiple of two denominators?
>>> soluzione
**One.** The denominators for $k=0,\dots,5$ are $1,6,3,2,3,6$: two out of six, $\tfrac13$.
---
**Two.** The factor $2$ is missing if both $k$ are even: $\tfrac14$. The factor $3$ is missing if both are multiples of $3$: $\tfrac19$. They are independent: $\bigl(1-\tfrac14\bigr)\bigl(1-\tfrac19\bigr)=\tfrac34\cdot\tfrac89=\tfrac23$.
---
**The reading.** One more reading doubles the probability. In general the product $\prod\bigl(1-\tfrac1{p^2}\bigr)$ over the primes dividing $r$ always stays above $\tfrac6{\pi^2}$.
:::

::: esercizio Tolerance gained with one more qubit [medio]
With $Q\ge2n^2$ prove that even a reading one whole place away from $k\tfrac Qr$ leads to the right fraction. How does the guaranteed probability change?
>>> soluzione
**The distance.** $\bigl|\tfrac yQ-\tfrac kr\bigr|\le\tfrac1Q\le\tfrac1{2n^2}<\tfrac1{2r^2}$: the law applies.
---
**The probability.** Both places around each peak become good. By [phase estimation](unit:stima-di-fase-3) together they come out at least $81\%$ of the time, twice the $40\%$ of before. One more qubit is worth one run saved in two.
:::

::: esercizio Identity between consecutive convergents [avanzato]
Prove by induction that $p_{m+1}q_m-p_mq_{m+1}=\pm1$, using the formulas $p_{m+1}=c\,p_m+p_{m-1}$ and $q_{m+1}=c\,q_m+q_{m-1}$. What follows for the convergents?
>>> soluzione
**The step.** $p_{m+1}q_m-p_mq_{m+1}=(cp_m+p_{m-1})q_m-p_m(cq_m+q_{m-1})=-(p_mq_{m-1}-p_{m-1}q_m)$: the sign changes and the value stays.
---
**The start.** With $\tfrac{p_{-1}}{q_{-1}}=\tfrac10$ and $\tfrac{p_0}{q_0}=\tfrac{c_0}1$ we have $c_0\cdot0-1\cdot1=-1$.
---
**The consequences.** The convergents are already in lowest terms, because a common divisor of $p_m$ and $q_m$ would divide $1$. Two successive convergents are $\tfrac1{q_mq_{m+1}}$ apart, less and less. $\square$
:::

## Did you get it? {#domande}

::: domanda Large quotient and useful convergent
In the divisions of a reading the quotients $0,3,1,2,97,\dots$ appear. Where do we stop?
( ) After the $97$, which is the most important. | The denominator would become huge.
(x) Before the $97$. | A large quotient signals that the previous convergent was already very close.
( ) At the first nonzero quotient. | We would have too coarse a fraction.
:::

::: domanda Meaning of a zero reading
The machine gives $y=0$. What is learned about the period?
( ) That the period divides $Q$. | Zero comes out even when it does not divide it.
(x) Nothing: zero is a peak for any period. | It corresponds to $k=0$, and the fraction loses its denominator.
( ) That the period is $1$. | It would be only for $a=1$.
:::

::: domanda Division between quantum and classical computation
In the complete algorithm, which part requires the quantum machine?
( ) The continued fractions. | They are divisions between integers.
(x) Only the reading close to a multiple of $\tfrac Qr$. | All the rest is done on an ordinary computer in an instant.
( ) The check of the factors. | It is a multiplication.
:::

## Summary and links {#sintesi}

::: sintesi What to take away
- The reading divided by $Q$ is close to $\tfrac kr$: the period is the denominator.
- Continued fractions find it with Euclid's divisions: we take the last convergent with denominator smaller than $n$.
- With $Q\ge n^2$ the good fraction is only one.
- If the fraction has been simplified we try the multiples, or combine two readings; then we always check.
:::

**Before this lesson**: [Preparation of the periodic state](unit:algoritmo-di-shor-2); [Congruences and inverses](unit:aritmetica-modulare-2).

**After this lesson**: [Resource estimates for RSA](unit:algoritmo-di-shor-4).

**Further reading**: N. D. Mermin, *Quantum Computer Science*, section 3.7 and appendix K; G. H. Hardy, E. M. Wright, *An Introduction to the Theory of Numbers*, chapter X; M. Ekerå, “On completely factoring any integer efficiently in a single run of an order-finding algorithm”, 2021.
