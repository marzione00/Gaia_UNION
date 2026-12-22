---
id: m05
titolo: Ruffini's table
sottotitolo: [sottotitolo] Quick laboratory among the ruins of a radio beacon, whose oscillator corrected its frequency with a polynomial, to learn Ruffini’s rule, count the operations it saves and use it to look for the rational zeros of a polynomial
tipo: laboratorio
livello: applica
minuti: 30
luogo: sito:faro
concetti: Ruffini's rule; remainder theorem; rational roots of a polynomial; polynomial division
fonti: [fonti] Matematica di base, course book, chapter “Algebra”, paragraph “Division of polynomials and the meaning of the remainder”; P. Ruffini, Sopra la determinazione delle radici nelle equazioni numeriche di qualunque grado, Modena, 1804; W. G. Horner, A new method of solving numerical equations of all orders, by continuous approximation, Philosophical Transactions of the Royal Society 109, 1819
---
## [tit] The brain of the beacon {#faro}

The Pharus Solpa guided the ships of the first expedition towards the place where {{colonia}} stands today. It collapsed twenty-four years ago, when the colony switched on a beacon of its own, and nobody has repaired it since; its radio pulses reached the base, six hundred metres away, in two microseconds. Ermanno Castelvetro and Lucilla Arcangeli recover its control board, which contains a quartz oscillator. The frequency of a quartz crystal cut in the way used for oscillators changes slightly with temperature, along a curve that manufacturers describe with a polynomial of the third degree. The small processor of the beacon worked out that polynomial several times a second to correct the frequency, and had to do so with very few operations.

Ermanno suggests that Lucilla should redo the processor’s work by hand, with a method that bears the name of a mathematician from Modena.

## [tit] Evaluating with fewer multiplications {#horner}

Let us take the polynomial $P(x)=2x^4-3x^3+x-5$ and work out $P(3)$. Substituting directly we work out $3^4$, $3^3$, then the products by the coefficients, then the sums: $2\cdot81-3\cdot27+3-5=162-81+3-5=79$. Counting the multiplications, including those hidden in the powers, there are eight.

The alternative method rewrites the polynomial by nesting the brackets:
$$P(x)=\big(\big((2x-3)x+0\big)x+1\big)x-5.$$
The term in $x^2$ is missing, and in the chain it appears with coefficient zero. Now the calculation goes from the inside outwards: start from the leading coefficient 2, multiply it by 3 and add the next coefficient, and so on.

| coefficient | 2 | −3 | 0 | 1 | −5 |
|---|---|---|---|---|---|
| product by 3 | | 6 | 9 | 27 | 84 |
| sum | 2 | 3 | 9 | 28 | 79 |

There are four multiplications, one for each step, and the result is the same, 79. For a polynomial of degree $n$ direct substitution requires a number of multiplications that grows like $n^2$, the nested scheme only $n$. The method was published by Paolo Ruffini in 1804 and by William Horner in 1819, and in English-speaking countries it bears the latter’s name; an equivalent procedure is already found in a Chinese treatise by Qin Jiushao of 1247.

## [tit] From evaluation to division {#divisione}

The table contains more than it seems. The numbers in the row of sums, except the last, are the coefficients of the quotient of the division of $P(x)$ by $x-3$, and the last is the remainder:
$$2x^4-3x^3+x-5=(x-3)(2x^3+3x^2+9x+28)+79.$$
Lucilla checks by expanding the right-hand side and finds the initial polynomial again. This is Ruffini’s rule: a shortened way of dividing a polynomial by a binomial $x-a$, working only on the coefficients. The fact that the remainder coincides with $P(3)$ depends on a general result, the remainder theorem, which the module on proofs derives with every step. If we divide by $x+2$, the number to use in the table is $-2$, because $x+2=x-(-2)$.

## [tit] The search for zeros {#zeri}

The remainder theorem has a useful consequence: $P(a)=0$ if and only if the division by $x-a$ has remainder zero, that is if and only if $x-a$ is a factor of $P(x)$. To factorise a polynomial of the third degree it is therefore enough to find one zero, divide with Ruffini, and factorise the quotient of the second degree.

