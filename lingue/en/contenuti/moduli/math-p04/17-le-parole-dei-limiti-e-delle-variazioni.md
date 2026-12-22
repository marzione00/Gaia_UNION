---
id: m17
titolo: The words of limits and changes
sottotitolo: A reasoned glossary of the terms of calculus met in the modules of the planet, from tolerance to the gradient, with the meaning of each term, an example taken from the places visited and the mistake most often made
tipo: glossario
livello: base
minuti: 25
luogo: base
concetti: convergence and tolerance; limit of a function; completeness of the reals; continuity and the intermediate value theorem; maxima and minima on a closed interval; derivative as linear approximation; differentiation rules and chain rule; mean value theorem and estimates; second derivative and convexity; Taylor's formula and order of the error; exponential and composition law; Riemann sums and integral; fundamental theorem of calculus; substitution and integration by parts; first-order differential equations; separable equations, existence and uniqueness; oscillations and second-order equations; partial derivatives and gradient
fonti: Matematica di base, course book, advanced topic P04 “Limiti, variazione e accumulazione”, paragraphs from “Una precisione assegnata prima dell’approssimazione” to “Più variabili e la lingua delle equazioni di campo”
---
Along the path Ninfa Bellagamba noted down, beside every new term, what happens when a quantity becomes very small or very large, the question she always asked. Gilberta Mazzocchi helped her draw from it thirty entries for the school of the colony {{colonia}}. Each explains the meaning of the term, illustrates it with an example taken from the places of the planet and, when appropriate, points out the most widespread misunderstanding.

## How the entries are ordered {#ordine}

The order is the one in which the terms appear in the chapters. The first group gathers the words of limits and of the real numbers, the second those of continuity and of the derivative, the third those of estimates and approximations. The fourth group concerns accumulation and the integral, the fifth differential equations and functions of several variables. Within every group we begin with the basic notions and arrive at those that use them.

## Limits and real numbers {#limiti}

**Tolerance.** The positive number $\varepsilon$ that fixes how far an approximation may be from the value sought. It is chosen first, and everything else adapts: for the regulator of the processors, a tolerance of 0.1 degrees required 15 cycles, one of 0.01 degrees 150.

**Convergent sequence.** A sequence $(a_n)$ tends to $L$ if for every tolerance there is an index after which all the terms are closer to $L$ than the tolerance. The index depends on the tolerance; asking for a single index for all tolerances is the most frequent mistake.

**Limit of a function.** The value $L$ that $f(x)$ approaches when $x$ approaches $a$, without ever considering $x=a$. The ratio $(x^2-1)/(x-1)$ has no value at 1, and yet its limit is 2. A written $0/0$ signals a calculation to be done, and the limit may exist.

**Least upper bound.** The smallest of the numbers greater than or equal to all the elements of a set. It may stay outside the set: for the open interval from 0 to 1 it is 1, and the interval has no maximum.

**Completeness.** The property of the real numbers by which every non-empty set bounded above has a least upper bound. It guarantees that increasing and bounded sequences converge and that bisection really finds a point: among the rational numbers, $\sqrt2$ is missing.

**Archimedean property.** For every real number there is a larger natural number. It is what makes it possible to find an index beyond which $1/n$ is less than any tolerance.

## Continuity and derivative {#derivata}

**Continuous function.** A function defined at $a$ whose limit at $a$ is the value $f(a)$. Its graph, on an interval, is drawn without lifting the pencil; in difficult cases, however, the definition decides, and the drawing may deceive.

**Intermediate value theorem.** A function continuous on an interval takes every value between two of its values. It made it possible to find the height of the quarter of a spherical tank. Continuity is needed and the domain must be an interval of real numbers.

**Bisection.** The method that halves at every step an interval at whose ends a continuous function has opposite signs. After $n$ steps the zero is known to within the initial length divided by $2^n$: ten steps are enough for one thousandth.

**Weierstrass’s theorem.** A function continuous on a closed and bounded interval reaches a maximum and a minimum. On an open interval the maximum or the minimum may be missing, as for $x(2-x)$, whose minimum disappears when the end points are removed.

**Derivative.** The limit of difference quotients, the instantaneous rate of change: for the plate of the Lomar station, $-0.3$ degrees per minute at the beginning of the eclipse. It is the linear part of the change, and the tangent is the best line near the point of contact.

**Chain rule.** The derivative of a composite function is the product of the derivatives: $(f\circ g)'=f'(g)\cdot g'$. Forgetting the inner factor, as in the notebook of the Excubitorium Elli, gave at the instant checked half of the right value.

