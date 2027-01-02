---
unit: integrali-propri-e-impropri-2
titolo: The fundamental theorem of calculus
sottotitolo: Accumulating and measuring speed are inverse operations
volume: Numerantia, galaxy of mathematics
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## The problem {#problema}

::: problema Relation between distance and speed
On the dashboard there are two instruments. One shows the road travelled, the other the speed. Can someone who sees only the speedometer reconstruct the kilometres? And can someone who sees only the odometer reconstruct the speed? The two questions seem of a different nature: one asks for an infinite sum, the other for the limit of a ratio.
:::

Derivative and integral were born in different centuries, for different problems: tangents on one side, areas on the other. The discovery that each is the inverse of the other turned the calculation of areas from a feat for the few into a routine exercise. In this lesson we see why it is true, what it requires and how much work it saves: the area under $x^2$, which in the previous lesson had needed a formula about squares, is found in one line.

## The idea in words {#idea}

::: idea How fast the area grows
Let the edge of a region under a curve slide to the right. The added area is a thin strip, as high as the curve at that point. Hence the rate at which the area grows is the height of the curve.
:::

It is like a tap filling a graduated tank. The level rises as fast as the water enters: where the tap is wide open the level races, where it is closed it stands still. Whoever reads the tank sees the integral; whoever looks at the tap sees the derivative of the tank. They are two readings of the same phenomenon.

If two tanks always receive the same water, their levels can differ only by what they contained at the start. Here lies the second half of the theorem: to know the area it is enough to have **one** function whose derivative is $f$, any one, and its change between the two ends.

The analogy has two limits.

- A tap can only pour. The function $f$ can be negative, and then the accumulated area decreases, like a tank with the drain open.
- If the tap opens abruptly the level remains continuous, with a corner. At that point the accumulated area exists and has no derivative.

## The guided experiment {#esperimento}

::: previsione Maximum of the integral function
$A(x)$ is the signed area of a curve $f$ from $0$ to $x$. The curve starts positive, crosses the axis at $x=2$ and then stays negative. Where is $A(x)$ largest?
( ) where $f$ is largest
(x) at $x=2$, where $f$ vanishes
( ) at the end of the interval
( ) at $x=0$
>>> esito
As long as $f$ is positive we keep adding, even if less and less. Past $x=2$ we start taking away. The maximum of $A$ is where $f$ goes from positive to negative: it is the same first derivative test, because $f$ is the derivative of $A$.
:::

::: laboratorio funzioni
{"vista":"studio","f":"2*x-x^2/2","x":[0,5],"c":1,"scelte":[{"nome":"area under 2 − t","f":"2*x-x^2/2","x":[0,5],"c":1},{"nome":"area under sin t","f":"1-cos(x)","x":[0,9.42],"c":1.5},{"nome":"area under 1/t, from 1","f":"ln(x)","x":[0.2,6],"c":1}]}
---
Above is the accumulated area $A(x)$, below its derivative, that is the starting curve. Move the point and check the three correspondences: where the lower curve is positive the upper one rises; where it vanishes there is an extremum; where it is highest, the upper one is steepest.
:::

For the sine the accumulated area is $1-\cos x$: it rises to $2$ at $\pi$, returns to $0$ at $2\pi$ and starts again. No rectangle was added to know this: it was enough to recognise that the derivative of $1-\cos x$ is $\sin x$ and that at $0$ it is zero.

## The formalism {#formalismo}

::: definizione Antiderivative and integral function
An **antiderivative** of $f$ is a function $F$ with $F'=f$. The **integral function** of $f$ from $a$ is $A(x)=\int_a^xf(t)\,dt$: to each $x$ it assigns the area accumulated up to there.
:::

::: legge Fundamental theorem of calculus
Let $f$ be continuous on $[a,b]$. Then the integral function is differentiable and $A'(x)=f(x)$. Consequently, if $F$ is any antiderivative of $f$,

$$\int_a^bf(x)\,dx=F(b)-F(a).$$
:::

