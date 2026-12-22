---
id: m03
titolo: The crater and the false roots
sottotitolo: [sottotitolo] Field chapter on the rim of a recent crater, dug by a body that arrived at more than ten kilometres per second, to learn to rationalise a denominator, to recognise a nested radical and to solve radical equations without being misled by the solutions that squaring adds
tipo: capitolo
livello: approfondisci
minuti: 50
luogo: raro:cratere
concetti: rationalisation; nested radicals; radical equations and extraneous solutions; checking equivalent forms; domain of a radical
fonti: [fonti] Matematica di base, course book, chapter “Radicals”, paragraphs “Rationalising: using an equivalent form”, “Nested radicals: rebuilding a square” and “Checking equivalent forms”, and chapter “Equations and systems”, paragraph “Absolute values and radicals”
c-ve2: vesc^2
c-vi: sqrt(15^2+vesc^2)
c-vinf: sqrt(20^2-vesc^2)
---
## [tit] A young crater {#cratere}

The Crater Osbe is 82 metres wide and 8 metres deep, with a rim that is still sharp, a sign that it is recent. A body arriving from far away strikes the planet at least at escape velocity, about {{vesc|1}} kilometres per second, and the air of {{colonia}}, with a pressure little more than a hundredth of the Earth’s, slows it very little. The impact digs a cavity about twenty times as wide as the body, which must therefore have measured around four metres. Fragments of iron and nickel are still scattered over the rim. They are the evidence that the body was a metallic fragment, similar to the iron meteorites that fall on Earth. Corrado Bentivoglio, the geologist, takes Nora Buscaglia and the teacher Elena Castagnola there, because he wants to estimate the speed at which the body arrived.

Physics gives him a simple relation. If a body approaches the planet with a speed $v_\infty$ when it is still far away, the planet’s gravity accelerates it, and at the moment of impact its speed $v$ satisfies
$$v^2=v_\infty^2+v_{\text{f}}^2,$$
where $v_{\text{f}}$ is the escape velocity. For a body that arrives very slowly, $v_\infty\approx0$, the impact takes place exactly at escape velocity; for a body arriving at 15 km/s, the impact speed is
$$v=\sqrt{15^2+{{ve2|1}}}\approx{{vi|1}}\ \text{km/s}.$$
The root appears because speed enters squared into the energy. Corrado also has the inverse problem: from the fragments and from the shape of the crater he estimates an impact speed of about 20 km/s, and wants to know $v_\infty$. He has to solve an equation in which the unknown lies under a root. Before he does, Elena suggests learning two techniques for transforming radicals.

## [tit] Rationalising {#razionalizzare}

An expression with a radical in the denominator, such as $\frac{1}{\sqrt2}$, is correct but inconvenient: to approximate it we have to divide by an irrational number, and to add it to others we have to look for common denominators with radicals. Rationalising means rewriting it with a denominator free of radicals, by multiplying numerator and denominator by the same non-zero factor:
$$\frac{1}{\sqrt2}=\frac{1}{\sqrt2}\cdot\frac{\sqrt2}{\sqrt2}=\frac{\sqrt2}{2}.$$
The number represented stays the same, because we have multiplied by $\frac{\sqrt2}{\sqrt2}=1$. With a cube root the factor has to complete a cube: $\frac{1}{\sqrt[3]{2}}=\frac{\sqrt[3]{4}}{\sqrt[3]{2}\cdot\sqrt[3]{4}}=\frac{\sqrt[3]4}{2}$, because $\sqrt[3]2\cdot\sqrt[3]4=\sqrt[3]8=2$.

When the denominator is a binomial with radicals, we use the sum times the difference. The conjugate of $\sqrt a+\sqrt b$ is $\sqrt a-\sqrt b$, and their product is $a-b$, free of radicals. So, for $a\ge0$, $b\ge0$ and $a\neq b$,
$$\frac{1}{\sqrt a+\sqrt b}=\frac{\sqrt a-\sqrt b}{(\sqrt a+\sqrt b)(\sqrt a-\sqrt b)}=\frac{\sqrt a-\sqrt b}{a-b}.$$
For example $\frac{1}{\sqrt3-\sqrt2}=\frac{\sqrt3+\sqrt2}{3-2}=\sqrt3+\sqrt2$. The condition $a\neq b$ is essential: if $a=b$, the conjugate $\sqrt a-\sqrt b$ is zero, and multiplying numerator and denominator by zero is not a legitimate transformation.

## [tit] Why rationalise today {#perche}

