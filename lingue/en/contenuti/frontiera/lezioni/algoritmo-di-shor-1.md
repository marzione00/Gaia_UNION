---
unit: algoritmo-di-shor-1
titolo: Factoring and period finding
sottotitolo: The piece of ordinary mathematics that turns a hard problem into the search for a rhythm
volume: Quantumbra, galaxy of quantum
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## The problem {#problema}

::: problema Factorisation of a three-digit number
$391$ is the product of two prime numbers. Which? With a few attempts they are found. For a number of six hundred digits the attempts would never end, and even the best known methods would take longer than the age of the universe. On this difficulty rest the [RSA keys](unit:aritmetica-modulare-4) that protect a good part of communications.
:::

In 1994 Peter Shor showed that a quantum machine can factor a number in a time that grows little faster than the cube of its digits. The idea has two halves. The first is arithmetic, and had been known for decades: factoring $n$ is equivalent to finding the **period** of a sequence of powers. The second is quantum: periods are read with the [Fourier transform](unit:trasformata-di-fourier-quantistica-1).

This lesson is devoted to the first half, and can be followed with pen and paper.

## The idea in words {#idea}

::: idea A ride on two carousels
Two carousels start together. One makes a turn in $4$ minutes, the other in $6$. Both are back at the start after $12$ minutes. Halfway, after $6$ minutes, the second is back at the start and the first is exactly on the opposite side. At that instant, just by looking at them, one realises that there are two carousels.
:::

The two carousels are the remainders modulo the two factors of $n$. Multiplying repeatedly by $a$ we turn on both together. Halfway through the common period, if we are lucky, on one we read $1$ and on the other $-1$: such a number separates the two factors.

The analogy has two limits.

- The carousels can be seen. The remainders modulo the factors are hidden: we only see the remainder modulo $n$, and a greatest common divisor takes care of separating them.
- Two carousels with the same pace are on the opposite side at the same instant, and the trick fails. It happens here too, and then we change $a$.

## The guided experiment {#esperimento}

In the laboratory a number to factor and a base $a$ are chosen. The drawing shows the remainder of $a^x$ divided by $n$ as $x$ grows. The dashed lines fall where the remainder is $1$ again.

::: previsione Fraction of useful bases
With $n=21$ the bases with no factors in common with $21$ are twelve. How many lead to the factors?
( ) All: the method is exact.
( ) None, except by chance.
(x) Six.
( ) Only one, the right one.
>>> esito
$1$, $4$ and $16$ fail, because they have an odd period, and $5$, $17$ and $20$, which halfway through the period give $20$, that is $-1$. The other six give $3$ and $7$. No base is known to be good in advance: we draw lots, and on average two attempts are enough.
:::

::: laboratorio periodo
{"vista":"potenze","n":15,"base":7}
---
With $15$ try all the bases: which period is the longest? Which base fails? Then move to $21$ and $35$, and look at the share of bases that work. What happens if you choose a base that has a factor in common with the number?
:::

The drawing is irregular within a period and perfectly regular from one period to the next. It is the same situation as the drum: the single values seem random, the rhythm does not.

## The formalism {#formalismo}

Let $n$ be the number to factor and $a$ a base with no factors in common with $n$. The powers $1,a,a^2,\dots$ modulo $n$ are finite in number and sooner or later return to $1$.

::: definizione Period of a base
The **period**, or order, of $a$ modulo $n$ is the smallest $r>0$ with $a^r\equiv1\pmod n$. The function $f(x)=a^x\bmod n$ satisfies $f(x+r)=f(x)$, and takes all different values within a period.
:::

Suppose that $r$ is even, and call $b=a^{r/2}\bmod n$ the value halfway. Then $b^2\equiv1$, that is

$$(b-1)(b+1)\equiv0\pmod n.$$

The product is a multiple of $n$. If neither of the two factors is one by itself, the divisors of $n$ have been shared between $b-1$ and $b+1$, and a greatest common divisor recovers them.

