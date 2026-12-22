---
id: m02
titolo: An eclipse over the Lomar Station
sottotitolo: An applied chapter on the derivative, starting from the temperature of a sensor during an eclipse; average and instantaneous rates, the tangent as the best linear approximation, the rules of differentiation and the chain rule, the mean value theorem that unmasks a wrong measurement, the second derivative and the error of the tangent
tipo: capitolo
livello: applica
minuti: 50
luogo: sito:stazione
concetti: derivative as linear approximation; differentiation rules and chain rule; mean value theorem and estimates; second derivative and convexity; Taylor's formula and order of the error
fonti: Matematica di base, course book, advanced topic P04 “Limiti, variazione e accumulazione”, paragraphs “La derivata come parte lineare della variazione” and “Dalla pendenza locale a un controllo su un intervallo”, and problem AV-P04.04; Stefan–Boltzmann law for the power radiated by a black body; the model of the sensor’s temperature is invented
---
## A plate beneath the moon {#piastra}

The Statio tempestatum Lomar is automatic, and the technicians of the colony {{colonia}} visit it once a month. At ground level it records a mean temperature of {{Tc|0}} degrees and a pressure of {{pBar|2}} bar; without the greenhouse effect of the atmosphere the temperature would be about 18 degrees lower. Among its instruments there is a blackened metal plate, exposed to the light of the star, whose temperature closely follows the energy received. During an eclipse the moon covers the star, and the plate cools. Eclipses are short and happen only when the moon passes exactly between the star and the station, and this is why their data are valuable: they show how the plate responds when the source of energy is suddenly taken away.

Gilberta Mazzocchi brings to class the recordings of the last eclipse. In the half hour after the beginning of the darkening, the temperature of the plate, in degrees, is well described by the polynomial
$$T(t)=86-0.3\,t+0.005\,t^2,\qquad 0\le t\le30,$$
with $t$ in minutes. The values calculated are 86 at the beginning, 83.5 after ten minutes, 82 after twenty and 81.5 after thirty. Ninfa Bellagamba asks how fast the plate was cooling at the instant when the eclipse began.

## From the average rate to the instantaneous one {#derivata}

In the first ten minutes the temperature fell by 2.5 degrees: the average rate of change is $-0.25$ degrees per minute. Over a shorter interval, from 0 to $h$, the ratio is
$$\frac{T(h)-T(0)}{h}=\frac{-0.3\,h+0.005\,h^2}{h}=-0.3+0.005\,h.$$
With $h=1$ we obtain $-0.295$, with $h=0.1$ we obtain $-0.2995$. The factor $h$ is cancelled before passing to the limit, and when $h$ tends to zero the ratio tends to $-0.3$. This limit is the derivative, $T'(0)=-0.3$ degrees per minute: the instantaneous rate of cooling at the beginning of the eclipse. Its units are those of the quantity divided by those of time.

In general the derivative of $f$ at $a$ is the limit, when it exists, of $\bigl(f(a+h)-f(a)\bigr)/h$ for $h\to0$, and the line $y=f(a)+f'(a)(x-a)$ is the tangent. Gilberta insists on a more useful reading: the derivative is the linear part of the change. We can write
$$f(a+h)=f(a)+f'(a)\,h+r(h),$$
where the remainder $r(h)$ becomes negligible with respect to $h$ when $h$ tends to zero. For the plate the tangent at $t=0$ is $86-0.3\,t$, and the remainder is exactly $0.005\,t^2$: after two minutes the tangent is wrong by two hundredths of a degree, after twenty minutes by two degrees. Near the point of contact no other line approximates better. Ninfa notes that the absolute value function, continuous at zero, has no tangent there, because the ratios are 1 from the right and $-1$ from the left. A differentiable function is continuous, and continuity alone is not enough to have a derivative.

## Derivatives from data {#differenze}

