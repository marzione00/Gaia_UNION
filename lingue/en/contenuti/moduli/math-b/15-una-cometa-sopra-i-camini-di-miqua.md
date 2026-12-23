---
id: m15
titolo: A comet above the Miqua chimneys
sottotitolo: To predict where a comet on a very elongated orbit will be we need the equation that Kepler wrote in 1609 and declared impossible to solve with an exact procedure; a starting interval obtained from the form of the equation, uniqueness obtained by comparing a chord with its arc, bisection and the iterative method of Kepler himself
tipo: ponte
livello: applica
minuti: 35
luogo: raro:camini
concetti: existence of a root; uniqueness and strict monotonicity; monotonicity proved without derivatives; bisection method; number of steps needed; comparison between methods
fonti: Matematica di base, course book, in-depth section “Existence, uniqueness and approximation”, paragraphs “Existence and uniqueness are distinct results” and “Bisection: an interval that certifies the answer”; Johannes Kepler, Astronomia nova (1609), chapter 60, and Epitome astronomiae Copernicanae (1621), book V; the comet and its orbit are invented
---
## A comet above the chimneys {#cometa}

At the Obelisci Miqua rise ten columns of crumbly rock, the highest of 19 m, each sheltered by a harder layer. Far from the lights of the colony {{colonia}}, the place is dark, and Quirino Lazzarini has installed there a small camera for the night sky. For some weeks the camera has been following a comet discovered by the colony, which has passed perihelion, the point closest to the star, at 0.6 astronomical units, that is, closer than the planet’s own orbit. The observations give an elliptical orbit with semi-major axis $a=3$ AU and eccentricity $e=0.8$.

Quirino has to prepare the coordinates for the observations of the next months, and the first question is where the comet will be half an Earth year after perihelion. To answer we need the period of the orbit. From the Observatorium Tois the first expedition measured the year of the planet, {{year|0}} days, and its distance from the star, {{a|2}} AU; Kepler’s third law, written in years, astronomical units and solar masses, is $T^2=a^3/M$, and with those two numbers gives for the star a mass of about 0.88 solar masses. For the comet it follows that $T=\sqrt{27/0.88}\approx5.54$ years.

## Kepler’s equation {#keplero}

A comet on an elongated orbit moves fast near the star and slowly far away, and its position at a given instant is obtained in two stages. First we calculate the mean anomaly $M=2\pi\,t/T$, an angle that would grow uniformly if the orbit were circular: with $t=0.5$ years, $M\approx0.5672$ radians. Then we solve for the angle $E$, called the eccentric anomaly, the equation
$$E-e\,\sin E=M.$$
From $E$ the distance from the star is obtained at once: $r=a\,(1-e\cos E)$.

Johannes Kepler obtained this equation in chapter 60 of the Astronomia nova, published in 1609, studying the orbit of Mars. He declared himself convinced that it could not be solved with an exact procedure, because the arc and the sine are magnitudes of a different nature, and added that whoever showed him the way would be in his eyes the great Apollonius. In the fifth book of the Epitome astronomiae Copernicanae, of 1621, he proposed an iterative procedure. The equation is still solved in approximate form, every time that a program calculates the position of a planet or of a satellite.

## A starting interval {#intervallo}

Iacopo Testoni looks at the form of the equation. Since the sine lies between $-1$ and $1$, the term $e\sin E$ lies between $-e$ and $e$, and the solution, if it exists, is at most $e$ away from $M$. He sets $f(E)=E-e\sin E-M$ and tries the ends of $[M-e;M+e]$:
$$f(M-e)=-e\,(1+\sin(M-e))\le0,\qquad f(M+e)=e\,(1-\sin(M+e))\ge0.$$
The signs are the right ones for any $M$ and any $e$. With the numbers of the comet the interval is $[-0.2328;1.3672]$, and the values at the ends are about $-0.615$ and $0.0165$. The function $f$ is continuous, and the intermediate zero theorem guarantees a root.

## Uniqueness from a chord and an arc {#unicita}

For uniqueness Iacopo wants to prove that $f$ is strictly increasing, without derivatives. For $E_1<E_2$,
$$f(E_2)-f(E_1)=(E_2-E_1)-e\,(\sin E_2-\sin E_1).$$
On the circle of radius 1, the points of angle $E_1$ and $E_2$ are joined by an arc of length $E_2-E_1$ and by a chord shorter than the arc. The difference of the sines is the difference of the heights of the two points, that is, the vertical projection of the chord, which does not exceed the chord. So $|\sin E_2-\sin E_1|\le E_2-E_1$, and
$$f(E_2)-f(E_1)\ge(1-e)\,(E_2-E_1)>0,$$
because $e<1$ for every ellipse. The root is unique.

