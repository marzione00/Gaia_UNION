---
unit: aritmetica-modulare-3
titolo: Modular powers and the Chinese remainder theorem
sottotitolo: Powers by squaring, the theorems of Fermat and Euler
volume: Numerantia, galaxy of mathematics
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## The problem {#problema}

::: problema Powers with very large exponents
Every time a browser opens a secure page, a computer raises a number of three hundred digits to an exponent of three hundred digits, modulo another equally long number. Multiplying as many times as the exponent says would take longer than the age of the universe, on any machine. And yet the page appears in an instant. How?
:::

Two ideas are needed. The first is computational: a power is reached by doubling the exponent, and about two thousand multiplications are enough instead of $10^{300}$. The second is structural: the powers modulo a prime number start again after a number of steps known in advance. Together they make manageable numbers that nobody could write out as an expanded power.

## The idea in words {#idea}

::: idea Doubling instead of adding
To get to $x^{16}$ four multiplications are enough: $x^2$, $x^4$, $x^8$, $x^{16}$, each the square of the previous one. Every other exponent is a sum of powers of two, and the power is the product of the corresponding squares. By reducing at every step, the numbers always stay smaller than the modulus.
:::

To weigh any object with few standard weights we use weights of $1,2,4,8,16$ grams. With five weights we get to $31$ grams, with twenty to over a tonne. Exponents are composed in the same way.

The analogy has two limits.

- Weights are added, powers are multiplied: to exponents that are added correspond factors.
- Scales give the weight, and from the weight we go back to the standard weights used. From the result of a modular power, going back to the exponent is a problem for which no fast method is known, and part of cryptography rests on this asymmetry.

## The guided experiment {#esperimento}

::: previsione Cost of fast exponentiation
To calculate $3^{1000}$ modulo $7$, reducing at every step, how many multiplications are needed at most with the method of squares?
( ) $999$
( ) About $500$
( ) About $100$
(x) Fewer than $20$
>>> esito
$1000$ in binary is $1111101000$: ten digits, six of which are $1$. $9$ squares and $5$ products are needed, fourteen in all. With an argument zero multiplications are enough: the powers of $3$ modulo $7$ repeat every $6$, $1000$ leaves remainder $4$, and $3^4=81\equiv4$.
:::

::: laboratorio orologio
{"vista":"potenze","a":3,"n":7,"scelte":[{"nome":"3, modulo 7","a":3,"n":7},{"nome":"2, modulo 7","a":2,"n":7},{"nome":"5, modulo 23","a":5,"n":23},{"nome":"3, modulo 20","a":3,"n":20},{"nome":"6, modulo 20","a":6,"n":20}]}
---
The green line marks the return to $1$. With prime moduli try several bases and note after how many steps we return: what is the relation with $n-1$? Then choose a composite modulus. What happens when base and modulus have a common divisor?
:::

With $n$ prime the number of steps always divides $n-1$: modulo $7$ we find $6$ for base $3$ and $3$ for base $2$, modulo $23$ almost always $22$ or $11$. With $n=20$ base $3$ returns after $4$ steps, and base $6$ never: $6,16,16,16,\dots$ Looking at the points it is hard to predict the next one, and this apparent disorder is precious to those who want to hide a message.

## The formalism {#formalismo}

::: legge Exponentiation by squaring
If $e=\sum_je_j2^j$ is the binary notation of the exponent, $a^e=\prod_{e_j=1}a^{2^j}$. $\lfloor\log_2e\rfloor$ squares are needed and, at most, as many products.
:::

