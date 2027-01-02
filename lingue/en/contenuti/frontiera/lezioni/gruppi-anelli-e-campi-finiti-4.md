---
unit: gruppi-anelli-e-campi-finiti-4
titolo: Reed-Solomon codes and key exchange
sottotitolo: Two uses of finite fields: rebuilding lost data with polynomials, and agreeing on a secret while speaking aloud
volume: Numerantia, galaxy of mathematics
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## The problem {#problema}

::: problema Redundancy against two disk failures
An archive contains data that fill four disks. We want to use six, so that **any two** may break together without losing anything. Copying every disk three times would take twelve. Is it possible with six?
:::

It is possible, and it is what large online archives do. The fifth disk could contain the $\oplus$ sum of the first four: that is enough to rebuild one. For the sixth a different combination is needed, independent of the first however the two failures are chosen, and here the sum alone gives up. We need to multiply and divide bytes, hence a finite field. The station on vector spaces repaired one bit with the Hamming code; polynomials repair whole blocks. The second part of the lesson uses the same tools for an apparently opposite purpose, hiding.

## The idea in words {#idea}

::: idea More points than necessary
Two points determine a line, three a parabola, $k$ points a polynomial of degree less than $k$. The data become a polynomial, and instead of the polynomial we keep its values at **more** points than necessary. If some values are lost, those remaining are enough to find it again. If some values are wrong, we look for the polynomial that passes through most of the points.
:::

A bricklayer stretches a string between two nails. If six are driven along the same line, four can be lost and the string is still determined; if two have been moved by a knock, one sees at a glance which, because the others are still aligned.

The analogy has two limits.

- The eye judges "almost aligned". In a finite field there are no distances: a point is on the line or it is not, and the calculation is exact.
- If the moved nails are the majority, the eye trusts the wrong line. Every code has a declared limit, and beyond it the correction may deceive.

## The guided experiment {#esperimento}

::: previsione Errors correctable with extra values
A message of two numbers becomes a line, and it is sent with six points. How many values can arrive **wrong**, without knowing which, for the receiver to find the line with certainty?
( ) None
( ) One
(x) Two
( ) Four
>>> esito
With two errors four aligned points remain. Another line touches at most one of those, plus the two wrong ones: three. The majority decides without ambiguity. With three errors two lines may have three points each. Four is instead the number of values that can be **lost** knowing which: two remain, and they are enough.
:::

The laboratory serves the second part. Two people want to agree on a secret number using a line that everyone can hear, and the clock of powers offers a one-way street.

::: laboratorio orologio
{"vista":"potenze","a":5,"n":23,"scelte":[{"nome":"5, modulo 23","a":5,"n":23},{"nome":"2, modulo 23","a":2,"n":23},{"nome":"3, modulo 43","a":3,"n":43},{"nome":"5, modulo 97","a":5,"n":97}]}
---
Choose an exponent $k$ and find $5^k$ on the graph: a glance. Now do the opposite: for which $k$ do we have $5^k\equiv11\pmod{23}$? And for which $k$ do we have $5^k\equiv11\pmod{97}$? How much more work, passing from $23$ to $97$?
:::

On the way out we calculate with squares; on the way back we search, point by point. With a modulus of hundreds of digits the way out still costs a few thousand multiplications, and for the way back, the **discrete logarithm**, no fast method is known.

## The formalism {#formalismo}

**First part: rebuilding.** Fix a finite field with $q$ elements and $n\le q$ distinct points $x_1,\dots,x_n$.

::: definizione Reed–Solomon code
The data $(a_0,\dots,a_{k-1})$ are the coefficients of $f(x)=a_0+a_1x+\dots+a_{k-1}x^{k-1}$. The word sent is $\big(f(x_1),\dots,f(x_n)\big)$, with $n>k$.
:::

The **distance** between two words is the number of places in which they differ, as in the Hamming code, and a code of minimum distance $d$ repairs $\lfloor(d-1)/2\rfloor$ errors.

