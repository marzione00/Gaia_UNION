---
id: m08
titolo: The notebooks of the Excubitorium Elli
sottotitolo: Six mistakes found in the notebooks of an outpost abandoned after a lava flow; an index chosen before the tolerance, a limit declared non-existent, a forgotten chain rule, a displacement taken for a distance, two solutions lost in dividing and angles measured in degrees inside a derivative
tipo: errore
livello: base
minuti: 35
luogo: sito:abbandonato
concetti: convergence and tolerance; limit of a function; differentiation rules and chain rule; Riemann sums and integral; separable equations, existence and uniqueness; derivative as linear approximation
fonti: Matematica di base, course book, advanced topic P04 “Limiti, variazione e accumulazione”, paragraphs “Una precisione assegnata prima dell’approssimazione”, “La derivata come parte lineare della variazione”, “Il teorema fondamentale e le primitive” and “Quando l’incognita è una funzione del tempo”; the notebooks of the outpost are invented
---
## A road cut by lava {#avamposto}

The Excubitorium Elli was abandoned twenty-nine years ago. A lava flow cut the road that linked it to the colony {{colonia}}, and the tremors that accompanied the eruption cracked the foundations of the modules. The instruments have stayed in their places, buried by the dust of the flows. Venanzio Ruggerini, who worked there as a young man before moving to the mine, has recovered a box of calculation notebooks. Gilberta Mazzocchi has chosen six calculations from them, each with a mistake, and sets them to the class with the usual task: find the mistake, correct it and say which rule would have avoided it.

## First calculation: one index for all tolerances {#indice}

A gas sensor of the outpost gave readings that approached the true value like $1/n$ after $n$ samplings. The notebook states: “there is a number of samplings after which the reading is exact within any tolerance”. Ninfa Bellagamba tries to find it. For a tolerance of one hundredth 101 samplings are needed, for one thousandth 1001; whatever number $N$ is chosen, the tolerance $1/(2N)$ makes it fail. The notebook has exchanged the order of the quantifiers. The right sentence is: “for every tolerance there is a number of samplings after which the reading is within that tolerance”. The index is chosen after the tolerance.

## Second calculation: a limit declared non-existent {#limite}

In a calibration formula the ratio $(x^2-9)/(x-3)$ appeared, and the notebook notes that at $x=3$ “the limit does not exist, because we obtain 0 divided by 0”. Gilberta explains that $0/0$ signals only that direct substitution gives no information. For $x\ne3$ the ratio is $x+3$, and the limit for $x\to3$ is 6. The definition of limit excludes precisely the point $x=3$ and looks at the nearby inputs. The expression has no value at 3, and its limit exists.

## Third calculation: the forgotten chain {#catena}

To work out the rate at which a volume was changing, the notebook differentiates $(1+t^2)^5$ and writes $5(1+t^2)^4$. Ninfa finds the missing factor: the power acts on $1+t^2$, which in its turn changes with $t$, and the chain rule multiplies by the inner derivative, $2t$. The right result is $10t\,(1+t^2)^4$. A quick check with a difference quotient confirms it: at $t=1$, with $h=0.001$, the quotient is about 160, while the notebook’s formula would give 80.

## Fourth calculation: a displacement is not a distance {#distanza}

A rover of the outpost moved back and forth on a straight track with velocity $v(t)=3t^2-2$, in metres per second, and the notebook calculates the distance travelled in the first two seconds as $\int_0^2(3t^2-2)\,dt=\bigl[t^3-2t\bigr]_0^2=4$ m. Gilberta points out that the velocity is negative at the beginning: the rover goes backwards as long as $3t^2=2$, that is up to $t\approx0.816$ s, and then goes forwards. The integral of the velocity is the displacement, the difference between the final and the initial position, and it is indeed 4 m. The distance travelled requires the integral of the absolute value of the velocity: in the first stretch the rover goes back by about 1.09 m, in the second it goes forward by about 5.09 m, and the distance travelled is about 6.18 m. The rover’s odometer would have shown this second number.