::: lettura Three to the thirteenth, modulo fifty
{"w":420,"h":218,"items":[{"t":"poly","pts":[[30,54],[94,54],[94,102],[30,102]],"close":true,"c":"force2","w":2.6,"parte":"q"},{"t":"text","p":[62,86],"s":"3","c":"force2","size":22,"parte":"q"},{"t":"text","p":[62,40],"s":"3¹","c":"force2","size":18,"parte":"q"},{"t":"text","p":[62,134],"s":"1","c":"force","size":22,"parte":"b"},{"t":"arrow","p":[97,78,125,78],"c":"ax","w":2,"parte":"q"},{"t":"text","p":[110,68],"s":"( )²","c":"ax","size":13,"parte":"q"},{"t":"arrow","p":[62,144,164.9,178],"c":"force3","w":1.8,"parte":"r"},{"t":"poly","pts":[[128,54],[192,54],[192,102],[128,102]],"close":true,"c":"muted","w":1.4,"parte":"q"},{"t":"text","p":[160,86],"s":"9","c":"muted","size":22,"parte":"q"},{"t":"text","p":[160,40],"s":"3²","c":"muted","size":18,"parte":"q"},{"t":"text","p":[160,134],"s":"0","c":"muted","size":22,"parte":"b"},{"t":"arrow","p":[195,78,223,78],"c":"ax","w":2,"parte":"q"},{"t":"text","p":[208,68],"s":"( )²","c":"ax","size":13,"parte":"q"},{"t":"poly","pts":[[226,54],[290,54],[290,102],[226,102]],"close":true,"c":"force2","w":2.6,"parte":"q"},{"t":"text","p":[258,86],"s":"31","c":"force2","size":22,"parte":"q"},{"t":"text","p":[258,40],"s":"3⁴","c":"force2","size":18,"parte":"q"},{"t":"text","p":[258,134],"s":"1","c":"force","size":22,"parte":"b"},{"t":"arrow","p":[293,78,321,78],"c":"ax","w":2,"parte":"q"},{"t":"text","p":[306,68],"s":"( )²","c":"ax","size":13,"parte":"q"},{"t":"arrow","p":[258,144,223.7,178],"c":"force3","w":1.8,"parte":"r"},{"t":"poly","pts":[[324,54],[388,54],[388,102],[324,102]],"close":true,"c":"force2","w":2.6,"parte":"q"},{"t":"text","p":[356,86],"s":"11","c":"force2","size":22,"parte":"q"},{"t":"text","p":[356,40],"s":"3⁸","c":"force2","size":18,"parte":"q"},{"t":"text","p":[356,134],"s":"1","c":"force","size":22,"parte":"b"},{"t":"arrow","p":[356,144,253.1,178],"c":"force3","w":1.8,"parte":"r"},{"t":"text","p":[209,204],"s":"3 · 31 · 11  →  23","c":"force3","size":20,"parte":"r"}]}
---
$$3^{\parte{b}{13}}=3^{\parte{b}{8+4+1}}=\parte{q}{3^8}\cdot\parte{q}{3^4}\cdot\parte{q}{3^1}\equiv11\cdot31\cdot3\equiv\parte{r}{23}$$

[b] $1101$ : the exponent in binary, read from the right: which squares are used
[q] $3^{2^j}$ : the successive squares, reduced modulo $50$ every time
[r] $23$ : the product of the lit ones, reduced. And indeed $3^{13}=1\,594\,323$
:::

The second idea concerns the length of the cycle.

::: legge Fermat's little theorem
If $p$ is prime and $p$ does not divide $a$, then $a^{p-1}\equiv1\pmod p$. For every $a$ we have $a^p\equiv a\pmod p$.
:::

Hence exponents can be reduced modulo $p-1$. The **order** of $a$, that is the number of steps after which the powers return to $1$, is a divisor of $p-1$, which is sometimes smaller.

For a composite modulus the place of $p-1$ is taken by **Euler's function** $\varphi(n)$, the number of integers between $1$ and $n$ that are coprime to $n$.

::: legge Euler's theorem
If $a$ and $n$ are coprime, $a^{\varphi(n)}\equiv1\pmod n$. Moreover $\varphi(p)=p-1$, $\varphi(pq)=(p-1)(q-1)$ for different primes, and in general $\varphi(n)=n\prod_{p\mid n}\left(1-\tfrac1p\right)$.
:::