Ninfa points out that the station knows nothing of the polynomial, because it records one temperature a minute, and the polynomial was obtained afterwards, by fitting it to the data. How is a derivative estimated from a table of values? Gilberta proposes using difference quotients with the smallest step available. For minute 10, the forward quotient uses the values at minutes 10 and 11, 83.500 and 83.305, and gives $-0.195$ degrees per minute. The central quotient uses the values at minutes 9 and 11, 83.705 and 83.305, divides the difference by 2 and gives $-0.200$. The true derivative is $T'(10)=-0.3+0.1=-0.2$: the central quotient is exact, the forward one is wrong by five thousandths.

Gilberta explains the difference with the error of the tangent. In the forward quotient an error proportional to the step is left, because the curvature of the graph is not compensated. In the central quotient the two errors, one on the right and one on the left, compensate each other almost completely, and an error proportional to the square of the step is left. For a polynomial of second degree that error is zero.

Tarcisio adds a practical warning. The sensor measures the temperature with a precision of one hundredth of a degree. If readings one second apart were used, an error of one hundredth divided by a sixtieth of a minute would produce an error of 0.6 degrees per minute on the derivative, twice the initial derivative. Reducing the step decreases the error of the method and increases the one due to the noise of the measurements, and the best choice lies in the middle. For the Lomar station, one minute is a good compromise.

## Rules and chain {#regole}

The rules of differentiation turn linear approximation into operations. The derivative of a sum is the sum of the derivatives; for the product we have $(uv)'=u'v+uv'$, for the quotient $(u/v)'=(u'v-uv')/v^2$ where $v$ does not vanish. From here it follows that $(x^n)'=n\,x^{n-1}$, and with two fundamental limits we obtain $(\sin x)'=\cos x$ with angles in radians, $(e^x)'=e^x$ and $(\ln x)'=1/x$. For the plate, $T'(t)=-0.3+0.01\,t$.

Tarcisio Pignatelli, who installed the plate, asks by how much the power it radiates falls. By the Stefan–Boltzmann law a black body radiates, for every square metre, $P=\sigma\,\Theta^4$, where $\Theta$ is the absolute temperature in kelvin and $\sigma\approx5.67\cdot10^{-8}$ W m⁻² K⁻⁴. At the beginning of the eclipse $\Theta=359.15$ K, and the plate radiates about 943 W per square metre. The power depends on time through the temperature, and its derivative follows the chain rule: if $g$ is differentiable at $a$ and $f$ at $g(a)$,
$$(f\circ g)'(a)=f'\bigl(g(a)\bigr)\,g'(a).$$
Here $dP/dt=4\sigma\Theta^3\cdot d\Theta/dt$. The first factor is about 10.5 W m⁻² K⁻¹, the second $-0.3$ K per minute, because a change of one degree Celsius is a change of one kelvin. The power radiated falls by about 3.2 W per square metre every minute. Ninfa observes that the factor $4\sigma\Theta^3$ grows with the temperature: the same cooling of one degree per minute would take away much more power from incandescent lava.

## A measurement that cannot be true {#valormedio}

In the station’s data there is an anomaly: between minute 12 and minute 13 the register shows a fall of 2 degrees. Gilberta shows how to exclude it without new measurements. The mean value theorem states that, if $f$ is continuous on $[a,b]$ and differentiable in the interior, there is a point $c$ between $a$ and $b$ at which
$$f'(c)=\frac{f(b)-f(a)}{b-a}.$$
The slope of the secant is reached by a tangent at an intermediate point. The theorem guarantees that the point $c$ exists, and leaves open the question of where it lies: for a parabola it is the midpoint of the interval, for other functions it may be closer to one of the ends, and there may be several points with the same slope. For the estimate that follows, however, it is enough to know that it exists. In the first ten minutes the secant has slope $-0.25$, and indeed $T'(c)=-0.3+0.01\,c=-0.25$ for $c=5$.

