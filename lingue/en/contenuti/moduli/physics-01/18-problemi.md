---
id: m18
titolo: [titolo] Measurement problems on {{pianeta}}
sottotitolo: Thirteen problems on three levels, from unit conversions to the slope of a line on a logarithmic scale
tipo: problemi
livello: applica
minuti: 80
luogo: base
concetti: unit conversion; significant figures; scientific notation and orders of magnitude; dimensional analysis; mean, standard deviation and uncertainty of the mean; compatibility between measurements; propagation of uncertainties; relative uncertainty; thermal expansion of instruments; Fermi estimates; linearisation and least-squares line; time and frequency; power laws and logarithmic graphs
fonti: Book of the galaxy, chapter “Measurements, units and uncertainty”; original problems written for this planet
c-vr: 36/3.6
c-sd: dayH*3600
c-ar: 4*pi*(R*1000)^2
c-tf: sqrt(2*20/g)
c-ug: 100*2*0.02/tf
c-dl: abs(30*11.5e-6*(Tc-20))*100
c-rl: 30+dl/100
c-ny: 80*365.25/year
c-hb: 70*60*24*365.25*80
c-qd: 2e-6*sd
c-qs: 0.1/2e-6/3600
c-ta: 2*pi*sqrt(0.5/g)
c-tb: 2*pi*sqrt(2/g)
c-sl: (tb^2-ta^2)/1.5
c-gs: 4*pi^2/sl
c-k3: 6/pow(2,0.75)
---
## Before you start {#uso}

The bank collects problems of three levels. At the basic level one relation and one calculation are enough; at the intermediate level two ideas have to be connected or it has to be decided which uncertainty counts; at the advanced level a chain of steps is needed, often with a graph to be imagined. The solutions also give the check of the units and the number of figures with which it makes sense to write the result. The data of the planet are those of the data sheet of {{pianeta}}: gravity of {{g|3}} m/s², day of {{dayH|2}} hours, mean surface temperature of {{Tc|0}} °C.

## Basic level {#base}

::: esercizio The rover and the day [base]
A rover of the colony travels at 36 km/h. Express the speed in metres per second. Then express in seconds the length of the day of {{pianeta}}.
>>> soluzione
$36 / 3.6 = {{vr|1}}$ m/s, because 1 km/h is 1000 m in 3600 s. The day lasts ${{dayH|2}} \times 3600 \approx {{sd}}$ s.
:::

::: esercizio A panel to be measured [base]
A solar panel measures 2.35 m by 1.2 m. What is its area, written with the correct number of significant figures?
>>> soluzione
The product is 2.82 m². The less precise factor, 1.2 m, has two significant figures, and the result is written 2.8 m².
:::

::: esercizio The surface of the planet [base]
The radius of {{pianeta}} is about {{R|0}} km. Write the radius in metres in scientific notation and work out the area of the surface of the planet.
>>> soluzione
$R \approx {{R|0}} \times 10^3$ m. The area is $4\pi R^2 \approx {{ar}}$ m²: the order of magnitude is $10^{14}$ m².
:::

::: esercizio Five periods [base]
Five measurements of the period of a pendulum give 2.31 s, 2.35 s, 2.29 s, 2.33 s and 2.32 s. Work out the mean, the standard deviation and the uncertainty of the mean.
>>> soluzione
The mean is 2.320 s. The deviations are $-0.01$, $0.03$, $-0.03$, $0.01$ and $0$ s; the sum of the squares is $2.0 \times 10^{-3}$ s², which divided by 4 and placed under the root gives a standard deviation of about 0.022 s. The uncertainty of the mean is $0.022/\sqrt{5} \approx 0.010$ s, and the result is written $(2.320 \pm 0.010)$ s.
:::

::: esercizio Three formulas for a pendulum [base]
A student remembers three formulas for the period of a pendulum of length $L$: $T = 2\pi\sqrt{L/g}$, $T = 2\pi\sqrt{g/L}$ and $T = 2\pi L/g$. Which is dimensionally correct?
>>> soluzione
$L/g$ has dimensions $\mathrm{m}/(\mathrm{m/s^2}) = \mathrm{s^2}$, and its square root is a time. The first formula is the only homogeneous one; the second gives the inverse of a time, the third gives seconds squared.
:::

## Intermediate level {#intermedio}