::: lettura Fifteen, with base seven
{"w":440,"h":200,"items":[{"t":"poly","pts":[[170.0,100.0],[169.6,106.9],[168.6,113.7],[166.8,120.4],[164.3,126.8],[161.2,133.0],[157.4,138.8],[153.0,144.2],[148.2,149.0],[142.8,153.4],[137.0,157.2],[130.8,160.3],[124.4,162.8],[117.7,164.6],[110.9,165.6],[104.0,166.0],[97.1,165.6],[90.3,164.6],[83.6,162.8],[77.2,160.3],[71.0,157.2],[65.2,153.4],[59.8,149.0],[55.0,144.2],[50.6,138.8],[46.8,133.0],[43.7,126.8],[41.2,120.4],[39.4,113.7],[38.4,106.9],[38.0,100.0],[38.4,93.1],[39.4,86.3],[41.2,79.6],[43.7,73.2],[46.8,67.0],[50.6,61.2],[55.0,55.8],[59.8,51.0],[65.2,46.6],[71.0,42.8],[77.2,39.7],[83.6,37.2],[90.3,35.4],[97.1,34.4],[104.0,34.0],[110.9,34.4],[117.7,35.4],[124.4,37.2],[130.8,39.7],[137.0,42.8],[142.8,46.6],[148.2,51.0],[153.0,55.8],[157.4,61.2],[161.2,67.0],[164.3,73.2],[166.8,79.6],[168.6,86.3],[169.6,93.1],[170.0,100.0]],"c":"muted","w":1.3},{"t":"circle","p":[104.0,34.0,18],"c":"body"},{"t":"poly","pts":[[122.0,34.0],[121.7,37.5],[120.6,40.9],[119.0,44.0],[116.7,46.7],[114.0,49.0],[110.9,50.6],[107.5,51.7],[104.0,52.0],[100.5,51.7],[97.1,50.6],[94.0,49.0],[91.3,46.7],[89.0,44.0],[87.4,40.9],[86.3,37.5],[86.0,34.0],[86.3,30.5],[87.4,27.1],[89.0,24.0],[91.3,21.3],[94.0,19.0],[97.1,17.4],[100.5,16.3],[104.0,16.0],[107.5,16.3],[110.9,17.4],[114.0,19.0],[116.7,21.3],[119.0,24.0],[120.6,27.1],[121.7,30.5],[122.0,34.0]],"c":"force","w":2.4,"parte":"u"},{"t":"text","p":[104.0,40.0],"s":"1","size":17,"c":"force","parte":"u"},{"t":"circle","p":[170.0,100.0,18],"c":"body"},{"t":"poly","pts":[[188.0,100.0],[187.7,103.5],[186.6,106.9],[185.0,110.0],[182.7,112.7],[180.0,115.0],[176.9,116.6],[173.5,117.7],[170.0,118.0],[166.5,117.7],[163.1,116.6],[160.0,115.0],[157.3,112.7],[155.0,110.0],[153.4,106.9],[152.3,103.5],[152.0,100.0],[152.3,96.5],[153.4,93.1],[155.0,90.0],[157.3,87.3],[160.0,85.0],[163.1,83.4],[166.5,82.3],[170.0,82.0],[173.5,82.3],[176.9,83.4],[180.0,85.0],[182.7,87.3],[185.0,90.0],[186.6,93.1],[187.7,96.5],[188.0,100.0]],"c":"force2","w":2.4,"parte":"g"},{"t":"text","p":[170.0,106.0],"s":"7","size":17,"c":"force2","parte":"g"},{"t":"circle","p":[104.0,166.0,18],"c":"body"},{"t":"poly","pts":[[122.0,166.0],[121.7,169.5],[120.6,172.9],[119.0,176.0],[116.7,178.7],[114.0,181.0],[110.9,182.6],[107.5,183.7],[104.0,184.0],[100.5,183.7],[97.1,182.6],[94.0,181.0],[91.3,178.7],[89.0,176.0],[87.4,172.9],[86.3,169.5],[86.0,166.0],[86.3,162.5],[87.4,159.1],[89.0,156.0],[91.3,153.3],[94.0,151.0],[97.1,149.4],[100.5,148.3],[104.0,148.0],[107.5,148.3],[110.9,149.4],[114.0,151.0],[116.7,153.3],[119.0,156.0],[120.6,159.1],[121.7,162.5],[122.0,166.0]],"c":"accent","w":2.4,"parte":"m"},{"t":"text","p":[104.0,172.0],"s":"4","size":17,"c":"accent","parte":"m"},{"t":"circle","p":[38.0,100.0,18],"c":"body"},{"t":"poly","pts":[[56.0,100.0],[55.7,103.5],[54.6,106.9],[53.0,110.0],[50.7,112.7],[48.0,115.0],[44.9,116.6],[41.5,117.7],[38.0,118.0],[34.5,117.7],[31.1,116.6],[28.0,115.0],[25.3,112.7],[23.0,110.0],[21.4,106.9],[20.3,103.5],[20.0,100.0],[20.3,96.5],[21.4,93.1],[23.0,90.0],[25.3,87.3],[28.0,85.0],[31.1,83.4],[34.5,82.3],[38.0,82.0],[41.5,82.3],[44.9,83.4],[48.0,85.0],[50.7,87.3],[53.0,90.0],[54.6,93.1],[55.7,96.5],[56.0,100.0]],"c":"force2","w":2.4,"parte":"g"},{"t":"text","p":[38.0,106.00000000000001],"s":"13","size":17,"c":"force2","parte":"g"},{"t":"text","p":[104,106],"s":"×7","size":16,"c":"muted"},{"t":"text","p":[214,52],"s":"the round has 4 stops: r = 4","size":15,"c":"force","a":"start","parte":"u"},{"t":"text","p":[214,84],"s":"halfway: 7² = 4","size":15,"c":"accent","a":"start","parte":"m"},{"t":"text","p":[214,122],"s":"GCD(4 − 1, 15) = 3","size":16,"c":"force3","a":"start","parte":"f"},{"t":"text","p":[214,148],"s":"GCD(4 + 1, 15) = 5","size":16,"c":"force3","a":"start","parte":"f"}]}
---
$$\parte{u}{7^4\equiv1}\pmod{15},\qquad\parte{m}{b=7^2\equiv4},\qquad\parte{f}{\gcd(b-1,15)=3,\ \ \gcd(b+1,15)=5}$$

