---
id: m08
titolo: The notebook of the Domus vitreae Tense
sottotitolo: [sottotitolo] Among the broken frames of an abandoned greenhouse, the calculation notebook of an irrigation technician shows seven frequent mistakes with radicals, each with its cause and the check that would have revealed it
tipo: errore
livello: base
minuti: 25
luogo: sito:serre-abbandonate
concetti: root of a square and absolute value; properties of product and quotient; radical equations and extraneous solutions; domain of a radical; rationalisation; checking equivalent forms
fonti: [fonti] Matematica di base, course book, chapter “Radicals”, paragraphs “Properties and conditions of validity”, “Rationalising: using an equivalent form” and “Checking equivalent forms”
c-fl: flux
---
## [tit] Bergonzi’s notebook {#quaderno}

The Domus vitreae Tense were abandoned six years ago, after a parasitic fungus had destroyed three harvests in a row. There was no lack of light, because the star provides about {{fl|2}} times the flux that the Earth receives from the Sun; the water, on the other hand, came from {{colonia}} through a long pipeline, and every litre had to be accounted for. Among the broken frames a few cultivated plants still grow, gone back to the wild.

In a locker Nora Buscaglia finds the notebook of Ottavio Bergonzi, the technician who designed the irrigation. She takes it to Elena Castagnola, who uses it for a lesson: the pages contain correct calculations and some mistakes, always the same ones that turn up in homework. Bergonzi had discovered many of them by himself, and beside each mistake he had noted the check that had unmasked it.

## [tit] First mistake: the root of a sum {#somma}

Two square beds, of 9 and 16 square metres, were to be joined into a single square bed with the same total area. Bergonzi had written
$$\sqrt{9+16}=\sqrt9+\sqrt{16}=3+4=7\ \text{m}.$$
The correct side is $\sqrt{25}=5$ m. The root is distributed over the factors of a product, and the rule holds for products and quotients of positive or zero numbers. For the addends of a sum there is no similar rule, as a check shows at once. A square of side 7 m has an area of 49 m², almost twice the 25 m² available. In general, for $a$ and $b$ positive, $\sqrt{a+b}$ is always smaller than $\sqrt a+\sqrt b$, because the square of the second number is $a+b+2\sqrt{ab}$.

Beside it, in red, Bergonzi had noted: “check by squaring”.

## [tit] Second mistake: the square that erases the sign {#segno}

To measure how far the temperature of a greenhouse was from a reference value $T_0$, Bergonzi used the formula $\sqrt{(T-T_0)^2}$ and simplified it to $T-T_0$. With $T=12$ °C and $T_0=18$ °C he obtained a deviation of $-6$ degrees, a negative number as the result of a root. The correct simplification is
$$\sqrt{(T-T_0)^2}=|T-T_0|,$$
because the principal root is positive or zero by definition. The rule $\sqrt{x^2}=x$ holds only for $x\ge0$. The check that reveals the mistake is the sign: a real square root never returns a negative number.

## [tit] Third mistake: the flow rate of the pipe {#portata}

To double the flow of water towards a new sector, at the same flow speed, Bergonzi had proposed doubling the diameter of the pipe. The flow rate is proportional to the area of the cross-section, and the area of a circle is proportional to the square of the diameter: doubling the diameter makes the cross-section four times as large. To double the area it is enough to multiply the diameter by $\sqrt2\approx1.41$. A 40 mm pipe therefore had to be replaced with one of about 57 mm, and the 80 mm pipe of the design would have carried, at the same speed, twice the water required. The mistake comes from treating as proportional two quantities linked by a square; the check consists in asking how each quantity changes when the other doubles.

## [tit] Fourth mistake: one solution too many {#estranea}

To size a tank Bergonzi had solved the equation $\sqrt{x+6}=x$. Squaring he obtained $x+6=x^2$, that is $x^2-x-6=0$, with solutions $x=3$ and $x=-2$, and he had written both of them down. Substituting $x=-2$ into the starting equation we have $\sqrt4=2$ on the left and $-2$ on the right: the two sides are different. Squaring turns the equation into one that has more solutions, because $\sqrt{x+6}=-x$ too leads to the same square. The check is compulsory: each candidate has to be substituted into the original equation, or from the start we impose that the right-hand side should be positive or zero, $x\ge0$, thus discarding $-2$.

