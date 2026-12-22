---
id: m08
titolo: The flooded registers of the Armar outpost
sottotitolo: Six mistakes found in the registers of an outpost abandoned after a sea storm, each with its correction; a power mistaken for a repeated function, a stopping criterion that depends on the scale, a variance destroyed by cancellation, a transient mistaken for disorder, a Newton cycle blamed on the digits and a derivative calculated with too small a step
tipo: errore
livello: base
minuti: 35
luogo: sito:abbandonato
concetti: orbits and fixed points; residual and forward error; numerical cancellation; rounding and finite precision; bifurcations; Newton's method and quadratic convergence
fonti: Matematica di base, course book, advanced topic P08 “Iterazioni, stabilità e precisione numerica”, paragraphs “Orbite, punti fissi e costruzione a ragnatela”, “Biforcazioni e limiti dell’esplorazione numerica”, “Un residuo piccolo può nascondere un errore grande”, “La cancellazione fra numeri quasi uguali”, “La tangente come algoritmo e le sue ipotesi” and “Numeri duali: il valore e la sua variazione nello stesso calcolo”, and worked exercise B.09; the registers and the mistakes are invented
---
## Notebooks saved from the water {#avamposto}

The Armar outpost was abandoned after a sea storm had flooded its lower floors; the salt corroded the systems, and repairing them was not worth while. The instruments have stayed in their places, covered by the dust of the volcanic plateau. On the upper floors some calculation notebooks have been preserved, and Benvenuta Lazzarotto obtains permission from the colony {{colonia}} to consult them. Romualdo Pezzimenti accompanies the class to switch on the old computers. Benvenuta proposes looking for the mistakes, understanding where they come from and correcting them, recalling that whoever wrote was working in a hurry, in a place exposed to storms.

## First mistake: a power in place of a repetition {#potenza}

One page studies a population of small crustaceans in the lagoon with the model $f(x)=2.5\,x(1-x)$. To predict the population after three generations, starting from 0.2, the researcher wrote $[f(0.2)]^3=0.4^3=0.064$ and noted an imminent collapse. But the population after three generations is $f(f(f(0.2)))$, the function repeated three times. The correct values are 0.4, then 0.6, then 0.6: the population approaches the equilibrium $1-1/2.5=0.6$.

Soravi, a student who comes from the {{villaggio}}, observes that the notation $f^3$ lends itself to misunderstanding. Benvenuta confirms: in texts on iterations $f^3$ indicates composition, while for the power we write $[f(x)]^3$. It is best always to declare which of the two is meant.

## Second mistake: a residual that depends on the scale {#residuo}

A program at the outpost looked for the equilibrium depth of a measuring buoy by solving an equation written in very small units, with coefficients of the order of $10^{-8}$. The program stopped when the value of the function fell below $10^{-6}$. The register gives a depth of 3.4 metres, while the true depth was about 2.1.

Benvenuta recognises the problem of the chapter on precision: with coefficients of $10^{-8}$, even an error of one metre produces a residual of about $10^{-8}$, below the threshold. The criterion compared the residual with a fixed threshold, and so depended on the scale in which the equation had been written. The correction requires turning the residual into an estimate of the error by dividing it by a lower limit for the slope, or stopping when the difference between two iterates, multiplied by a known factor, falls below the desired precision.

## Third mistake: a zero variance {#varianza}

A notebook gives four readings of a barometer, 1000.12, 1000.15, 1000.11 and 1000.14 millibars, and works out their variance with the formula “mean of the squares minus square of the mean”, on a calculator that keeps six digits. The mean of the squares and the square of the mean both turn out to be about $1.00026\cdot10^6$, and the difference calculated is zero. The researcher concluded that the instrument was perfectly stable.

The true variance, calculated with the deviations from the mean 1000.13, is $0.00025$ square millibars. The formula used subtracts two enormous and almost equal numbers, and the digits that contain the variance had already been eliminated by rounding. Romualdo shows the correction: first subtract the mean from the readings, obtaining $-0.01$, $0.02$, $-0.02$ and $0.01$, and then take the mean of the squares of these small numbers, which suffers no cancellation.

## Fourth mistake: a transient mistaken for disorder {#transitorio}

To study the logistic model with fertility 3.2, a researcher had drawn only the first twenty generations starting from an almost zero population, and had written: “irregular behaviour, unpredictable population”. Benvenuta redoes the calculation: after some tens of generations the population settles into a cycle of period two, between about 0.513 and 0.800, and the multiplier of the cycle, $0.16$, guarantees that it is attracting.

