---
id: m07
titolo: Three proofs in front of the Monolithus Quada
sottotitolo: Three complete proofs; the zero theorem obtained with bisection and the completeness of the real numbers, the mean value theorem drawn from Rolle’s with the consequence that a zero derivative gives a constant function, and the fundamental theorem of calculus in its two parts
tipo: dimostrazione
livello: approfondisci
minuti: 45
luogo: raro:inselberg
concetti: continuity and the intermediate value theorem; completeness of the reals; maxima and minima on a closed interval; mean value theorem and estimates; fundamental theorem of calculus
fonti: Matematica di base, course book, advanced topic P04 “Limiti, variazione e accumulazione”, paragraphs “I reali, la continuità e i valori che vengono raggiunti”, “Dalla pendenza locale a un controllo su un intervallo” and “Il teorema fondamentale e le primitive”
---
## A wall to be read {#monolite}

The Monolithus Quada is a block of granite about fifty metres high and more than a hundred and thirty long, left standing while erosion carried away the more fractured rocks around it. At the base the rock bears the weight of the whole column above, with a pressure of little more than a million pascals. Relieved of the load of the vanished rocks, the granite expanded very slightly, and curved slabs come away from its surface, like the layers of an onion. Gilberta Mazzocchi takes the class of the colony {{colonia}} to the foot of the monolith and proposes three proofs. Ninfa Bellagamba asks why they are necessary, seeing that the theorems look evident from a graph. Gilberta answers that a graph shows a finite number of points drawn with a certain precision, while the theorems speak of all the points of an interval: precisely the functions that the drawing does not distinguish are those for which the theorem may fail.

## First proof: the zero theorem {#zeri}

**Statement.** Let $f$ be continuous on the closed interval $[a,b]$, with $f(a)<0<f(b)$. Then there is $c$ in $[a,b]$ with $f(c)=0$.

**Proof.** We set $a_0=a$ and $b_0=b$. Given the interval $[a_n,b_n]$ with $f(a_n)<0<f(b_n)$, we consider the midpoint $m$. If $f(m)=0$ the proof is finished; if $f(m)<0$ we set $a_{n+1}=m$ and $b_{n+1}=b_n$; if $f(m)>0$ we set $a_{n+1}=a_n$ and $b_{n+1}=m$. In every case the new interval keeps the property $f(a_{n+1})<0<f(b_{n+1})$ and has length $(b-a)/2^{n+1}$. The sequence of the left end points increases and is bounded by $b$; by the completeness of the real numbers it converges to a number $c$. The right end points converge too, and to the same $c$, because their distance from the left end points tends to zero. By continuity, $f(a_n)\to f(c)$ and $f(b_n)\to f(c)$. Since $f(a_n)<0$ for every $n$, the limit satisfies $f(c)\le0$; since $f(b_n)>0$, it satisfies $f(c)\ge0$. So $f(c)=0$.

Ninfa notes that the proof uses two ingredients, and that each is indispensable. Completeness supplies the point $c$: among the rational numbers alone, the function $x^2-2$ on $[1,2]$ produces nested intervals that close in on a missing point. Continuity transfers the sign of the values at the end points to the value at the limit point: a function with a jump can change sign without vanishing. Gilberta adds that the proof is also an algorithm, with a guarantee: after $n$ steps the zero is known to within $(b-a)/2^n$.

## Second proof: the mean value {#valormedio}

**Statement.** Let $f$ be continuous on $[a,b]$ and differentiable at every interior point. Then there is $c$ between $a$ and $b$ with $f'(c)=\dfrac{f(b)-f(a)}{b-a}$.

**Proof.** We begin with the case $f(a)=f(b)$, Rolle’s theorem. If $f$ is constant every interior point will do. Otherwise, by Weierstrass’s theorem $f$ reaches a maximum and a minimum on $[a,b]$, and at least one of the two is different from the common value at the end points, so it is reached at an interior point $c$. Suppose that it is a maximum. For small $h>0$ the ratio $\bigl(f(c+h)-f(c)\bigr)/h$ is less than or equal to zero, for $h<0$ it is greater than or equal to zero; the limit, which exists because $f$ is differentiable at $c$, must therefore be equal to zero. The case of the minimum is analogous. For the general case we apply Rolle to the function
$$g(x)=f(x)-f(a)-\frac{f(b)-f(a)}{b-a}\,(x-a),$$
the difference between $f$ and the secant line. We have $g(a)=g(b)=0$, and so there is $c$ with $g'(c)=0$, that is $f'(c)=\bigl(f(b)-f(a)\bigr)/(b-a)$.