The third idea lets us break a large modulus into small ones.

::: legge Chinese remainder theorem
If $m$ and $n$ are coprime, for every pair of remainders $r,s$ there is exactly one $x$ modulo $mn$ with $x\equiv r\pmod m$ and $x\equiv s\pmod n$. The same holds with several moduli, pairwise coprime.
:::

To find $x$ start from the first condition, $x=r+mk$, and put it in the second: $mk\equiv s-r\pmod n$, a congruence solved with the inverse of $m$. A number thus becomes a list of small remainders, and sums and products are done on each remainder separately, even on different machines.

::: approfondimento Fermat primality test
Fermat's theorem, read backwards, is a detector. If $2^{n-1}$ is different from $1$ modulo $n$, then $n$ is composite, and we know it without knowing any of its divisors. If the result is $1$, $n$ is suspected of being prime, without certainty: $341=11\cdot31$ passes the test with base $2$ and fails it with base $3$. There are numbers that deceive all the bases coprime to them, the Carmichael numbers, the smallest of which is $561=3\cdot11\cdot17$. A strengthened version of the test, due to Gary Miller and Michael Rabin, removes the defect: for every composite $n$ at least three quarters of the bases unmask it. After forty bases chosen at random the probability of being deceived is less than $4^{-40}$, much smaller than that of a computer fault. The prime numbers of cryptography are found this way, by trying numbers at random. In 2002 three Indian researchers, Agrawal, Kayal and Saxena, also found a method that is fast and free of any uncertainty.
:::

## The proofs {#dimostrazione}

**Euler's theorem, which contains Fermat's.** Let $u_1,\dots,u_k$ be the invertible elements modulo $n$, with $k=\varphi(n)$. Multiplying them all by $a$, which is invertible, shuffles them: the products $au_i$ are still invertible and all different. Hence $\prod au_i\equiv\prod u_i$, that is $a^k\prod u_i\equiv\prod u_i$. The product of the $u_i$ is invertible and cancels: $a^k\equiv1$. If $n=p$ is prime, $k=p-1$. $\square$

**The Chinese theorem.** The function that associates to $x$ modulo $mn$ the pair of its remainders goes from a set of $mn$ elements to one of $mn$. It is injective: if $x$ and $x'$ have the same remainders, $x-x'$ is a multiple of $m$ and of $n$, and hence of $mn$. Between finite sets equally numerous it is then bijective. $\square$

**The product for $\varphi$.** In the same correspondence $x$ is coprime to $mn$ if and only if its two remainders are coprime to $m$ and to $n$: $\varphi(mn)=\varphi(m)\varphi(n)$. $\square$

## Worked examples {#esempi}

::: esempio Last two digits of a power
Find the last two digits of $7^{222}$.

**The modulus.** $100$, with $\varphi(100)=100\cdot\tfrac12\cdot\tfrac45=40$. Hence $7^{40}\equiv1$ and $7^{222}\equiv7^{22}$.

**The order is smaller.** $7^2=49$, $7^4=2401\equiv1$. The exponent is reduced modulo $4$: $222\equiv2$.

**The result.** $49$.
:::

::: esempio Sunzi's problem
A Chinese text of about sixteen centuries ago asks for a number that divided by $3$ leaves remainder $2$, by $5$ remainder $3$, by $7$ remainder $2$.

**First and third together.** Remainder $2$ both by $3$ and by $7$: $x=2+21k$.

**The second.** $2+21k\equiv2+k\equiv3\pmod5$: $k\equiv1$.

**The solution.** $x=23$, and all the others at distance $105$: $128,233,\dots$
:::

::: esempio Composite revealed by the Fermat test
Is $91$ prime?

**The test.** Calculate $2^{90}$ modulo $91$. In binary $90=1011010$.

**The squares.** $2^2=4$, $2^4=16$, $2^8=256\equiv74$, $2^{16}\equiv5476\equiv16$, $2^{32}\equiv74$, $2^{64}\equiv16$.

