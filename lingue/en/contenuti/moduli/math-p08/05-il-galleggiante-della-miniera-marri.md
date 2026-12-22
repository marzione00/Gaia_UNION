---
id: m05
titolo: The float of the Marri mine
sottotitolo: A laboratory on the cube root that fixes the radius of a spherical float, calculated with three procedures; bisection, which gains one bit at every step, a fixed-point iteration that converges linearly and Newton’s method, which converges quadratically, with the measurement of the order of convergence from the tables of the errors and the limit imposed by the digits of the computer
tipo: laboratorio
livello: applica
minuti: 45
luogo: sito:miniera
concetti: Newton's method and quadratic convergence; contractions and error estimates; rounding and finite precision; residual and forward error; certified intervals
fonti: Matematica di base, course book, advanced topic P08 “Iterazioni, stabilità e precisione numerica”, paragraphs “Un intero intervallo che si contrae”, “La tangente come algoritmo e le sue ipotesi” and “Newton per la radice quadrata: una prova completa”, and worked exercise B.07; the float and the measurements are invented
---
## A float for the dredger {#galleggiante}

In the Marri mine five people extract ore from the coastal sea bed, less than a kilometre from the colony {{colonia}}. The ore is sucked up by a dredger supported by spherical steel floats. With a gravity 1.30 times that of the Earth every load weighs more than on Earth, and the buoyancy of the water grows in the same proportion too, because it depends on the weight of the liquid displaced. Ezio Marangon, who is in charge of the mine, has to have a new float built that displaces a volume of 2.5 cubic metres, and asks Benvenuta Lazzarotto’s class to work out its radius.

From the formula for the volume of the sphere, $V=\frac43\pi r^3$, we obtain $r^3=3V/(4\pi)\approx0.59683$. The radius is the cube root of this number. Benvenuta divides the class into three groups, each with a different procedure, and asks each group to record the error at every step.

## The materials and the method {#metodo}

The number whose root is to be taken is $c\approx0.59683$, and the reference value, calculated by Romualdo Pezzimenti with many digits, is $r\approx0.8419452$. The first group uses bisection on the interval $[0,1]$: the cube of the midpoint is calculated, the half of the interval in which the cube crosses $c$ is kept, and the step is repeated. The second group uses the iteration $x_{n+1}=x_n-(x_n^3-c)/3$, which corrects the value with a fixed slope, that of the function $x^3$ at the point 1. The third group uses Newton’s method for $x^3-c$, that is
$$x_{n+1}=x_n-\frac{x_n^3-c}{3x_n^2}=\frac13\left(2x_n+\frac c{x_n^2}\right).$$
The second and the third group start from $x_0=1$. Every group works with a calculator that keeps ten digits.

## The measurements {#misure}

After ten steps the bisection group has narrowed the interval to $[0.841797;0.842773]$, of width $2^{-10}\approx0.001$. The midpoint is about three ten-thousandths away from the root. Every step halves the interval and so gains one bit, that is about a third of a decimal digit: for ten digits more than thirty steps would be needed. The group notes, however, an advantage that the other two procedures lack. At every step the interval certainly contains the root, because the cube is a continuous increasing function and changes sign with respect to $c$ at the two ends. The cost of a step is a single cube, while a step of Newton requires a square, a division and a few sums; the difference in cost per step is small compared with the difference in the number of steps.

The second and the third group give their errors in the following table.

| step | error with fixed slope | error with Newton |
|---|---|---|
| 1 | 0.0237 | 0.0237 |
| 2 | 0.0064 | 0.00064 |
| 3 | 0.0018 | 0.00000049 |
| 4 | 0.00053 | 0.0000000000003 |
| 5 | 0.00015 | below the precision |

Soravi, a student who comes from the {{villaggio}}, notes that at the first step the two groups obtained the same number. Benvenuta explains the reason: starting from 1, the slope used by Newton, $3x_0^2$, coincides with the fixed slope of the second procedure. Then the roads part.

## The order of convergence {#ordine}

For the second group the ratio between two consecutive errors settles around 0.29: every step multiplies the error by the same factor. Benvenuta predicts it: the iteration is $g(x)=x-(x^3-c)/3$, with derivative $1-x^2$, which at the root is $1-r^2\approx0.291$. It is a contraction near the root, with linear convergence: every step gains about half a decimal digit, because $\log_{10}(1/0.29)\approx0.54$.

