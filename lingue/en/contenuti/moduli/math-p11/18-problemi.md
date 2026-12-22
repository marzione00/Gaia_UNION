---
id: m18
titolo: Problems
sottotitolo: Fifteen problems on three levels, from the dimensions of a pendulum to the orbit obtained from the extreme distances, by way of half-lives, absorbances, a calibration, two energy levels, a weak acid, a buffer, the Nernst equation and the escape velocity
tipo: problemi
livello: applica
minuti: 90
luogo: base
concetti: dimensions and homogeneity of laws; dimensionless groups and Buckingham's theorem; similarity and Reynolds number; first-order kinetics and half-life; reaction orders and reversible reactions; Beer–Lambert law and absorbance; calibration line and uncertainty; canonical distribution and partition function; free energy and the minimum principle; equilibrium constant and composition; pH and equilibrium of a weak acid; buffer solutions and Henderson-Hasselbalch relation; Nernst equation; conic orbits and eccentricity; orbital energy, vis-viva and the law of periods
fonti: Matematica di base, course book, advanced topic P11 “Scala, energia, equilibrio e trasformazioni”, problems from AV-P11.01 to AV-P11.13, taken up again with new data; original problems written for this planet
---
## The data {#dati}

Some problems take up situations of the colony {{colonia}} and of the nearby sites: the pendulum of the command node, the dye of the greenhouses, the glass electrode, the moons and comets of the observatory. The others are abstract. The temperatures, when they are not given, are 25 degrees, and at that temperature the Nernst coefficient for one mole of electrons is about 0.05916 V per unit of decimal logarithm. In the problems on orbits units in which $\gamma=1$ are used, unless otherwise stated.

## How to check a result {#verifica}

A result with units of measurement is checked first of all with dimensions: a half-life must be a time, the argument of a logarithm a pure number. An absorbance is checked by calculating the transmittance again, a concentration obtained from a calibration by putting it back into the line. A pH is checked with the order of magnitude of the concentration of the hydrogen ions, and the root of a quadratic equation must lie in the physical interval. For orbits, the product of the distance and the speed at the extreme points must be the same, and the period must depend only on the semi-major axis.

The first level asks for a single step, often a formula to be applied with attention to the units. The second combines two ideas, for example a rate law and an equilibrium. The third asks you to compare situations or to justify the choice of a model. Tecla Pedrazzini suggests always writing, before the calculation, which hypotheses are being used.

## Basic level {#base}

::: esercizio Two pendulums [base]
Suppose $T_p=C\ell^ag^b$ with $C$ dimensionless. Find $a$ and $b$ and the ratio between the periods of two pendulums with lengths in the ratio 25 to 16.
>>> soluzione
From $L^{a+b}T^{-2b}=T$ there follow $b=-1/2$, $a=1/2$. The ratio is $\sqrt{25/16}=5/4$, without any need to know $C$.
:::

::: esercizio A half-life of fifteen minutes [base]
A first-order substance is halved in 15 minutes. Find $k$ and the fraction left after 40 minutes.
>>> soluzione
$k=\ln2/15\approx0.0462$ per minute; after 40 minutes there remains $2^{-40/15}\approx0.157$.
:::

::: esercizio Two layers [base]
Two layers of the same solution have absorbances 0.25 and 0.35. Find the overall transmittance and, if the first is 1 cm thick with $\varepsilon=200$ litres per mole and per centimetre, the concentration.
>>> soluzione
The total absorbance is 0.60 and the transmittance $10^{-0.60}\approx0.25$. The concentration is $0.25/200=1.25\cdot10^{-3}$ moles per litre.
:::

::: esercizio A ratio of acidity [base]
A solution has a concentration of hydrogen ions of $3.2\cdot10^{-4}$ moles per litre. Find the pH and the ratio to the activity of a solution at pH 5.0.
>>> soluzione
$\mathrm{pH}\approx3.49$. The ratio of the activities is $10^{5.0-3.49}\approx32$.
:::

::: esercizio An orbit from two distances [base]
An elliptical orbit has extreme distances 1 and 4. Find the semi-major axis, the eccentricity and the period.
>>> soluzione
$a=2.5$, $e=3/5=0.6$, $T_p=2\pi\sqrt{2.5^3}\approx24.8$.
:::

## Intermediate level {#medio}

::: esercizio A one-to-eight scale model [medio]
A one-to-eight scale model of an aerial is tested in the same gas. Find the ratio between the speeds that keeps the Reynolds number and the ratio predicted between the forces, stating the hypotheses.
>>> soluzione
The speed of the model must be eight times as large; the ratio between the forces is $8^2(1/8)^2=1$. It is assumed that no other group, like the ratio to the speed of sound, becomes important.
:::