**The product.** $2^{64}\cdot2^{16}\cdot2^8\cdot2^2\equiv16\cdot16\cdot74\cdot4\equiv64$. It is different from $1$, hence $91$ is composite. The factors, $7$ and $13$, the test does not reveal.
:::

The program shows the steps of the power, looks for the numbers that deceive Fermat's test, and rebuilds a number from its remainders.

```python Squares, deceptions, remainders
from math import isqrt

def power(a, e, n):
    r, steps = 1, []
    while e:
        if e & 1:
            r = r * a % n
        steps.append((e & 1, a))
        a, e = a * a % n, e >> 1
    return r, steps

print(power(3, 13, 50))
prime = lambda n: n > 1 and all(n % d for d in range(2, isqrt(n) + 1))
for bases in ([2], [2, 3], [2, 3, 5]):
    deceivers = [n for n in range(7, 10**4, 2)
                 if all(pow(b, n - 1, n) == 1 for b in bases) and not prime(n)]
    print(bases, len(deceivers), deceivers[:4])

def chinese(remainders, moduli):
    x, M = 0, 1
    for r, m in zip(remainders, moduli):
        x += M * ((r - x) * pow(M, -1, m) % m)
        M *= m
    return x, M

print(chinese([2, 3, 2], [3, 5, 7]), chinese([2, 3, 4], [7, 11, 13]))
>>> uscita
(23, [(1, 3), (0, 9), (1, 31), (1, 11)])
[2] 22 [341, 561, 645, 1105]
[2, 3] 7 [1105, 1729, 2465, 2701]
[2, 3, 5] 4 [1729, 2821, 6601, 8911]
(23, 105) (212, 1001)
```

Among the numbers below ten thousand base $2$ is deceived twenty-two times, and three bases together very few. For large numbers chosen at random deceptions are even rarer.

## Common mistakes {#errori}

::: errore Exponent reduced modulo $n$
Modulo $7$ the exponent is reduced modulo $6$. With $3^{1000}$, using $1000\equiv6\pmod7$ would give $3^6\equiv1$ instead of $4$.
:::

::: errore Euler's theorem without coprimality
$6^{\varphi(20)}=6^8\equiv16\pmod{20}$, and the theorem would promise $1$. The hypothesis is that base and modulus are coprime.
:::

::: errore Certainty attributed to the Fermat test
A result different from $1$ proves that the number is composite. A result equal to $1$ is a clue, which is strengthened by changing base.
:::

## Exercises {#esercizi}

::: esercizio Application of exponentiation by squaring [base]
Calculate $5^{11}$ modulo $13$ with squares, and $2^{100}$ modulo $11$ with Fermat's theorem.
>>> soluzione
**The squares.** $5^2=25\equiv12$, $5^4\equiv144\equiv1$, $5^8\equiv1$.
---
**The product.** $11=8+2+1$: $1\cdot12\cdot5=60\equiv8$.
---
**The second.** $2^{10}\equiv1$, hence $2^{100}\equiv1$.
:::

::: esercizio Values of Euler's function [base]
Calculate $\varphi(12)$, $\varphi(35)$ and $\varphi(1000)$. For $12$ list the numbers counted.
>>> soluzione
**Twelve.** $1,5,7,11$: $4$. With the formula $12\cdot\tfrac12\cdot\tfrac23=4$.
---
**The others.** $\varphi(35)=4\cdot6=24$; $\varphi(1000)=1000\cdot\tfrac12\cdot\tfrac45=400$.
:::

::: esercizio System of three congruences [medio]
Taking the eggs $3$ at a time $1$ is left over, $4$ at a time $2$ are left over, $5$ at a time $3$ are left over. How many are there, if they are fewer than $100$?
>>> soluzione
**An observation.** In all cases $2$ are missing: $x+2$ is a multiple of $3$, of $4$ and of $5$.
---
**The solution.** $x+2$ is a multiple of $60$: $x=58$, the only one below $100$.
---
**The check.** $58=19\cdot3+1=14\cdot4+2=11\cdot5+3$.
:::