## Fifth calculation: two lost solutions {#soluzioni}

The notebook studies the fraction $y$ of a gas transformed in a tank, which follows the equation $y'=y\,(1-y)$. To solve it, it divides by $y\,(1-y)$, separates the variables and finds a family of solutions that grow from 0 to 1. Then it concludes that every solution grows. Ninfa observes that the division is allowed only where $y\,(1-y)$ is different from zero, and that the constant functions $y=0$ and $y=1$ solve the equation: the derivative is zero and so is the right-hand side. They are the states in which the transformation of the gas has yet to begin or is already complete. Before dividing by an expression we have to examine the values at which it vanishes, and check whether they correspond to constant solutions.

## Sixth calculation: degrees inside a derivative {#gradi}

An inclinometer of the outpost measured the inclination $\theta(t)$ of a slope in degrees, and the notebook calculates the rate of change of the height of a point, proportional to $\sin\theta$, using $(\sin\theta)'=\cos\theta\cdot\theta'$ with $\theta'$ in degrees per hour. The result is about 57 times too large. The formula $(\sin x)'=\cos x$ holds with angles in radians, because it comes from the limit $\sin h/h\to1$, which holds only in that unit. With angles in degrees the derivative is $(\pi/180)\cos x$, and the factor $\pi/180\approx0.0175$ is precisely the inverse of about 57. Gilberta advises always converting angles to radians before differentiating.

## Where the errors come from {#origine}

Gilberta groups the mistakes. The first exchanges the order of two quantifiers, the second confuses the value at a point with the limit, the third forgets that the change passes through two transformations. The fourth confuses the signed integral with the accumulation of a quantity that is always positive. The fifth divides by an expression that may vanish. The sixth uses a formula outside the units for which it was obtained. Venanzio concludes that the outpost had good instruments, and that the mistakes were all in the passage from the measurements to the formulas.

Gilberta asks the class to draw some habits of checking from the mistakes. Ninfa proposes four of them. Before declaring that a limit does not exist, simplify the expression and try to approach the point with a few numerical values. After every differentiation check the result with a difference quotient with a small step. Before integrating a velocity look at where it changes sign, and decide whether a displacement or a distance is wanted. Before separating the variables list the constant solutions. Venanzio adds a fifth habit, learned to his cost in the mine: write the units beside every number, even inside trigonometric and exponential functions, because an angle in degrees or a time in seconds in place of minutes produces enormous errors without any signal.

## Check questions {#controllo}

::: esercizio Another limit [base]
Work out $\lim_{x\to1}\frac{x^3-1}{x-1}$.
>>> soluzione
For $x\ne1$ the ratio is $x^2+x+1$, which tends to 3.
:::

::: esercizio Displacement and distance [base]
A sledge moves with velocity $v(t)=2t-2$ for $0\le t\le3$. Work out the displacement and the distance travelled.
>>> soluzione
The displacement is $\bigl[t^2-2t\bigr]_0^3=3$. The velocity vanishes at $t=1$: in the first stretch the sledge goes back by 1, in the second it goes forward by 4. The distance is 5.
:::

::: esercizio Constant solutions [medio]
Find the constant solutions of $y'=y^2-4$ and explain why they should be looked for before separating the variables.
>>> soluzione
The constants with zero derivative satisfy $y^2-4=0$: they are $y=2$ and $y=-2$. Separating, we divide by $y^2-4$, and these two solutions would disappear from the family found.
:::

::: esercizio A numerical check [medio]
A student states that the derivative of $e^{3x}$ is $e^{3x}$. Check with a difference quotient at $x=0$ with step $0.001$ and correct.
>>> soluzione
$(e^{0.003}-1)/0.001\approx3.0045$, close to 3 and far from 1. By the chain rule the derivative is $3e^{3x}$, which at 0 is 3.
:::