Bifurcation diagrams are built by discarding a long initial stretch of the orbits, precisely to eliminate the transient. Soravi adds that the researcher could have worked out the multiplier: an algebraic result would have corrected the impression given by the drawing. Benvenuta also recalls the opposite limit: a drawing with many overlapping points is not enough to prove that an orbit is periodic.

## Fifth mistake: a cycle blamed on the digits {#ciclo}

To find a root of the polynomial $x^3-2x+2$, a notebook applies Newton’s method starting from zero and obtains 1, then 0 again, then 1. The researcher repeated the calculation with more digits, convinced that it was a rounding problem, and obtained the same alternation. The calculation is exact: from $0$ we have $f(0)=2$ and $f'(0)=-2$, so the step leads to 1; from 1 we have $f(1)=1$ and $f'(1)=1$, and the step leads back to 0. The orbit of the method is a cycle of period two.

Benvenuta explains that Newton is a function to be iterated, with a dynamics of its own: its orbits may converge, cycle or move away. The correction consists in changing the initial point. Starting from $-2$, where the polynomial is $-2$ and so the only real root lies between $-2$ and $-1$, the method converges in a few steps to about $-1.769$.

## Sixth mistake: too small a step {#passo}

The last notebook calculates derivatives with the quotient $\frac{f(x+h)-f(x)}h$ on a ten-digit calculator, convinced that a smaller step $h$ always gives a better result. For $f(x)=x^2$ at $x=1$, with $h=10^{-3}$ we obtain 2.001; with $h=10^{-6}$ we obtain 2.000000, because the square of $h$ falls beyond the tenth digit; with $h=10^{-12}$ we obtain zero, because $1+10^{-12}$ rounded to ten digits is 1.

Romualdo writes the two sources of error. The quotient differs from the derivative by a truncation error proportional to $h$; but if each value of $f$ carries a rounding error $\eta$, the quotient adds an error of up to $2\eta/h$, which grows as $h$ decreases. The sum $h+2\eta/h$ is smallest for an intermediate step, of the order of the square root of the precision. Dual numbers avoid the problem by calculating the derivative together with the value, without any subtraction.

## Where the errors come from {#origine}

Soravi divides the mistakes into two groups. The first, the fourth and the fifth concern the dynamics of the iteration: confusing a repetition with a power, mistaking a transient for a stable behaviour, blaming on the digits a cycle that belongs to the algorithm. The second, the third and the sixth concern finite arithmetic: a residual read without the scale, a subtraction between almost equal numbers, a step so small that it ends up below the precision. Benvenuta concludes that in every case the remedy goes through an explicit guarantee, algebraic or numerical, instead of the impression given by the numbers on the screen.

Romualdo proposes turning the reading of the notebooks into a checklist for the colony’s programs: declare whether an exponent indicates a repetition or a power; stop an iteration with a criterion linked to the error and to the scale of the problem; subtract the mean before calculating a variance; discard a long transient before describing the behaviour of a model; change the initial point when Newton cycles; choose the step of a difference quotient on the basis of the precision, or use dual numbers. The class adds the list to the notice board in the central hall.

## Check questions {#controllo}

::: esercizio Two generations [base]
With $f(x)=2.5\,x(1-x)$ and $x_0=0.3$, work out $f^2(0.3)$ and $[f(0.3)]^2$.
>>> soluzione
$f(0.3)=2.5\cdot0.3\cdot0.7=0.525$, and $f^2(0.3)=f(0.525)=2.5\cdot0.525\cdot0.475\approx0.623$. By contrast $[f(0.3)]^2=0.525^2\approx0.276$.
:::

::: esercizio The variance with the deviations [base]
Work out the variance of the readings 500.3, 500.5 and 500.4, first subtracting the mean.
>>> soluzione
The mean is 500.4 and the deviations are $-0.1$, $0.1$ and $0$. The variance is $\frac{0.01+0.01+0}3\approx0.0067$.
:::

::: esercizio The best step [medio]
If every value of the function carries a rounding error $\eta=10^{-10}$, for which $h$ is the sum $h+2\eta/h$ smallest? How much is it?
>>> soluzione
Differentiating, $1-2\eta/h^2=0$ gives $h=\sqrt{2\eta}\approx1.4\cdot10^{-5}$, and the sum is $2\sqrt{2\eta}\approx2.8\cdot10^{-5}$.
:::

::: esercizio Newton from a better point [medio]
Carry out one step of Newton for $x^3-2x+2$ starting from $x_0=-2$.
>>> soluzione
$f(-2)=-8+4+2=-2$ and $f'(-2)=12-2=10$, so $x_1=-2+\frac2{10}=-1.8$. The real root is about $-1.769$.
:::
