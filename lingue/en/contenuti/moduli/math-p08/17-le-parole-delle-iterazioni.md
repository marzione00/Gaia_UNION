---
id: m17
titolo: The words of iterations
sottotitolo: A reasoned glossary of the terms met in the modules of the planet, from the orbit to automatic differentiation, with the meaning of every term, an example taken from the places visited and the most frequent misunderstanding
tipo: glossario
livello: base
minuti: 25
luogo: base
concetti: orbits and fixed points; cobweb construction; contractions and error estimates; logistic map; stability and derivative at the fixed point; cycles and multiplier; bifurcations; sensitivity to initial conditions; residual and forward error; conditioning; multiple roots; numerical cancellation; rounding and finite precision; Newton's method and quadratic convergence; certified intervals; backward stability; basins of attraction in the complex plane; dual numbers and automatic differentiation
fonti: Matematica di base, course book, advanced topic P08 “Iterazioni, stabilità e precisione numerica”, paragraphs from “Orbite, punti fissi e costruzione a ragnatela” to “Numeri duali: il valore e la sua variazione nello stesso calcolo”
---
At the end of the path Soravi, a student who comes from the {{villaggio}}, proposed gathering into a list the terms that the class had used most often, so that classmates who arrived later could find them again. With Benvenuta Lazzarotto he wrote thirty entries for the school of the colony {{colonia}}. Beside the definition, every entry points to a place on the planet where the term was useful and the mistake into which it is easiest to fall.

## How the entries are ordered {#ordine}

The entries form five groups of six. We start from the words that describe a repeated function and its fixed points; there follow those of stability and of the behaviours that change as a parameter varies, then those that measure errors and the sensitivity of problems. The fourth group concerns arithmetic with a limited number of digits, the fifth Newton’s method, its basins and the derivatives calculated by programs. Those who read a group find already explained, in the preceding groups, the terms they need.

## Repeated functions {#iterazioni}

**Orbit.** The sequence $x_0$, $f(x_0)$, $f(f(x_0))$ and so on, obtained by repeating a function starting from an initial value. The concentration of the tank of the bioreactors, $0$, $\frac23$, $\frac89$, is an example. The function has to map its own domain into itself, otherwise the orbit breaks off.

**Fixed point.** A value $p$ with $f(p)=p$, from which the orbit does not move. For the tank it is the concentration 1. A fixed point may attract nearby orbits or repel them: existence alone says nothing about stability.

**Cobweb construction.** The drawing that alternates vertical segments to the graph and horizontal ones to the diagonal, and lets us read the orbit in the plane. The intersections of the graph with the diagonal are the fixed points. The drawing suggests the behaviour and does not replace a proof.

**Cycle.** A set of points visited in turn by an orbit that returns to the starting point after $k$ steps. The pollinators of the Vapa greenhouses, with fertility 3.2, alternate two values. The notation $f^k$ indicates the function repeated $k$ times, while $[f(x)]^k$ is a power.

**Contraction.** A function that maps a closed interval into itself and brings any two points closer by at least a fixed factor $q<1$. It has a single fixed point, reached by every orbit. The map spread out under the Besa arch, on a scale of 1 to 500, is a contraction with $q=1/500$.

**A posteriori estimate.** The inequality $|x_n-p|\le\frac q{1-q}|x_n-x_{n-1}|$, which turns the difference between two iterates into a guarantee on the error. For the thermometer of the Elsol station, with $q=0.8$, it multiplies the difference by 4. Without knowing $q$, two close iterates guarantee nothing.

## Stability and behaviours {#dinamica}

**Attracting fixed point.** A fixed point towards which all the orbits that start close enough converge. For a differentiable function it is so if $|f'(p)|<1$, and it is repelling if $|f'(p)|>1$. The Corcor boulder, which returns to its place after small pushes, is an image of it; a large push goes beyond the range of the guarantee.

**Multiplier.** The product of the derivatives at the points of a cycle, which measures how a small perturbation changes after a complete round. For the cycle of period two of the logistic map it is $4+2r-r^2$, and with $r=3.2$ it is $0.16$. A zero multiplier indicates a very strong attraction, without guaranteeing that every orbit reaches the cycle at once.

**Logistic map.** The function $f_r(x)=rx(1-x)$ on $[0,1]$, with $0\le r\le4$, used for the pollinators and for the fungus of the Solse greenhouses. It shows equilibria, cycles and irregular behaviour as $r$ varies. It is a very simplified model, and its validity for a real population has to be checked with data.

**Bifurcation.** The qualitative change in the behaviour of orbits when a parameter crosses a threshold. At $r=3$ the positive fixed point of the logistic map becomes repelling and a cycle of period two is born. The pumps of the Riri mine showed a similar bifurcation as the correction factor grew.

**Bifurcation diagram.** The figure that shows, above each value of the parameter, the points of a long orbit after the initial stretch has been discarded. It makes visible the period doublings and the periodic windows. Overlapping points do not distinguish a long period from a behaviour without a period.

**Sensitivity to initial conditions.** The property by which orbits that start close together separate rapidly. For the logistic map with $r=4$ the distance doubles on average at every step, and an error of one millionth becomes as large as the interval after some twenty generations. Every extra digit in the data lengthens the horizon of the prediction only a little.

## Errors and sensitivity {#errori}

