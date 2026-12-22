---
id: m07
titolo: Three guarantees at the foot of the Corcor boulder
sottotitolo: Three complete proofs, with the statement separate from the proof; the contraction theorem with the a priori estimate, the monotone and quadratic convergence of Newton for the square root, and a disc in the complex plane in which Newton for the equation z cubed equal to one certainly converges
tipo: dimostrazione
livello: approfondisci
minuti: 50
luogo: raro:masso
concetti: contractions and error estimates; orbits and fixed points; Newton's method and quadratic convergence; certified intervals; basins of attraction in the complex plane
fonti: Matematica di base, course book, advanced topic P08 “Iterazioni, stabilità e precisione numerica”, paragraphs “Un intero intervallo che si contrae”, “Newton per la radice quadrata: una prova completa” and “Tre radici e una trasformazione del piano complesso”, and problem AV-P08.06; the halt beside the boulder is invented
---
## A balance that holds {#masso}

The Corcor boulder weighs about 395 tonnes and is balanced on a pedestal that the sand-laden wind has worn away at its base. It stays in equilibrium as long as the vertical through its centre of gravity falls within its support; with a gravity 1.30 times that of the Earth its weight is about 5000 kilonewtons, and the condition of equilibrium does not depend on gravity. Benvenuta Lazzarotto’s class stops beside the boulder during an outing from the colony {{colonia}}. Soravi, a student who comes from the {{villaggio}}, observes that the boulder is like a fixed point: small pushes make it sway and return to its place, while too strong a push would make it fall. Benvenuta takes the opportunity to complete three proofs that in the chapters had been left as sketches: each guarantees that an iteration converges, and says how quickly.

## First proof: the contraction theorem {#contrazioni}

**Statement.** Let $I$ be a closed and bounded interval and let $g$ be a function that maps $I$ into itself, with $|g(x)-g(y)|\le q|x-y|$ for every $x,y$ in $I$ and a number $0\le q<1$. Then $g$ has in $I$ a single fixed point $p$; for every $x_0$ in $I$ the orbit $x_{n+1}=g(x_n)$ converges to $p$, and we have
$$|x_n-p|\le\frac{q^n}{1-q}|x_1-x_0|.$$

**Proof.** Applying the condition to two consecutive iterates we obtain $|x_{n+1}-x_n|\le q|x_n-x_{n-1}|$, and repeating, $|x_{n+1}-x_n|\le q^n|x_1-x_0|$. For $m>n$, the triangle inequality and the sum of the geometric series give
$$|x_m-x_n|\le\sum_{j=n}^{m-1}q^j|x_1-x_0|\le\frac{q^n}{1-q}|x_1-x_0|.$$
The right-hand side tends to zero as $n$ grows, so the later terms of the sequence are as close to one another as we wish: the sequence is a Cauchy sequence. By the completeness of the real numbers it converges to a number $p$, which belongs to $I$ because the interval is closed. The function $g$ is continuous, because it moves nearby points only a little, and taking the limit in $x_{n+1}=g(x_n)$ we obtain $p=g(p)$. If $r$ were another fixed point, we would have $|p-r|=|g(p)-g(r)|\le q|p-r|$, possible only with $|p-r|=0$. Finally, letting $m$ tend to infinity in the preceding inequality we obtain the estimate in the statement.

Soravi asks where the two hypotheses on $I$ are needed. Benvenuta shows two counterexamples. The function $g(x)=x/2$ on the open interval $(0,1]$ is a contraction, but its fixed point, zero, lies outside the interval: closedness guarantees that the limit stays inside. The function $g(x)=x+1/x$ on $[1,+\infty)$ brings any two points closer, $|g(x)-g(y)|<|x-y|$, and yet has no fixed points, because a uniform factor $q$ less than 1 is missing, and the orbits grow without limit.

Benvenuta also obtains the a posteriori estimate. Repeating the argument starting from the iterate $x_{n-1}$, which plays the part of a new initial point, we obtain $|x_n-p|\le\frac q{1-q}|x_n-x_{n-1}|$. The two estimates have different uses: the first fixes the number of steps before the calculation, the second certifies the result with a difference already observed. Soravi returns to the boulder: the theorem guarantees a return to equilibrium from every point of the interval, while the boulder returns to its place only after small pushes. The guarantee of the theorem is global on the interval because the hypothesis holds on the whole interval; for the boulder, as for any attracting fixed point, the reduction of perturbations holds only near the equilibrium.

## Second proof: Newton for the square root {#radice}

**Statement.** Let $a>0$ and let $x_0>0$. The sequence $x_{n+1}=\frac12(x_n+a/x_n)$ converges to $s=\sqrt a$; from the first step on it is decreasing and greater than or equal to $s$, and the error $e_n=x_n-s$ satisfies
$$0\le e_{n+1}=\frac{e_n^2}{2x_n}\le\frac{e_n^2}{2s}\qquad(n\ge1).$$

**Proof.** If $x_n>0$ then $x_{n+1}>0$ as well, so all the iterates are positive. Subtracting $s$ and reducing to the same denominator,
$$x_{n+1}-s=\frac{x_n^2-2sx_n+s^2}{2x_n}=\frac{(x_n-s)^2}{2x_n}\ge0.$$
Therefore $x_{n+1}\ge s$ for every $n\ge0$, from whichever side we start. If $x_n\ge s$, then $a/x_n\le s\le x_n$, and the mean $x_{n+1}$ stays less than or equal to $x_n$. From the first step the sequence is decreasing and bounded below by $s$. By the completeness of the reals it has a limit $L\ge s>0$, and taking the limit in the recurrence we obtain $L=\frac12(L+a/L)$, that is $L^2=a$ and $L=s$. The identity written above gives the relation between the errors, and from $x_n\ge s$ the second inequality follows.