::: legge Minimum distance and correction
The code has minimum distance $d=n-k+1$, the largest possible for those values of $n$ and $k$. It rebuilds up to $n-k$ **erased** symbols, that is lost in known places, or corrects up to $\left\lfloor\tfrac{n-k}2\right\rfloor$ **wrong** symbols in unknown places.
:::

::: lettura A line on a clock, with two wrong points
{"w":420,"h":256,"items":[{"t":"line","p":[38.4,226,334.8,226],"c":"muted","w":0.8},{"t":"text","p":[24.4,231],"s":"0","size":14,"c":"muted"},{"t":"line","p":[38.4,196,334.8,196],"c":"muted","w":0.8},{"t":"text","p":[24.4,201],"s":"1","size":14,"c":"muted"},{"t":"line","p":[38.4,166,334.8,166],"c":"muted","w":0.8},{"t":"text","p":[24.4,171],"s":"2","size":14,"c":"muted"},{"t":"line","p":[38.4,136,334.8,136],"c":"muted","w":0.8},{"t":"text","p":[24.4,141],"s":"3","size":14,"c":"muted"},{"t":"line","p":[38.4,106,334.8,106],"c":"muted","w":0.8},{"t":"text","p":[24.4,111],"s":"4","size":14,"c":"muted"},{"t":"line","p":[38.4,76,334.8,76],"c":"muted","w":0.8},{"t":"text","p":[24.4,81],"s":"5","size":14,"c":"muted"},{"t":"line","p":[38.4,46,334.8,46],"c":"muted","w":0.8},{"t":"text","p":[24.4,51],"s":"6","size":14,"c":"muted"},{"t":"line","p":[54,235.0,54,37.0],"c":"muted","w":0.8},{"t":"text","p":[54,253.0],"s":"0","size":14,"c":"muted"},{"t":"line","p":[106,235.0,106,37.0],"c":"muted","w":0.8},{"t":"text","p":[106,253.0],"s":"1","size":14,"c":"muted"},{"t":"line","p":[158,235.0,158,37.0],"c":"muted","w":0.8},{"t":"text","p":[158,253.0],"s":"2","size":14,"c":"muted"},{"t":"line","p":[210,235.0,210,37.0],"c":"muted","w":0.8},{"t":"text","p":[210,253.0],"s":"3","size":14,"c":"muted"},{"t":"line","p":[262,235.0,262,37.0],"c":"muted","w":0.8},{"t":"text","p":[262,253.0],"s":"4","size":14,"c":"muted"},{"t":"line","p":[314,235.0,314,37.0],"c":"muted","w":0.8},{"t":"text","p":[314,253.0],"s":"5","size":14,"c":"muted"},{"t":"line","p":[43.6,148.0,139.8,37.0],"c":"force2","w":2.6,"parte":"f"},{"t":"line","p":[150.2,235.0,324.4,34.0],"c":"force2","w":2.6,"parte":"f"},{"t":"circle","p":[54,136,8],"c":"force3","parte":"b"},{"t":"line","p":[106,76,106,196],"c":"force4","w":2,"dash":true,"parte":"e"},{"t":"poly","pts":[[113.0,76.0],[113.0,75.4],[112.9,74.8],[112.8,74.2],[112.6,73.6],[112.3,73.0],[112.1,72.5],[111.7,72.0],[111.4,71.5],[110.9,71.1],[110.5,70.6],[110.0,70.3],[109.5,69.9],[109.0,69.7],[108.4,69.4],[107.8,69.2],[107.2,69.1],[106.6,69.0],[106.0,69.0],[105.4,69.0],[104.8,69.1],[104.2,69.2],[103.6,69.4],[103.0,69.7],[102.5,69.9],[102.0,70.3],[101.5,70.6],[101.1,71.1],[100.6,71.5],[100.3,72.0],[99.9,72.5],[99.7,73.0],[99.4,73.6],[99.2,74.2],[99.1,74.8],[99.0,75.4],[99.0,76.0],[99.0,76.6],[99.1,77.2],[99.2,77.8],[99.4,78.4],[99.7,79.0],[99.9,79.5],[100.3,80.0],[100.6,80.5],[101.1,80.9],[101.5,81.4],[102.0,81.7],[102.5,82.1],[103.0,82.3],[103.6,82.6],[104.2,82.8],[104.8,82.9],[105.4,83.0],[106.0,83.0],[106.6,83.0],[107.2,82.9],[107.8,82.8],[108.4,82.6],[109.0,82.3],[109.5,82.1],[110.0,81.7],[110.5,81.4],[110.9,80.9],[111.4,80.5],[111.7,80.0],[112.1,79.5],[112.3,79.0],[112.6,78.4],[112.8,77.8],[112.9,77.2],[113.0,76.6],[113.0,76.0]],"close":true,"c":"force4","w":2,"parte":"e"},{"t":"circle","p":[106,196,8],"c":"force4","parte":"e"},{"t":"circle","p":[158,226,8],"c":"force3","parte":"b"},{"t":"circle","p":[210,166,8],"c":"force3","parte":"b"},{"t":"line","p":[262,106,262,226],"c":"force4","w":2,"dash":true,"parte":"e"},{"t":"poly","pts":[[269.0,106.0],[269.0,105.4],[268.9,104.8],[268.8,104.2],[268.6,103.6],[268.3,103.0],[268.1,102.5],[267.7,102.0],[267.4,101.5],[266.9,101.1],[266.5,100.6],[266.0,100.3],[265.5,99.9],[265.0,99.7],[264.4,99.4],[263.8,99.2],[263.2,99.1],[262.6,99.0],[262.0,99.0],[261.4,99.0],[260.8,99.1],[260.2,99.2],[259.6,99.4],[259.0,99.7],[258.5,99.9],[258.0,100.3],[257.5,100.6],[257.1,101.1],[256.6,101.5],[256.3,102.0],[255.9,102.5],[255.7,103.0],[255.4,103.6],[255.2,104.2],[255.1,104.8],[255.0,105.4],[255.0,106.0],[255.0,106.6],[255.1,107.2],[255.2,107.8],[255.4,108.4],[255.7,109.0],[255.9,109.5],[256.3,110.0],[256.6,110.5],[257.1,110.9],[257.5,111.4],[258.0,111.7],[258.5,112.1],[259.0,112.3],[259.6,112.6],[260.2,112.8],[260.8,112.9],[261.4,113.0],[262.0,113.0],[262.6,113.0],[263.2,112.9],[263.8,112.8],[264.4,112.6],[265.0,112.3],[265.5,112.1],[266.0,111.7],[266.5,111.4],[266.9,110.9],[267.4,110.5],[267.7,110.0],[268.1,109.5],[268.3,109.0],[268.6,108.4],[268.8,107.8],[268.9,107.2],[269.0,106.6],[269.0,106.0]],"close":true,"c":"force4","w":2,"parte":"e"},{"t":"circle","p":[262,226,8],"c":"force4","parte":"e"},{"t":"circle","p":[314,46,8],"c":"force3","parte":"b"},{"t":"text","p":[372,60],"s":"right","c":"force3","size":15,"parte":"b"},{"t":"text","p":[372,100],"s":"wrong","c":"force4","size":15,"parte":"e"},{"t":"text","p":[372,140],"s":"3 + 2x","c":"force2","size":17,"parte":"f"}]}
---
$$\parte{f}{f(x)=3+2x}\pmod7\qquad\parte{b}{4\text{ right points}}\;>\;\parte{a}{1+2}$$