[u] $7^4\equiv1$ : the powers $1,7,4,13$ and then $1$ again: period $4$
[g] $1,7,4,13$ : each stop is the previous one multiplied by $7$
[m] $b=4$ : the value halfway through the period: $4^2=16\equiv1$
[f] $\gcd(b\pm1,15)$ : $3$ and $5$ divide one $b-1$ and the other $b+1$
:::

::: legge Factors obtained from the period
If $r$ is even and $a^{r/2}\not\equiv-1\pmod n$, the numbers $\gcd\bigl(a^{r/2}-1,n\bigr)$ and $\gcd\bigl(a^{r/2}+1,n\bigr)$ are proper divisors of $n$. If $n$ is odd and has at least two different prime factors, at least half of the bases satisfy the two conditions.
:::

**What remains hard.** The greatest common divisor and the powers modulo $n$ are computed in an instant even with six hundred digits, with Euclid's algorithm and with [repeated squaring](unit:aritmetica-modulare-3). The period is not: it can be almost as long as $n$, and finding it by listing the powers would take $10^{600}$ steps. All the difficulty has gathered at a single point, and that is where the quantum machine comes in.

::: approfondimento Decryption without factoring
Mermin observes that for RSA the factors are not even needed. Whoever intercepts the encrypted message $c\equiv m^e$ can look for the period $r$ of $c$ modulo $n$. The message $m$ is a power of $c$, and $c$ a power of $m$, so they have the same period. It is then enough to find $d'$ with $ed'\equiv1\pmod r$: $c^{d'}\equiv m^{ed'}\equiv m$. With the key of the lesson on RSA, $n=391$, $e=3$ and $c=189$, the period of $189$ is $88$; the inverse of $3$ modulo $88$ is $59$, and $189^{59}\equiv42$, the message. The quantum machine has worked once, on the encrypted text, and the secret key remains unknown.
:::

## The proofs {#dimostrazione}

**The divisors are proper.** $n$ divides $(b-1)(b+1)$. It does not divide $b-1$, because otherwise $a^{r/2}\equiv1$ and the period would be shorter than $r$. By hypothesis it does not divide $b+1$. If $\gcd(b-1,n)$ were $1$, $n$ would have to divide $b+1$; if it were $n$, it would divide $b-1$. So it is a divisor strictly between $1$ and $n$, and the same holds for $\gcd(b+1,n)$. $\square$

**At least half of the bases, for $n=pq$.** By the Chinese remainder theorem choosing $a$ amounts to choosing, independently, a remainder modulo $p$ and one modulo $q$. Let $r_p$ and $r_q$ be their periods: $r$ is the least common multiple. We count how many times $2$ divides each.

If the two numbers of times differ, for example larger for $r_p$, then $\tfrac r2$ is a multiple of $r_q$ and not of $r_p$: $b\equiv1$ modulo $q$, while modulo $p$ it equals $-1$, because its square is $1$ and it differs from $1$. The base is good. If the two numbers are equal the base fails: $r$ is odd, or $b\equiv-1$ on both.

It remains to see that equality happens at most half of the time. The remainders modulo $p$ are the powers of a single element $g$, and $p-1=2^sp'$ with $p'$ odd. $g^k$ has a period divisible by $2^s$ if and only if $k$ is odd, that is half of the time. So no number of times has probability greater than $\tfrac12$, and the probability of coinciding with that of the other prime is at most $\tfrac12$. $\square$