Nora objects that, with a calculator, dividing by $\sqrt2$ costs nothing. Elena admits that the historical reason for rationalising, avoiding long divisions by hand by numbers with many digits, has largely disappeared. Others remain. The first is recognising equal numbers written in different ways: $\frac{1}{\sqrt3-\sqrt2}$ and $\sqrt3+\sqrt2$ look different, and after rationalising we see that they coincide. The second is simplifying sums: $\frac{1}{\sqrt2}+\sqrt2$ becomes $\frac{\sqrt2}{2}+\sqrt2=\frac32\sqrt2$, a single term. The third concerns computer calculations: the difference $\sqrt{x+1}-\sqrt x$, for very large $x$, subtracts two almost equal numbers and loses significant figures, while the rationalised form $\frac{1}{\sqrt{x+1}+\sqrt x}$ adds two positive numbers and keeps the precision. The module on the limits of calculation returns to this example.

## [tit] The nested radical {#doppio}

In his notes Corrado comes across the expression $\sqrt{3+2\sqrt2}$, a radical that contains another radical. Elena suggests that he should look for a square. The square of a binomial $(p+q)^2=p^2+2pq+q^2$ contains a double product, and $2\sqrt2$ might be precisely a double product with $p=1$ and $q=\sqrt2$. Indeed
$$(1+\sqrt2)^2=1+2\sqrt2+2=3+2\sqrt2,$$
and so $\sqrt{3+2\sqrt2}=1+\sqrt2$, because $1+\sqrt2$ is positive. The nested radical has dissolved into a sum of simple radicals.

Not all nested radicals dissolve. For $\sqrt{a+\sqrt b}$, with $a>0$ and $b>0$, the transformation into simple radicals succeeds when $a^2-b$ is a perfect square $c^2$, and then
$$\sqrt{a\pm\sqrt b}=\sqrt{\frac{a+c}{2}}\pm\sqrt{\frac{a-c}{2}}.$$
With $a=3$ and $b=8$ we have $a^2-b=1=1^2$, and the formula gives $\sqrt2+1$, as before. With $\sqrt{2+\sqrt3}$ we have $a^2-b=1$, and the formula gives $\sqrt{3/2}+\sqrt{1/2}=\frac{\sqrt6+\sqrt2}{2}$. With $\sqrt{1+\sqrt2}$, on the other hand, $a^2-b=-1$, which is not a square, and the nested radical stays as it is. Whichever road we take, the check consists in squaring the result and finding the starting radicand again.

## [tit] Equations with the unknown under a root {#equazioni}

A radical equation contains the unknown under the root sign. The natural method is to isolate the radical and square. Squaring, however, may enlarge the set of solutions: if $A=B$, then $A^2=B^2$, but from $A^2=B^2$ it follows only that $A=B$ or $A=-B$. The equation obtained may therefore have extra solutions, which do not solve the starting one, called extraneous solutions.

An example shows the phenomenon. Let us solve
$$\sqrt{x+2}=x.$$
Squaring, $x+2=x^2$, that is $x^2-x-2=0$, with solutions $x=2$ and $x=-1$. We substitute into the starting equation. For $x=2$: $\sqrt4=2$, true. For $x=-1$: $\sqrt1=1$, while the right-hand side is $-1$. The value $-1$ solves the equation $\sqrt{x+2}=-x$, which after squaring becomes the same, and it fails to solve the one given. It is an extraneous solution.

A drawing makes the origin of the extraneous solution visible. The solutions of $\sqrt{x+2}=x$ are the abscissae of the points where the graph of $y=\sqrt{x+2}$, half a parabola lying on its side that starts at $(-2,0)$ and rises to the right, meets the line $y=x$. The two graphs meet only once, at the point $(2,2)$. The equation $x+2=x^2$, obtained after squaring, corresponds instead to the whole parabola lying on its side, that is to the lower branch $y=-\sqrt{x+2}$ as well, which meets the line at the point $(-1,-1)$. Squaring has added the branch that the root symbol had excluded, and with it one more intersection.

To avoid checking afterwards, we can write the conditions before squaring. An equality $\sqrt{A}=B$ with a square root requires two things: that the radical should exist, that is $A\ge0$, and that the right-hand side should be non-negative, that is $B\ge0$, because a square root is never negative. With these conditions squaring becomes an equivalence:
$$\sqrt A=B\iff A=B^2\ \text{and}\ B\ge0.$$
The condition $A\ge0$ is automatic, because $A=B^2$ is a square. In the example, the condition $x\ge0$ discards $-1$ at once.

With cube roots the problem disappears: cubing is an equivalent transformation, because the cube function preserves the sign and two different numbers have different cubes. The equation $\sqrt[3]{x-1}=-2$ becomes $x-1=-8$, that is $x=-7$, with no conditions.

## [tit] Two radicals in the same equation {#due}