[f] $3+2x$ : the line: modulo $7$ it goes out at the top and comes back in at the bottom
[b] $4$ : the points that arrived well, all on the line
[e] $2$ : the wrong points, shifted vertically
[a] $1+2$ : how many points another line can touch at most: one of the right ones and the two wrong ones
:::

In real codes the field is $\mathbb F_{256}$ and every symbol is a byte. A scratch that ruins forty bits in a row touches at most six bytes, and for the code they are only six errors: this is why optical disks, square codes and space probes use large symbols. The six disks of the problem are a code with $k=4$ and $n=6$: for every group of four data bytes a polynomial of degree at most $3$ is calculated, and every disk keeps one of its values.

**Second part: agreeing.** In 1976 Whitfield Diffie and Martin Hellman published a way of creating a common secret without ever having met.

::: legge Diffie–Hellman key exchange
A cyclic group and a generator $g$ are public. Ada secretly chooses $a$ and sends $A=g^a$. Bruno secretly chooses $b$ and sends $B=g^b$. Ada calculates $B^a$, Bruno $A^b$: they obtain the same element $g^{ab}$.
:::

| Who | Knows | Can calculate |
|---|---|---|
| Ada | $g,\;a,\;A,\;B$ | $B^a=g^{ab}$ |
| Bruno | $g,\;b,\;A,\;B$ | $A^b=g^{ab}$ |
| the eavesdropper | $g,\;A,\;B$ | $A\cdot B=g^{a+b}$, which is useless |