## Bisection {#bisezione}

Quirino wants $E$ with an error of a millionth of a radian. From an interval $2e=1.6$ long we need $1.6/2^{n+1}\le10^{-6}$, that is, $2^{n+1}\ge1.6\cdot10^6$; since $2^{21}\approx2.1\cdot10^6$, twenty steps are enough. The first five midpoints, 0.5672, 0.9672, 1.1672, 1.2672 and 1.3172, all give negative values of $f$, and the interval closes in towards the right end: the root is close to $M+e$. After twenty steps $E\approx1.347261$.

The distance from the star is $r=3\,(1-0.8\cos1.347261)\approx2.47$ AU. In half a year the comet has moved almost two astronomical units away. Another formula gives the angle travelled starting from perihelion, about 135°: in six months the comet has covered more than a third of the way round, while it needs more than five years to complete it.

## Where it will be in a year {#anno}

Quirino repeats the calculation for one Earth year after perihelion. The mean anomaly is $M=2\pi/5.54\approx1.134$ radians, the starting interval is $[0.334;1.934]$, and twenty steps give $E\approx1.8931$. The distance is $r=3\,(1-0.8\cos1.8931)\approx3.76$ AU, and the angle from perihelion about 153°. In the second half-year the comet has travelled only 18°, against the 135° of the first, and has moved away by less than 1.3 AU.

Iacopo recognises Kepler’s second law: near the star the comet runs, far away it slows down. Halfway through the period, after 2.77 years, the mean anomaly is $\pi$, the equation gives $E=\pi$ and the comet is at aphelion, at $3\,(1+0.8)=5.4$ AU. Quirino thus prepares a table of positions for the next months, each with its guaranteed error.

## Kepler’s method {#iterazione}

Kepler proposed rewriting the equation as $E=M+e\sin E$ and repeating the calculation: we start from $E_0=M$, calculate $E_1=M+e\sin E_0$, then $E_2=M+e\sin E_1$, and so on. Iacopo tries it: 0.9970, 1.2390, 1.3235, 1.3428, 1.3465, 1.3471, 1.34724. After ten iterations the value coincides with that of bisection up to the sixth decimal digit.

Iacopo tries an unfavourable case: $e=0.99$ and $M=0.01$, a body that has just passed perihelion on a very elongated orbit. Kepler’s iteration, starting from $E_0=M$, requires about two hundred iterations to get to an error of a millionth. Bisection, from an interval $2e=1.98$ long, requires twenty.

The comparison is instructive. Here Kepler’s method converges quickly, because near the root every new iteration reduces the error to about a fifth of the previous one. For eccentricities close to 1, and for small values of $M$, the reduction is much slower, and without a separate argument there is no guarantee that the procedure converges. Bisection is slower in this favourable case and equally safe in all of them. Quirino uses both: the iteration for a quick value, then two values of $f$ around the result, one negative and one positive, to certify it.

## Check questions {#controllo}

::: esercizio The orbit of Mars [medio]
For Mars $e\approx0.0934$. Write the starting interval for $M=1$ and check that the solution is about 1.0825, calculating $f(1.082)$ and $f(1.083)$.
>>> soluzione
The interval is $[0.9066;1.0934]$. $f(1.082)=1.082-0.0934\sin1.082-1\approx-0.0005$ and $f(1.083)\approx+0.0005$: the root lies between 1.082 and 1.083.
:::

::: esercizio An almost circular orbit [medio]
If $e=0.01$, how many bisection steps are needed for an error of $10^{-6}$ starting from $[M-e;M+e]$?
>>> soluzione
$0.02/2^{n+1}\le10^{-6}$ requires $2^{n+1}\ge20{,}000$; $2^{15}=32{,}768$, so $n=14$. An almost circular orbit gives a shorter initial interval.
:::

::: esercizio The period of the comet [medio]
Check the mass of the star with Kepler’s third law, using a year of the planet of 294 days and a distance of 0.83 AU, and recalculate the period of the comet.
>>> soluzione
$T=294/365.25\approx0.805$ years, $M=a^3/T^2=0.5718/0.648\approx0.88$ solar masses. For the comet $T=\sqrt{27/0.88}\approx5.54$ years.
:::
