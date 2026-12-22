---
id: m10
titolo: The thermometer of the Marne outpost
sottotitolo: A platinum resistance thermometer turns every reading below zero into a fourth-degree equation; monotonicity proved term by term, bisection carried out by the data logger, the number of steps chosen on the basis of the tolerance of the sensor and the comparison with the linear and second-degree approximations
tipo: strumento
livello: applica
minuti: 35
luogo: sito:avamposto
concetti: monotonicity proved without derivatives; uniqueness and strict monotonicity; bisection method; number of steps needed; stopping criterion; comparison between methods
fonti: Matematica di base, course book, in-depth section “Existence, uniqueness and approximation”, paragraphs “Bisection: an interval that certifies the answer” and “From the exact solution to the controlled error”, and worked exercises B.02 and B.05; for the Callendar-Van Dusen equation, its coefficients and the tolerance classes, the standard IEC 60751
---
## A platinum wire {#strumento}

At the Excubitorium Marne, less than a kilometre from the colony {{colonia}}, eleven researchers study how exposed rocks are altered. Baldassarre Spadoni has fixed on the surface of an outcrop of sandstone a sensor that records the temperature every ten minutes: the changes between day and night, which expand and contract the grains, are one of the causes of the crumbling. The sensor is a resistance thermometer: a thin platinum wire whose electrical resistance grows with temperature. The most widespread model, called Pt100, has a resistance of 100 Ω at 0 °C.

The instrument measures a resistance, and the temperature must be obtained from it. The international standard IEC 60751 fixes the relation between the two quantities with the Callendar-Van Dusen equation. For a temperature $t$ in degrees Celsius between $-200$ and $0$ °C,
$$R(t)=100\,\Omega\cdot\left[1+A\,t+B\,t^2+C\,(t-100)\,t^3\right],$$
with $A=3.9083\cdot10^{-3}$, $B=-5.775\cdot10^{-7}$ and $C=-4.183\cdot10^{-12}$. Above zero the term with $C$ is missing.

## Above and below zero {#zero}

Iacopo Testoni notices the difference. Above zero the equation $R(t)=R_{\text{measured}}$ is of second degree and is solved with the formula. For a reading of 120 Ω we obtain $t\approx51.57$ °C. Below zero the equation is of fourth degree. A solution formula for fourth-degree equations exists, found by Ludovico Ferrari in the sixteenth century, and it is so long that no data logger uses it. On the planet, with an average temperature of {{Tc|0}} °C, almost all the readings fall below zero.

The logger of the outpost solves every reading with bisection. Before entrusting the calculation to it, Nerina Orlandini asks for a proof that the root exists and that it is only one.

## One root only, term by term {#unicita}

On the interval $[-200;0]$ the function $R(t)$ is the sum of four terms, and Iacopo examines them one at a time, without derivatives. The constant does not change. The term $A\,t$, with $A>0$, grows with $t$. The term $B\,t^2$ has $B<0$; for negative $t$ growing towards zero, $t^2$ decreases, and multiplied by a negative number it grows. The last term is written $C\,t^4-100\,C\,t^3$. The first piece grows for the same reason as $B\,t^2$, because $t^4$ decreases and $C<0$; the second has coefficient $-100\,C>0$ and increasing $t^3$, so it grows. The sum of increasing functions, at least one of them strictly, is strictly increasing.

Two things follow. To every resistance between 18.52 Ω, the value at $-200$ °C, and 100 Ω there corresponds one and only one temperature. And for a reading in that interval the signs of $R(t)-R_{\text{measured}}$ at the ends $-200$ and $0$ are opposite: bisection always starts from a correct situation.

## A night reading {#bisezione}

One night the sensor reads 85.00 Ω. Baldassarre knows that on the planet night temperatures rarely go below $-50$ °C, and narrows the initial interval to $[-50;0]$, after checking the signs: $R(-50)-85\approx-4.69$ and $R(0)-85=15$. The first midpoint, $-25$, gives $+5.19$, and the interval becomes $[-50;-25]$; the second, $-37.5$, gives $+0.26$, and the interval becomes $[-50;-37.5]$; the third, $-43.75$, gives $-2.21$, and the interval becomes $[-43.75;-37.5]$. After twelve steps the interval is $[-38.159;-38.147]$, 0.012 °C long, and the midpoint $-38.153$ °C has a guaranteed error of less than 0.0062 °C. The true value, calculated with many other steps, is $-38.1565$ °C.

## How many steps are really needed {#passi}