## Estimates and approximations {#stime}

**Mean value theorem.** For a function continuous on $[a,b]$ and differentiable in the interior, there is a point with derivative equal to the slope of the secant. The theorem says that the point exists, and leaves open where it lies.

**Estimate with the derivative.** If $|f'|\le K$ on an interval, the values of $f$ at two points differ by at most $K$ times the distance between the points. With $K=0.3$ degrees per minute, a jump of 2 degrees in one minute revealed a faulty sensor.

**Second derivative.** The derivative of the derivative: it measures how the slope changes, and for a position it is the acceleration. A point with zero derivative and positive second derivative is a minimum.

**Convexity.** The property of a graph curved upwards, with positive second derivative. A fall that slows has a convex graph and is still a fall: the water reserve was falling even when the curve seemed to turn upwards.

**Taylor’s formula.** The expression of a function as its tangent plus a remainder, which with a second derivative bounded by $M$ is at most $M(x-a)^2/2$. It states how wrong we are in replacing a curve with its tangent.

**Order of the error.** The way in which an error decreases as a step $h$ decreases: proportional to $h$ for rectangles and for the forward quotient, to $h^2$ for trapezia and for the central quotient. We write $O(h)$ or $O(h^2)$.

## Accumulation {#integrale}

**Riemann sum.** The sum of the products of the values of a function at chosen points and the lengths of the corresponding subintervals. The pools of the Scalae Danor, in section, are an image of it.

**Definite integral.** The number to which Riemann sums tend when the partition becomes finer and finer, however the points are chosen. It takes account of sign: the integral of the velocity is the displacement, and the distance travelled requires the absolute value.

**Primitive.** A function whose derivative is the given function. Two primitives on the same interval differ by a constant; on a domain made of two pieces, the constant may be different on each piece.

**Fundamental theorem of calculus.** The accumulation function has as its derivative the function integrated, and the definite integral is the difference of the values of a primitive at the end points. Adding up local changes gives back the total change.

**Substitution.** The technique of integration that comes from the chain rule: $\int_0^1 2x\,e^{x^2}dx=e-1$. Every primitive found is checked by differentiating it.

**Integration by parts.** The technique that comes from the product rule: $\int_0^1 x\,e^x\,dx=\bigl[x\,e^x\bigr]_0^1-\int_0^1e^x\,dx=1$. It moves the derivative from one factor to the other.

## Equations and several variables {#equazioni}

**Differential equation.** A law that links an unknown function to its derivatives, such as $y'=-k(y-b)$ for the basalt sample. The solutions are functions, and a law by itself generally admits infinitely many of them.

**Initial condition.** The value assigned to the function, and possibly to its derivatives, at one instant, which chooses one solution among those admitted. A second-order equation requires two, position and velocity.

**Separable equation.** An equation of the type $y'=a(t)\,b(y)$, which is solved by bringing the terms in $y$ to one side and those in $t$ to the other. Before dividing by $b(y)$ we look for the constant solutions, which would otherwise be lost.

**Uniqueness of the solution.** The property by which only one solution passes through an initial datum. It holds when the law varies regularly enough; it fails for $y'=2\sqrt{|y|}$ at zero, and this is why an empty tank does not say how long it has been empty.

**Characteristic equation.** The algebraic equation $ar^2+br+c=0$ that is obtained by looking for solutions $e^{rt}$ of $ay''+by'+cy=0$. Distinct real roots, a double root or complex roots give the three families of solutions of the seismometer.

**Gradient.** The vector of the partial derivatives of a function of several variables, each calculated by keeping the others fixed. It indicates the direction of fastest growth; to trust its linear approximation continuous partial derivatives are needed.

## To check the entries {#verifica}

::: esercizio Two entries compared [base]
Explain with an example the difference between Weierstrass’s theorem and the intermediate value theorem.
>>> soluzione
For $x(2-x)$ on $[0,2]$, Weierstrass guarantees a maximum and a minimum, 1 and 0. The intermediate value theorem guarantees that every value between 0 and 1, for example 0.5, is taken at some point of the interval. The first speaks of the extremes, the second of what lies between two values.
:::

::: esercizio Which entry clears it up [base]
A poster announces that the water reserve is recovering because “the fall is slowing”. Which entries of the glossary help to assess the announcement?
>>> soluzione
“Convexity”, because a fall that slows has a convex graph and is still a fall, and “Derivative”, because the reserve falls as long as its derivative is negative. “Fundamental theorem of calculus” helps too: the future amount is the present one plus the integral of the rate.
:::