## Worked examples {#esempi}

::: esempio Factorisation of $21$ with base $2$
Factor $21$ using $a=2$.

**The powers.** $1,2,4,8,16,11$ and then $22\equiv1$: period $6$.

**Halfway.** $b=2^3=8$, and $8^2=64=3\cdot21+1$.

**The factors.** $\gcd(7,21)=7$ and $\gcd(9,21)=3$.
:::

::: esempio Ineffective bases for $21$
Why do the bases $4$ and $5$ give nothing with $n=21$?

**Four.** $4,16,64\equiv1$: period $3$, odd. Halfway there is no power.

**Five.** Period $6$, and $5^3=125=6\cdot21-1\equiv-1$. Then $b+1$ is a multiple of $21$ and $\gcd(b-1,21)=\gcd(19,21)=1$.

**The reading.** We throw away the base and take another. The period found was right, and entirely useless.
:::

::: esempio Factorisation of $391$
With $n=391$ and $a=2$ the period is $88$, and $2^{44}\equiv254$. Find the factors.

**The check.** $254^2=64\,516=165\cdot391+1$.

**The divisors.** $\gcd(253,391)=23$ and $\gcd(255,391)=17$.

**The reading.** $23\cdot17=391$. Euclid took a few steps; the period, by listing, would have taken $88$.
:::

```python Factoring with the period, and reading a message
from math import gcd

def period(a, n):
    """The period by listing: it is the step the quantum machine will replace."""
    x, r = a % n, 1
    while x != 1:
        x, r = x * a % n, r + 1
    return r

def factor(n, a):
    if gcd(a, n) > 1:
        return "common factor"
    r = period(a, n)
    b = pow(a, r // 2, n)
    if r % 2:
        return f"r = {r} odd"
    if b == n - 1:
        return f"r = {r}, half = -1"
    return f"r = {r}, {gcd(b - 1, n)} x {gcd(b + 1, n)}"

for n, a in ((15, 7), (21, 2), (21, 4), (21, 5), (391, 2), (1147, 2)):
    print(f"n = {n:4}  a = {a}: {factor(n, a)}")

for n in (15, 21, 35, 391, 1147):
    bases = [a for a in range(1, n) if gcd(a, n) == 1]
    good = sum(" x " in factor(n, a) for a in bases)
    print(f"n = {n:4}: good bases {good} out of {len(bases)}, {100 * good / len(bases):.1f}%")

n, e, c = 391, 3, 189                              # a public key and an encrypted message
r = period(c, n)
print("period of the encrypted text", r, "  message", pow(c, pow(e, -1, r), n))
>>> uscita
n =   15  a = 7: r = 4, 3 x 5
n =   21  a = 2: r = 6, 7 x 3
n =   21  a = 4: r = 3 odd
n =   21  a = 5: r = 6, half = -1
n =  391  a = 2: r = 88, 23 x 17
n = 1147  a = 2: r = 180, 31 x 37
n =   15: good bases 6 out of 8, 75.0%
n =   21: good bases 6 out of 12, 50.0%
n =   35: good bases 18 out of 24, 75.0%
n =  391: good bases 330 out of 352, 93.8%
n = 1147: good bases 810 out of 1080, 75.0%
period of the encrypted text 88   message 42
```

The good bases are always at least half. The last line reads the message using only public data and a period.

## Common mistakes {#errori}

::: errore Odd period
$a^{r/2}$ with $r$ odd does not exist among the integer remainders. Rounding $\tfrac r2$ gives a number whose square is not $1$, and the greatest common divisor will almost always be $1$.
:::

::: errore Failure attributed to the number
A failed attempt concerns the base chosen. With ten random bases the probability of always failing is below one in a thousand.
:::

::: errore Elementary cases neglected
If $n$ is even, or a power of a single prime, the method may work with no base. These are cases recognised in an instant with ordinary methods, and are checked beforehand.
:::

## Exercises {#esercizi}

::: esercizio Period and factors of $15$ [base]
Find the period of $2$ modulo $15$ and the factors. What happens with $a=14$?
>>> soluzione
**Base two.** $2,4,8,16\equiv1$: $r=4$, $b=4$, and $\gcd(3,15)=3$, $\gcd(5,15)=5$.
---
**Base fourteen.** $14\equiv-1$: $r=2$ and $b=14\equiv-1$. It fails, and it is the only base between $2$ and $14$ to do so.
:::

