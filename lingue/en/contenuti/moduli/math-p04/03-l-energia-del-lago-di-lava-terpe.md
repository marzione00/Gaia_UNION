---
id: m03
titolo: The energy of the Lacus ignis Terpe
sottotitolo: An advanced chapter on accumulation, starting from a lava lake that radiates and becomes covered with crust; sums of rectangles and the Riemann integral, volumes calculated by sections, the fundamental theorem of calculus, substitution and integration by parts, and the differential equations that describe a crust that thickens and a surface that cools
tipo: capitolo
livello: approfondisci
minuti: 55
luogo: raro:lava
concetti: Riemann sums and integral; fundamental theorem of calculus; substitution and integration by parts; first-order differential equations; separable equations, existence and uniqueness; exponential and composition law
fonti: Matematica di base, course book, advanced topic P04 “Limiti, variazione e accumulazione”, paragraphs “Rettangoli, sezioni e integrale di Riemann”, “Il teorema fondamentale e le primitive” and “Quando l’incognita è una funzione del tempo”, and problems AV-P04.06, AV-P04.07 and AV-P04.09; Stefan–Boltzmann law; growth of a crust by heat conduction proportional to the square root of time; the constants of the models are invented
---
## A lake that radiates {#lago}

The Lacus ignis Terpe occupies the bottom of a pit crater about ten metres deep, and is little more than fifty metres wide. Its surface cools in plates of dark crust, which the convection of the lava beneath pushes, breaks and sinks; in the fractures between one plate and the next the lava stays incandescent. A lake like this stays liquid for years only if magma goes on rising and sinking back in the conduit that feeds it. Olimpia Sbaraglia, the volcanologist of the Excubitorium Lolo, has been observing it for years, and brings a question to Gilberta Mazzocchi’s class: how much energy does the lake lose, and how does this loss change when a fracture opens and then closes again?

At about 1130 degrees, that is about 1400 kelvin, a square metre of uncovered lava radiates, by the Stefan–Boltzmann law, about 218 kW, almost twenty-five times the power that the light of the star brings to a square metre of the planet. If the power stayed constant, the energy radiated would be the product of the power and the time. But a newly opened fracture soon becomes covered with crust, and its power falls minute after minute. To add up a quantity that varies a new operation is needed.

## Rectangles beneath a curve {#somme}

Gilberta starts from a case in which the result can be checked: the area under the parabola $y=x^2$ between 0 and 1. The interval is divided into $n$ equal parts and two families of rectangles are built. The lower ones have as height the value of the function at the left end of every part, the upper ones the value at the right end. Since the function increases, the former lie beneath the curve and the latter cover it:
$$L_n=\frac1n\sum_{k=0}^{n-1}\Bigl(\frac kn\Bigr)^2,\qquad U_n=\frac1n\sum_{k=1}^{n}\Bigl(\frac kn\Bigr)^2.$$
The difference between the two sums is exactly $1/n$, because all the intermediate terms appear in both and only the last upper rectangle and the first lower one are left. Using the formula for the sum of the first $n$ squares, which is proved by induction, we find
$$U_n=\frac13+\frac1{2n}+\frac1{6n^2},$$
which tends to $\tfrac13$, and so does $L_n$. The area is squeezed between two sequences with the same limit: it is $\tfrac13$. Ninfa Bellagamba notes that with ten parts the uncertainty is a tenth, with a thousand a thousandth: the tolerance is chosen first, and the number of parts afterwards.

In general, for a function bounded on $[a,b]$ we divide the interval into parts, we choose a point in each, and we add the products of the value of the function at that point and the length of the part. If these Riemann sums approach one same number when the longest part becomes shorter and shorter, however the partitions and the points are chosen, the function is integrable and that number is indicated by $\int_a^b f(x)\,dx$. Functions continuous on a closed and bounded interval are integrable. The integral takes account of sign: where the function is negative the rectangles count negatively. The units accompany the operation: integrating a power in watts with respect to a time in seconds, every term is an energy in joules.

