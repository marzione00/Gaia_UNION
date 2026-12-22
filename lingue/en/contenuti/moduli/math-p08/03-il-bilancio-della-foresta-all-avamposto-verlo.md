---
id: m03
titolo: The balance of the forest at the Verlo outpost
sottotitolo: An advanced chapter on the precision of calculations, starting from the carbon dioxide balance of a forest; the cancellation between almost equal numbers, the residual and the forward error, the conditioning of a problem, Newton’s method with quadratic convergence, an interval that certifies a root and backward stability
tipo: capitolo
livello: approfondisci
minuti: 55
luogo: sito:avamposto
concetti: numerical cancellation; rounding and finite precision; residual and forward error; conditioning; multiple roots; Newton's method and quadratic convergence; certified intervals; backward stability
fonti: Matematica di base, course book, advanced topic P08 “Iterazioni, stabilità e precisione numerica”, paragraphs “Un residuo piccolo può nascondere un errore grande”, “Condizionamento: quanto cambia la soluzione se cambia il dato”, “La cancellazione fra numeri quasi uguali”, “La tangente come algoritmo e le sue ipotesi”, “Newton per la radice quadrata: una prova completa” and “La scala dell’equazione e la stabilità del procedimento”; the flows of the forest and the model of respiration are invented
---
## Two large flows and a small difference {#flussi}

The Verlo outpost stands at the edge of the forest, less than a kilometre from the colony {{colonia}}. Seven researchers study there the production of the forest and the carbon dioxide that it absorbs. Leonilde Capuozzo shows Benvenuta Lazzarotto’s class the measurements of a clear day: the photosynthesis of the trees takes from the air about 30 units of carbon per square metre and per second, while the respiration of plants, fungi and soil gives back about 28. The net balance of the forest is the difference, 2 units, and it is precisely the quantity that interests those who want to know whether the forest, as a whole, removes carbon dioxide from the air.

Each of the two flows is estimated with an error of 1 per cent, that is 0.30 and 0.28 units. In the worst case the errors add up in the difference, and the net balance may be wrong by 0.58 units, almost 30 per cent of its value. Soravi, a student who comes from the {{villaggio}}, is surprised: two precise measurements produce an imprecise result. Benvenuta explains that the subtraction is exact, and the problem lies in the data: if $u$ and $v$ carry errors $\eta$ and $\zeta$, the difference carries the error $\eta-\zeta$, which has to be compared with $u-v$. When $u$ and $v$ are almost equal, their difference is small, and even errors that are small with respect to $u$ and $v$ become large with respect to it.

## Six digits and a subtraction {#cancellazione}

Romualdo Pezzimenti, the colony’s computer technician, shows the same phenomenon inside a computer. Imagine a decimal arithmetic that keeps six significant digits, and calculate $\sqrt{x+1}-\sqrt x$ for $x=10^8$. The two roots are 10,000 and about 10,000.00005; both are rounded to 10,000.0, and the calculated difference is zero. The true value is about $5\cdot10^{-5}$. Rounding has eliminated the difference even before the subtraction.

Multiplying and dividing by the sum of the roots we obtain a second exact form,
$$\sqrt{x+1}-\sqrt x=\frac1{\sqrt{x+1}+\sqrt x}.$$
The denominator adds two positive numbers and is about 20,000.0 even with six digits; the quotient gives 0.00005 with all its digits correct. The transformation leaves the precision of the data unchanged and organises the operations in such a way that the useful information is not destroyed too early. Leonilde observes that for the balance of the forest a similar trick is missing, because the two flows are measured separately; the only remedy is to measure the net exchange directly, as is done by the instruments that record the currents of air above the canopy.

## Residual and error {#residuo}

To predict when the forest passes from absorbing carbon dioxide to emitting it, Leonilde uses a model. The photosynthesis of a clear day stays at about 30 units, while respiration doubles every ten degrees: $R(T)=10\cdot2^{(T-10)/10}$, with the temperature $T$ in degrees. The break-even temperature solves
$$f(T)=10\cdot2^{(T-10)/10}-30=0.$$
Soravi proposes trying values until $f$ is almost zero. Benvenuta distinguishes two quantities. For an approximation $\tilde x$ of a root $\alpha$, the residual $f(\tilde x)$ measures how far the equation is from being satisfied; the forward error $\tilde x-\alpha$ measures the distance from the solution. The two quantities lie on different axes of the graph, and to compare them the slope is needed.

