---
id: m09
titolo: Proving the rules of logarithms
sottotitolo: [sottotitolo] From the properties of powers to the properties of logarithms, and why the logarithm of 2 is not a fraction
tipo: dimostrazione
livello: approfondisci
minuti: 40
luogo: raro:arco, raro:cristalli
concetti: definition of logarithm; properties of logarithms; change of base; properties of powers; exponential equations; the number e and continuous growth; doubling time
fonti: [fonti] Matematica di base, course book (chapters on powers, logarithms and irrational numbers); Euclid, Elements, book IX, proposition 14 (uniqueness of factorisation into primes, in its ancient form)
c-lg2: log10(2)
---
## [tit] What is proved and why {#scopo}

The second field chapter of this planet presented the properties of logarithms with an informal argument: the logarithm is an exponent, and so its properties are those of powers read backwards. This module turns the argument into complete proofs, with every step justified, and adds a surprising result: the decimal logarithm of 2, the number 0.30103 that appeared in all the tables, is impossible to write as a fraction. The proofs use only the definition of logarithm, the properties of powers and a fact of arithmetic studied at school: every integer greater than 1 factorises in only one way as a product of prime numbers.

In what follows $a$ is a positive base different from 1, and $x$, $y$ are positive numbers.

## [tit] A preliminary fact: the exponential does not repeat itself {#iniettiva}

All the proofs rest on one fact: two powers of the same base with different exponents are different. In symbols, if $a^u = a^v$ then $u = v$. The fact follows from monotonicity: for $a > 1$ the function $a^x$ is strictly increasing, because if $u < v$ then $a^v = a^u \cdot a^{v-u}$ and $a^{v-u} > 1$ when the exponent is positive; for $0 < a < 1$ it is strictly decreasing for the same reason. A strictly monotonic function never takes the same value twice. This guarantees that the logarithm is well defined: for every positive $x$ there is only one exponent $u$ such that $a^u = x$.

## [tit] The logarithm of a product {#prodotto}

::: legge [blocco] Theorem
$\log_a(xy) = \log_a x + \log_a y$.
:::

*Proof.* Let $u = \log_a x$ and $v = \log_a y$. By the definition of logarithm, $a^u = x$ and $a^v = y$. Multiplying side by side, $xy = a^u \cdot a^v = a^{u+v}$, by the property of the product of powers with the same base. So $u + v$ is an exponent to which $a$ can be raised to obtain $xy$; since such an exponent is unique, $\log_a(xy) = u + v = \log_a x + \log_a y$. ∎

The proof clearly shows the role of uniqueness. Without it we could say only that $u + v$ is one of the possible exponents; with it we conclude that it is the only one, and therefore that it coincides with the logarithm.

## [tit] The logarithm of a quotient and of a power {#quoziente}

::: legge [blocco] Theorem
$\log_a\dfrac{x}{y} = \log_a x - \log_a y$ and, for every real number $k$, $\log_a x^k = k\log_a x$.
:::

*Proof.* For the quotient we proceed as for the product: with $u$ and $v$ defined as before, $x/y = a^u/a^v = a^{u-v}$, and by uniqueness $\log_a(x/y) = u - v$. For the power: with $u = \log_a x$ we have $x = a^u$, and so $x^k = (a^u)^k = a^{ku}$ by the property of the power of a power; by uniqueness $\log_a x^k = ku = k\log_a x$. ∎

The property of the power holds for every real exponent $k$, as well as for integers, because the property $(a^u)^k = a^{uk}$ holds for real exponents, as recalled in the first field chapter. In particular, with $k = 1/n$ we obtain $\log_a \sqrt[n]{x} = \frac1n \log_a x$: the logarithm turns roots into divisions.

## [tit] Change of base {#base}

::: legge [blocco] Theorem
For every base $c$ positive and different from 1, $\log_a x = \dfrac{\log_c x}{\log_c a}$.
:::

*Proof.* Let $u = \log_a x$, that is $a^u = x$. Applying to both sides the logarithm to base $c$, which is well defined because both sides are positive, we have $\log_c(a^u) = \log_c x$. By the property of the power the left-hand side is $u\log_c a$. Since $a \neq 1$, $\log_c a \neq 0$, and we can divide: $u = \log_c x/\log_c a$. ∎

The step in which we divide by $\log_c a$ contains the reason why base 1 is excluded: with $a = 1$ the denominator would be zero. Once again a condition in the definition, which looked like a formality, is exactly what is needed for the theorem to hold.

## [tit] The logarithm of 2 is not a fraction {#irrazionale}

Briggs’s tables gave $\log_{10} 2 \approx {{lg2|5}}$, with fourteen digits. We may wonder whether, with enough digits, the number ends or repeats itself, as happens with fractions. The answer is no, and the proof is a small gem of reasoning by contradiction.

::: legge [blocco] Theorem
$\log_{10} 2$ is an irrational number.
:::

*Proof.* Suppose, by contradiction, that $\log_{10} 2$ is rational, that is that there are two positive integers $p$ and $q$ with $\log_{10} 2 = p/q$. The number is positive because $2 > 1$, so $p$ and $q$ can be taken positive. By the definition of logarithm

$$10^{p/q} = 2 .$$

