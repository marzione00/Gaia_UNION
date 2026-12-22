---
id: m05
titolo: The height of the Silvel arch
sottotitolo: [sottotitolo] A laboratory under a great rock arch, where the height is obtained from two angles of elevation measured from two points in line and the span from the distances of the two feet and the angle between them; the measurements repeated by the groups estimate the error, and half a degree weighs more than the class expects
tipo: laboratorio
livello: applica
minuti: 40
luogo: raro:arco
concetti: right-angled triangle; tangent; law of sines; law of cosines; inverse trigonometric functions
fonti: [fonti] Matematica di base, course book, chapter “Trigonometria”, paragraphs “Dai triangoli ai valori notevoli” and “Triangoli qualunque: area, seni e coseni”; the measurements of the groups are invented
---
## [tit] The arch {#arco}

The Arcus Silvel is a great arch of rock, carved by water and wind in a soft layer beneath a more resistant one. The weight of the rock compresses the arch along its curve, and with a gravity {{gRel|2}} times the Earth’s an arch of the same rock and the same shape must be smaller than its largest twin on Earth. The colony’s guides say that it is 32 metres high and 43 wide. Ottavia Lanzoni asks the class to check this with a clinometer, a tape measure and a laser rangefinder, without climbing the arch.

## [tit] The first measurement: the height {#altezza}

The highest point of the arch, the keystone, stands above a hollow full of boulders, and nobody can stand exactly below it to measure the horizontal distance. Corrado Pallavicini, who accompanies the class, suggests the method of the two angles. From a first point $P_1$ we measure the angle of elevation $\alpha$ of the keystone; then we move away by a known distance $d$ along the same direction, to a point $P_2$, and measure the new angle $\beta$, which is smaller.

Let us call $h$ the difference in height between the eye and the keystone and $x$ the horizontal distance, unknown, between $P_1$ and the point below the keystone. From the two right-angled triangles
$$x=h\cot\alpha,\qquad x+d=h\cot\beta,$$
where the cotangent is the reciprocal of the tangent. Subtracting the first from the second, the unknown distance disappears:
$$d=h\,(\cot\beta-\cot\alpha)\quad\Longrightarrow\quad h=\frac d{\cot\beta-\cot\alpha}.$$

## The data {#dati}

The class divides into four groups. Each group measures the two angles with the clinometer, from two points 15 metres apart, with the eye 1.5 metres from the ground:

| group | 1 | 2 | 3 | 4 |
|---|---|---|---|---|
| $\alpha$ (°) | 54.5 | 55.0 | 55.5 | 55.0 |
| $\beta$ (°) | 40.0 | 39.5 | 40.5 | 40.0 |

The means are $\alpha=55.0°$ and $\beta=40.0°$. With $\cot55°\approx0.700$ and $\cot40°\approx1.192$,
$$h\approx\frac{15}{1.192-0.700}=\frac{15}{0.492}\approx30.5\ \text{metres}.$$
Adding the height of the eye we obtain about 32.0 metres, as the guides state. The horizontal distance between $P_1$ and the point below the keystone comes to $x=h\cot\alpha\approx21.4$ metres.

Nicolò Fabbriani checks the result with the sine rule. In the triangle formed by $P_1$, $P_2$ and the keystone, the angle at $P_2$ is $\beta=40°$, the one at $P_1$ is the supplement of $\alpha$, that is $125°$, and the one at the keystone is $\alpha-\beta=15°$. The distance from $P_2$ to the keystone is $15\cdot\sin125°/\sin15°\approx47.5$ metres, and the difference in height is $47.5\cdot\sin40°\approx30.5$. The two methods give the same number.

## [tit] The second measurement: the span {#luce}

For the width of the arch we need the two feet, $A$ and $B$, separated by the hollow of the boulders. Corrado stands at a point $O$ from which he sees both, measures with the rangefinder the distances $OA=30.0$ metres and $OB=35.0$ metres, and with the theodolite the angle between the two directions, $82°$. The span is the side opposite the known angle, and the cosine rule gives
$$AB^2=30^2+35^2-2\cdot30\cdot35\cos82°\approx2125-292=1833,$$
that is $AB\approx42.8$ metres. The guides said 43: the difference lies within the error of the measurements.