**Residual.** The value $f(\tilde x)$ of the function at an approximation $\tilde x$ of a root. It measures how far the equation is from being satisfied. It depends on the scale in which the equation is written: multiplying the equation by a constant, the residual changes and the root stays the same.

**Forward error.** The distance $\tilde x-\alpha$ between the approximation and the solution. It is obtained from the residual by dividing by a lower limit for the slope, as for Kepler’s equation at the Arca observatory. A small residual with a small slope may hide a large error.

**Conditioning.** The sensitivity of the solution of a problem to changes in the data, independent of the algorithm used. The boiling temperature of the Corda spring is well conditioned with respect to the pressure, while the reversed problem amplifies errors more than thirteen times.

**Condition number.** A number that limits the relative amplification of errors; for an invertible matrix it is the ratio between the largest and the smallest singular value. In gradient descent the ratio between curvatures fixes the number of steps. A large number indicates a sensitive problem, even with an invertible matrix.

**Multiple root.** A root at which the derivative vanishes too, like 1 for $(x-1)^2$. It is very sensitive to perturbations: a change of $10^{-8}$ in the constant term moves the roots by $10^{-4}$ or takes them out of the real numbers. There Newton converges only linearly.

**Backward stability.** The property of a procedure whose result is the exact solution of a problem with data close to those assigned. For the square root, $\tilde x$ is the exact root of $\tilde x^2$. A stable algorithm does not eliminate the sensitivity of an ill-conditioned problem.

## Arithmetic with few digits {#aritmetica}

**Rounding.** The replacement of a number by the nearest one among those that the computer can represent. With six significant digits, 10,000.00005 becomes 10,000.0. Truncation, which discards digits without rounding, introduces an error always in the same direction, which accumulates.

**Cancellation.** The loss of significant digits in the subtraction of two almost equal numbers, which amplifies the errors already present in the terms. The net balance of the forest at the Verlo outpost, the difference of two large flows, is an example. The subtraction in itself is exact: the problem lies in the rounded data.

**Truncation error.** The error due to having replaced an infinite procedure or a limit by a finite calculation, such as the difference quotient in place of the derivative. It decreases with the step $h$, while the rounding error grows: making $h$ smaller and smaller worsens the result beyond a certain point.

**Finite precision.** The limited number of digits with which a computer represents numbers, which fixes a limit below which the error does not go. With four digits, Newton for the cube root of the float of the Marri mine stops at 0.8420. A tolerance smaller than the precision is never reached.

**Certified interval.** An interval that is proved to contain the solution, such as $[\frac{816}{577},\frac{577}{408}]$ for $\sqrt2$. In a rounded calculation the lower end has to be rounded downwards and the upper one upwards. Digits that are stable on the screen, taken by themselves, have no value as a certificate.

**Bisection.** The procedure that halves at every step an interval at whose ends a continuous function has opposite signs. It gains one binary digit per step and always certifies the result. It is slow compared with Newton, but its guarantee does not depend on the starting point.

## Newton and derivatives {#newton}

**Newton’s method.** The iteration $x_{n+1}=x_n-f(x_n)/f'(x_n)$, which replaces the graph by the tangent. It has a dynamics of its own: it may converge, cycle, as for $x^3-2x+2$ starting from zero, or move away. A derivative different from zero makes the step defined, but convergence requires other hypotheses.

**Quadratic convergence.** The behaviour in which the next error is proportional to the square of the preceding one, and the correct digits roughly double at every step. It is that of Newton near a simple root. It holds as long as the error stays above the precision of the computer.

**Linear convergence.** The behaviour in which the error is multiplied at every step by a fixed factor less than 1, as for the comet of the Arca observatory with the fixed-point procedure. The actual factor is the slope near the solution, often smaller than the factor used in the estimates.

**Basin of attraction.** The set of the initial points whose orbits converge to a given fixed point. For Newton on $z^3-1$ the basins of the three roots have boundaries intertwined on every scale. Computer pictures suggest them; the guarantees come from proven discs, like those of radius $\frac14$.

**Dual number.** An expression $a+b\epsilon$ with $\epsilon^2=0$. The coefficient of $\epsilon$ in the product of two duals follows the product rule for derivatives. The symbol $\epsilon$ has no inverse, and a dual is invertible only if $a\ne0$.

**Automatic differentiation.** The calculation of the derivatives of a function carried out by the program itself, operation by operation: forwards with dual numbers, as in the software of the Duver probe, or backwards, as in the training of neural networks. It avoids the choice of the step of the difference quotient; in conditional branches and at points of non-differentiability it calls for attention.

## To check the entries {#verifica}

::: esercizio Residual or error [base]
For the equation $0.001(x-5)=0$ and the approximation $\tilde x=5.4$, work out the residual and the forward error. Which entry explains the difference?
>>> soluzione
The residual is $0.001\cdot0.4=0.0004$, the forward error is $0.4$. The entry on the residual: it depends on the scale, and has to be divided by the slope $0.001$ to obtain the error.
:::

::: esercizio Attracting or repelling [base]
The function $f(x)=x^2$ has fixed points 0 and 1. Which of the two is attracting? Use the entry on the attracting fixed point.
>>> soluzione
$f'(x)=2x$: at 0 it is 0, and the point is attracting; at 1 it is 2, and the point is repelling.
:::