::: lettura The strip that is added
{"w":412,"h":242,"items":[{"t":"poly","pts":[[63.0,208],[63.0,119.3],[67.9,115.8],[72.9,112.3],[77.8,108.8],[82.7,105.5],[87.7,102.2],[92.6,99.1],[97.5,96.2],[102.4,93.3],[107.4,90.7],[112.3,88.2],[117.2,86.0],[122.2,83.9],[127.1,82.1],[132.0,80.4],[136.9,79.0],[141.9,77.9],[146.8,77.0],[151.7,76.3],[156.7,75.9],[161.6,75.7],[166.5,75.8],[171.5,76.1],[176.4,76.6],[181.3,77.4],[186.2,78.4],[191.2,79.6],[196.1,81.0],[201.0,82.6],[206.0,84.4],[210.9,86.4],[215.8,88.5],[220.8,90.8],[225.7,93.2],[230.6,95.7],[235.6,98.3],[240.5,101.0],[245.4,103.8],[250.3,106.5],[255.3,109.3],[260.2,112.2],[260.2,208]],"close":true,"fill":true,"c":"body","parte":"a"},{"t":"poly","pts":[[260.2,208],[260.2,112.2],[261.1,112.7],[262.0,113.2],[262.9,113.7],[263.8,114.2],[264.7,114.7],[265.6,115.2],[266.5,115.7],[267.4,116.2],[268.3,116.7],[269.2,117.2],[270.1,117.7],[271.0,118.2],[271.9,118.7],[272.8,119.2],[273.7,119.7],[274.6,120.2],[275.5,120.6],[276.4,121.1],[277.3,121.6],[278.2,122.1],[279.1,122.6],[280.0,123.0],[280.9,123.5],[281.8,124.0],[282.7,124.4],[283.6,124.9],[284.5,125.4],[285.4,125.8],[286.3,126.3],[287.2,126.7],[288.1,127.1],[289.0,127.6],[289.9,128.0],[290.8,128.4],[291.7,128.9],[292.6,129.3],[293.5,129.7],[294.4,130.1],[295.3,130.5],[296.2,130.9],[296.2,208]],"close":true,"fill":true,"c":"force","parte":"s"},{"t":"poly","pts":[[260.2,208],[260.2,112.2],[261.1,112.7],[262.0,113.2],[262.9,113.7],[263.8,114.2],[264.7,114.7],[265.6,115.2],[266.5,115.7],[267.4,116.2],[268.3,116.7],[269.2,117.2],[270.1,117.7],[271.0,118.2],[271.9,118.7],[272.8,119.2],[273.7,119.7],[274.6,120.2],[275.5,120.6],[276.4,121.1],[277.3,121.6],[278.2,122.1],[279.1,122.6],[280.0,123.0],[280.9,123.5],[281.8,124.0],[282.7,124.4],[283.6,124.9],[284.5,125.4],[285.4,125.8],[286.3,126.3],[287.2,126.7],[288.1,127.1],[289.0,127.6],[289.9,128.0],[290.8,128.4],[291.7,128.9],[292.6,129.3],[293.5,129.7],[294.4,130.1],[295.3,130.5],[296.2,130.9],[296.2,208]],"close":true,"c":"force","w":2.4,"parte":"s"},{"t":"line","p":[28.2,208,402.3,208],"c":"muted","w":1.4},{"t":"line","p":[34,216.0,34,44.0],"c":"muted","w":1.4},{"t":"poly","pts":[[45.6,132.1],[51.4,127.8],[57.2,123.6],[63.0,119.3],[68.8,115.1],[74.6,111.0],[80.4,107.0],[86.2,103.2],[92.0,99.5],[97.8,96.0],[103.6,92.7],[109.4,89.7],[115.2,86.9],[121.0,84.4],[126.8,82.2],[132.6,80.3],[138.4,78.7],[144.2,77.4],[150.0,76.5],[155.8,75.9],[161.6,75.7],[167.4,75.8],[173.2,76.2],[179.0,77.0],[184.8,78.1],[190.6,79.4],[196.4,81.1],[202.2,83.0],[208.0,85.2],[213.8,87.6],[219.6,90.3],[225.4,93.1],[231.2,96.0],[237.0,99.1],[242.8,102.3],[248.6,105.6],[254.4,108.9],[260.2,112.2],[266.0,115.4],[271.8,118.6],[277.6,121.8],[283.4,124.8],[289.2,127.7],[295.0,130.4],[300.8,132.9],[306.6,135.2],[312.4,137.3],[318.2,139.1],[324.0,140.6],[329.8,141.8],[335.6,142.7],[341.4,143.3],[347.2,143.6],[353.0,143.5],[358.8,143.1],[364.6,142.3],[370.4,141.3],[376.2,139.8],[382.0,138.1],[387.8,136.0],[393.6,133.7]],"c":"ax","w":3},{"t":"text","p":[161.6,158.0],"s":"A(x)","size":20,"c":"force2","i":true,"parte":"a"},{"t":"line","p":[260.2,208,260.2,112.2],"c":"force3","w":3.4,"parte":"f"},{"t":"text","p":[234.2,166.1],"s":"f(x)","size":17,"c":"force3","i":true,"parte":"f"},{"t":"text","p":[63.0,229],"s":"a","size":16,"c":"muted","i":true},{"t":"text","p":[260.2,229],"s":"x","size":16,"c":"ax","i":true},{"t":"text","p":[310.2,229],"s":"x + h","size":16,"c":"force","i":true,"parte":"s"}]}
---
$$\frac{\parte{s}{A(x+h)-A(x)}}h\;\longrightarrow\;\parte{f}{f(x)}\qquad\parte{a}{A(x)=\int_a^xf(t)\,dt}$$