Benvenuta adds the practical consequence: since $a/x_n\le s\le x_n$, every iterate supplies an interval that contains the root, without knowing it. For $a=2$ and $x_0=2$ the third step gives $\frac{816}{577}\le\sqrt2\le\frac{577}{408}$. The errors of the first iterates, $\frac32$, $\frac{17}{12}$ and $\frac{577}{408}$, are about 0.086, 0.0025 and 0.0000021, and the estimate $e_{n+1}\le e_n^2/(2s)$ predicts them with good precision: starting from 0.086 it gives 0.0026, starting from 0.0025 it gives 0.0000021. The correct digits go from one to two, then to five, and at the next step they would be eleven.

## Third proof: a disc in the complex plane {#disco}

**Statement.** Let $\alpha$ be one of the three roots of $z^3=1$ and let $N(z)=\frac{2z}3+\frac1{3z^2}$ be Newton’s step for $z^3-1$. If $|z-\alpha|\le\frac14$, then
$$|N(z)-\alpha|\le\frac{56}{27}|z-\alpha|^2\le\frac{14}{27}|z-\alpha|.$$
In particular the disc of radius $\frac14$ around $\alpha$ is mapped into itself, and every orbit that starts there converges to $\alpha$.

**Proof.** Writing $N(z)-\alpha=\frac{2z^3+1-3\alpha z^2}{3z^2}$ and using $\alpha^3=1$, the numerator becomes $2z^3-3\alpha z^2+\alpha^3$, which is found to be equal to $(z-\alpha)^2(2z+\alpha)$ by expanding the product. So
$$N(z)-\alpha=\frac{(z-\alpha)^2(2z+\alpha)}{3z^2}.$$
The roots have modulus 1. If $|z-\alpha|\le\frac14$, the triangle inequality gives $|z|\ge1-\frac14=\frac34$, so $|3z^2|\ge\frac{27}{16}$, and $|2z+\alpha|=|2(z-\alpha)+3\alpha|\le\frac12+3=\frac72$. Putting these together,
$$|N(z)-\alpha|\le\frac{7/2}{27/16}|z-\alpha|^2=\frac{56}{27}|z-\alpha|^2,$$
and using $|z-\alpha|\le\frac14$ again we obtain the factor $\frac{14}{27}<1$. The new point is closer to $\alpha$ than the preceding one, so it stays in the disc, and the estimate is applied again at every step: the distances decrease at least like the powers of $\frac{14}{27}$, and therefore tend to zero.

Soravi checks the estimate on a point $\frac1{10}$ away from a root: after one step the distance is at most $\frac{56}{2700}\approx0.021$, after two at most about $0.0009$. Benvenuta stresses that the calculation does not require knowing the direction of the complex error, and that the three discs are only a small part of the basins of attraction, whose boundaries have a much more intricate shape. The proof also respects the symmetries of the problem: since $\omega^3=1$ for each root $\omega$, we can check that $N(\omega z)=\omega N(z)$, and rotating an orbit by 120 degrees produces another; the three discs are rotations of one another. There remain excluded the points at which the iteration breaks off: zero, where the formula divides by zero, and the points with $2z^3+1=0$, which Newton’s step sends precisely to zero.

## What remains {#bilancio}

The three proofs show how a guarantee for an iteration is built: an inequality that reduces the distance, a set that the function maps into itself, and a quantitative consequence for the number of steps. In the first the reduction is linear and holds on the whole interval; in the second and in the third it is quadratic and holds near the root, in a set that the proof itself marks out. Soravi notes that in all three proofs convergence descends from an inequality between two distances, and that the rest of the work consists in checking that the iterates stay in the region where the inequality holds. Benvenuta confirms that it is the scheme of almost all guarantees on iterations, in the more complex methods used by the colony’s computers too.

## Check questions {#controllo}

::: esercizio A rational contraction [base]
For $g(x)=(x+4)/5$ on $[0,2]$, check that $g$ maps the interval into itself and find the contraction factor and the fixed point.
>>> soluzione
$g([0,2])=[\frac45,\frac65]$, contained in $[0,2]$; $|g(x)-g(y)|=\frac15|x-y|$, so $q=\frac15$. The fixed point solves $5x=x+4$, that is $x=1$.
:::

::: esercizio How many steps for one ten-thousandth [medio]
With the function of the preceding exercise and $x_0=0$, find the smallest $n$ with $|x_n-1|<10^{-4}$, using the exact formula for the error.
>>> soluzione
$x_n=1-5^{-n}$. Since $5^{-5}=\frac1{3125}>10^{-4}$ and $5^{-6}=\frac1{15625}<10^{-4}$, the first index is $n=6$.
:::

::: esercizio The disc after two steps [medio]
Starting from a point at distance $\frac15$ from a root of $z^3=1$, find an upper bound for the distance after two steps of Newton.
>>> soluzione
After one step: $\frac{56}{27}\cdot\frac1{25}\approx0.083$. After two: $\frac{56}{27}\cdot0.083^2\approx0.014$.
:::

::: esercizio A contraction near zero [base]
Show that $g(x)=x^2$ is a contraction on the interval $[0,\frac13]$ and find the factor and the fixed point.
>>> soluzione
$g$ maps $[0,\frac13]$ into $[0,\frac19]$, contained in the interval. Moreover $|x^2-y^2|=|x+y|\,|x-y|\le\frac23|x-y|$, so $q=\frac23$. The fixed point in the interval is 0.
:::
