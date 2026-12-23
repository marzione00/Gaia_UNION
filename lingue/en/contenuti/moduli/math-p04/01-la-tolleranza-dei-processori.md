---
id: m01
titolo: The tolerance of the processors
sottotitolo: A basic chapter on limits and continuity, starting from the air regulation and the tanks of an adapted city; convergence with a tolerance fixed in advance, the order of the quantifiers, the limit of a function, the completeness of the real numbers, the intermediate value theorem with the bisection method and the maxima guaranteed on a closed interval
tipo: capitolo
livello: base
minuti: 50
luogo: colonia
concetti: convergence and tolerance; limit of a function; completeness of the reals; continuity and the intermediate value theorem; maxima and minima on a closed interval
fonti: Matematica di base, course book, advanced topic P04 “Limiti, variazione e accumulazione”, paragraphs “Una precisione assegnata prima dell’approssimazione” and “I reali, la continuità e i valori che vengono raggiunti”, and problems AV-P04.01 and AV-P04.03; the regulator and the tank of the colony are invented
---
## An error that has to fall {#regolatore}

The colony {{colonia}} is an adapted city. In the open the air has a pressure of {{pBar|2}} bar and a mean temperature of {{Tc|0}} degrees, and whoever leaves the blocks wears a mask. Inside, the atmospheric processors keep the air at 24 degrees. Tarcisio Pignatelli, the technician who looks after them, explains to Gilberta Mazzocchi’s class how the regulator of a newly reopened block works. At every regulation cycle the processor measures the temperature and corrects the cooling, and the deviation from the value required, in degrees, after $n$ cycles is
$$a_n=\frac{3}{2n+1}.$$
After one cycle the deviation is 1 degree, after ten cycles about 0.14, after a hundred cycles about 0.015. Ninfa Bellagamba asks what happens if we go on: does the deviation reach zero?

Gilberta answers that the deviation always stays positive and becomes smaller than any tolerance we may want to fix. The colony’s regulations ask that, within a certain number of cycles, the deviation should stay below 0.1 degrees for ever. Ninfa looks for the first cycle that will do. We need $3/(2n+1)<0.1$, that is $2n+1>30$, that is $n\ge15$: indeed $a_{15}=3/31\approx0.097$, while $a_{14}=3/29\approx0.103$. Since the sequence decreases, from $n=15$ onwards all the deviations are below the tolerance. If the regulations asked for 0.01 degrees, 150 cycles would be needed: $a_{150}=3/301\approx0.00997$.

## Any tolerance at all {#convergenza}

Gilberta writes the definition that brings these tests together. A sequence $(a_n)$ tends to the number $L$ if
$$\text{for every }\varepsilon>0\ \text{there is }N\ \text{such that, for every }n\ge N,\quad |a_n-L|<\varepsilon.$$
The tolerance $\varepsilon$ is any positive number, a tenth as well as a millionth. The index $N$ may depend on the tolerance, and once chosen it must control all the later terms. For the deviations of the regulator it is enough to choose an integer $N\ge3/(2\varepsilon)$: for $n\ge N$ we have $0<3/(2n+1)<3/(2N)\le\varepsilon$. That an integer so large always exists is the Archimedean property of the real numbers.

Ninfa proposes looking for a single $N$ that will do for all tolerances. Gilberta asks her to try: every deviation is positive, and for the deviation $a_N$ the tolerance $\varepsilon=a_N/2$ is enough to make that $N$ fail. A single index for every tolerance would exist only if the deviation became exactly zero from a certain cycle onwards. The order of the two phrases matters: “for every tolerance there is an index” says that the index adapts to the tolerance; “there is an index for every tolerance” would ask for it to be chosen first. It is the same difference as between “for every natural number there is a larger natural number”, which is true, and “there is a natural number larger than all of them”, which is false.

Tarcisio compares the regulator with that of the newer blocks, which halve the deviation at every cycle: starting from one degree, after $n$ cycles $2^{-n}$ degrees are left. For a tolerance of one hundredth 7 cycles are enough, because $2^{-7}=1/128$; for one ten-thousandth 14 are enough. With the old regulator, instead, dividing the tolerance by ten multiplies the cycles needed by ten. Both sequences tend to zero, and the definition treats them in the same way; how fast the index $N$ grows as the tolerance gets tighter is an extra piece of information, decisive for whoever has to choose the plant.

The definition also says when a sequence does not converge. The signal of a relay that alternates on and off, $(-1)^n$, is 1 infinitely many times, and yet it stays far from 1: with tolerance 1, after any index another term still appears, $-1$, at distance 2. A limit, when it exists, is unique. If there were two different limits $L$ and $M$, with the tolerance $|L-M|/3$ we would find a term closer to both than a third of their distance, and the triangle inequality would give $|L-M|<|L-M|$.

## Getting close to a point {#funzione}

For a function the role of the index is taken by the distance of the input from a point. We write $\lim_{x\to a}f(x)=L$ if for every $\varepsilon>0$ there is $\delta>0$ such that, for every $x$ of the domain with $0<|x-a|<\delta$, we have $|f(x)-L|<\varepsilon$. Excluding $x=a$ allows us to study the function near a point where it is not defined. Tarcisio brings an example from the processors’ register, where a calibration formula contains the ratio $(x^2-1)/(x-1)$, which has no value at $x=1$. For $x\ne1$ the ratio is $x+1$, and its limit for $x\to1$ is 2.

Gilberta shows how $\delta$ is chosen with $f(x)=x^2$ near 2. We have $|x^2-4|=|x-2|\,|x+2|$. Requiring first $|x-2|<1$, the input lies between 1 and 3 and $|x+2|<5$. Then $\delta=\min\{1,\varepsilon/5\}$ is enough: with $|x-2|<\delta$ we obtain $|x^2-4|<5\delta\le\varepsilon$. To have the output within one hundredth of 4, it is enough to have the input within two thousandths of 2. The tolerance on the output is translated into a tolerance on the input.