[a] $A(x)$ : the area gathered so far
[s] $A(x+h)-A(x)$ : the new strip, of width $h$
[f] $f(x)$ : divided by its width, the strip leaves its height
:::

The writing $F(b)-F(a)$ is abbreviated to $\big[F(x)\big]_a^b$. The set of all antiderivatives is denoted by $\int f(x)\,dx=F(x)+C$, the **indefinite integral**. The constant $C$ is the initial amount of water in the tank: in the calculation of an area it cancels, in a problem of motion it is the starting position and must be determined.

The theorem can be read in two directions.

| Reading | It says that | It is used to |
|---|---|---|
| from $f$ to $A$ | every continuous function has an antiderivative | define new functions, such as $\int_0^xe^{-t^2}dt$ |
| from $F$ to $f$ | $F(b)-F(a)=\int_a^bF'(x)\,dx$ | reconstruct a total change from a rate |

The second row is the law of every balance: the change of a population, of an electric charge, of an account is the integral of its rate of growth. When the upper end is a function $g(x)$, the chain rule gives $\tfrac d{dx}\int_a^{g(x)}f(t)\,dt=f(g(x))\,g'(x)$.

::: approfondimento Barrow, Newton and Leibniz
Isaac Barrow, Newton's teacher at Cambridge, published in 1670 a geometric theorem linking tangents and areas: for us it is the fundamental theorem, for him it was one curiosity among many. Newton made a method of it around 1666 and showed it to few. Leibniz reached the same ideas on his own in 1675, with the symbols $\int$ and $dx$ that we still use, and was the first to publish, in 1684. A bitter dispute followed: in 1712 the Royal Society, presided over by Newton, decided in Newton's favour with a report written largely by Newton himself. English mathematicians remained faithful for a century to the notation of their champion, which was less handy, and cut themselves off from developments on the continent. Today it is recognised that the two discoveries were independent.
:::

## The proofs {#dimostrazione}

**The integral mean.** If $f$ is continuous on $[x,x+h]$, there is a point $\xi$ of the interval with $\int_x^{x+h}f(t)\,dt=f(\xi)\,h$. Indeed the integral lies between $mh$ and $Mh$, where $m$ and $M$ are the minimum and the maximum of $f$ on the stretch; divided by $h$ it is a number between $m$ and $M$, and by the intermediate value theorem $f$ attains it.

**The derivative of the area.** $\tfrac{A(x+h)-A(x)}h=\tfrac1h\int_x^{x+h}f(t)\,dt=f(\xi)$. For $h\to0$ the point $\xi$ is squeezed towards $x$, and by continuity $f(\xi)\to f(x)$. The case $h<0$ is identical. $\square$

**The formula for calculation.** If $F'=f=A'$, the difference $F-A$ has zero derivative on an interval, hence it is constant by the mean value theorem. Then $F(b)-F(a)=A(b)-A(a)=\int_a^bf-0$. $\square$