::: esercizio Two measurements of g [medio]
Two teams measure the gravity of the planet and obtain $(8.21 \pm 0.02)$ m/s² and $(8.26 \pm 0.02)$ m/s², with independent standard uncertainties. Are the two measurements compatible?
>>> soluzione
The difference is 0.05 m/s²; its uncertainty is $\sqrt{0.02^2 + 0.02^2} \approx 0.028$ m/s². The ratio is about 1.8: the difference is smaller than two combined uncertainties, and by the usual criterion the measurements are compatible. The margin is narrow, and a possible systematic error should be looked for.
:::

::: esercizio The density of a small cube [medio]
A small metal cube has side $(2.00 \pm 0.01)$ cm and mass $(62.4 \pm 0.1)$ g. Work out the density and its uncertainty.
>>> soluzione
$\rho = 62.4/8.00 = 7.80$ g/cm³. The relative uncertainty of the side is 0.5%, and that of the volume is three times as much, 1.5%; that of the mass is about 0.16%. In quadrature $\sqrt{1.5^2 + 0.16^2} \approx 1.5\%$, and $\rho = (7.80 \pm 0.12)$ g/cm³. The side dominates the uncertainty.
:::

::: esercizio A stone from the monolith [medio]
A stone falls from 20.0 m on {{pianeta}}. How long does the fall last? If the time is measured with an uncertainty of 0.02 s, what relative uncertainty follows for g?
>>> soluzione
$t = \sqrt{2h/g} \approx {{tf|3}}$ s. Since $g = 2h/t^2$, the relative uncertainty of $g$ is twice that of the time: $2 \times 0.02/{{tf|3}} \approx {{ug|1}}\%$.
:::

::: esercizio The steel tape in the cold [medio]
A steel measuring tape 30 m long, calibrated at 20 °C, is used outdoors at {{Tc|0}} °C. With an expansion coefficient of $11.5 \times 10^{-6}$ K⁻¹, by how much does it shrink? What does the tape read over a true distance of 30.000 m?
>>> soluzione
$\Delta L = 30 \times 11.5 \times 10^{-6} \times ({{Tc|0}} - 20) \approx -{{dl|1}}$ cm. The marks are closer together than they should be, and the tape reads about {{rl|3}} m: the distance appears longer than it really is.
:::

::: esercizio Heartbeats in years of the planet [medio]
A year of {{pianeta}} lasts {{year|0}} Earth days. How many local years does a colonist of eighty Earth years live, and how many beats does their heart make, estimating 70 beats a minute?
>>> soluzione
$80 \times 365.25/{{year|0}} \approx {{ny|0}}$ local years. The beats are about $70 \times 60 \times 24 \times 365.25 \times 80 \approx {{hb}}$, that is about three billion.
:::

## Advanced level {#avanzato}

::: esercizio A quartz clock [avanzato]
A quartz clock has a relative frequency deviation of $2 \times 10^{-6}$ with respect to the atomic clock. By how much does it shift in a day of {{pianeta}}? Every how many hours does it have to be synchronised if the measurement of the eclipse requires agreement within 0.1 s?
>>> soluzione
In a day the shift is $2 \times 10^{-6} \times {{sd}}$ s $\approx {{qd|2}}$ s. Agreement within 0.1 s is kept for $0.1/(2 \times 10^{-6}) = 5 \times 10^4$ s, about {{qs|1}} hours: a synchronisation at least twice per local day is needed.
:::

::: esercizio A line from two pendulums [avanzato]
Two pendulums 0.500 m and 2.000 m long have periods of {{ta|3}} s and {{tb|3}} s. Which graph should be drawn to obtain a straight line? Obtain g from the slope.
>>> soluzione
Since $T^2 = (4\pi^2/g)\,L$, the graph of $T^2$ as a function of $L$ is a straight line through the origin. The slope is $({{tb|3}}^2 - {{ta|3}}^2)/1.500 \approx {{sl|3}}$ s²/m, and $g = 4\pi^2/{{sl|3}} \approx {{gs|2}}$ m/s².
:::

::: esercizio The metabolism of a local species [avanzato]
Two animals raised in the colony, of 2.0 kg and 32 kg, consume 6.0 W and 48 W at rest. Supposing a law $B = c\,M^k$, find $k$ and $c$ with the units of $c$.
>>> soluzione
On a doubly logarithmic scale, $k = \log(48/6.0)/\log(32/2.0) = \log 8/\log 16 = 0.75$. Then $c = 6.0/2.0^{0.75} \approx {{k3|2}}$ W/kg$^{0.75}$, a value close to that of Kleiber’s law for the Earth’s mammals.
:::
