---
id: m03
titolo: Factorising to find the zeros
sottotitolo: [sottotitolo] Field chapter at a hot spring ringed by mineral deposits, where a profile of the basin has to be read backwards, to learn to factorise a polynomial by taking out common factors, with the special products and with the trinomial, and to use the factorisation in the search for zeros and for their multiplicity
tipo: capitolo
livello: approfondisci
minuti: 50
luogo: raro:sorgente
concetti: common factoring and factoring by grouping; factorising with notable products; quadratic trinomial; zero-product property; zeros and multiplicity
fonti: [fonti] Matematica di base, course book, chapter “Algebra”, paragraphs “Factorising: reading distributivity backwards” and “Zeros and multiplicity”; for the boiling temperature of water at high pressure, IAPWS, Revised Release on the IAPWS Industrial Formulation 1997 for the Thermodynamic Properties of Water and Steam, 2007
---
## [tit] The rings of the Scaturigo Rinmi {#sorgente}

The Scaturigo Rinmi is a basin thirty-five metres across, at the centre of a ring of mineral deposits. Under {{pBar|2}} bar of air water boils only at about 185 °C, and at the centre of the spring it comes close to boiling; towards the edge it cools down, and the surface takes on the colours of different rings, each formed by mats of microorganisms suited to one range of temperature. Bianca Santamaria, the biologist of the research outpost, has been working there for weeks with Lucilla Arcangeli, who helps her to measure the depth of the basin.

Lucilla has built a model of the profile: along a diameter, at a distance of $x$ metres from the western edge, the depth is about $0.01\,x(35-x)$ metres. Bianca asks her where the depth becomes zero and where it reaches certain values, and Lucilla discovers that the answer is easy in some forms of the formula and hard in others. In this form the answer to the first question can be read at once: a product is zero when one of its factors is zero, and so the depth is zero for $x=0$ and for $x=35$, that is at the two edges. If the formula were written as $0.35x-0.01x^2$, the same information would be hidden. Factorising a polynomial means rewriting it as a product, and the product makes the zeros visible.

## [tit] The zero product law {#annullamento}

Among the real numbers a simple and decisive property holds: a product is zero if and only if at least one of its factors is zero,
$$AB=0\iff A=0\ \text{or}\ B=0.$$
The direction from right to left is evident, because any number multiplied by zero gives zero. The direction from left to right is proved by contrapositive: if $A\neq0$ and $B\neq0$, we can divide by both, and $AB=0$ would give $1=0$. The law extends to any number of factors, and turns one difficult equation into several easy ones. The equation $x(x-3)(2x+1)=0$ is solved by reading the factors: $x=0$, $x=3$, $x=-\tfrac12$.

The law holds only when the right-hand side is zero. From $(x-1)(x-2)=6$ it does not follow that $x-1=6$ or $x-2=6$, because a product can equal 6 in infinitely many ways, such as $2\cdot3$ or $\tfrac12\cdot12$. To use the law we must first bring everything to the left-hand side and factorise again.

## [tit] Taking out a common factor {#raccoglimento}

The first question in front of a polynomial to be factorised is always the same: do all the terms have a common factor? If they do, we take it out, writing the GCD of the terms outside the bracket and the quotients inside:
$$6x^3-9x^2=3x^2(2x-3).$$
This is the distributive property read from right to left. The check consists in expanding the product and finding the starting polynomial again. Lucilla’s profile, written as $0.35x-0.01x^2$, has the common factor $0.01x$, and taking it out gives back $0.01x(35-x)$.

When the common factor concerns only some groups of terms, we try factorising by grouping:
$$ax+ay+bx+by=a(x+y)+b(x+y)=(a+b)(x+y).$$
The step works because, after the first factors have been taken out, the bracket $(x+y)$ is identical in the two groups and can be taken out in its turn. If the brackets turn out to be different, we try to group the terms in another way, or we change strategy.

## [tit] The special products backwards {#notevoli}

