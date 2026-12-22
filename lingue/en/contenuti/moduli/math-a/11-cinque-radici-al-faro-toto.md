---
id: m11
titolo: Five roots at the Toto lighthouse
sottotitolo: Among the ruins of a radio lighthouse, a dialogue on a fifth-degree equation: the rational candidates that fail, Descartes’ rule that limits the positive and negative roots, the changes of sign that locate them, the fundamental theorem that counts them, the conjugate pairs that explain the missing roots and a formula that for this equation does not exist
tipo: dialogo
livello: approfondisci
minuti: 35
luogo: sito:faro
concetti: rational root test; Descartes' rule of signs; fundamental theorem of algebra; irreducible quadratic factors; zeros of a polynomial; qualitative graph of a polynomial
fonti: Matematica di base, course book, in-depth section “From zeros to the structure of a polynomial”, paragraph “Rational roots and quadratic factors”, with the subsection “A criterion to be used within its limits”, and worked exercises A.04, A.05 and A.11; the dialogue is invented
---
## The scene {#scena}

The Pharus Toto guided the ships of the first expedition towards the site of {{colonia}}, 1.7 km from the present base. It collapsed twenty-seven years ago, when the colony lit its own lighthouse, and nobody has set it up again. Among the metal sheets of the lattice tower there are still coils of copper, and Tiberio Sangalli has climbed up to recover some of them for the outpost. With him have come Graziella Ingrassia, Ilde Vaccari and Tamaru, who had to deliver the measurements of the river to Tiberio. Sitting on the base of the lighthouse, while they wait for the rover to come back for them, Graziella writes an equation in her notebook.

## The dialogue {#dialogo}

**Graziella.** Here is a polynomial: $x^5-6x+3$. How many real roots does it have, and where are they?

**Ilde.** I’ll start from the rational candidates. The leading coefficient is 1 and the constant term 3, so I try $\pm1$ and $\pm3$. $P(1)=1-6+3=-2$, $P(-1)=-1+6+3=8$, $P(3)=243-18+3=228$, $P(-3)=-243+18+3=-222$. None of them vanishes.

**Tiberio.** Then the roots are irrational, if there are any.

**Graziella.** If there are any. Ilde, what does Descartes say?

**Ilde.** The coefficients different from zero are 1, $-6$ and 3, with signs plus, minus, plus: two changes, so two positive roots or none. For the negative ones I write $P(-x)=-x^5+6x+3$: signs minus, plus, plus, one change, so exactly one negative root.

**Tamaru.** Two or none is no answer.

**Graziella.** You’re right: the rule leaves two possibilities open. To choose we need some values. Ilde, look at the signs that you have already calculated.

**Ilde.** $P(0)=3$, positive, and $P(1)=-2$, negative. Between 0 and 1 the polynomial goes from positive to negative, and since a polynomial does not jump, there is a root there. $P(2)=32-12+3=23$, positive: another root between 1 and 2. The positive ones are two.

**Tiberio.** And the negative one?

**Ilde.** $P(-1)=8$ and $P(-2)=-32+12+3=-17$: it lies between $-2$ and $-1$. In all three real roots.

**Tamaru.** The polynomial has degree five. Are two roots missing?

**Graziella.** The fundamental theorem of algebra says that a polynomial of degree five has exactly five roots, counted with multiplicity, if complex numbers are admitted. Here three are real, and the other two are not.

**Ilde.** Why precisely two? Could there not be just one non-real root?

**Graziella.** No, and the reason is the symmetry of real coefficients. If a non-real complex number is a root of a polynomial with real coefficients, so is its conjugate. The non-real roots come in pairs, and every pair gives a second-degree factor with real coefficients, without real zeros. Our polynomial factorises over the reals into three first-degree factors and one irreducible quadratic factor.

**Tiberio.** Then a polynomial of odd degree always has at least one real root.

**Graziella.** Yes. The degree is odd and the conjugate complex roots are even in number, so at least one root must remain real. It can be seen from the graph too: for very large $x$ the leading term $x^5$ makes the polynomial positive, for very negative $x$ it makes it negative, and in between the graph must cross the axis at least once.

**Ilde.** The graph of $x^5-6x+3$ then starts from below, crosses the axis between $-2$ and $-1$, rises, comes down again crossing between 0 and 1, rises crossing between 1 and 2, and goes upwards.

**Graziella.** Exactly. Three crossings, three simple roots. Now, what if we wanted the exact values?

**Tamaru.** And the negative root? For the river I would need to know where it is, if it were a time.