**Consequence.** If $f'(x)=0$ at every point of an interval, $f$ is constant on that interval. Indeed, for any two points $x<y$, the theorem applied to $[x,y]$ gives $f(y)-f(x)=f'(c)\,(y-x)=0$.

Gilberta stresses that the consequence, which seems obvious, bears a good part of calculus: it says that two primitives of the same function differ by a constant, and it makes it possible to prove the uniqueness of the solutions of many differential equations. Ninfa asks whether it also holds on a domain made of two pieces. Gilberta says no, with an example: the function that is 0 for $x<0$ and 1 for $x>0$ has zero derivative wherever it is defined, and yet it takes two different values. The hypothesis of the interval, a single piece without breaks, is essential.

## Third proof: the fundamental theorem {#fondamentale}

**Statement.** Let $f$ be continuous on $[a,b]$ and let $A(x)=\int_a^x f(t)\,dt$. Then $A$ is differentiable and $A'(x)=f(x)$ at every interior point. Moreover, if $F$ is any primitive of $f$, $\int_a^b f(x)\,dx=F(b)-F(a)$.

**Proof.** Let $x$ be interior and $h\ne0$ small. By the additivity of the integral,
$$\frac{A(x+h)-A(x)}{h}-f(x)=\frac1h\int_x^{x+h}\bigl(f(t)-f(x)\bigr)\,dt,$$
with the convention on orientation when $h<0$. Given a tolerance $\varepsilon>0$, the continuity of $f$ at $x$ supplies $\delta>0$ such that $|f(t)-f(x)|<\varepsilon$ for $|t-x|<\delta$. For $0<|h|<\delta$, the integrand is less than $\varepsilon$ in absolute value over the whole interval between $x$ and $x+h$, and the integral is at most $\varepsilon\,|h|$; divided by $|h|$, at most $\varepsilon$ is left. The difference quotient of $A$ therefore tends to $f(x)$. For the second part, $A$ and $F$ are two primitives of $f$, and by the consequence of the mean value theorem they differ by a constant: $A(x)=F(x)-F(a)$, because $A(a)=0$. With $x=b$ we obtain the formula.

Ninfa observes that the three proofs lean on one another like the slabs of the monolith: completeness gives the zero theorem and Weierstrass’s theorem, the latter gives Rolle and the mean value, the mean value gives the uniqueness of primitives, and uniqueness closes the fundamental theorem. Gilberta adds that Weierstrass’s theorem has been assumed here, and that its proof uses completeness again, through convergent subsequences.

Ninfa asks to see at least the idea of the proof of Weierstrass’s theorem. Gilberta tells it aloud. If a function continuous on $[a,b]$ were unbounded, we could choose for every $n$ a point $x_n$ at which its value exceeds $n$. The points all lie in the closed interval, and another consequence of completeness guarantees that from them a subsequence can be extracted that converges to a point $c$ of the interval. By continuity the values along that subsequence would have to tend to $f(c)$, a number, while they grow without limit: a contradiction. The function is therefore bounded, and a similar argument shows that the least upper bound of its values is reached. Ninfa observes that the interval must be closed for the limit point $c$ to belong to it: on an open interval the subsequence could converge to an excluded end point.

## What remains {#bilancio}

The zero theorem requires the completeness of the real numbers and continuity, and its proof by bisection is also a method of calculation with a guaranteed error. The mean value theorem descends from Rolle’s, which in its turn uses the maxima guaranteed by Weierstrass, and it implies that a function with zero derivative on an interval is constant. The fundamental theorem links the derivative of the accumulation function to the function integrated, and the uniqueness of primitives apart from a constant turns every definite integral into a difference of values.

## Check questions {#controllo}

::: esercizio Guaranteed bisection [base]
How many steps of bisection are needed to know a zero of a function continuous on $[0,1]$ with an error of less than one thousandth?
>>> soluzione
After $n$ steps the interval has length $2^{-n}$. We need $2^{-n}<0.001$, that is $n\ge10$, because $2^{10}=1024$.
:::

::: esercizio The mean value point [base]
For $f(x)=x^3$ on $[0,2]$, find the point $c$ of the mean value theorem.
>>> soluzione
The secant has slope $(8-0)/2=4$. We need $3c^2=4$, that is $c=2/\sqrt3\approx1.155$, inside the interval and different from the midpoint.
:::

::: esercizio Where the hypothesis falls [medio]
Explain why $f(x)=|x|$ on $[-1,1]$ does not contradict Rolle’s theorem, although $f(-1)=f(1)$ and there is no point with zero derivative.
>>> soluzione
The function has no derivative at 0, and so one hypothesis of the theorem is missing. The maximum and the minimum exist, and the minimum falls precisely at 0, where the derivative does not exist.
:::