The scheme only requires a group in which powers are easy and logarithms hard. The groups used today are often formed by the points of a curve over a finite field, where numbers of $256$ bits give the security that with remainders would require three thousand.

::: approfondimento Authentication in key exchange
The exchange has a weak point that mathematics alone leaves open: Ada is certain to have a common secret with **someone**, without knowing with whom. An intruder in the middle of the line can make two exchanges, one with Ada pretending to be Bruno and one with Bruno pretending to be Ada, and read everything as it passes. This is why the messages $A$ and $B$ must be signed, and signatures need an initial trust: in browsers it is given by certificates, guaranteed by authorities known in advance. Then there is the future. Peter Shor's algorithm, on a large and reliable quantum computer, would find logarithms and factors in a short time. Such a machine is still missing, and the standards institutes have already chosen different methods, founded on problems of geometry in [lattices of many dimensions](unit:crittografia-su-reticoli-1). Cryptography is a science in which the lock is changed before someone builds the key.
:::

## The proofs {#dimostrazione}

**The distance is $n-k+1$.** Let $f\neq g$ have degree less than $k$. The difference $f-g$ is a non-zero polynomial of degree less than $k$, hence it vanishes at no more than $k-1$ points, because we are in a field. The two words agree in at most $k-1$ places and differ in at least $n-k+1$. $\square$

**More is impossible.** In a code with $q^k$ words of length $n$ and distance $d$, delete the last $d-1$ symbols of every word. The shortened words are still all different, and have $n-d+1$ symbols: $q^k\le q^{n-d+1}$, that is $d\le n-k+1$. It is the Singleton bound. $\square$

**Rebuilding.** Through $k$ points with different abscissas passes a single polynomial of degree less than $k$: $f(x)=\sum_iy_i\prod_{j\neq i}\dfrac{x-x_j}{x_i-x_j}$. The divisions are allowed because every non-zero element has an inverse. $\square$

## Worked examples {#esempi}

::: esempio Reconstruction from erased symbols
Over $\mathbb Z_7$ three data form $f(x)=a+bx+cx^2$, sent at the points $0,\dots,6$. Only $f(0)=1$, $f(2)=3$, $f(6)=6$ arrive.

**The equations.** $a=1$. Then $2b+4c=2$, and $6b+36c=5$, that is $-b+c=5$.

**The solution.** From the first, multiplied by $4$, the inverse of $2$: $b+2c=1$. Adding: $3c=6$, $c=2$, $b=1-4=-3\equiv4$.

**The data.** $(1,4,2)$, and the missing values are recalculated: $1,0,3,3,0,1,6$. Four losses out of seven, no consequence.
:::

::: esempio Correction of two errors on a line
Over $\mathbb Z_7$ the message $(3,2)$ becomes the line $f(x)=3+2x$, sent at the points $0,\dots,5$: $3,5,0,2,4,6$. What arrives is $3,1,0,2,0,6$.

**The distance.** $n-k+1=6-2+1=5$: two errors are corrected.

**The search.** The line through $(0,3)$ and $(2,0)$ has slope $\tfrac{-3}2\equiv-3\cdot4=-12\equiv2$: $3+2x$. It passes through four of the six received points.

**The certainty.** Another line agrees with this one at one point at most, hence it can pass through at most $1+2=3$ of the received points. The message is $(3,2)$.
:::

