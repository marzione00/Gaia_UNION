---
id: m17
titolo: The words of approximation
sottotitolo: Reasoned glossary of the terms met in the modules of the planet, from the intermediate zero theorem to tolerance, with the definition of each term, an example taken from the modules and the most frequent misunderstanding
tipo: glossario
livello: base
minuti: 25
luogo: base
concetti: intermediate value theorem for zeros; continuity as a hypothesis; existence of a root; uniqueness and strict monotonicity; separating the roots; tabulation and sign changes; bisection method; maximum error of the midpoint; stopping criterion; number of steps needed; residual; error on the root; certifying an approximation; checking in the original equations
fonti: Matematica di base, course book, in-depth section “Existence, uniqueness and approximation”, paragraphs from “Existence and uniqueness are distinct results” to “Worked exercises”
---
At the end of the path Iacopo Testoni had a notebook full of words used in a hurry, and Nerina Orlandini asked him to turn it into a glossary for the school of the colony {{colonia}}. Thirty entries came out of it. Each gives a definition, an example taken from one of the places visited and, when needed, the misunderstanding into which students fall most often.

## How the entries are ordered {#ordine}

The entries follow the order in which the questions arise before an equation. The first group concerns the existence of a root, the second its uniqueness and its separation from the others, the third the bisection method. The fourth group gathers errors and checks, the fifth the words with which a result is certified and compared with measurements. Within every group the entries go from the more general to the more technical.

## Existence {#esistenza}

**Root.** A number that, substituted for the unknown, makes the equation true; for an equation written as $f(x)=0$ it is a zero of $f$. The roots of $x^3-x-1=0$ and of Leonardo of Pisa’s cubic are irrational, and are known only in approximate form.

**Intermediate zero theorem.** If $f$ is continuous on $[a;b]$ and $f(a)$, $f(b)$ have opposite signs, there exists at least one interior point at which $f$ vanishes. The theorem guarantees existence and is silent on the number of the roots and on their exact position.

**Continuous function.** A function whose values approach $f(c)$ when the variable approaches $c$, at every point of the interval. Polynomials are continuous everywhere; a function with a denominator that vanishes loses its continuity at that point.

**Change of sign.** The situation in which a function takes values of opposite sign at two points. With continuity it guarantees a root in between. The most common misunderstanding is to read it the other way round: equal signs at the ends leave every possibility open, even two roots.

**Jump.** A point at which the function passes abruptly from one value to another, like the power of the heater of the Topa station. A function with a jump can change sign without vanishing, and bisection then converges to the jump.

**Nested intervals.** A sequence of closed intervals, each inside the previous one, with lengths that become as small as we like. Among the real numbers there always exists a unique point common to all; among the rationals it may be missing, as for the intervals that close in on the root of 2.

## Uniqueness and separation {#unicita}

**Uniqueness.** The property of an equation that has only one root in an interval. It is proved with an argument different from that of existence, usually strict monotonicity. A change of sign on its own says “at least one”, and in the quick rule of the Isten outpost it had been read as “only one”.

**Strictly increasing function.** A function for which $x_1<x_2$ implies $f(x_1)<f(x_2)$. It takes every value at most once, so it has at most one zero. Mere increase, with the less-than-or-equal sign, admits constant stretches and is not enough.

**Comparison by difference.** The method for proving monotonicity without derivatives: we write $f(y)-f(x)$, take out $y-x$ and prove that the remaining factor is positive. In the tanks of the Lipa mine the factor was estimated term by term.

**Separation of the roots.** The choice of disjoint intervals, each with only one root. It is obtained with a table of values and a proof of uniqueness on each stretch. Without separation, bisection finds any one of the roots present.

**Tabulation.** The calculation of the values of a function at equally spaced points, to look for the changes of sign. Too wide a step can hide two roots close together; a denser step shows them, provided that the values are calculated with enough digits.

**Double root.** A root at which the function touches zero without crossing it, like $(x-1)^2$ at 1 or the minimum temperature that touches the threshold. The change of sign is missing, and bisection cannot begin; near a double root even small errors in the data move the roots a great deal.

## Bisection {#bisezione}

**Bisection method.** The procedure that halves at every step an interval with ends of opposite sign and keeps the half in which the sign changes. It is slow, one binary digit per step, and its error is always guaranteed.