## [tit] Fifth mistake: the product of two negative roots {#negative}

On a page of exercises Bergonzi had written $\sqrt{-4}\cdot\sqrt{-9}=\sqrt{36}=6$. Among the real numbers the two factors do not exist, so the calculation is meaningless from the very first symbol. In the complex numbers, where $\sqrt{-4}=2i$ and $\sqrt{-9}=3i$, the product is $6i^2=-6$. In both cases the product property was applied outside its hypotheses, which require positive or zero factors. The check is to read the conditions of validity again before using a rule.

## [tit] Sixth mistake: the wrong conjugate {#coniugato}

To rationalise $\dfrac{2}{\sqrt3-1}$ Bergonzi had multiplied numerator and denominator by $\sqrt3-1$, obtaining in the denominator $(\sqrt3-1)^2=4-2\sqrt3$, which still contains a root. The right factor is the conjugate $\sqrt3+1$, because the product $(\sqrt3-1)(\sqrt3+1)=3-1=2$ removes the radical:
$$\frac{2}{\sqrt3-1}=\frac{2(\sqrt3+1)}{2}=\sqrt3+1.$$
The check is numerical: $2/(1.732-1)\approx2.732$, equal to $\sqrt3+1$.

## [tit] Seventh mistake: the domain that grows {#dominio}

On one of the last pages Bergonzi had simplified $\sqrt x\cdot\sqrt{x-4}$ by writing $\sqrt{x^2-4x}$, to use it in a formula for the pressure in the pipes. For $x\ge4$ the two expressions coincide, by the product property. The problem arises outside that interval. The first expression requires both $x\ge0$ and $x\ge4$, that is $x\ge4$; the second requires only $x^2-4x\ge0$, that is $x\le0$ or $x\ge4$. For $x=-1$ the simplified form gives $\sqrt5$, while the original one is meaningless. The transformation has enlarged the domain, and a program using the simplified form would accept negative values which in the physical problem, where $x$ was a length, would make no sense.

Bergonzi had noticed, and had added the condition $x\ge4$ in the margin. The mistake teaches that an equality between expressions with roots holds together with its domain, and that the domain is decided on the starting expression.

## Where the errors come from {#origine}

Elena groups the seven mistakes into three families. The first, the third, the fifth and the seventh apply a rule outside its field: the root of a sum treated like that of a product, a square treated like a proportion, the product property used with negative factors or without its domain. The second and the fourth forget that the principal root is positive or zero, and that squaring loses the information about the sign. The sixth confuses two expressions that look alike on the page.

## What remains {#bilancio}

Every mistake in the notebook had a simple check that would have revealed it: squaring the result, looking at its sign, substituting the solutions, working out a numerical value. Bergonzi almost always applied them, and this is why his systems worked. The greenhouse was closed because of the fungus, and his water calculations held up until the last harvest.

## Check questions {#controllo}

::: esercizio [blocco] Root of a sum [base]
A student writes $\sqrt{36+64}=6+8=14$. Find the correct value and indicate a check that would have revealed the mistake.
>>> soluzione
The correct value is $\sqrt{100}=10$. It is enough to square the student’s result: $14^2=196$, which is different from 100. The root is distributed over the factors of a product, and a sum has to be worked out before taking the root.
:::

::: esercizio [blocco] The sign [base]
Simplify $\sqrt{(3-x)^2}$ and work out the result for $x=5$ and for $x=1$.
>>> soluzione
It equals $\sqrt{(3-x)^2}=|3-x|$. For $x=5$ we obtain $|-2|=2$, for $x=1$ we obtain $|2|=2$. Anyone who writes $3-x$ finds $-2$ in the first case, a negative number that a principal root cannot give.
:::

::: esercizio [blocco] Checking the solutions [base]
Solve $\sqrt{2x+3}=x$ and check the solutions found.
>>> soluzione
Squaring we obtain $x^2-2x-3=0$, with solutions $3$ and $-1$. Substitution confirms $x=3$, because $\sqrt9=3$. For $x=-1$ the left-hand side is $\sqrt1=1$ and the right-hand side $-1$: the solution is extraneous. The only solution is $x=3$.
:::