The practical consequence is an estimate. If on an interval $|f'|\le K$, then $|f(y)-f(x)|\le K\,|y-x|$. For the plate, $|T'(t)|\le0.3$ throughout the half hour, and so in one minute the temperature changes by at most 0.3 degrees. A fall of 2 degrees in one minute is incompatible with a plate that follows that model: Tarcisio checks and finds an oxidised contact in the sensor’s cable, which at every gust of wind produced a jump in the reading.

Two criteria also follow from the theorem. If $f'>0$ on an interval, $f$ is strictly increasing; if $f'$ is identically zero, $f$ is constant. Ninfa notes that the derivative of the plate’s temperature is negative until minute 30: the temperature falls for the whole half hour.

## The slope that changes {#seconda}

The derivative can be differentiated in its turn. The second derivative measures how the slope changes; for a position it is the acceleration. For the plate $T''(t)=0.01$, positive: the slope grows, from $-0.3$ towards zero, and the graph is convex, curved upwards. At minute 30 the derivative vanishes and the second derivative is positive: it is a minimum. The minimum temperature is $T(30)=81.5$ degrees, when the darkening is greatest and the light begins to return.

Olimpia Sbaraglia, the volcanologist of the outpost, reads convexity in physical terms. At the beginning of the eclipse the plate is much hotter than the darkened surroundings and loses energy quickly; as it cools the difference decreases, the loss slows down, and the slope approaches zero. If the eclipse lasted longer, the temperature would go on falling more and more slowly towards an equilibrium value, and a polynomial of second degree would stop describing it: after minute 30 the parabola rises again, while the plate in the dark would go on cooling. The model holds in the interval in which it was fitted to the data, and its positive second derivative describes the slowing of the cooling well only there.

Gilberta connects the second derivative with the error of the tangent. If $f$ has a continuous second derivative between $a$ and $x$, there is an intermediate point $\xi$ with
$$f(x)=f(a)+f'(a)(x-a)+\tfrac12 f''(\xi)(x-a)^2,$$
and if $|f''|\le M$ the error of the tangent is at most $M\,(x-a)^2/2$. For the plate $M=0.01$, and the estimate gives precisely $0.005\,t^2$. Doubling the distance from the point of contact the error becomes four times as large: we say that the error is of the order of $h^2$, and we write $O(h^2)$. Ninfa asks what happens with a very small $h$: with a tenth of a minute the error is five hundred-thousandths of a degree, far below the precision of the sensor.

## Check questions {#controllo}

::: esercizio A derivative from the definition [base]
Work out from the definition the derivative of $f(x)=x^3-x-1$ at the point $a$.
>>> soluzione
$f(a+h)-f(a)=3a^2h+3ah^2+h^3-h$. Dividing by $h$: $3a^2+3ah+h^2-1$, which tends to $3a^2-1$.
:::

::: esercizio The chain [base]
Work out the derivative of $(1+x^2)^5$ and that of $\ln(1+x^2)$.
>>> soluzione
$5(1+x^2)^4\cdot2x=10x(1+x^2)^4$ and $\frac{2x}{1+x^2}$.
:::

::: esercizio An estimate with the mean value [medio]
Show that $|\ln(1+y^2)-\ln(1+x^2)|\le|y-x|$ for all real $x$ and $y$.
>>> soluzione
The derivative $2x/(1+x^2)$ has absolute value at most 1, because $1+x^2-2|x|=(1-|x|)^2\ge0$. By the mean value theorem the difference of the values is at most 1 times the distance of the inputs.
:::

::: esercizio A central quotient [medio]
With the values of the model at minutes 19 and 21, estimate the derivative at minute 20 with the central quotient and compare it with $T'(20)$.
>>> soluzione
$T(19)=86-5.7+1.805=82.105$ and $T(21)=86-6.3+2.205=81.905$. The central quotient is $(81.905-82.105)/2=-0.1$, equal to $T'(20)=-0.3+0.2=-0.1$.
:::