Raising both sides to the power $q$ we obtain $10^p = 2^q$, that is $2^p \cdot 5^p = 2^q$. The left-hand side contains the prime factor 5, at least once because $p \geq 1$; the right-hand side is a power of 2 and does not contain the factor 5. Two different factorisations into primes of the same number contradict the uniqueness of factorisation. The hypothesis is therefore false, and $\log_{10} 2$ is irrational. ∎

The same argument proves that $\log_{10} 3$, $\log_2 3$ and, in general, $\log_a b$ are irrational whenever $a$ and $b$ are integers greater than 1 that are not powers of one and the same integer. For example $\log_4 8 = 3/2$ is rational, because $4 = 2^2$ and $8 = 2^3$ are powers of 2.

## [tit] A musical consequence {#musica}

The result has an unexpected application in music. An octave corresponds to a ratio of frequencies equal to 2, a perfect fifth to a ratio of 3/2. We may ask whether, going up by perfect fifths, we sooner or later come back exactly to an octave of the starting note. We would need two integers $m$ and $n$ with $(3/2)^m = 2^n$, that is $3^m = 2^{m+n}$, impossible by the uniqueness of factorisation: an odd number is never a power of 2. In terms of logarithms, $\log_2 \frac32$ is irrational. Going up by twelve fifths we come very close to seven octaves, without reaching them exactly; the small difference, known to musicians as the Pythagorean comma, is the reason why modern keyboard instruments use a temperament that spreads the error over all the notes.

## [tit] An inequality and the rule of 70 {#disuguaglianza}

The last proof of the module explains a fact met in everyday problems: the rule of 70, used to estimate the doubling time, always gives a result that is a little too short when the rate is high. The explanation requires an inequality proved by Jacob Bernoulli at the end of the seventeenth century and the principle of induction.

::: legge [blocco] Bernoulli’s inequality
For every real number $y \geq -1$ and for every integer $n \geq 1$, $(1 + y)^n \geq 1 + ny$ holds.
:::

For $n = 1$ the two sides are equal. Suppose the inequality is true for a certain $n$ and multiply both sides by $1 + y$, which is a positive or zero number and so preserves the direction:

$$(1 + y)^{n+1} \geq (1 + ny)(1 + y) = 1 + (n + 1)y + ny^2 \geq 1 + (n + 1)y .$$

The last step uses the fact that $ny^2$ is never negative. The inequality therefore also holds for $n + 1$, and by induction it holds for every positive integer.

Now choose a real number $x$ and, for every $n$ large enough to have $x/n \geq -1$, let $y = x/n$. The inequality becomes $(1 + x/n)^n \geq 1 + x$. The chapter on the number $e$ showed that the left-hand side tends to $e^x$ when $n$ grows; an inequality between the terms of a sequence is preserved in the limit, so

$$e^x \geq 1 + x \qquad \text{for every } x .$$

Applying the natural logarithm, which is increasing, we obtain for every $x > -1$ the equivalent form $\ln(1 + x) \leq x$, with equality only for $x = 0$.

The consequence for the doubling time is immediate. With a rate $r$ per interval the exact value is $\ln 2/\ln(1 + r)$, and the denominator is smaller than $r$: the exact time is therefore always greater than $\ln 2/r \approx 0.693/r$. With a rate of 5% the exact value is 14.2 intervals, the estimate $69.3/5$ gives 13.9 and the rule of 70 gives 14. Replacing 69.3 with 70 partly makes up for the difference at rates of a few percentage points, the most common in bank interest. For the algae of the greenhouses, which grow by 30% a day, the rule of 70 gives 2.3 days against the 2.6 of the exact calculation: the gap exceeds ten per cent, and the proof says on which side the error lies.

## Check questions {#controllo}

::: esercizio [blocco] Where uniqueness is needed [medio]
In the proof of the property of the product, which step requires the exponential function to be injective? What could we conclude without that fact?
>>> soluzione
The final step, in which from $a^{u+v} = xy$ we conclude $\log_a(xy) = u + v$. Without injectivity we would know only that $u + v$ is one of the exponents that give $xy$, and the logarithm, defined as the exponent, could be another.
:::

::: esercizio [blocco] A rational logarithm [avanzato]
Prove that $\log_8 32$ is rational and work it out; explain why the module’s proof of irrationality does not apply.
>>> soluzione
$8 = 2^3$ and $32 = 2^5$, so $8^{5/3} = 2^5 = 32$ and $\log_8 32 = 5/3$. The proof by contradiction would arrive at $8^p = 32^q$, that is $2^{3p} = 2^{5q}$, which is possible with $3p = 5q$: the two bases are powers of the same prime and the contradiction about the prime factors disappears.
:::

::: esercizio [blocco] Bernoulli without a calculator [medio]
Use Bernoulli’s inequality to prove that $1.01^{100} \geq 2$. What does the result say about a capital that yields 1% a year?
>>> soluzione
With $y = 0.01$ and $n = 100$ we obtain $1.01^{100} \geq 1 + 100 \cdot 0.01 = 2$. The capital therefore doubles in no more than a hundred years; the true value of $1.01^{100}$ is about 2.70, and the doubling happens after about seventy years, as the rule of 70 predicts.
:::