The equation $10^{-8}(x-1)=0$ shows it in an extreme way. The value $\tilde x=2$ has residual $10^{-8}$, apparently negligible, and error 1. Multiplying the equation by $10^8$ the problem stays the same and the residual becomes 1. A stopping criterion that compares the residual with a fixed threshold depends on the scale in which the equation is written. The mean value theorem gives the correct relation: if $|f'|\ge m>0$ in an interval that contains $\tilde x$ and $\alpha$,
$$|\tilde x-\alpha|\le\frac{|f(\tilde x)|}m.$$
The residual becomes a guarantee on the error only together with a lower limit for the slope. Near a double root this limit is missing: for $(x-1)^2$ the error is the square root of the residual, and a residual of $10^{-12}$ guarantees only an error of $10^{-6}$.

## Conditioning {#condizionamento}

Conditioning describes how much the solution of a problem changes when the data change, regardless of the algorithm. For the square root of a positive number $a$, a small change $\delta$ produces a change in the root of about $\delta/(2\sqrt a)$, which grows without limit as $a$ approaches zero. In relative terms, by contrast, the change in the root is about half of the change in the datum, for every $a$: the root is well conditioned in the relative sense and sensitive to absolute errors near zero. Specifying how the error is measured avoids apparent contradictions.

Double roots are sensitive in every sense. The equation $x^2-2x+1-\delta=0$ has for $\delta=0$ the double root 1; for $\delta>0$ it has the roots $1\pm\sqrt\delta$; for $\delta<0$ the roots leave the real numbers. A perturbation of $10^{-8}$ in the constant term separates the roots by $2\cdot10^{-4}$, or makes them disappear. No algorithm can reconstruct precise roots if the data do not even allow the sign of the discriminant to be established. Leonilde recognises a similar problem in the model of the forest: on days when photosynthesis and respiration almost balance over a long range of temperatures, the break-even point becomes very uncertain. In the model of the clear day, by contrast, the problem is well conditioned: the solution is $T=10+10\log_2(P/10)$, and an error of 1 per cent on photosynthesis $P=30$, that is 0.3 units, moves the break-even temperature by about $10\cdot0.3/(30\ln2)\approx0.14$ degrees.

Linear systems too may be sensitive. The lines $x+y=2$ and $x+(1+\delta)y=2+\eta$, almost parallel when $\delta$ is small, meet at $y=\eta/\delta$: an error $\eta$ in the constant term is multiplied by $1/\delta$. For an invertible matrix the ratio between the largest and the smallest singular value, called the condition number, limits the relative amplification of the errors in the constant term.

## The tangent as an algorithm {#newton}