::: figura calcolo-math-p04
{"w":560,"h":360,"items":[{"t":"poly","pts":[[52,320],[52,317.3],[97.85,317.3],[97.85,320]],"c":"force","w":1.4},{"t":"poly","pts":[[97.85,320],[97.85,309.19],[143.7,309.19],[143.7,320]],"c":"force","w":1.4},{"t":"poly","pts":[[97.85,320],[143.7,320],[143.7,317.3],[97.85,317.3]],"c":"body","w":1,"fill":1,"close":1},{"t":"poly","pts":[[143.7,320],[143.7,295.67],[189.55,295.67],[189.55,320]],"c":"force","w":1.4},{"t":"poly","pts":[[143.7,320],[189.55,320],[189.55,309.19],[143.7,309.19]],"c":"body","w":1,"fill":1,"close":1},{"t":"poly","pts":[[189.55,320],[189.55,276.74],[235.4,276.74],[235.4,320]],"c":"force","w":1.4},{"t":"poly","pts":[[189.55,320],[235.4,320],[235.4,295.67],[189.55,295.67]],"c":"body","w":1,"fill":1,"close":1},{"t":"poly","pts":[[235.4,320],[235.4,252.41],[281.25,252.41],[281.25,320]],"c":"force","w":1.4},{"t":"poly","pts":[[235.4,320],[281.25,320],[281.25,276.74],[235.4,276.74]],"c":"body","w":1,"fill":1,"close":1},{"t":"poly","pts":[[281.25,320],[281.25,222.67],[327.09,222.67],[327.09,320]],"c":"force","w":1.4},{"t":"poly","pts":[[281.25,320],[327.09,320],[327.09,252.41],[281.25,252.41]],"c":"body","w":1,"fill":1,"close":1},{"t":"poly","pts":[[327.09,320],[327.09,187.52],[372.94,187.52],[372.94,320]],"c":"force","w":1.4},{"t":"poly","pts":[[327.09,320],[372.94,320],[372.94,222.67],[327.09,222.67]],"c":"body","w":1,"fill":1,"close":1},{"t":"poly","pts":[[372.94,320],[372.94,146.96],[418.79,146.96],[418.79,320]],"c":"force","w":1.4},{"t":"poly","pts":[[372.94,320],[418.79,320],[418.79,187.52],[372.94,187.52]],"c":"body","w":1,"fill":1,"close":1},{"t":"poly","pts":[[418.79,320],[418.79,101],[464.64,101],[464.64,320]],"c":"force","w":1.4},{"t":"poly","pts":[[418.79,320],[464.64,320],[464.64,146.96],[418.79,146.96]],"c":"body","w":1,"fill":1,"close":1},{"t":"poly","pts":[[464.64,320],[464.64,49.63],[510.49,49.63],[510.49,320]],"c":"force","w":1.4},{"t":"poly","pts":[[464.64,320],[510.49,320],[510.49,101],[464.64,101]],"c":"body","w":1,"fill":1,"close":1},{"t":"arrow","p":[48,320,552,320],"c":"ax","w":1.4,"head":9},{"t":"arrow","p":[52,324,52,14],"c":"ax","w":1.4,"head":9},{"t":"text","p":[552,354],"s":"x","c":"ax","size":13,"a":"end"},{"t":"text","p":[61,22],"s":"y","c":"ax","size":13,"a":"start"},{"t":"line","p":[143.7,320,143.7,325],"c":"ax"},{"t":"text","p":[143.7,339],"s":"0.2","c":"muted","size":12,"a":"middle"},{"t":"line","p":[235.4,320,235.4,325],"c":"ax"},{"t":"text","p":[235.4,339],"s":"0.4","c":"muted","size":12,"a":"middle"},{"t":"line","p":[327.09,320,327.09,325],"c":"ax"},{"t":"text","p":[327.09,339],"s":"0.6","c":"muted","size":12,"a":"middle"},{"t":"line","p":[418.79,320,418.79,325],"c":"ax"},{"t":"text","p":[418.79,339],"s":"0.8","c":"muted","size":12,"a":"middle"},{"t":"line","p":[510.49,320,510.49,325],"c":"ax"},{"t":"text","p":[510.49,339],"s":"1","c":"muted","size":12,"a":"middle"},{"t":"line","p":[47,184.81,52,184.81],"c":"ax"},{"t":"text","p":[43,188.81],"s":"0.5","c":"muted","size":12,"a":"end"},{"t":"line","p":[47,49.63,52,49.63],"c":"ax"},{"t":"text","p":[43,53.63],"s":"1","c":"muted","size":12,"a":"end"},{"t":"poly","pts":[[52,320],[57.25,319.96],[62.49,319.86],[67.74,319.68],[72.99,319.43],[78.24,319.11],[83.48,318.73],[88.73,318.26],[93.98,317.73],[99.22,317.13],[104.47,316.46],[109.72,315.72],[114.97,314.9],[120.21,314.02],[125.46,313.06],[130.71,312.03],[135.95,310.93],[141.2,309.77],[146.45,308.53],[151.7,307.22],[156.94,305.84],[162.19,304.38],[167.44,302.86],[172.68,301.27],[177.93,299.6],[183.18,297.87],[188.43,296.06],[193.67,294.18],[198.92,292.24],[204.17,290.22],[209.42,288.13],[214.66,285.97],[219.91,283.74],[225.16,281.44],[230.4,279.06],[235.65,276.62],[240.9,274.11],[246.15,271.52],[251.39,268.87],[256.64,266.14],[261.89,263.34],[267.13,260.47],[272.38,257.53],[277.63,254.52],[282.88,251.44],[288.12,248.29],[293.37,245.07],[298.62,241.78],[303.86,238.41],[309.11,234.98],[314.36,231.47],[319.61,227.89],[324.85,224.25],[330.1,220.53],[335.35,216.74],[340.59,212.88],[345.84,208.95],[351.09,204.95],[356.34,200.87],[361.58,196.73],[366.83,192.52],[372.08,188.23],[377.32,183.88],[382.57,179.45],[387.82,174.95],[393.07,170.38],[398.31,165.75],[403.56,161.04],[408.81,156.26],[414.05,151.4],[419.3,146.48],[424.55,141.49],[429.8,136.43],[435.04,131.29],[440.29,126.08],[445.54,120.81],[450.78,115.46],[456.03,110.04],[461.28,104.55],[466.53,98.99],[471.77,93.36],[477.02,87.66],[482.27,81.89],[487.52,76.05],[492.76,70.13],[498.01,64.15],[503.26,58.09],[508.5,51.97],[513.75,45.77],[519,39.5],[524.25,33.16]],"c":"force2","w":2.4},{"t":"text","p":[84.09,87.48],"s":"upper sum 0.385","c":"force","size":13,"a":"start"},{"t":"text","p":[84.09,114.52],"s":"lower sum 0.285","c":"muted","size":13,"a":"start"},{"t":"text","p":[84.09,141.56],"s":"y = x²","c":"force2","size":13,"a":"start"}]}
---
The lower and upper sums of $y=x^2$ on $[0;1]$ with ten parts. The difference between the two is exactly 0.1, and the area, $\tfrac13$, lies in between.
:::

