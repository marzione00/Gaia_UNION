---
id: m05
titolo: Heron's method
sottotitolo: [sottotitolo] Quick laboratory at an automatic weather station, where a technician without a calculator has to work out the speed of sound in the thin air, to calculate a square root with Hero’s method, count how many correct digits each step gains and check the result with a square
tipo: laboratorio
livello: applica
minuti: 30
luogo: sito:stazione
concetti: Heron's method; estimating and comparing radicals; approximation and significant figures; square root and nth root
fonti: [fonti] Matematica di base, course book, chapter “Radicals”, paragraphs “Estimating and comparing radicals” and “From the exact form to a measurement”; Hero of Alexandria, Metrica, book I, in the edition by H. Schöne, Teubner, Leipzig, 1903
c-te: Teq-273.15
c-mm: co2*0.044+(1-co2)*0.028
c-aa: 1.34*8.314*T/mm
c-h1: (300+aa/300)/2
c-h2: (h1+aa/h1)/2
c-h3: (h2+aa/h2)/2
c-cs: sqrt(aa)
c-h0q: 300^2
c-h1q: h1^2
---
## [tit] Sound in thin air {#suono}

The Statio tempestatum Marsol records a mean ground temperature of {{Tc|0}} °C and a pressure of just {{pBar|3}} bar; the greenhouse effect of the thin air raises the temperature a few degrees above the radiative equilibrium value, which would be around {{te|0}} °C. Tiziano Ravizza goes up there with Nora Buscaglia to calibrate an ultrasonic anemometer, which measures the wind from the time that sound pulses take to travel a few centimetres. The calibration requires the speed of sound in the planet’s air, and the calculator’s battery is flat.

The speed of sound in a gas depends on its temperature and composition, according to the formula
$$c=\sqrt{\frac{\gamma\,R\,T}{M}},$$
where $T$ is the temperature in kelvin, $R=8.314$ J/(mol·K) the gas constant, $M$ the mean molar mass of the gas and $\gamma$ a number that depends on the type of molecules. The planet’s air is a mixture of carbon dioxide and nitrogen, with a mean molar mass of about {{mm|4}} kg/mol, and Tiziano estimates $\gamma\approx1.34$ for the mixture. With $T\approx{{T|0}}$ K, the radicand is
$$a=\frac{1.34\cdot8.314\cdot{{T|1}}}{{{mm|4}}}\approx{{aa|0}}\ \text{m}^2/\text{s}^2.$$
Its square root is needed, by hand.

## [tit] The method {#metodo}

Hero of Alexandria, who probably lived in the first century AD, described in his Metrica a procedure for calculating the square root of a number that is not a perfect square; an equivalent method was already known to Babylonian mathematicians. The idea is simple. If $x$ is an approximation of $\sqrt a$ from above, then $a/x$ is an approximation from below, because the product of the two numbers is exactly $a$. The root we are looking for lies between the two, and their mean is a better approximation:
$$x_{\text{new}}=\frac12\left(x+\frac ax\right).$$
Repeating the step with the new value we obtain a succession of approximations that quickly approaches $\sqrt a$.

## [tit] The laboratory {#laboratorio}

Nora chooses a convenient starting value. Since $300^2={{h0q|0}}$ is close to $a$, she takes $x_0=300$. Then she carries out the steps with paper and pencil, dividing and taking the mean:

| step | approximation | square of the approximation |
|---|---|---|
| 0 | 300 | {{h0q|0}} |
| 1 | {{h1|4}} | {{h1q|1}} |
| 2 | {{h2|6}} | |
| 3 | {{h3|6}} | |

After the first step the square of the approximation is already very close to the radicand. The second step changes the digits after the decimal point, the third only those from the fourth decimal place onwards. The root is about {{cs|1}}, and the speed of sound in the planet’s air is therefore about {{cs|0}} metres per second, less than the 331 m/s of the Earth’s air at 0 °C, because carbon dioxide is heavier than nitrogen and oxygen.

## [tit] How many digits per step {#cifre}

