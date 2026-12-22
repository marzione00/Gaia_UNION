---
id: m07
titolo: Three proofs in the mine
sottotitolo: [sottotitolo] In the control room of the Fodina Cari a glass engineer proves the product property of radicals, the inequality between the arithmetic mean and the geometric mean and the irrationality of a sum of roots
tipo: dimostrazione
livello: approfondisci
minuti: 40
luogo: sito:miniera
concetti: properties of product and quotient; irrational numbers; root of a square and absolute value; Pythagorean theorem and distances
fonti: [fonti] Matematica di base, course book, chapter “Radicals”, paragraphs “Properties and conditions of validity” and “Checking equivalent forms”; Euclid, Elements, book VI, proposition 13, and book X, proposition 9; Plato, Theaetetus, 147d-148b
c-w10: 10*gRel
---
## [tit] The control room {#sala}

In the Fodina Cari ten people extract silicates for the glass and the semiconductors of {{colonia}}, and a rover carries the load to the base, 0.7 kilometres away. Agata Morosini designs the glass panels for the greenhouses and the domes. During a maintenance shift, in the control room, Nora Buscaglia asks her why so many roots appear in her calculation sheets, and Agata answers with three proofs, one for each question that a designer should ask: what can be done with roots, which shape is best, and how far the digits can be trusted.

A proof starts from facts already accepted and arrives at the statement through steps that anyone can check. The three that follow use only two facts: for every number $c\ge0$ there is a single positive or zero number whose square is $c$, and it is written $\sqrt c$; the square of a real number is always positive or zero.

## [tit] First proof: the product of two roots {#prodotto}

**Statement.** If $a\ge0$ and $b\ge0$, then $\sqrt a\cdot\sqrt b=\sqrt{ab}$.

**Proof.** The number $\sqrt a\cdot\sqrt b$ is the product of two positive or zero numbers, so it is positive or zero. Its square is
$$(\sqrt a\cdot\sqrt b)^2=(\sqrt a)^2\cdot(\sqrt b)^2=a\cdot b.$$
Hence $\sqrt a\cdot\sqrt b$ is a positive or zero number whose square is $ab$. By the uniqueness recalled above, it coincides with $\sqrt{ab}$.

Agata points out where the hypotheses are needed. The proof uses the sign of the factors in the first step: if $a$ and $b$ were negative, $\sqrt a$ and $\sqrt b$ would have no meaning among the real numbers, while $\sqrt{ab}$ would have one. This is why the property, read from right to left, calls for care: $\sqrt{ab}$ can be split into $\sqrt a\cdot\sqrt b$ only when both factors are positive or zero. When both are negative we have instead $\sqrt{ab}=\sqrt{|a|}\cdot\sqrt{|b|}$, as the case $a=-4$, $b=-9$ shows, for which $\sqrt{36}=6=\sqrt4\cdot\sqrt9$.

The same strategy, a positive or zero number with the right square, proves the quotient property, $\sqrt a/\sqrt b=\sqrt{a/b}$ for $a\ge0$ and $b>0$, and the identity $\sqrt{x^2}=|x|$: the absolute value is positive or zero and its square is $x^2$.

## [tit] Second proof: the geometric mean {#media}

A rectangular panel for the dome must have a fixed area, for example $A=2.25\ \text{m}^2$, and the aluminium frame around it costs in proportion to the perimeter. Agata wants to know which shape requires the shortest frame. With sides $x$ and $A/x$ the perimeter is $2(x+A/x)$. For a square panel of side 1.5 m the perimeter is 6 m; for one of 1 m by 2.25 m it is 6.5 m; for one of 0.5 m by 4.5 m it is 10 m. The square seems to win, and an inequality guarantees it.

**Statement.** For every pair of numbers $a\ge0$ and $b\ge0$,
$$\sqrt{ab}\le\frac{a+b}{2},$$
and equality holds only if $a=b$.

**Algebraic proof.** The number $\sqrt a-\sqrt b$ is real, so its square is positive or zero:
$$0\le(\sqrt a-\sqrt b)^2=a-2\sqrt a\sqrt b+b=a+b-2\sqrt{ab},$$
where the last step used the first proof. Moving the term across and dividing by 2 we obtain the statement. The square is zero only if $\sqrt a=\sqrt b$, that is if $a=b$, and this is the only case of equality.

**Geometric proof.** Draw a segment of length $a+b$ and on it a semicircle. At the point that divides the diameter into two parts of lengths $a$ and $b$ raise the perpendicular up to the semicircle. The triangle whose vertices are the ends of the diameter and the point on the curve is right-angled, because it is inscribed in a semicircle, and the altitude relative to the hypotenuse is the mean proportional between the two parts: its length is $\sqrt{ab}$. This is precisely how Euclid constructs the mean proportional in proposition 13 of book VI of the Elements. The radius of the semicircle is $(a+b)/2$, and a segment that starts from the diameter, is perpendicular to it and reaches the curve is at most as long as the radius: the altitude equals it only when its foot falls at the centre, that is when $a=b$.