Where should we look for the zero? For a polynomial with integer coefficients a criterion holds: if a fraction in lowest terms $p/q$ is a zero, then $p$ divides the constant term and $q$ divides the leading coefficient. For $Q(x)=x^3-4x^2+x+6$ the leading coefficient is 1 and the constant term 6, so the only rational candidates are $\pm1,\pm2,\pm3,\pm6$. Lucilla tries $x=1$ and finds $Q(1)=4$; she tries $x=-1$ and finds $Q(-1)=0$. She divides with Ruffini:

| coefficient | 1 | −4 | 1 | 6 |
|---|---|---|---|---|
| product by −1 | | −1 | 5 | −6 |
| sum | 1 | −5 | 6 | 0 |

The remainder is zero, and the quotient is $x^2-5x+6=(x-2)(x-3)$. So
$$x^3-4x^2+x+6=(x+1)(x-2)(x-3).$$
The criterion rules out infinitely many numbers from the start and leaves a finite list of candidates. If no candidate works, the polynomial has no rational zeros; it may still have irrational real zeros, which are sought with other methods.

## [tit] Divisors that do not begin with x {#divisori}

Ermanno asks Lucilla one last question: how do we divide by $2x-1$, which does not have the form $x-a$? The course book suggests an intermediate step. We write $2x-1=2\left(x-\tfrac12\right)$ and first divide by $x-\tfrac12$ with Ruffini’s rule, using the number $\tfrac12$ in the table. The remainder obtained is also the remainder of the division by $2x-1$, because the two divisors differ only by the numerical factor 2. The quotient, on the other hand, must be divided by 2: if $P(x)=\left(x-\tfrac12\right)Q(x)+r$, then $P(x)=(2x-1)\cdot\tfrac{Q(x)}{2}+r$.

Lucilla tries with $P(x)=4x^3-2x^2+6x-1$. The table with $\tfrac12$ gives the row of sums 4, 0, 6, 2: the quotient by $x-\tfrac12$ is $4x^2+6$ and the remainder 2. Divided by 2, the quotient by $2x-1$ becomes $2x^2+3$, and indeed $(2x-1)(2x^2+3)+2=4x^3-2x^2+6x-3+2$, which rebuilds $P(x)$. Ermanno remarks that Ruffini’s rule is a narrow tool, made for a single type of divisor, and fast for that very reason: for divisors of higher degree there is long division, which always works but requires more writing.

## [tit] The result of the laboratory {#risultato}

At the end Lucilla has filled in six tables: two evaluations, two divisions, two searches for zeros. Ermanno asks her what she has learnt. Lucilla answers in three sentences: Ruffini’s scheme evaluates a polynomial with the minimum number of multiplications; the same table gives the quotient and the remainder of the division by $x-a$; a remainder of zero reveals a factor. The board of the beacon goes to the store, and Lucilla’s exercise book to the school.

## Check questions {#controllo}

::: esercizio [blocco] Ruffini with a zero coefficient [medio]
Divide $x^4-16$ by $x-2$ with Ruffini’s rule, and write the resulting equality.
>>> soluzione
The coefficients are 1, 0, 0, 0, −16: the three zeros must be written, otherwise the table shifts the degrees. The sums are 1, 2, 4, 8, 0. The quotient is $x^3+2x^2+4x+8$ and the remainder is zero, so $x^4-16=(x-2)(x^3+2x^2+4x+8)$. Anyone who leaves out the zero coefficients obtains a quotient of the wrong degree and a remainder different from zero, against the evident fact that $2^4-16=0$.
:::

::: esercizio [blocco] The candidates [medio]
List the candidate rational zeros of $2x^3-3x^2-11x+6$ and find the true ones.
>>> soluzione
$p$ divides 6 and $q$ divides 2, so the candidates are $\pm1,\pm2,\pm3,\pm6,\pm\tfrac12,\pm\tfrac32$. Trying them we find $P(3)=54-27-33+6=0$. Ruffini with 3 gives the quotient $2x^2+3x-2=(2x-1)(x+2)$, and the zeros are 3, $\tfrac12$ and $-2$. Forgetting the fractional candidates would have meant missing the zero $\tfrac12$.
:::

::: esercizio [blocco] How many multiplications [medio]
For a polynomial of degree 10, how many multiplications does Ruffini’s scheme require? Why does the difference from direct substitution matter for the processor of a beacon?
>>> soluzione
It requires 10, one for each step. Direct substitution, working out every power from scratch, would require about $10+9+\dots+1=55$. A slow processor that has to repeat the calculation many times a second thus saves more than eighty per cent of the work, and with it time and energy.
:::