Limits respect the sum, the product and the quotient, when the limit of the denominator is different from zero. For the sum, if two errors are each less than $\varepsilon/2$, their sum is less than $\varepsilon$, and we choose the smaller of the two thresholds. Comparison holds too: a sequence squeezed between two sequences that tend to the same limit also tends to that limit.

## The real numbers are complete {#completezza}

Ninfa asks why the sequence $1$; $1.4$; $1.41$; $1.414$; … of the decimal approximations of $\sqrt2$ should have a limit. Gilberta answers with a property of the real numbers that is taken as fundamental, completeness: every non-empty set of real numbers bounded above has a real least upper bound, that is a smallest upper bound. The least upper bound may be missing from the set: for the open interval from 0 to 1 it is 1.

From completeness it follows that every increasing and bounded sequence converges. If $L$ is the least upper bound of its terms, the number $L-\varepsilon$ is not an upper bound, so some term $a_N$ exceeds it, and because of the growth all the later terms exceed it, while staying at or below $L$. The approximations of $\sqrt2$ increase and stay below 2: they have a real limit. Among the rational numbers alone that limit would be missing, because no rational number has square 2.

## The level of a spherical tank {#bisezione}

Tarcisio presents a practical problem. The colony’s water tanks are spheres, and the level sensor measures the height $h$ of the water from the bottom. For a tank with a radius of 1 m, at what height does the water fill a quarter of the volume? The volume of water up to the height $h$ is $\pi h^2(3-h)/3$, and a quarter of the volume of the sphere is $\pi/3$. So we look for $h$ with $h^2(3-h)=1$, that is a zero of
$$g(h)=h^3-3h^2+1\quad\text{between }0\text{ and }1.$$
We have $g(0)=1$ and $g(1)=-1$. Gilberta states the zero theorem: if a function continuous on a closed interval takes values of opposite sign at the end points, it vanishes at one interior point at least.

The proof is also a method of calculation, bisection. We divide the interval in half and keep the half at whose ends the function has opposite signs. Ninfa carries out the first steps: $g(0.5)=0.375$, positive, so the zero lies between 0.5 and 1; $g(0.75)\approx-0.266$, so between 0.5 and 0.75; $g(0.625)\approx0.072$, so between 0.625 and 0.75; $g(0.6875)\approx-0.093$, so between 0.625 and 0.6875. Every step halves the interval: after ten steps its width is $1/1024$ m, about a millimetre. The zero is $h\approx0.653$ m, and Tarcisio marks the quarter of the tank at 65 cm from the bottom.

The intervals obtained are nested: the left end points increase, the right ones decrease, and their distance tends to zero. By completeness they converge to the same number $c$. If the function were positive at $c$, by continuity it would also be positive near $c$, where instead there are end points at which it is negative; the same argument excludes a negative value, and $g(c)=0$ is left. Applying the theorem to $f(x)-y$ we obtain the intermediate value theorem: a function continuous on an interval takes every value between two of its values.

Ninfa notes that both hypotheses are needed. A function that is $-1$ for $x<0$ and $1$ for $x\ge0$ changes sign without vanishing, because it jumps. And the function $x^2-2$, considered only on the rational numbers between 1 and 2, changes sign without vanishing, because the point $\sqrt2$ is missing from its domain. The first obstacle is a jump in the values, the second a gap in the domain.

## A guaranteed maximum {#weierstrass}

The processor of a block consumes more energy at certain hours. Tarcisio wants to know whether the consumption, which varies continuously during a shift, really reaches a maximum value, or whether it could come close to a value without ever reaching it. Gilberta answers with Weierstrass’s theorem: a function continuous on a closed and bounded interval reaches a maximum and a minimum. All three hypotheses are at work. The function $f(x)=x$ on the open interval from 0 to 1 is continuous and bounded, and yet it misses both values 0 and 1, which it approaches as closely as we like. On the real numbers it is continuous and grows without limit. The theorem guarantees that the maximum exists; finding it requires other tools, such as the derivative. Tarcisio concludes that the peak consumption of a shift really exists, and that the power supply can be sized on that value, provided that the consumption measured is continuous and the shift has a beginning and an end.

Ninfa tries with $f(x)=x(2-x)$, the flow rate of a nozzle as a function of its opening in suitable units. On the closed interval from 0 to 2 the maximum is 1, reached at $x=1$, and the minimum is 0, reached at the end points. On the open interval the maximum stays, because $x=1$ is interior, while the minimum disappears: the function approaches 0 without reaching it.

## Check questions {#controllo}

::: esercizio Another tolerance [base]
With the deviation $a_n=3/(2n+1)$, from which cycle onwards does the deviation stay below 0.05 degrees?
>>> soluzione
We need $2n+1>60$, that is $n\ge30$: $a_{30}=3/61\approx0.049$, while $a_{29}=3/59\approx0.051$.
:::

::: esercizio A limit without a value [base]
Work out $\lim_{x\to2}\frac{x^2-4}{x-2}$ and give the value to be assigned at 2 to make the function continuous.
>>> soluzione
For $x\ne2$ the ratio is $x+2$, which tends to 4. If the value 4 is assigned at $x=2$ the function becomes continuous.
:::

::: esercizio A half-full tank [medio]
Check with the equation $h^2(3-h)=2$ that half of the spherical tank with a radius of 1 m is reached at $h=1$, and explain the result by symmetry.
>>> soluzione
$1^2\cdot(3-1)=2$. The sphere is symmetrical with respect to the equatorial plane, which lies 1 m from the bottom: below and above there is the same volume.
:::