The special products of the previous chapter can also be read in the opposite direction. A difference of squares factorises into the product of a sum and a difference:
$$x^2-9=(x-3)(x+3),\qquad 4a^2-25b^2=(2a-5b)(2a+5b).$$
A trinomial with two squares and twice their product is the square of a binomial:
$$x^2+6x+9=(x+3)^2,\qquad 9y^2-12y+4=(3y-2)^2.$$
To recognise it we check the two outer terms, which must be positive squares, and the middle term, which must be twice the product of their bases. Sums and differences of cubes have a factorisation too:
$$a^3-b^3=(a-b)(a^2+ab+b^2),\qquad a^3+b^3=(a+b)(a^2-ab+b^2).$$
The second factor, called the false square, is irreducible over the reals.

The order of the attempts matters. In front of $2x^3-8x$ it is best to take out $2x$ first, obtaining $2x(x^2-4)$, and then to recognise the difference of squares: $2x(x-2)(x+2)$. Anyone who looks straight away for a special product of the third degree finds nothing, and wastes time.

## [tit] The quadratic trinomial {#trinomio}

Many polynomials of the second degree have the form $x^2+sx+p$. If we find two numbers $u$ and $v$ with sum $s$ and product $p$, then
$$x^2+sx+p=(x+u)(x+v),$$
because expanding the right-hand side gives $x^2+(u+v)x+uv$. For $x^2-4x-12$, the polynomial that compared two designs in the module on the jetty, we need two numbers with sum $-4$ and product $-12$: they are $-6$ and $2$. So $x^2-4x-12=(x-6)(x+2)$, and the two designs are equivalent for $x=6$; the value $x=-2$ is a zero of the polynomial, with no meaning for a length.

When the coefficient of $x^2$ is different from 1 we can split the middle term. For $6x^2+x-2$ we look for two numbers with sum 1 and product $6\cdot(-2)=-12$: they are 4 and $-3$. Then
$$6x^2+x-2=6x^2+4x-3x-2=2x(3x+2)-(3x+2)=(2x-1)(3x+2).$$
The choice of the two numbers serves precisely to make two equal brackets appear after the grouping. If there are no two integers with the required sum and product, the trinomial may have irrational zeros, or no real zero at all. The chapter on quadratic equations will show how to find them in every case by completing the square.

## [tit] Where the basin is two metres deep {#due}

Bianca wants to lay a temperature sensor where the basin is exactly 2 metres deep. With Lucilla’s model the equation is $0.01\,x(35-x)=2$. The temptation is to read the factors, as for the zeros, but the right-hand side is 2, and the zero product law does not apply. We multiply by 100 and bring everything to the left-hand side:
$$x^2-35x+200=0.$$
We need two numbers with sum $-35$ and product 200. The pairs of integers with product 200 are few, and none of them has sum 35: 5 and 40 give 45, 8 and 25 give 33, 10 and 20 give 30. The trinomial cannot be factorised with integer coefficients. The solutions exist all the same, and they are irrational numbers, which no pair of integers can represent exactly. Trying a few values, Lucilla finds that the polynomial equals $+4$ for $x=7$ and $-6.25$ for $x=7.5$, and so it is zero between 7 and 7.5; by symmetry about the centre of the basin, which lies at 17.5 m, the other point is between 27.5 and 28 m. The chapter on quadratic equations will give the exact formula; for laying the sensor, half a metre of uncertainty is already enough, and Bianca chooses the point about 7.2 m from the western edge, where the polynomial is almost zero, $-0.16$.

Factorisation is still the right tool for the initial question, where the right-hand side was zero, and for questions about the sign, such as the one about where the basin is deeper than zero. No single form suits every question, and knowing how to pass from one form to another is the skill that this planet wants to teach.

## [tit] It depends on the numbers you accept {#numeri}

Factorisation depends on the set of numbers allowed as coefficients. The polynomial $x^2-2$ has no factors of the first degree with rational coefficients, because $\sqrt2$ is irrational; over the reals it factorises as $(x-\sqrt2)(x+\sqrt2)$. The polynomial $x^2+1$ has no real factors of the first degree, because $x^2+1\ge1$ for every $x$ and it is never zero; it will become factorisable only with the complex numbers, studied on another planet of the galaxy. Saying that a polynomial “cannot be factorised” makes sense only if we state in which set of numbers.

