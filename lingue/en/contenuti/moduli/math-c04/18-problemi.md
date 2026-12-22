---
id: m18
titolo: Problems
sottotitolo: [sottotitolo] Fifteen problems on three levels, from linear equations to systems with a parameter, from fractional equations to radical ones, with the rovers’ trips to the mines, the strip around the lava lake, the rectangle that contains a rock arch and a system that amplifies errors
tipo: problemi
livello: applica
minuti: 90
luogo: base
concetti: linear equations; equations with a parameter; rational equations and domain; quadratic formula and discriminant; relations between coefficients and roots; equations of higher degree and substitution; absolute-value equations; radical equations and checking; linear systems and position of the lines; Cramer's method; non-linear systems; from the text to the equation
fonti: [fonti] Matematica di base, course book, chapter “Equations and systems”, paragraphs “Review and connections” and “Multiple-choice questions”; original problems written for this planet
c-xf: 26*(sqrt(1.5)-1)
---
## The data {#dati}

Some of the problems are based on data collected around {{colonia}}. The Fodina Tenli is 1.6 km from the colony, the Fodina Lora 1.0 km. The Lacus ignis Coros is 52 m wide, at the bottom of a pit crater 13 m deep. The Arcus Lerton is 45 m wide and 31 m high. The planet’s gravity is {{g|2}} m/s² and the pressure at the ground {{pBar|1}} bar. For the other problems the numbers in the text are enough.

## How to check a result {#verifica}

Every solution is checked by substituting it into the starting equation or system, before any transformation. For a system the check concerns all the equations. For fractional, radical and absolute-value equations we also check that the value respects the domain, the condition on the sign or the interval in which it was found. For a concrete problem, finally, we compare the result with the meaning of the quantities: a negative distance or a fractional number of trips signals a mistake or an impossible question.

## Basic level {#base}

::: esercizio [blocco] A linear one [base]
Solve $3(x-2)+4=2x+5$.
>>> soluzione
Expanding, $3x-2=2x+5$, so $x=7$. Check: $3\cdot5+4=19$ and $14+5=19$.
:::

::: esercizio [blocco] Identity or impossible [base]
Establish the nature of $4x-2(2x-1)=2$ and of $4x-2(2x-1)=5$.
>>> soluzione
The left-hand side, expanded, equals $4x-4x+2=2$ for every $x$. The first equality is therefore an identity, true for every $x$; the second reduces to $2=5$ and is impossible.
:::

::: esercizio [blocco] A fractional one [base]
Solve $\dfrac{2x+1}{x-1}=3$.
>>> soluzione
The domain excludes $x=1$. Multiplying by $x-1$: $2x+1=3x-3$, so $x=4$, which belongs to the domain. Check: $9/3=3$.
:::

::: esercizio [blocco] The quadratic formula [base]
Solve $2x^2-3x-2=0$ and check with the sum and the product of the roots.
>>> soluzione
$\Delta=9+16=25$, so $x=(3\pm5)/4$, that is 2 and $-\tfrac12$. Sum $\tfrac32=-b/a$ and product $-1=c/a$: the check works.
:::

::: esercizio [blocco] The rovers’ trips [base]
In one week a rover makes 12 round trips, some to the Fodina Tenli and others to the Fodina Lora, covering 30 km in all. How many trips has it made to each mine?
>>> soluzione
A round trip is 3.2 km long to Tenli and 2.0 km to Lora. With $x$ and $y$ trips: $x+y=12$ and $3.2x+2y=30$. Substituting $y=12-x$: $1.2x+24=30$, so $x=5$ and $y=7$. Check: $16+14=30$.
:::

## Intermediate level {#medio}

::: esercizio [blocco] A squared parameter [medio]
Discuss the equation $(a^2-1)\,x=a+1$ as $a$ varies.
>>> soluzione
The coefficient $a^2-1$ is zero for $a=1$ and $a=-1$. For $a=1$ the equation is $0=2$, impossible. For $a=-1$ it is $0=0$, indeterminate. For the other values $x=(a+1)/(a^2-1)=1/(a-1)$. The two special cases have different outcomes, and this is why they have to be treated separately.
:::

::: esercizio A biquadratic [medio]
Solve $x^4-13x^2+36=0$.
>>> soluzione
With $t=x^2\ge0$: $t^2-13t+36=0$, with solutions 4 and 9, both positive. The four solutions are $\pm2$ and $\pm3$.
:::