## Volumes by sections {#sezioni}

Before returning to energy, Olimpia asks how much volume the crater would hold if the lava withdrew. Gilberta uses Cavalieri’s principle: a solid is divided into thin layers, and every layer is approximated by a prism with base equal to the section and height equal to the thickness. The volume is the integral of the area of the sections. With a radius of 27 m and a depth of 11 m, the shape matters a great deal. A cylindrical pit, with sections all equal, would hold about 25,200 m³. A crater in the shape of a cone, with sections of radius proportional to the distance from the bottom and area proportional to its square, would hold a third of that, about 8400 m³: it is the factor $\tfrac13$ of the parabola, which returns because the area of the sections grows like a square. A bowl shape, with the area of the sections proportional to the distance from the bottom, would hold half, about 12,600 m³. Olimpia concludes that, to estimate the volume of the crater, measuring the profile of the walls matters more than measuring its depth with precision.

## Accumulating and differentiating {#fondamentale}

Gilberta defines the accumulation function $A(x)=\int_a^x f(t)\,dt$, the area accumulated from $a$ to $x$. For a small increment $h$, the difference $A(x+h)-A(x)$ is the area of a thin strip beneath the curve between $x$ and $x+h$; divided by $h$, it gives the average height of the strip, which by the continuity of $f$ tends to $f(x)$. It is the first part of the fundamental theorem of calculus:
$$A'(x)=f(x).$$
The rate at which the accumulated area grows is the value of the function at the point where we are accumulating.

A primitive of $f$ is a function $F$ with $F'=f$. Two primitives on the same interval differ by a constant, because their difference has zero derivative; since $A$ too is a primitive, the second part of the theorem follows:
$$\int_a^b f(x)\,dx=F(b)-F(a).$$
For the parabola, $x^3/3$ is a primitive of $x^2$, and the integral between 0 and 1 is $\tfrac13$, the same number obtained with the rectangles. Ninfa observes that two very different roads, a sum of infinitely many thinner and thinner rectangles and a simple difference of two values, arrive at the same result, and that precisely this is the content of the theorem.

## The energy of a fracture {#frattura}

Now Olimpia can answer her question. When a fracture opens, its incandescent surface radiates at first 218 kW per square metre; as the crust forms the power falls, and a simple model, fitted to her measurements, describes it as $P(t)=P_0\,e^{-t/\tau}$, with $P_0=218$ kW and a characteristic time $\tau$ of about three minutes. The energy radiated by a square metre in the first $T$ seconds is
$$E=\int_0^T P_0\,e^{-t/\tau}\,dt=P_0\,\tau\,\bigl(1-e^{-T/\tau}\bigr),$$
because $-\tau e^{-t/\tau}$ is a primitive of $e^{-t/\tau}$. With $\tau=180$ s, in ten minutes the fracture radiates about 38 MJ per square metre; waiting for ever, at most $P_0\,\tau\approx39$ MJ. Ninfa asks how an endless accumulation can have a finite result. Gilberta answers that the integral over an unbounded interval is defined as the limit of the integrals over longer and longer intervals, and here the limit exists because the power falls fast enough; for a power that fell like $1/t$, the integral would grow like the logarithm of time, without limit.