## [tit] The factors decide the sign {#segno}

Factorisation also serves to study the sign of a polynomial, that is to know where it is positive and where it is negative. The sign of a product depends only on the signs of its factors: it is positive if the number of negative factors is even, negative if it is odd. For the profile $0.01\,x(35-x)$ the factors $x$ and $35-x$ are both positive between 0 and 35, and the product is positive, that is the depth is positive; for $x$ greater than 35 the second factor becomes negative, and the model gives a negative depth, which has no physical meaning.

For a polynomial with several factors a table is convenient: one row for each factor, with its sign in the various intervals bounded by the zeros, and a last row with the sign of the product. For $P(x)=(x+2)(x-1)(x-4)$ the zeros divide the line into four intervals; before $-2$ all three factors are negative and the product is negative; between $-2$ and 1 it is positive; between 1 and 4 negative; after 4 positive. The sign alternates at every simple zero. This technique is the heart of inequalities, which another planet of the path studies in detail, and it works only if the polynomial has been factorised: in expanded form the sign cannot be read.

## [tit] Zeros and multiplicity {#molteplicita}

A zero of a polynomial $P(x)$ is a number $a$ for which $P(a)=0$. From the factorisation the zeros can be read factor by factor, but a factor may appear several times. In the polynomial
$$P(x)=(x-1)^2(x+3)$$
the zero 1 appears twice and is said to have multiplicity 2, the zero $-3$ appears once and has multiplicity 1. Multiplicity has a visible effect on the sign of the polynomial. Near $x=-3$ the factor $x+3$ changes sign, and the polynomial with it; near $x=1$ the factor $(x-1)^2$ stays positive on both sides, and the polynomial touches zero without changing sign. On the graph, a zero of even multiplicity corresponds to a point where the curve grazes the horizontal axis and turns back, one of odd multiplicity to a point where it crosses it.

The profile of the spring has two simple zeros, the two edges, and the sign of the model is positive between one and the other, as it must be for a depth. Outside the interval from 0 to 35 the model gives negative values, that is “depths” above ground level: a sign that the formula describes the basin only between its two edges.

## What remains {#bilancio}

Factorising means reading the distributive property backwards, and the sequence of attempts is almost always the same: common factor, grouping, special products, trinomial. The result is checked by expanding. Factorisation makes the zeros visible thanks to the zero product law, and shows their multiplicity, that is the way in which the polynomial behaves near each of them. Bianca uses Lucilla’s profile to choose the sampling points: one for each coloured ring, between the two zeros of the model. Lucilla, for her part, notes down in her exercise book the three forms of the profile, expanded, with the common factor taken out and factorised, each with the question it answers best beside it.

## Check questions {#controllo}

::: esercizio [blocco] Factorising in order [medio]
Factorise $3x^3-12x^2+12x$ and state the zeros with their multiplicity.
>>> soluzione
We take out $3x$: $3x(x^2-4x+4)$. The trinomial is the square of $x-2$, so $3x(x-2)^2$. The zeros are $0$, simple, and $2$, with multiplicity 2. Anyone who stops at $3x(x^2-4x+4)$ has factorised only in part.
:::

::: esercizio [blocco] Factorising by grouping [medio]
Factorise $x^3+2x^2-9x-18$.
>>> soluzione
Grouping: $x^2(x+2)-9(x+2)=(x^2-9)(x+2)=(x-3)(x+3)(x+2)$. The zeros are 3, $-3$ and $-2$, all simple. The check with $x=1$ gives $1+2-9-18=-24$ on the left and $(-2)\cdot4\cdot3=-24$ on the right.
:::

::: esercizio [blocco] Equal to six [avanzato]
Solve $(x-1)(x-2)=6$ without making the mistake described in the module.
>>> soluzione
We bring everything to the left-hand side: $x^2-3x+2-6=x^2-3x-4=0$. Two numbers with sum $-3$ and product $-4$ are $-4$ and 1, so $(x-4)(x+1)=0$ and $x=4$ or $x=-1$. The check: $3\cdot2=6$ and $(-2)\cdot(-3)=6$.
:::