For the third group the ratio between consecutive errors collapses, while the ratio between an error and the square of the preceding one settles: 1.14, then 1.19, then 1.19. Benvenuta recalls the estimate of Newton’s method for a simple root: the next error is about $\frac{f''(r)}{2f'(r)}$ times the square of the present error, and for $f(x)=x^3-c$ this factor is $\frac{6r}{2\cdot3r^2}=\frac1r\approx1.19$. It is quadratic convergence: the correct digits go from one to three, then to six, then to twelve. After four steps the error has fallen below what the calculator can represent.

Ezio asks which method to choose. Benvenuta compares the guarantees. Bisection is slow, but its interval always encloses the root and certifies the error at every step. Newton is extremely fast near the root, but its estimate is local: a distant initial value or an almost zero derivative may lead it astray. A cautious strategy uses a few steps of bisection to come close and then passes to Newton, checking the result with an interval at the end.

## Certifying the radius {#certificato}

The final value of the third group is $\tilde r=0.8419451505$. To certify it without trusting the digits on the screen, Benvenuta has the cubes of two nearby numbers calculated, rounded so as to enclose the root: $0.84194515^3$ is less than $c$ and $0.84194516^3$ is greater. Since the cube is an increasing function, the root lies between the two values, and the radius is known with an error of less than a hundredth of a micrometre. Ezio smiles: the workshop machines steel to a tenth of a millimetre, and for the float four digits were enough, that is two steps of Newton.

## The limit of the digits {#cifre}

Romualdo proposes a last experiment: repeating Newton with a calculator that keeps only four significant digits. The iterates are 0.8657, then 0.8423, then 0.8420, and from there they stay still. The error stays at about five hundred-thousandths, at the resolution of the fourth digit: it is the limit fixed by rounding, and further steps leave it unchanged. Soravi observes that the estimate of quadratic convergence describes the exact algorithm, and that in a computer it holds only as long as the error stays larger than the precision of the operations.

Benvenuta adds an observation about the residual. With four digits the cubes of 0.8419 and of 0.8420 turn out to be 0.5967 and 0.5970, one below and one above the rounded value of $c$, 0.5968: the root lies between the two numbers, and that arithmetic cannot say more. The residual too, calculated with rounded operations, carries an error of its own, and a very small calculated residual shows only that the error lies below the resolution of the calculation.

## What remains {#bilancio}

The laboratory shows three different speeds for the same problem. Bisection gains one bit at every step and always certifies the result; a fixed-point iteration converges with the factor given by the derivative at the root; Newton doubles the digits at every step near a simple root. The tables of the errors allow the order of convergence to be recognised by measuring the ratios between consecutive errors, and the precision of the computer fixes a limit that no method goes beyond.

## Check questions {#controllo}

::: esercizio Steps of bisection [base]
How many steps of bisection on the interval $[0,1]$ are needed for an error of less than one millionth?
>>> soluzione
The interval after $n$ steps has width $2^{-n}$, and the midpoint is wrong by at most $2^{-n-1}$. We need $2^{n+1}>10^6$, that is $n\ge19$.
:::

::: esercizio One step of Newton [base]
Carry out one step of Newton for $x^3-2$ starting from $x_0=1$, with exact fractions.
>>> soluzione
$x_1=\frac13\left(2+\frac21\right)=\frac43$.
:::

::: esercizio The linear factor [medio]
The iteration $x_{n+1}=x_n-(x_n^3-c)/3$ is used for $c=8$, with root 2. Does it converge starting near 2? Why?
>>> soluzione
The derivative of the iteration is $1-x^2$, which at 2 is $-3$. The absolute value exceeds 1, and the fixed point 2 is repelling: the iteration with fixed slope works only if the slope chosen is close enough to the true one.
:::

::: esercizio One step from a good starting point [medio]
For the cube root of $0.6$, carry out one step of Newton starting from $0.84$ and compare with the true value, about $0.8434327$.
>>> soluzione
$x_1=\frac13\left(2\cdot0.84+\frac{0.6}{0.84^2}\right)\approx\frac13(1.68+0.85034)\approx0.843447$. The initial error was about $0.0034$, the one after the step about $0.000014$: about the square of the first, multiplied by $1/0.84\approx1.2$.
:::