::: esempio Diffie-Hellman exchange
Public $p=23$ and $g=5$. Ada chooses $a=9$, Bruno $b=14$.

**The messages.** $A=5^9\equiv11$, $B=5^{14}\equiv13$.

**The secret.** Ada: $13^9\equiv3$. Bruno: $11^{14}\equiv3$.

**The eavesdropper** has seen $23,5,11,13$, and with numbers this small finds $a$ in twenty-two trials. With primes of six hundred digits the trials would be more than the atoms in the universe.
:::

The program tries all the ways of getting up to three symbols wrong, and looks each time for the closest line.

```python Repairing and agreeing
from itertools import combinations, product

q, n = 7, 6
word = lambda a, b: [(a + b * x) % q for x in range(n)]
lines = {d: word(*d) for d in product(range(q), repeat=2)}

def closest(w):
    dist = {d: sum(u != v for u, v in zip(w, r)) for d, r in lines.items()}
    least = min(dist.values())
    return [d for d, m in dist.items() if m == least]

for e in range(4):
    right, doubtful, trials = 0, 0, 0
    for places in combinations(range(n), e):
        for shifts in product(range(1, q), repeat=e):
            w = word(3, 2)
            for i, s in zip(places, shifts):
                w[i] = (w[i] + s) % q
            v = closest(w)
            trials, right, doubtful = trials + 1, right + (v == [(3, 2)]), doubtful + (len(v) > 1)
    print("errors", e, "right", right, "doubtful", doubtful, "out of", trials)

p, g, a, b = 23, 5, 9, 14
A, B = pow(g, a, p), pow(g, b, p)
print(A, B, pow(B, a, p), pow(A, b, p))
>>> uscita
errors 0 right 1 doubtful 0 out of 1
errors 1 right 36 doubtful 0 out of 36
errors 2 right 540 doubtful 0 out of 540
errors 3 right 288 doubtful 3672 out of 4320
11 13 3 3
```

Up to two errors the answer is always right. With three, almost always there is a doubt among several lines, and in some cases the wrong one wins.

## Common mistakes {#errori}

::: errore Correction beyond the capability of the code
Beyond the limit the closest word may be that of another message, and the receiver delivers it without suspicion. This is why a margin is kept: fewer errors than possible are corrected, and the rest is declared unreadable.
:::

::: errore Codes confused with ciphers
An error-correcting code is public and helps anyone to read. A cipher prevents reading by those without the key. Many transmissions use both: first encrypt, then protect against errors.
:::

::: errore Generator of low order
With $p=23$ and $g=22$ the powers are only $1$ and $22$, and the secret can be guessed. The subgroup generated by $g$ must be large, and its order must be checked.
:::

## Exercises {#esercizi}

::: esercizio Encoding with a line over $\mathbb Z_5$ [base]
Over $\mathbb Z_5$ encode the message $(4,3)$ with $f(x)=4+3x$ at the points $0,1,2,3,4$. How many erasures and how many errors does it withstand?
>>> soluzione
**The word.** $4,\;7\equiv2,\;10\equiv0,\;13\equiv3,\;16\equiv1$.
---
**The capacity.** $n-k=3$ erasures, or $\lfloor3/2\rfloor=1$ error.
:::

::: esercizio Location of an error [base]
With the same code $1,3,0,1,4$ arrives. Only one value is wrong: which one, and what was the message?
>>> soluzione
**An attempt.** The line through $(0,1)$ and $(1,3)$ has slope $2$: it would give $1,3,0,2,4$.
---
**The comparison.** It agrees in four places out of five: it is the right one, and the error is at point $3$.
---
**The message.** $(1,2)$.
:::

::: esercizio Key exchange with small numbers [medio]
With $p=17$, $g=3$, $a=4$, $b=7$ calculate the two messages and the common secret. Then put yourself in the eavesdropper's shoes and find $a$ from $A$.
>>> soluzione
**The messages.** $3^4=81\equiv13$. $3^7=3^4\cdot3^3\equiv13\cdot10=130\equiv11$.
---
**The secret.** $11^4$: $11^2=121\equiv2$, $2^2=4$. On the other side $13^7$ gives $4$ again.
---
**The eavesdropper.** Powers of $3$: $3,9,10,13$. At the fourth attempt finds $13$: $a=4$.
:::