## Worked examples {#esempi}

::: esempio Elementary definite integrals
Calculate $\int_0^1x^2dx$, $\int_0^\pi\sin x\,dx$, $\int_1^e\tfrac{dx}x$.

**The parabola.** $\left[\tfrac{x^3}3\right]_0^1=\tfrac13$, the number of Archimedes.

**The sine.** $\big[-\cos x\big]_0^\pi=-(-1)+1=2$: an arch of a sine wave has a whole number as area.

**The hyperbola.** $\big[\ln x\big]_1^e=1$. The number $e$ can be defined in this way: the point at which the area under $\tfrac1x$, starting from $1$, reaches one.
:::

::: esempio Work of a spring and of a gas
A spring with constant $200$ N/m is stretched by $5$ cm. One mole of gas at $300$ K doubles in volume at constant temperature. What are the two works?

**The spring.** The force is $kx$ and grows along the way: $W=\int_0^{0.05}200\,x\,dx=\left[100x^2\right]_0^{0.05}=0.25$ J.

**The gas.** The pressure is $\tfrac{nRT}V$ and falls: $W=\int_V^{2V}\tfrac{nRT}v\,dv=nRT\ln2=8.314\cdot300\cdot0.693=1729$ J.

**The comparison.** In both cases “force times displacement” is the height times the base of a strip, and the antiderivative does the sum.
:::

::: esempio Braking distance
A car at $25$ m/s brakes, losing $5$ m/s every second. In what distance does it stop?

**The speed.** $v(t)=25-5t$, zero after $5$ s.

**The distance.** $\int_0^5(25-5t)\,dt=\left[25t-\tfrac52t^2\right]_0^5=62.5$ m. With twice the initial speed the seconds double and the metres are multiplied by four: $250$ m.
:::

The program accumulates the area under $\cos t$ strip after strip, then numerically differentiates what it has obtained and finds the starting curve again.

```python There and back
from math import cos, sin

h = 0.001
A = [0.0]
for k in range(4000):
    A.append(A[-1] + cos((k + 0.5) * h) * h)

print("  x    area     sin x    slope     cos x")
for x in (0.5, 1.0, 2.0, 3.0):
    k = round(x / h)
    slope = (A[k + 1] - A[k - 1]) / (2 * h)
    print(f"{x:.1f}  {A[k]:.5f}  {sin(x):.5f}  {slope:+.5f}  {cos(x):+.5f}")
>>> uscita
  x    area     sin x    slope     cos x
0.5  0.47943  0.47943  +0.87758  +0.87758
1.0  0.84147  0.84147  +0.54030  +0.54030
2.0  0.90930  0.90930  -0.41615  -0.41615
3.0  0.14112  0.14112  -0.98999  -0.98999
```

The second and third columns coincide, and so do the fourth and fifth: accumulating and then measuring the rate leads back to the starting point.

## Common mistakes {#errori}

::: errore Formula applied across a singularity
$\int_{-1}^1\tfrac{dx}{x^2}$ with the formula would give $\left[-\tfrac1x\right]_{-1}^1=-2$, a negative number for a positive function. At $0$ the function is unbounded and the theorem is silent. Before applying it we check continuity over the whole interval, end points included; the last lesson of the station treats the cases in which it is missing.
:::

::: errore Variable of integration and limit
In $\int_0^xf(x)\,dx$ the same $x$ is both fixed and moving. We write $\int_0^xf(t)\,dt$.
:::

::: errore Omission of the constant of integration
From $v(t)=9.8\,t$ it follows that $s(t)=4.9\,t^2+C$. If the fall starts from a height of $20$ m, $C$ and the direction of the axis decide the answer.
:::

## Exercises {#esercizi}

::: esercizio Integrals of powers [base]
Calculate $\int_1^4\sqrt x\,dx$ and $\int_0^2(3x^2-4x+1)\,dx$.
>>> soluzione
**The root.** $\left[\tfrac23x^{3/2}\right]_1^4=\tfrac23(8-1)=\tfrac{14}3$.
---
**The polynomial.** $\big[x^3-2x^2+x\big]_0^2=8-8+2=2$.
:::