## [tit] A check with the shadow {#ombra}

In the early afternoon the class finds a third method. The colony’s almanac gives, for that hour, a height of the star of $40°$, and the shadow of the arch’s keystone falls on the ground in front of the hollow. Nicolò marks with a stake the point where the shadow of the keystone falls, and Corrado measures with the rangefinder its horizontal distance from the point of the ground below the keystone, which they now know: about 38.1 metres. The height of the keystone above the ground is the side opposite the angle of $40°$:
$$38.1\cdot\tan40°\approx38.1\cdot0.839\approx32.0\ \text{metres}.$$
Three different methods, two angles of elevation, the sine rule and the shadow, give the same value. Ottavia points out that the third method requires no instrument for angles, because the angle is supplied by the almanac, but it depends on the ground on which the shadow falls being level: a slope of a few degrees would change the length of the shadow and therefore the result.

## [tit] How much half a degree weighs {#errore}

The groups’ measurements differ by half a degree at most. Ottavia asks how much the height changes. With $\alpha=55.5°$ and $\beta=40°$ we obtain $h\approx29.7$ metres; with $\alpha=55°$ and $\beta=40.5°$ we obtain $h\approx31.9$. Half a degree on a single angle shifts the result by about a metre, and in the worst case by more. The reason lies in the formula: the denominator, $\cot\beta-\cot\alpha\approx0.49$, is a difference between two close numbers, and small errors in each become large in proportion on the difference.

The class finds two remedies. The first is to put more distance between the two stations: with a greater $d$, the difference between the angles grows, and the denominator stops being small. The second is to average many measurements, as the four groups did: the mean of independent measurements has a smaller error than each of them. Corrado adds that with the theodolite, which reads to the hundredth of a degree, the error in the height falls to a few centimetres.

Nicolò proposes using the longest base possible, and Corrado points out a practical limit: if one goes too far away, the keystone of the arch blends into the background and the angle is measured less well, and the ground might not stay level. The choice of the base is a compromise between the geometry of the triangle and the quality of the measurements.


## What remains {#bilancio}

The height of an unreachable point is obtained from two angles of elevation measured from two stations in line, by eliminating the unknown distance between the two equations of the right-angled triangle; the sine rule in the triangle of the two stations gives an independent check. The distance between two points separated by an obstacle is obtained with the cosine rule, from two distances and the included angle. Errors in the angles weigh a great deal when the formula contains a difference between close numbers, and a longer base or the mean of several measurements reduces them. A shadow of known length, with the height of the star given by the almanac, offers a third check. The class leaves on the spot a sign with its results: 32 metres of height, 43 of span.

## Check questions {#controllo}

::: esercizio [blocco] Two angles, one height [medio]
From two stations in line, 20 metres apart, the top of a pinnacle is seen at angles of $45°$ and $30°$. How high is the pinnacle above the eye?
>>> soluzione
$\cot30°=\sqrt3\approx1.732$ and $\cot45°=1$: $h=20/(1.732-1)\approx27.3$ metres.
:::

::: esercizio [blocco] The span of another arch [medio]
From one point, the feet of an arch are 24 and 28 metres away, and the angle between the two directions is $60°$. How wide is the arch?
>>> soluzione
$AB^2=576+784-2\cdot24\cdot28\cdot0.5=1360-672=688$, so $AB\approx26.2$ metres.
:::

::: esercizio [blocco] A longer base [medio]
With the stations 30 metres apart, what angle $\beta$ would the second station measure, if the first stays where it sees the keystone at $55°$? Use $h=30.5$ metres and $x=21.4$ metres.
>>> soluzione
The second station is at a horizontal distance of $21.4+30=51.4$ metres: $\tan\beta=30.5/51.4\approx0.593$, and $\beta=\arctan0.593\approx30.7°$. The difference between the angles goes from 15 to about 24 degrees.
:::

::: esercizio [blocco] The height from the shadow [medio]
With the star $35°$ above the horizon, the shadow of the top of a pinnacle falls 27 metres from the point below the top, on level ground. How high is the pinnacle?
>>> soluzione
$27\tan35°\approx27\cdot0.700\approx18.9$ metres.
:::