Nora notices a regularity: the number of correct digits roughly doubles at each step. The reason can be seen by writing out the error. If $x=\sqrt a+e$, with $e$ small, Hero’s step gives
$$x_{\text{new}}-\sqrt a=\frac{e^2}{2x}.$$
The new error is proportional to the square of the old one. An error of one unit becomes, after one step, a few thousandths; an error of one thousandth becomes a few billionths. This is a much faster convergence than that of the bisection method, which halves the interval at each step and gains one decimal digit every three or four steps. The formula also shows that, starting from a positive value, all the approximations after the first step are from above, because $e^2/(2x)$ is positive.

The method needs only divisions and means, and for this reason it was used for centuries, before calculators. It is still today, in refined forms, one of the procedures with which computers take square roots: the same scheme, applied to other equations, is called Newton’s method.

## [tit] The same scheme for a cube root {#cubica}

Before coming down from the station, Nora tries to extend the method to the cube root, which she needs for another calculation: the edge of a cubic tank of 72 cubic metres. Hero’s idea can be adapted. If $x$ is an estimate of $\sqrt[3]a$, the number $a/x^2$ lies on the other side of the root, because the product $x\cdot x\cdot(a/x^2)$ equals $a$. Instead of the simple mean of $x$ and $a/x^2$ a weighted mean is better, one that gives the estimate double weight:
$$x_{\text{new}}=\frac13\left(2x+\frac a{x^2}\right).$$
Starting from $x_0=4$, because $4^3=64$ is close to 72, the first step gives $\tfrac13(8+4.5)\approx4.1667$, the second about 4.16018 and the third 4.160168, which coincides with the value of the cube root of 72 down to the last digit written. Here too the number of correct digits roughly doubles at each step.

The formula with weights two and one has a precise justification: it is Newton’s method applied to the equation $x^3=a$, just as Hero’s step is Newton’s method applied to $x^2=a$. With the simple mean of $x$ and $a/x^2$ the procedure would still converge, but far more slowly, gaining a fraction of a digit at each step. The comparison shows that in a numerical algorithm the choice of the weights matters as much as the starting idea.

## [tit] The check {#controllo-risultato}

A result obtained by hand is checked with the inverse operation. Nora squares the final approximation, and finds the radicand again with an error of less than one unit in the last significant figures. Tiziano adds a physical check: the formula says that the speed of sound grows as the square root of the absolute temperature, and so on a day that is 10 degrees warmer it would grow by about 2%, a little less than 6 metres per second. The station’s anemometer will have to take this into account, with a correction that depends on the temperature measured.

## Check questions {#controllo}

::: esercizio [blocco] Two steps by hand [medio]
Work out $\sqrt{10}$ with two steps of Hero’s method starting from $x_0=3$, and compare with the value 3.16228.
>>> soluzione
First step: $\frac12\left(3+\frac{10}{3}\right)=\frac{19}{6}\approx3.16667$. Second step: $\frac12\left(3.16667+\frac{10}{3.16667}\right)\approx\frac12(3.16667+3.15789)\approx3.16228$. After two steps the digits written are all correct. Starting from 3, an estimate from below, still gives a first step from above, as the error formula predicts.
:::

::: esercizio [blocco] The wrong start [medio]
What happens if we calculate $\sqrt{10}$ starting from $x_0=10$, a value very far away?
>>> soluzione
The steps give 5.5, then about 3.659, then about 3.196, then about 3.1625: the method converges from far away too, but the first steps gain little, because the formula $e^2/(2x)$ roughly halves the error as long as the error is large. A good initial estimate, obtained with perfect squares, saves the slowest steps.
:::

::: esercizio [blocco] Temperature and sound [medio]
If the absolute temperature increases by 4%, by how much does the speed of sound increase?
>>> soluzione
The speed is proportional to $\sqrt T$, so it is multiplied by $\sqrt{1.04}\approx1.0198$: it increases by about 2%, that is about half the percentage increase of the temperature. Anyone who answers 4% treats the speed as proportional to the temperature, forgetting the root.
:::