**Ilde.** $P(-1.5)=-7.59+9+3\approx4.4$, positive, and $P(-2)=-17$: it lies between $-2$ and $-1.5$. With $P(-1.7)\approx-14.2+10.2+3=-1.0$ it narrows to between $-1.7$ and $-1.5$.

**Graziella.** If it were a time, a negative time would make no sense, and we would discard it like the negative root of the falling stone. For a pure polynomial, though, it must be counted like the others.

**Ilde.** For the third and fourth degrees there are the formulas of the Ars magna. And for the fifth?

**Graziella.** For the fifth degree in general a formula made of radicals is missing altogether, and that is the Abel-Ruffini theorem. And for this polynomial in particular it is proved, with Galois theory, that its roots cannot be written with radicals of the coefficients. They exist, the fundamental theorem guarantees it, three of them are real and we have located them, and yet no formula with square, cube or fifth roots expresses them.

**Tamaru.** Then how do you find them?

**Ilde.** By narrowing the intervals. $P(0.5)=0.03125-3+3=0.03$, just positive; $P(0.6)\approx0.08-3.6+3=-0.52$, negative. The first positive root lies between 0.5 and 0.6, very close to 0.5.

**Graziella.** Every step halves the interval, or reduces it to a tenth, and after a few steps we have all the figures we need. It is a method without a formula, with a controlled error.

**Tamaru.** How many steps does it take to have three correct figures?

**Graziella.** Halving every time, from an interval a tenth wide it takes about ten steps to get to a ten-thousandth, because halving ten times divides by more than a thousand. Every step costs one evaluation of the polynomial, that is, one Ruffini row.

**Tiberio.** My recorder does it every night, for the sediment models. I did not know that Abel and Galois were behind it.

**Ilde.** I still have a doubt. If I had found two changes of sign between 0 and 2 without Descartes, would I have known that the positive roots are exactly two?

**Graziella.** You would have known that they are at least two. Between two values of opposite sign there is at least one root, and there might be three, or five. Descartes says that the positive ones are at most two: together, the two facts give the exact number.

**Tamaru.** I am still curious about one thing. If Descartes says two or none, and the values say two, what is Descartes for?

**Graziella.** For knowing when to stop. After finding two positive roots, we know that there are no others; without the rule we would have had to go on looking. The criteria say what is possible, the calculations say what happens, and together they are enough.

## What remains {#bilancio}

The rational root criterion can exclude all the rational roots without excluding the roots. Descartes’ rule limits the number of positive and negative roots, and the changes of sign between calculated values locate them; together they say how many real roots there are. The fundamental theorem counts all the roots, real and complex; for real coefficients the non-real ones come in conjugate pairs, and a polynomial of odd degree has at least one real root. For the fifth degree formulas with radicals are missing in general, and for many particular polynomials, while the real roots are approximated as closely as we like. The rover arrives, and Tiberio loads the coils.

## Check questions {#controllo}

::: esercizio Counting with Descartes [avanzato]
For $x^5-x-1$ apply Descartes’ rule to $P(x)$ and to $P(-x)$, and locate the positive root between two integers.
>>> soluzione
$P$: signs $+$, $-$, $-$, one change: exactly one positive root. $P(-x)=-x^5+x-1$: signs $-$, $+$, $-$, two changes: two negative or none. $P(1)=-1$, $P(2)=29$: the positive root lies between 1 and 2.
:::

::: esercizio Odd degree [avanzato]
Explain why $x^3+x+1$ has exactly one real root.
>>> soluzione
Odd degree: at least one real root. Descartes on $P$: no changes, no positive roots. On $P(-x)=-x^3-x+1$: one change, exactly one negative root. The other two are non-real.
:::

::: esercizio The negative roots of x^5 - 5x + 1 [avanzato]
How many negative roots does $x^5-5x+1$ have? Between which integers does it lie?
>>> soluzione
$P(-x)=-x^5+5x+1$: signs $-$, $+$, $+$, one change, so one negative root. $P(-1)=5$, $P(-2)=-21$: it lies between $-2$ and $-1$.
:::

::: esercizio At least and at most [avanzato]
For $x^3-3x+1$ find two changes of sign between $x=0$, $x=1$ and $x=2$, then use Descartes to conclude how many positive roots there are.
>>> soluzione
$P(0)=1$, $P(1)=-1$, $P(2)=3$: at least two positive roots, one between 0 and 1 and one between 1 and 2. Descartes: signs $+$, $-$, $+$, two changes, at most two. The positive roots are exactly two.
:::