**Application.** The semiperimeter of the panel is $x+A/x$, the sum of two numbers whose product is $A$. By the inequality their mean is at least $\sqrt A$, so the perimeter is at least $4\sqrt A$, and it reaches this minimum only when $x=A/x$, that is when the panel is a square of side $\sqrt A$. For $A=2.25\ \text{m}^2$ the minimum is 6 m, in agreement with the table. The inequality adds a piece of information that the table alone left open. No rectangle with that area, among the infinitely many possible ones, has a shorter frame.

## [tit] Third proof: a sum that stays irrational {#somma}

The sensors of the mine measure the diagonal of a container with sides of different lengths, and $\sqrt2+\sqrt3$ appears in the formulas. Nora asks whether, by any chance, the sum of two irrationals might give a rational number. Sometimes it does: $\sqrt2$ and $3-\sqrt2$ are both irrational, and their sum is 3. For $\sqrt2+\sqrt3$ the answer is a different one.

**Lemma.** The number $\sqrt6$ is irrational.

**Proof.** Suppose for contradiction that $\sqrt6=p/q$, with $p$ and $q$ positive integers without common factors. Squaring, $p^2=6q^2$, so $p^2$ is even, and $p$ is even because the square of an odd number is odd. Setting $p=2k$, we obtain $4k^2=6q^2$, that is $2k^2=3q^2$. Then $3q^2$ is even; since 3 is odd, $q^2$ is even, and so $q$ is even. But $p$ and $q$, both even, have the common factor 2, against the hypothesis. The initial hypothesis is false.

**Statement.** The number $\sqrt2+\sqrt3$ is irrational.

**Proof.** Suppose for contradiction that $r=\sqrt2+\sqrt3$ is rational. Squaring, $r^2=2+2\sqrt6+3=5+2\sqrt6$, from which
$$\sqrt6=\frac{r^2-5}{2}.$$
On the right there are only sums, products and quotients of rational numbers, so $\sqrt6$ would be rational, against the lemma.

The proof contains a lesson in method: to study a sum of roots it is best to remove part of them by squaring, the same move that solves radical equations. Here squaring is harmless, because the proof is looking for a contradiction, with no value to be checked; we build a chain of consequences that leads to a contradiction.

## [tit] A long history {#storia}

In the dialogue Theaetetus, Plato tells how Theodorus of Cyrene showed his pupils the irrationality of the roots of 3, of 5 and of the other integers that are not squares, up to 17, one at a time, and how the young Theaetetus looked for a general rule. The rule entered the Elements as proposition 9 of book X: the square root of an integer is rational only when the integer is a perfect square. With prime factorisation the proof is short. If $n$ is not a square, in its factorisation at least one prime appears with an odd exponent; in $p^2=nq^2$ that prime would appear with an even exponent on the left and an odd one on the right, and the factorisation of an integer is unique.

Agata ends the shift with a practical remark: the digits of $\sqrt2+\sqrt3\approx3.146$ in her sheets are approximations, and this is why the laboratory’s calculations keep the exact form until the last step. On the rover’s scale, meanwhile, ten tonnes of ore weigh as much as {{w10|1}} tonnes on Earth: the mass is the same, the weight depends on gravity.

## Check questions {#controllo}

::: esercizio [blocco] The proof for the quotient [medio]
Write the proof of the property $\sqrt a/\sqrt b=\sqrt{a/b}$ for $a\ge0$ and $b>0$, following the scheme of the first proof. Why do we need $b>0$, and why is $b\ge0$ not enough?
>>> soluzione
The quotient $\sqrt a/\sqrt b$ is positive or zero, because it is the ratio of a positive or zero number to a positive one. Its square is $a/b$. By the uniqueness of the principal root it coincides with $\sqrt{a/b}$. The hypothesis $b>0$ is needed because with $b=0$ the denominator is zero and neither side has a meaning.
:::

::: esercizio [blocco] The case of equality [medio]
A rectangular fence must enclose $16\ \text{m}^2$. Use the inequality between the means to find the minimum perimeter, and explain why the table of the cases tried would not be enough by itself.
>>> soluzione
The perimeter is $2(x+16/x)\ge4\sqrt{16}=16$ m, with equality only for $x=4$ m, that is for the square. A table shows the values for some rectangles, but leaves open the possibility that a case not tried does better; the inequality holds for all the rectangles together.
:::

::: esercizio [blocco] Another sum [avanzato]
Prove that $\sqrt3-\sqrt2$ is irrational. Hint: multiply by $\sqrt3+\sqrt2$.
>>> soluzione
The product $(\sqrt3-\sqrt2)(\sqrt3+\sqrt2)$ equals $3-2=1$, so $\sqrt3-\sqrt2=1/(\sqrt3+\sqrt2)$. If it were rational, its reciprocal $\sqrt3+\sqrt2$ would be rational too, and by the third proof it is irrational. A second road is to square: $5-2\sqrt6$ would be rational, and with it $\sqrt6$.
:::