::: esercizio Inverse by Fermat's theorem [medio]
Prove that for $p$ prime and $a\not\equiv0$ the inverse of $a$ is $a^{p-2}$. Use it to find the inverse of $3$ modulo $17$, and compare with Euclid.
>>> soluzione
**The reason.** $a\cdot a^{p-2}=a^{p-1}\equiv1$. $\square$
---
**The calculation.** $3^{15}$: $3^2=9$, $3^4=81\equiv13$, $3^8\equiv169\equiv16$. $15=8+4+2+1$: $16\cdot13\cdot9\cdot3\equiv6$.
---
**Euclid.** $17=5\cdot3+2$, $3=1\cdot2+1$: $1=3-2=3-(17-5\cdot3)=6\cdot3-17$. Again $6$.
:::

::: esercizio Wilson's theorem [avanzato]
Prove that for $p$ prime $(p-1)!\equiv-1\pmod p$. What happens if $n>4$ is composite?
>>> soluzione
**The pairs.** Between $1$ and $p-1$ every number has its inverse. If the two are different, they cancel in the product.
---
**Who is left alone.** $x^2\equiv1$ means $p\mid(x-1)(x+1)$, hence $x\equiv\pm1$: $1$ and $p-1$ remain.
---
**The product.** $1\cdot(p-1)\equiv-1$. $\square$
---
**If $n$ is composite.** $n=ab$ with $1<a\le b<n$. If $a\neq b$ both appear in $(n-1)!$; if $n=a^2$ with $a>2$, $a$ and $2a$ appear. In every case $(n-1)!\equiv0$. Wilson's is therefore an exact criterion of primality, and too slow to be used.
:::

## Did you get it? {#domande}

::: domanda Reduction of a large exponent
$10^{602}$ modulo $7$ equals:
( ) $10^0$, because $602=86\cdot7$. | Exponents are reduced modulo $6$.
(x) $10^2\equiv2$, because $602\equiv2\pmod6$. | By Fermat's theorem $10^6\equiv1$.
( ) $3$, because $10\equiv3$. | The base is reduced like this, and the exponent remains to be dealt with.
:::

::: domanda Interpretation of a Fermat test
For a certain $n$ we find $2^{n-1}\equiv5\pmod n$. Then:
( ) $n$ is prime. | For an odd prime the result would be $1$.
( ) $n$ is divisible by $5$. | The test is silent about the divisors.
(x) $n$ is composite. | It is the contrapositive of Fermat's theorem.
:::

::: domanda Non-coprime moduli
We know the remainders of a number modulo $4$ and modulo $6$. Does the Chinese theorem guarantee that it is determined modulo $24$?
( ) Yes, $4\cdot6=24$. | The theorem requires coprime moduli.
(x) No, $4$ and $6$ have a common divisor. | Remainders $1$ and $1$ fit both $1$ and $13$; other remainders, like $0$ and $1$, are impossible.
( ) No, at least three remainders are needed. | With coprime moduli two are enough.
:::

## Summary and links {#sintesi}

::: sintesi What to take away
- $a^e$ modulo $n$ costs about $2\log_2e$ multiplications, with successive squares.
- Fermat: $a^{p-1}\equiv1\pmod p$. Euler: $a^{\varphi(n)}\equiv1\pmod n$, if $a$ and $n$ are coprime.
- Exponents are reduced modulo $\varphi(n)$, bases modulo $n$.
- With coprime moduli the remainders determine the number modulo the product.
:::

**Before this lesson**: [Congruences and inverses](unit:aritmetica-modulare-2).

**After this lesson**: [Check codes and the RSA system](unit:aritmetica-modulare-4), [Groups, rings, fields](unit:gruppi-anelli-e-campi-finiti-2).

**Further reading**: H. Davenport, *The Higher Arithmetic*; V. Shoup, *A Computational Introduction to Number Theory and Algebra*.