::: esercizio A fast reversible reaction [medio]
For $A\rightleftharpoons B$ with $k_f=4$ and $k_b=1$ per second and $[B](0)=0$, find the equilibrium fraction of $B$ and the time needed to reach 90 per cent of it. What changes when both constants are doubled?
>>> soluzione
$b^*=4C/5$ and $b(t)=b^*(1-e^{-5t})$; 90 per cent is reached for $t=\ln10/5\approx0.46$ seconds. When the constants are doubled the equilibrium stays $4/5$ and the time is halved.
:::

::: esercizio A calibration to be inverted [medio]
A calibration gives $A=0.020+0.050x$, with $x=c/u$. A sample has $A=0.270$ with an absolute error of 0.003. Assuming the coefficients exact, find the interval for $c$.
>>> soluzione
The central value is $x=5.00$, and the error is $0.003/0.050=0.06$: $c$ is between $4.94\,u$ and $5.06\,u$. The uncertainties of the coefficients and of the standards remain excluded.
:::

::: esercizio Two energy levels [medio]
Two states have energies 0 and $\Delta$, with $\Delta/(k_BT)=\ln4$. Find the canonical probabilities and compare the canonical free energy with that of the uniform distribution.
>>> soluzione
$q_0=4/5$, $q_1=1/5$, $F=-k_BT\ln\frac54\approx-0.223\,k_BT$. For the uniform distribution $U=\Delta/2\approx0.693\,k_BT$ and $TS=k_BT\ln2\approx0.693\,k_BT$, so $F=0$, greater than the canonical minimum.
:::

::: esercizio A weak acid [medio]
With $C=2\cdot10^{-3}$ and $K_a=2\cdot10^{-5}$, find the physical root of $x^2+K_ax-K_aC=0$, the pH and the error of the approximation $x\approx\sqrt{K_aC}$.
>>> soluzione
$x=(-K_a+\sqrt{K_a^2+4K_aC})/2\approx1.90\cdot10^{-4}$, $\mathrm{pH}\approx3.72$; the dissociated fraction is about 9.5 per cent. The approximation gives $2.00\cdot10^{-4}$, 5 per cent too much.
:::

## Advanced level {#avanzato}

::: esercizio A perturbed buffer [avanzato]
A buffer contains 0.15 mol of conjugate base and 0.10 mol of acid, with $pK_a=4.2$, in a fixed volume. 0.03 mol of strong acid are added. Estimate the pH before and after, with the hypotheses.
>>> soluzione
Before, $4.2+\log_{10}1.5\approx4.38$; after the neutralisation the quantities are 0.12 and 0.13 mol, and the pH is $4.2+\log_{10}(0.12/0.13)\approx4.17$. Ideality, complete neutralisation and a small correction due to the equilibrium are assumed.
:::

::: esercizio A cell with one electron [avanzato]
A cell with $n=1$ and $E^\circ=0.300$ V has $Q=10^3$. Find $E$ and the ratio between two values of $Q$ that lower the potential by 0.05916 V. What happens to the voltage if the cell supplies current?
>>> soluzione
$E=0.300-0.05916\cdot3\approx0.123$ V. A lowering of 0.05916 V corresponds to an increase of one in $\log_{10}Q$, that is to a ratio of 10. When it supplies current the voltage falls below the Nernst value, because of the internal resistance and the slowness of the electrodes.
:::

::: esercizio The direction of a mixture [avanzato]
In the ideal model $A\rightleftharpoons B$ with $\Delta_rG^\circ/(RT)=-\ln4$, find $K$ and $x^*$. In which direction does a mixture with $x=0.9$ proceed? Check with the sign of $g'(x)$.
>>> soluzione
$K=4$ and $x^*=0.8$. With $x=0.9$ we have $Q=9>K$: the transformation of $B$ into $A$ is favoured. In fact $g'(0.9)=RT\ln(9/4)>0$, and decreasing $x$ makes $g$ decrease.
:::

::: esercizio The escape threshold from the low orbit [avanzato]
Show that a body at a distance $r_0$ from the centre has non-negative specific energy if and only if $v\ge\sqrt{2\gamma/r_0}$. With $\gamma=2.337\cdot10^{14}$ cubic metres per second squared, work out the threshold at an altitude of 500 km on the planet, whose radius is 5333 km. Is the condition enough to say whether the body will move away?
>>> soluzione
$E=v^2/2-\gamma/r_0\ge0$ is equivalent to $v^2\ge2\gamma/r_0$. With $r_0=5.833\cdot10^6$ metres the threshold is about 8.95 kilometres per second. The condition is one of energy: a body launched towards the centre, with zero angular momentum, may strike the planet even though it has positive energy.
:::

::: esercizio A complete orbit [avanzato]
An orbit has extreme distances 3 and 9. Find $a$, $e$, $p$, $h$, $E$, the period and the ratio between the extreme speeds.
>>> soluzione
$a=6$, $e=1/2$, $p=a(1-e^2)=4.5$, $h=\sqrt{4.5}\approx2.12$, $E=-1/(2a)=-1/12$, $T_p=2\pi\sqrt{216}\approx92.3$. The ratio between the speed at the nearest point and that at the furthest is $9/3=3$.
:::