When there are two radicals, we isolate one of them and square, and often we have to repeat the step. Let us solve $\sqrt{x+5}-\sqrt x=1$. The conditions for existence are $x\ge0$. Isolating, $\sqrt{x+5}=1+\sqrt x$; the right-hand side is positive, and squaring gives $x+5=1+2\sqrt x+x$. The terms in $x$ cancel, and what is left is $4=2\sqrt x$, that is $\sqrt x=2$ and $x=4$. The check in the starting equation: $\sqrt9-\sqrt4=3-2=1$, true. If we squared without isolating a radical, that is $(\sqrt{x+5}-\sqrt x)^2=1$, the double product $-2\sqrt{x(x+5)}$ would appear, still with a radical, and the calculation would become more complicated. The strategy is always the same: one radical on each side, conditions written down, square, check.

## [tit] The arrival speed {#arrivo}

Now Corrado can solve his problem. The equation is
$$\sqrt{v_\infty^2+{{ve2|1}}}=20.$$
First of all Corrado checks that the problem makes sense: the impact speed must be at least the escape velocity, and 20 km/s exceeds the planet’s {{vesc|1}} km/s, so a solution exists. The right-hand side is positive, so squaring is an equivalence: $v_\infty^2+{{ve2|1}}=400$, that is $v_\infty^2\approx400-{{ve2|1}}$. Now the equation has two solutions, $v_\infty=\pm\sqrt{400-{{ve2|1}}}$, and here the sign has a physical meaning: $v_\infty$ is the magnitude of a velocity, and we take the positive value, about {{vinf|1}} km/s. The body was therefore arriving, when it was still far away, at a speed common for the minor bodies that cross the orbits of the planets. The crater, Corrado remarks, is recent in the geological sense, while the body that dug it had probably travelled through the system for millions of years.

## [tit] Checking equivalent forms {#controllo-forme}

Every transformation in this chapter produces a different form of the same number, and every form can be checked. A rationalisation is checked by approximating the two forms: $\frac{1}{\sqrt3-\sqrt2}\approx\frac{1}{0.318}\approx3.15$ and $\sqrt3+\sqrt2\approx1.732+1.414=3.146$. A dissolved nested radical is checked by squaring. A solution of a radical equation is checked by substituting it into the starting equation, because those obtained after squaring may include extra solutions. Nora writes the rule at the top of the page: the check is always made on the expression we started from.

## What remains {#bilancio}

Rationalising means multiplying by a factor equal to 1 that removes the radical from the denominator, and with binomials we use the conjugate. A nested radical dissolves when the radicand is the square of a binomial. In radical equations squaring may add extraneous solutions: they are removed by checking, or the domain and the non-negativity of the right-hand side are imposed in advance. Corrado writes the estimated arrival speed, about {{vinf|0}} km/s, in the outpost’s catalogue of craters, with an uncertainty of a few kilometres per second due to the estimate of the impact speed. Beside the number he also writes the equation from which he obtained it, so that whoever improves the estimate can redo the calculation in one line.

## Check questions {#controllo}

::: esercizio [tit] Rationalising [avanzato]
Rationalise $\dfrac{6}{\sqrt5+\sqrt2}$ and check the result with an approximation.
>>> soluzione
Multiplying by the conjugate: $\frac{6(\sqrt5-\sqrt2)}{5-2}=2(\sqrt5-\sqrt2)$. Approximating, the initial form is $6/(2.236+1.414)\approx6/3.650\approx1.644$, the final one $2\cdot(2.236-1.414)=1.644$. Anyone who multiplies only the denominator by the conjugate changes the value of the fraction.
:::

::: esercizio [blocco] An extraneous solution [avanzato]
Solve $\sqrt{2x+3}=x$, writing the conditions before squaring.
>>> soluzione
We need $x\ge0$. Squaring: $2x+3=x^2$, that is $x^2-2x-3=0$, with solutions 3 and $-1$. The condition $x\ge0$ discards $-1$, which is extraneous: indeed $\sqrt{1}=1\neq-1$. The only solution is $x=3$, and the check gives $\sqrt9=3$.
:::

::: esercizio [blocco] Dissolving a nested radical [avanzato]
Write $\sqrt{7-2\sqrt{10}}$ as a difference of simple radicals.
>>> soluzione
We look for positive $p$ and $q$ with $p+q=7$ and $pq=10$, because $(\sqrt p-\sqrt q)^2=p+q-2\sqrt{pq}$: they are 5 and 2. So $\sqrt{7-2\sqrt{10}}=\sqrt5-\sqrt2$, with the order chosen so that the difference is positive, as a square root must be. Writing $\sqrt2-\sqrt5$ would give a negative number.
:::
