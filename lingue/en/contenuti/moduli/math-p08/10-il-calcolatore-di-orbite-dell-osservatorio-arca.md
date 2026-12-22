---
id: m10
titolo: The orbit computer of the Arca observatory
sottotitolo: The instrument with which the first expedition predicted the position of bodies in orbit, read as an iteration; Kepler’s equation, the fixed-point iteration that is a contraction with factor equal to the eccentricity, Newton’s method, the initial value and the stopping criterion
tipo: strumento
livello: applica
minuti: 40
luogo: sito:osservatorio
concetti: contractions and error estimates; orbits and fixed points; Newton's method and quadratic convergence; stability and derivative at the fixed point
fonti: Matematica di base, course book, advanced topic P08 “Iterazioni, stabilità e precisione numerica”, paragraphs “Un intero intervallo che si contrae” and “La tangente come algoritmo e le sue ipotesi”; J. Kepler, “Astronomia nova” (1609), for the equation that bears his name; the computer and the comet are invented
---
## A collapsed dome and a computer {#osservatorio}

The Arca observatory was built by the first expedition and left when the colony {{colonia}} had an observatory of its own. From here the planet’s year, 258 Earth days, and its distance from the star, 0.74 astronomical units, were measured; Soravi, a student who comes from the {{villaggio}}, checks with Kepler’s third law that the two measurements indicate a star of about eight tenths of the mass of the Sun, as is to be expected of an orange dwarf. The dome has collapsed and the telescope has been taken to the colony, but in a metal cupboard there is still the small computer that the expedition used to predict the positions of bodies in orbit. Desiderio Sbarbaro, the colony’s astronomer, has put it back into operation and shows Benvenuta Lazzarotto’s class how it works.

## Kepler’s equation {#keplero}

A body on an elliptical orbit travels along different arcs in equal times: it runs faster near the star and slows down far away, because the segment that joins it to the star sweeps out equal areas in equal times. To know where it is after a certain time, Kepler introduced in 1609, in the “Astronomia nova”, two angles. The mean anomaly $M=2\pi t/T$ grows uniformly with the time $t$ that has passed since the closest approach to the star, where $T$ is the period. The eccentric anomaly $E$ fixes the true position: the distance from the star is $a(1-e\cos E)$, where $a$ is the semi-major axis and $e$ the eccentricity. The two angles are linked by Kepler’s equation
$$E-e\sin E=M.$$
Given $E$, $M$ is calculated with a single operation; given $M$, which is what is known, the equation has to be solved for $E$, and no finite formula with elementary functions allows it. The observatory’s computer solves it by iteration.

## The first procedure: a fixed point {#puntofisso}

The oldest program of the computer rewrites the equation as $E=M+e\sin E$ and iterates
$$E_{k+1}=g(E_k)=M+e\sin E_k,$$
starting from $E_0=M$. Benvenuta shows that it is a contraction: the derivative of $g$ is $e\cos E$, so $|g'|\le e$, and by the mean value theorem $|g(x)-g(y)|\le e\,|x-y|$. For every elliptical orbit the eccentricity is less than 1, the equation has a single solution, and the iteration converges from every initial value. The contraction factor is the eccentricity itself.

For the planet’s orbit, which is almost circular, Desiderio uses an eccentricity of 0.03. With $M=1$ radian the iterates are about 1.025244, then 1.025645, then 1.025651: every step gains about one and a half digits, because the error is multiplied each time by a factor of no more than 0.03. After four steps the solution, about 1.0256516, is known to eight digits. Desiderio obtains from it the distance of the planet from the star at that moment, $0.742\,(1-0.03\cos1.0257)\approx0.730$ astronomical units, a little less than the mean distance, and Soravi observes that for an almost circular orbit an error in the third digit of $E$ would change the distance only at the fifth digit.

## An elongated comet {#cometa}

Desiderio proposes a more difficult case: a comet discovered by the colony’s observatory, on a very elongated orbit with eccentricity 0.9, observed shortly after its passage near the star, when $M=0.05$ radians. The fixed-point procedure starts from 0.05 and proceeds slowly: 0.095, 0.135, 0.171, 0.204, 0.232. It takes 95 steps to come within one hundred-millionth of the solution, about 0.4027779. Soravi notes that the convergence is guaranteed but slow, and Benvenuta explains why: near the solution the slope of $g$ is $0.9\cos E\approx0.83$, and every step reduces the error by only about 17 per cent.