The rules of differentiation suggest two techniques of integration. From the chain rule comes substitution: for example $\int_0^1 2x\,e^{x^2}dx=e-1$, because $e^{x^2}$ has derivative $2x\,e^{x^2}$. From the product rule comes integration by parts: $\int_0^1 x\,e^x dx=\bigl[x\,e^x\bigr]_0^1-\int_0^1 e^x dx=1$. Gilberta recommends checking every primitive by differentiating it, the simplest and safest verification.

## A crust that thickens {#equazioni}

Olimpia passes to another question: how fast does the crust of a plate thicken? The heat of the lava beneath crosses the crust by conduction, and the thicker the crust, the smaller the flow. The lava that solidifies at the base is proportional to the heat that manages to get out, and so the rate of growth of the thickness $h$ is inversely proportional to the thickness itself:
$$h'(t)=\frac{k}{h(t)}.$$
It is a differential equation: the unknown is a function, and the law links the function to its derivative. Gilberta solves it by separating the variables: $h\,h'=k$, and the left-hand side is the derivative of $h^2/2$. So $h^2=h_0^2+2kt$. Starting from zero thickness, $h(t)=\sqrt{2kt}$: the thickness grows like the square root of time. With the constant of Olimpia’s model, $k=2$ cm² per minute, after an hour the crust is about 15 cm thick, after four hours about 31 cm. To double the thickness a time four times as long is needed. Ninfa checks the solution by differentiating it: the derivative of $\sqrt{2kt}$ is $k/\sqrt{2kt}=k/h$.

The growth of the lake’s plates has an end: they become heavy, break and sink, and the surface starts again. Olimpia adds that the square-root law holds for many phenomena in which a quantity grows by diffusion of heat or matter.

## Existence, uniqueness and limits {#unicita}

For the surface of a newly formed plate Olimpia uses another law: the temperature $y$ approaches the equilibrium one $b$ at a rate proportional to the distance, $y'=-k\,(y-b)$. The solution with initial temperature $y_0$ is $y(t)=b+(y_0-b)\,e^{-kt}$. Gilberta proves that it is the only one: for any solution, the derivative of $e^{kt}\,(y-b)$ is $e^{kt}\bigl(y'+k\,(y-b)\bigr)=0$, so that product is constant, and its initial value fixes the solution. The proof avoids dividing by $y-b$, and so it does not lose the constant solution $y=b$.

Existence and uniqueness, however, have to be proved case by case. The equation $y'=y^2$ with $y(0)=1$ has the solution $y=1/(1-t)$, which diverges when $t$ approaches 1: a unique solution may cease to exist in a finite time. The equation $y'=2\sqrt{|y|}$ with $y(0)=0$ has instead infinitely many solutions: the function that is always zero, and every function that stays zero up to an instant $a$ and then is $(t-a)^2$. A theorem guarantees a single solution, at least for a while, when the law varies regularly enough with respect to $y$; the square root near zero grows too fast to satisfy that condition. Ninfa concludes that a formula found by calculation should always be compared with the interval of time in which it makes sense.

## Check questions {#controllo}

::: esercizio Accumulation with sign [base]
Let $A(x)=\int_0^x(2t-1)\,dt$ for $0\le x\le1$. Work out $A$, its derivative and its minimum.
>>> soluzione
$A(x)=x^2-x$, $A'(x)=2x-1$. The minimum is at $x=\tfrac12$, where $A=-\tfrac14$. At the end points $A(0)=A(1)=0$: the negative and positive parts compensate each other.
:::

::: esercizio Substitution and parts [medio]
Work out $\int_0^1 2x\cos(x^2)\,dx$ and $\int_0^1 x\,e^{2x}dx$, checking the primitives.
>>> soluzione
The first is $\sin1\approx0.841$, because $\sin(x^2)$ has derivative $2x\cos(x^2)$. For the second, a primitive is $\tfrac{x}{2}e^{2x}-\tfrac14e^{2x}$, whose derivative is $x\,e^{2x}$; the value is $\tfrac{e^2}{4}+\tfrac14\approx2.10$.
:::

::: esercizio A lost solution [avanzato]
Solve $y'=-2y^2$ with $y(0)=1$ and find a solution that would be lost by dividing by $y^2$.
>>> soluzione
Separating, $-1/y=-2t-1$, that is $y=1/(1+2t)$, defined for $t>-\tfrac12$. The function that is always zero solves the equation, and dividing by $y^2$ would lose it.
:::

::: esercizio The crust in a day [medio]
With the model $h=\sqrt{2kt}$ and $k=2$ cm² per minute, how thick is the crust after a day? How long does it take to reach a metre?
>>> soluzione
A day is 1440 minutes: $h=\sqrt{5760}\approx76$ cm. For $h=100$ cm we need $t=h^2/(2k)=10{,}000/4=2500$ minutes, almost 42 hours.
:::