The logger could go on for thirty steps, and Nerina asks whether it would make sense. The standard IEC 60751 assigns to every sensor a tolerance class: for class A the permitted deviation is $\pm(0.15+0.002\,|t|)$ °C, for class B $\pm(0.3+0.005\,|t|)$ °C. At $-38$ °C a class A sensor can be wrong by about 0.23 °C. Near that temperature the resistance changes by about 0.40 Ω per degree, and an ohmmeter that reads with a resolution of 0.001 Ω distinguishes variations of 0.0025 °C.

The stopping criterion is chosen on the basis of these numbers. A calculation error of 0.01 °C is about twenty times smaller than the tolerance of the sensor and four times larger than the resolution of the ohmmeter: beyond that threshold bisection would add digits that no measurement supports. From $[-50;0]$ we need $50/2^{n+1}\le0.01$, that is, $2^{n+1}\ge5000$, and so $n=12$, the number of steps already used.

With a class B sensor the reasoning changes little. At $-38$ °C the tolerance is about 0.49 °C, and a stopping criterion of 0.05 °C is still ten times smaller. From $[-50;0]$ it is then enough that $2^{n+1}\ge1000$, that is, nine steps instead of twelve. The number of steps follows the quality of the sensor.

## Calibration at the ice point {#taratura}

Before installing the sensor, Baldassarre checked it in the laboratory, immersed in a mixture of water and melting ice, which is at 0 °C. The sensor should have read 100.00 Ω. For class A the standard permits at 0 °C a deviation of 0.15 °C, that is, about 0.06 Ω. Iacopo calculates what would happen if the resistance at 0 °C were 100.06 Ω and the logger went on using 100: the night reading of 85.00 Ω would be translated into $-38.16$ °C instead of $-38.29$ °C, with an error of about 0.13 °C.

It is an error that no number of bisection steps can correct, because it lies in the equation and leaves the calculation intact. Calibration serves precisely to measure this deviation and to put it into the equation: with the measured value in place of 100, the same bisection gives the correct temperature. Baldassarre notes in the register of the sensor the resistance measured at the ice point and the date, and repeats the check every year.

## The shortcuts {#scorciatoie}

Iacopo proposes two shortcuts. The first neglects $B$ and $C$ and solves a first-degree equation: $t\approx(0.85-1)/A\approx-38.38$ °C, with an error of 0.22 °C, equal to the whole tolerance of the sensor. The second neglects only $C$ and solves a second-degree equation: $t\approx-38.165$ °C, with an error of 0.008 °C, wholly acceptable. At the temperatures of the planet the fourth-degree term weighs little: at $-32$ °C it shifts the resistance by a mere 0.0018 Ω.

The second-degree shortcut gets worse at lower temperatures. Near the Aranei Osrin, where carbon dioxide ice forms at around $-111$ °C, neglecting $C$ leads to an error of 0.30 °C; at $-150$ °C the error rises to 0.86 °C, and at $-200$ °C it exceeds two degrees. Baldassarre leaves in the logger the bisection on the complete equation: twelve steps for every reading cost the processor a fraction of a millisecond, and the same procedure is valid in the whole interval of the standard.

## Check questions {#controllo}

::: esercizio The weight of the terms [medio]
Calculate $R(-32)$ and the contribution of each of the terms $A\,t$, $B\,t^2$ and $C\,(t-100)\,t^3$, in ohms.
>>> soluzione
$100\,A\,t\approx-12.507$ Ω, $100\,B\,t^2\approx-0.059$ Ω, $100\,C\,(t-100)\,t^3\approx-0.0018$ Ω. $R(-32)\approx87.43$ Ω.
:::

::: esercizio A thousandth of a degree [medio]
How many bisection steps are needed, starting from $[-50;0]$, to guarantee an error of 0.001 °C? Does it make sense to ask for them with a class A sensor?
>>> soluzione
$50/2^{n+1}\le0.001$ requires $2^{n+1}\ge50{,}000$; $2^{16}=65{,}536$, so $n=15$. With a tolerance of about 0.2 °C, those digits have no physical meaning.
:::

::: esercizio A reading above zero [medio]
The sensor, taken to the laboratory, reads 120.00 Ω. Set up the second-degree equation and find the temperature.
>>> soluzione
$B\,t^2+A\,t-0.2=0$. The root with a physical meaning is $t=\dfrac{-A+\sqrt{A^2+0.8\,B}}{2B}\approx51.57$ °C.
:::