**Midpoint.** The number $(a+b)/2$, centre of the current interval. It is the estimate that bisection proposes, because it is at most half the length of the interval away from every point of it.

**Invariant.** The property that the procedure preserves at every step: the ends of the interval have opposite signs. In the register of the Eldu wreck a flipped bit had broken the invariant, and the final interval had ends of the same sign.

**Initial interval.** The interval from which bisection starts. The shorter it is, the fewer steps are needed: for the cube of gypsum, an estimate with powers of ten reduced the interval from $[10;100]$ to $[27;28]$ centimetres.

**Maximum error of the midpoint.** After $n$ steps from an interval of length $L$, the midpoint is at most $L/2^{n+1}$ away from the root. The actual error is usually smaller, and the guarantee holds for any position of the root.

**Number of steps.** The smallest $n$ with $L/2^{n+1}\le\varepsilon$, where $\varepsilon$ is the error required. It is calculated before beginning: ten steps reduce the interval about a thousand times, because $2^{10}=1024$.

## Errors and checks {#errori}

**Stopping criterion.** The rule that says when to stop, fixed before the calculations. It is convenient to choose it on the basis of the uncertainty of the data: in the thermometer of the Marne outpost a calculation error twenty times smaller than the tolerance of the sensor was enough.

**Residual.** The value $f(x)$ at an approximation $x$. It measures how nearly the equation is satisfied. The most common misunderstanding is to take it for the error on the root: for $(x-1)^3$ the residual at 1.01 is a millionth and the distance from the root is a hundredth.

**Error on the root.** The distance between the approximation and the true root. Bisection bounds it directly with the length of the interval; to obtain it from the residual we need to know how steep the function is near the root.

**Rounded sign.** The sign of $f(m)$ calculated with a limited number of digits. Near the root $f(m)$ is small, and rounding can reverse it: for $x^3-x-1$ at 1.3247 three decimal digits on the cube give a wrong sign.

**Extraneous solution.** A number that satisfies a transformed equation and violates the original one, which has appeared for example by squaring. In $\sqrt{x+3}=x-3$ the number 1 is extraneous; a bisection on the transformed equation would find it with great precision.

**Check in the original equations.** The substitution of the approximate solution in all the initial equations, including those eliminated during the calculation. In the tank of the Arto greenhouses the check had been made both on the volume and on the area of the sheeting.

## Certifying and comparing {#certificare}

**Certification.** The verification that an approximation has an error within a threshold, obtained by calculating $f$ at two nearby points with opposite signs. It is valid whatever the method with which the approximation was found, and requires only continuity and two values calculated with care.

**Safe side.** The end of the interval that certainly lies on the permitted side, when one direction of the error is forbidden. For the level of the ice in the tanks of the Lipa mine the left end was reported, because the midpoint might exceed the root.

**Tolerance.** The maximum permissible deviation between a measurement and the true value, fixed by a regulation or by an agreement. It can be symmetric, as for water meters, or in one direction only, as for packages; the choice decides who bears the uncertainty.

**Noise.** The random variation of a measurement repeated in the same conditions. Near the root it makes the signs random, and bisection on noisy data stops the interval at any point of a band as wide as the noise divided by the slope.

**Iterative method.** A procedure that produces a sequence of approximations by applying the same formula repeatedly, such as $E_{k+1}=M+e\sin E_k$ for Kepler’s equation. It can be much faster than bisection, and its convergence must be proved case by case.

**Approximation of an irrational root.** A rational number close to a root that is not written with a finite number of digits. It is given with its error: “27.84 cm with an error of less than 0.031 cm” says more than “27.8437 cm”.

## To check the entries {#verifica}

::: esercizio Two entries compared [base]
Explain with an example the difference between residual and error on the root.
>>> soluzione
For $f(x)=(x-1)^3$ and $x=1.01$ the residual is $10^{-6}$, the error on the root is $0.01$. The residual is small because the function is flat near the root.
:::

::: esercizio Which entry is missing [base]
A function changes sign between 0 and 1, and bisection converges to a point at which the values of $f$ grow instead of decreasing. Which glossary entry explains what is happening?
>>> soluzione
The entry “Jump”, or the lack of continuity: the function has a discontinuity and bisection converges to the point at which the function jumps.
:::
