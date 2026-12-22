---
id: m18
titolo: Problems
sottotitolo: [sottotitolo] Fifteen problems on three levels, from the measure in radians to inequalities, with the aerial of an outpost, the shadow of a stromatolite, the distances between the colony, a mine and an outpost, a lava wall measured from two stations and the speed of a point of the rotating planet
tipo: problemi
livello: applica
minuti: 90
luogo: base
concetti: radians and arc length; related angles; fundamental relation; right-angled triangle; law of sines; law of cosines; area of a triangle; trigonometric equations; trigonometric inequalities; addition formulas; sinusoids, amplitude, period and phase; selecting solutions in an interval
fonti: [fonti] Matematica di base, course book, chapter “Trigonometria”, paragraphs “Ripasso e collegamenti” and “Quesiti a scelta multipla”; original problems written for this planet
c-tq: dayH/4
c-v40: 2*3.14159265*R*0.76604/dayH
c-veq: 2*3.14159265*R/dayH
---
## The data {#dati}

Several problems concern the surroundings of {{colonia}}. The planet has a radius of {{R|0}} km and rotates on itself in about {{dayH|1}} hours. The rover of the Fodina Paca covers 1.9 km to the colony; the Excubitorium Solten, where the age of the lavas is studied, is 1.3 km from the base. The Crustae Corcor are thirty-seven domes up to 1.5 m high along the shore. The other data are given in the texts.

## How to check a result {#verifica}

Before calculating we check the setting of the calculator, degrees or radians. A value of sine or cosine must lie between $-1$ and 1, and its sign must correspond to the quadrant. A solved triangle is checked by verifying that the sum of the angles is $180°$ and that the greatest angle is opposite the longest side. The solutions of an equation are substituted into the original equation, including those found after a division. A drawing of the unit circle, or a triangle to scale, reveals almost all errors of sign and of quadrant.

## Basic level {#base}

::: esercizio [blocco] Degrees, radians, arcs [base]
Convert $225°$ into radians and $7\pi/6$ into degrees. How long is the arc of $225°$ on a circle of radius 6 metres?
>>> soluzione
$225°=225\cdot\pi/180=5\pi/4$; $7\pi/6=210°$. The arc measures $6\cdot5\pi/4=7.5\pi\approx23.6$ metres.
:::

::: esercizio [blocco] An angle in the fourth quadrant [base]
Work out the sine, cosine and tangent of $300°$.
>>> soluzione
$300°=360°-60°$: the cosine stays, the sine changes sign. $\sin300°=-\tfrac{\sqrt3}2$, $\cos300°=\tfrac12$, $\tan300°=-\sqrt3$.
:::

::: esercizio [blocco] From cosine to sine [base]
Knowing that $\cos\theta=-0.28$ and that $\theta$ lies in the third quadrant, find $\sin\theta$ and $\tan\theta$.
>>> soluzione
$\sin^2\theta=1-0.0784=0.9216$, and in the third quadrant the sine is negative: $\sin\theta=-0.96$. $\tan\theta=-0.96/(-0.28)\approx3.43$, positive as it must be in the third quadrant.
:::

::: esercizio [blocco] The aerial of the outpost [base]
From the colony, the aerial of the Excubitorium Solten, at a horizontal distance of 1.3 km, is seen $2.2°$ above the horizon. How much higher is the top of the aerial than the observer’s eye?
>>> soluzione
$1300\tan2.2°\approx1300\cdot0.0384\approx50$ metres. The small-angle approximation gives the same result: $1300\cdot2.2\cdot\pi/180\approx49.9$ metres.
:::

::: esercizio [blocco] The shadow of a dome [base]
A stromatolite 1.5 metres high casts, with the star $25°$ above the horizon, a shadow measured from the centre of its base. How long is the shadow?
>>> soluzione
$1.5/\tan25°\approx1.5/0.466\approx3.2$ metres.
:::

## Intermediate level {#medio}

::: esercizio [blocco] A triangle with the sine rule [medio]
In a triangle $A=40°$, $B=75°$ and $c=50$. Find the other sides.
>>> soluzione
$C=65°$. $a=50\sin40°/\sin65°\approx35.5$; $b=50\sin75°/\sin65°\approx53.3$. Check: the longest side, $b$, is opposite the greatest angle, $B$.
:::