::: esercizio [blocco] An absolute value [medio]
Solve $|x-3|=2x$.
>>> soluzione
The right-hand side must be positive or zero, so $x\ge0$. For $x\ge3$: $x-3=2x$ gives $x=-3$, outside the interval. For $0\le x<3$: $3-x=2x$ gives $x=1$, acceptable. Only $x=1$ is left, confirmed by the check: $|{-2}|=2$.
:::

::: esercizio [blocco] A known root [medio]
For which value of $k$ does the equation $x^2-kx+12=0$ have the root 3? What is the other root?
>>> soluzione
The product of the roots is 12, so the other root is 4. The sum is $k$, so $k=7$. Check: $9-21+12=0$.
:::

::: esercizio [blocco] Half of the lake [medio]
Around the Lacus ignis Coros we want a strip of constant width with an area equal to half the area of the lake. How wide must it be?
>>> soluzione
With radius 26 m and width $x$: $\pi(26+x)^2-\pi\cdot26^2=\tfrac12\pi\cdot26^2$, that is $(26+x)^2=1.5\cdot26^2$. The positive solution is $x=26(\sqrt{1.5}-1)\approx{{xf|2}}$ m; the negative one is ruled out by the meaning of the problem.
:::

## Advanced level {#avanzato}

::: esercizio [blocco] Two roots [avanzato]
Solve $\sqrt{2x+7}-\sqrt{x+3}=1$.
>>> soluzione
The domain is $x\ge-3$. Isolating one root: $\sqrt{2x+7}=1+\sqrt{x+3}$, with both sides positive; squaring, $2x+7=x+4+2\sqrt{x+3}$, that is $x+3=2\sqrt{x+3}$. With $u=\sqrt{x+3}\ge0$: $u^2=2u$, so $u=0$ or $u=2$, that is $x=-3$ or $x=1$. The check confirms both: $1-0=1$ and $3-2=1$.
:::

::: esercizio [blocco] Cramer with a parameter [avanzato]
Discuss the system $kx+2y=1$, $2x+ky=1$ as $k$ varies.
>>> soluzione
$D=k^2-4$, $D_x=k-2$, $D_y=k-2$. For $k\neq\pm2$ the solution is unique: $x=y=(k-2)/(k^2-4)=1/(k+2)$. For $k=2$ the three determinants are zero and the two equations coincide, $2x+2y=1$: infinitely many solutions. For $k=-2$ we have $D=0$ and $D_x=-4\neq0$: impossible system.
:::

::: esercizio [blocco] The rectangle of the arch [avanzato]
A rectangle has a perimeter of 152 m and an area of 1395 m². Find its sides, and compare them with the measurements of the Arcus Lerton.
>>> soluzione
With sides $x$ and $y$: $x+y=76$ and $xy=1395$. The sides are the roots of $t^2-76t+1395=0$, with $\Delta=5776-5580=196$: $t=(76\pm14)/2$, that is 45 and 31. They are the width and the height of the arch: the rectangle is the one that contains it.
:::

::: esercizio [blocco] The overtaking that never happens [avanzato]
A rover leaves the colony for the Fodina Tenli at 4 m/s; ten minutes later a second one leaves, on the same track, at 6 m/s. After how long does the second catch up with the first? Does the overtaking happen before the mine?
>>> soluzione
With $t$ the seconds since the departure of the first: $4t=6(t-600)$, so $t=1800$ s, at a distance of 7.2 km. The mine is 1.6 km away: the first rover arrives there after 400 s and the second after $600+267\approx867$ s. The overtaking calculated falls outside the domain of the problem, and on the real track it does not happen.
:::

::: esercizio [blocco] A system that amplifies [avanzato]
Solve $x+y=3$, $x+0.99\,y=2.98$; then repeat with 2.97 in place of 2.98. Work out the determinant and explain what has happened.
>>> soluzione
Subtracting: $0.01\,y=0.02$, so $y=2$ and $x=1$. With 2.97: $0.01\,y=0.03$, so $y=3$ and $x=0$. The determinant is $0.99-1=-0.01$, small compared with the coefficients: the lines are almost parallel, and one hundredth of difference in the data shifts the solution by one unit.
:::