::: esercizio Comparison of codes and multiple copies [medio]
An archive splits every file into $10$ parts and adds $4$ calculated with a Reed–Solomon code. Another keeps three whole copies. How much space do they use, and how many broken disks do they withstand? What costs more in the first case?
>>> soluzione
**The space.** $\tfrac{14}{10}=1.4$ times the data, against $3$.
---
**The resistance.** Any $4$ disks against $2$ copies.
---
**The price.** To rebuild one part ten must be read and the calculations done in the field; with copies one is read. The code is used for data that are rarely read.
:::

::: esercizio Shamir's secret sharing [avanzato]
A secret number $s$ must be divided among five people, so that any two can rebuild it and one alone knows nothing about it. Use a line over $\mathbb Z_{11}$ with $f(0)=s$. With $f(1)=2$ and $f(4)=6$ find $s$. Why is one person alone in the dark?
>>> soluzione
**The distribution.** Choose the slope $m$ at random, and give person $i$ the value $f(i)=s+mi$.
---
**The rebuilding.** $m=\tfrac{6-2}{4-1}=\tfrac43$. The inverse of $3$ modulo $11$ is $4$: $m=16\equiv5$. Hence $s=2-5=-3\equiv8$.
---
**One person alone.** Knows $f(i)$. For every possible $s$ there is exactly one slope that makes it compatible, because $i$ is invertible: the eleven values all remain equally possible. $\square$
---
**In general.** With a polynomial of degree $k-1$, $k$ people are needed. The idea is Adi Shamir's, from 1979, and it is the same code as before used to hide.
:::

## Did you get it? {#domande}

::: domanda Erasures and errors
The same code repairs $6$ erased symbols or $3$ wrong ones. Why the difference?
(x) For a wrong symbol the place must be discovered too. | Knowing where to look is worth half of the redundancy.
( ) Erased symbols contain less information. | They contained the same; what changes is how much we know about the damage.
( ) It is a defect of the algorithm. | The bound holds for any method of correction.
:::

::: domanda Security of the public message
In the Diffie–Hellman exchange, why can Ada send $g^a$ in the clear?
( ) Because nobody is listening. | The scheme assumes that everyone is listening.
( ) Because $a$ will be changed. | The reason lies in the difficulty of the way back.
(x) Because going back from $g^a$ to $a$ takes too long, in a well-chosen group. | It is the problem of the discrete logarithm.
:::

::: domanda Required redundancy
A message of $3$ symbols is sent as values of a polynomial of degree at most $2$ at $7$ points. How many errors are corrected?
(x) $2$ | $d=7-3+1=5$, and $\lfloor4/2\rfloor=2$.
( ) $4$ | $4$ is the number of erasures that can be repaired.
( ) $3$ | With three errors another polynomial could pass through as many points.
:::

## Summary and links {#sintesi}

::: sintesi What to take away
- The data are a polynomial, and its values are kept at more points than necessary.
- Reed and Solomon: $d=n-k+1$, hence $n-k$ erasures or $\lfloor(n-k)/2\rfloor$ errors.
- In a field two different polynomials meet seldom: that is the whole secret.
- Diffie and Hellman: $\left(g^a\right)^b=\left(g^b\right)^a$, easy for whoever knows an exponent.
:::

**Before this lesson**: [Construction of a finite field](unit:gruppi-anelli-e-campi-finiti-3), [Polynomials, signals and codes](unit:spazi-basi-e-dimensione-4).

**After this lesson**: [Passwords, models, transmission channels](unit:entropia-e-informazione-4), [Graphs and Eulerian paths](unit:grafi-e-alberi-1); [Module lattices and ML-KEM](unit:crittografia-su-reticoli-4), where rings of polynomials protect a key.

**Further reading**: D. MacKay, *Information Theory, Inference, and Learning Algorithms*; S. Singh, *The Code Book*.