::: esercizio Factors of $35$ from the period [base]
$8$ modulo $35$ has period $4$. Find the factors.
>>> soluzione
**Halfway.** $8^2=64\equiv29$. Check: $29\equiv-6$ and $36\equiv1$.
---
**The divisors.** $\gcd(28,35)=7$ and $\gcd(30,35)=5$.
:::

::: esercizio RSA message decrypted with the period [medio]
The public key is $n=55$, $e=3$, and the encrypted message is $c=13$. Find the period of $13$ modulo $55$, and then the message.
>>> soluzione
**The powers.** $13^2=169\equiv4$, $13^4\equiv16$, $13^5\equiv208\equiv43$, $13^{10}\equiv43^2=1849\equiv34$, $13^{20}\equiv34^2=1156\equiv1$. No smaller divisor of $20$ gives $1$: $r=20$.
---
**The exponent.** $3d'\equiv1\pmod{20}$: $d'=7$.
---
**The message.** $13^7=13^4\cdot13^2\cdot13\equiv16\cdot4\cdot13=832\equiv7$. Check: $7^3=343\equiv13$.
:::

::: esercizio Number of bases to try [medio]
A base is good with probability at least $\tfrac12$. How many bases are needed for the probability of failing to fall below one in a million? And with $n=391$, where the share is $93.75\%$?
>>> soluzione
**In the worst case.** $2^{-k}<10^{-6}$: $k=20$.
---
**With 391.** $0.0625^k=2^{-4k}<10^{-6}$: $k=5$. The share is high because $16$ contains $2$ four times and $22$ only once.
:::

::: esercizio Power of an odd prime [avanzato]
Let $n=p^2$ with $p$ an odd prime. Prove that if $b^2\equiv1\pmod n$ then $b\equiv\pm1$. What follows for the method?
>>> soluzione
**One factor only.** $p^2$ divides $(b-1)(b+1)$. The two numbers differ by $2$, and $p$ is odd: $p$ divides only one of them.
---
**The conclusion.** That one is divisible by the whole of $p^2$, so $b\equiv1$ or $b\equiv-1$.
---
**The method.** With $r$ even we always have $b\equiv-1$, and no base works. For these $n$, however, it is enough to take the square root: $\sqrt n=p$. $\square$
:::

## Did you get it? {#domande}

::: domanda Step intractable for a classical computer
In the method of the period, which step can an ordinary machine not do quickly for numbers of six hundred digits?
( ) The greatest common divisor. | Euclid's algorithm takes a few thousand steps.
( ) Computing $a^x$ for huge $x$. | With repeated squaring a few thousand multiplications are enough.
(x) Finding the period. | It can be almost as long as the number itself.
:::

::: domanda Non-trivial roots of unity
Why does the value $b$ halfway through the period reveal the factors?
( ) Because $b$ is half of $n$. | Half refers to the exponent.
( ) Because $b$ is one of the factors. | In the case of $15$ it is $4$.
(x) Because $b^2\equiv1$ without $b$ being $\pm1$, and this is possible only if $n$ has several factors. | It is $1$ with respect to one and $-1$ with respect to the other.
:::

::: domanda Root equal to minus one
You have found $r=10$, and $a^5\equiv-1\pmod n$. What do you do?
( ) You conclude that $n$ is prime. | It also happens with composite numbers, like $21$ with base $5$.
( ) You try with $a^{2}$ modulo $n$. | It gives divisors only by chance.
(x) You choose another base and start again. | At least half of the bases work.
:::

## Summary and links {#sintesi}

::: sintesi What to take away
- The powers of $a$ modulo $n$ repeat with a period $r$, the smallest with $a^r\equiv1$.
- If $r$ is even and $a^{r/2}\not\equiv-1$, the greatest common divisors of $a^{r/2}\pm1$ with $n$ are factors.
- At least half of the bases work: a few attempts are enough.
- The only slow step is finding $r$. With the period of the encrypted text one reads an RSA message even without the factors.
:::

**Before this lesson**: [Modular powers and the Chinese remainder theorem](unit:aritmetica-modulare-3); [Check codes and the RSA system](unit:aritmetica-modulare-4).

**After this lesson**: [Preparation of the periodic state](unit:algoritmo-di-shor-2).

**Further reading**: N. D. Mermin, *Quantum Computer Science*, sections 3.1, 3.2, 3.3 and 3.10; P. W. Shor, “Polynomial-time algorithms for prime factorization and discrete logarithms on a quantum computer”, 1997; G. L. Miller, “Riemann's hypothesis and tests for primality”, 1976.