To solve the equation of the forest Benvenuta proposes Newton’s method: the graph is replaced by the tangent at the current point and the intersection of the tangent with the axis is taken,
$$x_{n+1}=x_n-\frac{f(x_n)}{f'(x_n)},\qquad f'(x_n)\ne0.$$
With $f'(T)=\ln2\cdot2^{(T-10)/10}$ and starting from 20 degrees, the iterates are about 27.213, then 25.912, then 25.84976, then 25.849625. The distances from the exact solution, $10+10\log_23\approx25.849625$, are about 1.36, then 0.062, then 0.00014, then $6\cdot10^{-10}$: at every step the error is roughly proportional to the square of the preceding one.

Benvenuta proves the phenomenon. If $f$ has a continuous second derivative around a simple root $\alpha$ and in a neighbourhood $|f'|\ge m>0$ and $|f''|\le M$ hold, the Taylor expansion between $x$ and $\alpha$ gives
$$|N(x)-\alpha|\le\frac M{2m}|x-\alpha|^2,$$
where $N(x)$ is Newton’s step. In a small enough neighbourhood the number of correct digits roughly doubles at every step. The estimate is local: the method may fail when it starts far away. For $x^3-2x+2$, from $x_0=0$ we obtain $x_1=1$ and then again $x_2=0$, in a cycle that approaches no root, with all the divisions allowed. Near a multiple root, as for $(x-2)^3$, the derivative vanishes at the root, and the error is reduced only by a constant factor at every step.

## An interval that certifies {#certificato}

Soravi asks how we know that the digits on the screen are correct. Benvenuta uses the root of 2, for which Newton applied to $x^2-2$ gives $x_{n+1}=\frac12(x_n+2/x_n)$. Subtracting $s=\sqrt2$ we obtain the exact identity
$$x_{n+1}-s=\frac{(x_n-s)^2}{2x_n},$$
so from the first step on every iterate exceeds $s$, and then $2/x_n$ lies below $s$. Starting from 2 we have $\frac32$, $\frac{17}{12}$ and $\frac{577}{408}$, and the last step encloses the root in the interval
$$\frac{816}{577}\le\sqrt2\le\frac{577}{408},$$
of width $1/235416$. The guarantee comes from exact inequalities, without knowing the root in advance. Romualdo adds a practical warning: in a rounded calculation the lower end has to be rounded downwards and the upper one upwards, otherwise the interval written on the screen may become narrower than the true one and lose its value as a certificate.

The same method holds for the equation of the forest and for every continuous increasing function: two values at which the function has opposite signs enclose the root. For $x^3-x-1$, Newton suggests 1.32472; the exact calculation gives $f(1.3247)<0$ and $f(1.3248)>0$, and the root lies between the two.

## Backward stable {#indietro}

Benvenuta concludes with a distinction that concerns algorithms. A procedure is said to be backward stable when the result calculated is the exact solution of a problem with data slightly different from those assigned. For the square root, a positive number $\tilde x$ is the exact root of $\tilde x^2$, and the residual $\tilde x^2-a$ is precisely the perturbation of the datum. The estimate
$$|\tilde x-\sqrt a|=\frac{|\tilde x^2-a|}{\tilde x+\sqrt a}\le\frac{|\tilde x^2-a|}{\tilde x}$$
combines the backward reading with a forward guarantee. The stability of the algorithm, however, leaves the sensitivity of the problem intact: if the problem is ill conditioned, a small perturbation of the data still produces a large change in the solution. Leonilde sums up for the class: first we ask how much the problem amplifies errors, then how many the algorithm adds, and finally we certify the result with an independent argument.

## Check questions {#controllo}

::: esercizio The balance with independent errors [base]
If the errors on the two flows, 0.30 and 0.28 units, are independent and random with those standard deviations, what standard deviation does the net balance have?
>>> soluzione
The variances are added: $\sqrt{0.30^2+0.28^2}\approx0.41$ units, about 20 per cent of the net balance.
:::

::: esercizio A residual to be interpreted [medio]
For $f(x)=10^{-6}(x-3)$ and $\tilde x=3.2$, work out the residual and the error, and compare them with those of the equivalent equation $10^6f(x)=0$.
>>> soluzione
The residual is $2\cdot10^{-7}$ and the error is $0.2$; since $|f'|=10^{-6}$, the mean value estimate gives precisely $0.2$. Multiplying by $10^6$ the residual becomes $0.2$, while root and error stay the same.
:::

::: esercizio A small root without cancellation [medio]
For large $b$, the positive root of $x^2+bx-1=0$ is $(-b+\sqrt{b^2+4})/2$. Find a form that avoids the subtraction between nearby numbers.
>>> soluzione
Multiplying by the conjugate, $x_+=\dfrac2{b+\sqrt{b^2+4}}$. The denominator adds positive numbers and is close to $2b$, so $x_+\approx1/b$.
:::

::: esercizio Newton on a triple root [avanzato]
Apply Newton to $(x-2)^3$ starting from $x_0=5$ and find a formula for $x_n-2$.
>>> soluzione
For $x\ne2$, $N(x)=x-\frac{(x-2)^3}{3(x-2)^2}=x-\frac{x-2}3$, so $x_{n+1}-2=\frac23(x_n-2)$ and $x_n-2=3\left(\frac23\right)^n$. The convergence is linear.
:::