::: esercizio Mean value of an alternating current [base]
A current is $i(t)=I\sin t$. Find its mean over half a period, from $0$ to $\pi$, and over a whole period.
>>> soluzione
**Half a period.** $\tfrac1\pi\int_0^\pi I\sin t\,dt=\tfrac{2I}\pi\approx0.637\,I$.
---
**The whole period.** The integral is zero, and zero is the mean: the charge that goes forward comes back.
:::

::: esercizio Derivative with a variable limit [medio]
Differentiate $G(x)=\int_0^{x^2}\sin t\,dt$ in two ways: with the chain rule and by first calculating the integral.
>>> soluzione
**The chain.** $G'(x)=\sin(x^2)\cdot2x$.
---
**The direct calculation.** $G(x)=1-\cos(x^2)$, with derivative $2x\sin(x^2)$. At $x=1$ both give $1.683$.
:::

::: esercizio Area between two curves [medio]
Find the area of the bounded region between $y=x^3$ and $y=x$.
>>> soluzione
**The meeting points.** $x^3=x$ for $x=-1,0,1$. Between $0$ and $1$ the line is above, between $-1$ and $0$ the cubic is.
---
**One half.** $\int_0^1(x-x^3)\,dx=\tfrac12-\tfrac14=\tfrac14$.
---
**The total.** By symmetry the other half is equal: $\tfrac12$. Integrating $x-x^3$ from $-1$ to $1$ without dividing would give zero.
:::

::: esercizio Integral definition of the logarithm [avanzato]
Define $L(x)=\int_1^x\tfrac{dt}t$ for $x>0$. Using only the fundamental theorem show that $L(ab)=L(a)+L(b)$.
>>> soluzione
**A derivative.** With $a$ fixed, $\tfrac d{dx}L(ax)=\tfrac1{ax}\cdot a=\tfrac1x=L'(x)$.
---
**The constant.** The two functions have the same derivative, hence $L(ax)=L(x)+C$. At $x=1$ we find $C=L(a)$, because $L(1)=0$.
---
**The result.** With $x=b$: $L(ab)=L(a)+L(b)$. The property that made logarithms famous is written in the area under the hyperbola.
:::

## Did you get it? {#domande}

::: domanda Derivative of the integral function
$A(x)=\int_2^x\sqrt{1+t^3}\,dt$. What is $A'(2)$?
( ) $0$ | Zero is $A(2)$, because the interval is empty. The slope is something else.
(x) $3$ | $A'(x)=\sqrt{1+x^3}$, and at $2$ it gives $\sqrt9$. A formula for $A$ is unnecessary.
( ) It cannot be known, because there is no elementary antiderivative. | The theorem ensures that $A$ is an antiderivative, elementary or otherwise.
:::

::: domanda Antiderivatives differing by a constant
One student finds $\sin^2x$, another $-\cos^2x$ as an antiderivative of $2\sin x\cos x$. Who is right?
( ) Only the first. | Differentiate the second: $2\cos x\sin x$.
( ) Neither. | Both derivatives give the required function.
(x) Both. | They differ by a constant: $\sin^2x-(-\cos^2x)=1$.
:::

::: domanda Interpretation of a growth integral
A population grows at the rate $r(t)$ individuals per year. What does $\int_0^{10}r(t)\,dt$ represent?
( ) The population after ten years. | The initial value is missing.
(x) By how many individuals it has changed in ten years. | It is $P(10)-P(0)$, the total change.
( ) The mean rate of growth. | For that we divide again by ten.
:::

## Summary and links {#sintesi}

::: sintesi What to take away
- The accumulated area grows at the rate of the height: $A'(x)=f(x)$.
- An area is calculated with any antiderivative: $F(b)-F(a)$.
- The integral of a rate is a total change.
- Continuity over the whole interval is a condition to be checked.
:::

**Before this lesson**: [The definite integral](unit:integrali-propri-e-impropri-1).

**After this lesson**: [Determination of antiderivatives](unit:integrali-propri-e-impropri-3).

**Further reading**: M. Spivak, *Calculus*, chapter 14; E. Hairer and G. Wanner, *Analysis by Its History*, chapter II.