::: esercizio [blocco] The distance between the mine and the outpost [medio]
From the colony, the Fodina Paca is 1.9 km away and the Excubitorium Solten 1.3 km, and the two directions form an angle of $70°$. How far apart are the mine and the outpost?
>>> soluzione
$d^2=1.9^2+1.3^2-2\cdot1.9\cdot1.3\cos70°\approx3.61+1.69-1.69=3.61$, so $d\approx1.9$ km.
:::

::: esercizio [blocco] A quadratic equation in the cosine [medio]
Solve $2\cos^2x-\cos x-1=0$ in $[0;2\pi)$.
>>> soluzione
$(2\cos x+1)(\cos x-1)=0$. $\cos x=1$ gives $x=0$; $\cos x=-\tfrac12$ gives $x=\tfrac{2\pi}3$ and $x=\tfrac{4\pi}3$. Three solutions.
:::

::: esercizio [blocco] The temperature of the day [medio]
The temperature in a living pod follows $T(t)=27+6\sin(2\pi t/P)$, with $P$ equal to the length of the planet’s day and $t$ in hours. When does the maximum fall? What is the temperature at $t=P/12$?
>>> soluzione
The maximum, 33 degrees, falls when the argument is $\pi/2$, that is at $t=P/4\approx{{tq|1}}$ hours. At $t=P/12$ the argument is $\pi/6$, and $T=27+6\cdot\tfrac12=30$ degrees.
:::

::: esercizio [blocco] The area of a field [medio]
A triangular field has two sides of 120 and 85 metres, which form an angle of $52°$. Work out the area.
>>> soluzione
$\tfrac12\cdot120\cdot85\cdot\sin52°\approx5100\cdot0.788\approx4019$ square metres.
:::

## Advanced level {#avanzato}

::: esercizio [blocco] Two triangles [avanzato]
In a triangle $a=9$, $b=12$ and $A=40°$. Find all the triangles compatible with the data.
>>> soluzione
$\sin B=12\sin40°/9\approx0.857$, so $B\approx59.0°$ or $B\approx121.0°$; both added to $40°$ stay below $180°$. First triangle: $C\approx81.0°$, $c=9\sin81.0°/\sin40°\approx13.8$. Second: $C\approx19.0°$, $c\approx4.6$.
:::

::: esercizio [blocco] An exact tangent [avanzato]
Work out the exact value of $\tan75°$ with the addition formula for the tangent, $\tan(\alpha+\beta)=\dfrac{\tan\alpha+\tan\beta}{1-\tan\alpha\tan\beta}$.
>>> soluzione
$\tan75°=\dfrac{1+\sqrt3/3}{1-\sqrt3/3}=\dfrac{3+\sqrt3}{3-\sqrt3}=\dfrac{(3+\sqrt3)^2}{6}=2+\sqrt3\approx3.732$.
:::

::: esercizio [blocco] Sine against cosine [avanzato]
Solve $\sin x\ge\cos x$ in $[0;2\pi)$.
>>> soluzione
$\sin x-\cos x=\sqrt2\sin(x-\pi/4)\ge0$ requires $0\le x-\pi/4\le\pi$, that is $\tfrac\pi4\le x\le\tfrac{5\pi}4$. Test: for $x=\tfrac\pi2$, $1\ge0$ is true; for $x=0$, $0\ge1$ is false.
:::

::: esercizio [blocco] A wall from two stations [avanzato]
From two stations in line with the base of a lava wall, 20 metres apart, the top is seen at angles of $58°$ and $42°$. How high is the wall above the eye? How far from the wall is the nearer station?
>>> soluzione
$h=20/(\cot42°-\cot58°)\approx20/(1.111-0.625)\approx41.2$ metres. The distance of the nearer station is $h\cot58°\approx41.2\cdot0.625\approx25.7$ metres.
:::

::: esercizio [blocco] The speed of a point of the planet [avanzato]
A point at latitude $40°$ describes, as the planet rotates, a circle of radius $R\cos40°$. Work out its speed and compare it with that of a point of the equator.
>>> soluzione
$v=2\pi R\cos40°/P\approx{{v40|0}}$ km/h, against about {{veq|0}} km/h at the equator: the ratio is $\cos40°\approx0.766$.
:::