The a priori estimate, with $q=0.9$, actually predicts more than 150 steps; the a posteriori estimate, $|E_k-E^*|\le\frac q{1-q}|E_k-E_{k-1}|$, multiplies by 9 the difference between two iterates. The expedition’s computer used precisely this criterion for stopping: two iterates that differ by one billionth guarantee an error of less than nine billionths.

## The second procedure: Newton {#newton}

A more recent program, added by Romualdo Pezzimenti, applies Newton’s method to the function $f(E)=E-e\sin E-M$, whose derivative is $1-e\cos E$:
$$E_{k+1}=E_k-\frac{E_k-e\sin E_k-M}{1-e\cos E_k}.$$
For the comet, starting from $E_0=M=0.05$, the iterates are about 0.4948, 0.4110, 0.40285, 0.402778: in four steps we arrive at the precision that the fixed point reaches in ninety-five. The derivative $1-e\cos E$ is always at least $1-e=0.1$, so the division is always allowed, but for eccentricities close to 1 and small anomalies it may become small and produce a very long first step.

Desiderio says that for the most elongated comets the program starts from $E_0=\pi$, a cautious initial value: for the comet of the example seven steps are needed instead of four, but the path of the iterates, 1.51, 0.92, 0.58, 0.43, 0.404, 0.40278, descends regularly towards the solution. Benvenuta observes that the choice of the initial value is part of the algorithm, because the guarantee of quadratic convergence is local. Desiderio adds that to predict the path of the comet in the sky the computer has to solve the equation thousands of times, once for every instant in the table of positions. With the fixed point hundreds of thousands of steps would be needed, with Newton a few tens of thousands: on the expedition’s old computer the difference separated a calculation of one night from a calculation of a few minutes.

## The stopping criterion {#arresto}

Soravi asks how the program decides to stop. Desiderio shows two criteria. The first compares the residual $|E_k-e\sin E_k-M|$ with a threshold: since the derivative of the function is between $1-e$ and $1+e$, the mean value theorem guarantees that the error is at most the residual divided by $1-e$. For the comet the factor is 10, and a residual of one billionth guarantees an error of less than ten billionths. The second criterion compares two successive iterates of Newton: near the solution, with quadratic convergence, the difference between two iterates is almost equal to the error of the last but one, and the last is much more precise.

Benvenuta sums up the lesson of the instrument. The same problem admits two procedures: one slow, with a simple global guarantee, and one fast, with a local guarantee and the need for a good starting point. The expedition’s computer used them together: a few fixed-point steps to come close, then Newton for the last digits.

## What remains {#bilancio}

Kepler’s equation shows in a real problem all the ideas of iterations. Rewritten as a fixed point it is a contraction with factor equal to the eccentricity, and the actual speed depends on the slope near the solution; Newton converges in a few steps if it starts close enough; the residual, divided by a lower limit for the slope, certifies the error.

## Check questions {#controllo}

::: esercizio The mass of the star [base]
With a year of 258 days, that is about 0.706 Earth years, and a distance of 0.742 astronomical units, Kepler’s third law gives the mass of the star in solar masses as $a^3/T^2$. How much is it?
>>> soluzione
$0.742^3/0.706^2\approx0.4085/0.499\approx0.82$ solar masses.
:::

::: esercizio A fixed-point step [base]
With $e=0.5$ and $M=1$, carry out two steps of the iteration $E_{k+1}=M+e\sin E_k$ starting from $E_0=1$.
>>> soluzione
$E_1=1+0.5\sin1\approx1.4207$, $E_2=1+0.5\sin1.4207\approx1.4943$.
:::

::: esercizio The guarantee of the residual [medio]
For an orbit with eccentricity 0.6, a value $E_k$ has residual $|E_k-e\sin E_k-M|=2\cdot10^{-7}$. What maximum error does the mean value theorem guarantee?
>>> soluzione
The derivative is at least $1-e=0.4$, so the error is at most $2\cdot10^{-7}/0.4=5\cdot10^{-7}$.
:::

::: esercizio How many steps for the planet [medio]
For the planet’s orbit, with $e=0.03$ and $M=1$, the first fixed-point step moves the anomaly by about $0.0252$. How many steps does the a priori estimate guarantee for an error of less than $10^{-8}$?
>>> soluzione
We need $0.03^n\cdot0.0252/0.97<10^{-8}$. With $n=4$ the left-hand side is about $2.1\cdot10^{-8}$, with $n=5$ about $6.3\cdot10^{-10}$: 5 steps are enough.
:::
