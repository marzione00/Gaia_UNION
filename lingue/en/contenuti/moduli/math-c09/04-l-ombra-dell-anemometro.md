---
id: m04
titolo: The shadow of the anemometer
sottotitolo: [sottotitolo] The shadow of a turning cup, projected on a wall, as an image of sine and cosine: a uniform circular motion that becomes an oscillation, with the amplitude in the radius, the period in the turn and the phase in the initial position, and the points where the analogy stops working
tipo: analogia
livello: base
minuti: 30
luogo: sito:stazione
concetti: unit circle; sine and cosine; related angles; sinusoids, amplitude, period and phase; radians and arc length
fonti: [fonti] Matematica di base, course book, chapter “Trigonometria”, paragraphs “La circonferenza goniometrica” and “Dal cerchio al tempo: costruire una sinusoide”
---
## [tit] The cups {#coppette}

The Statio tempestatum Marra works on its own, and the technicians of {{colonia}} visit it once a month. At the surface it records an average temperature of {{Tc|0}} degrees and a pressure of {{pBar|2}} bar. On the highest pole turns a cup anemometer: three small hemispheres mounted on arms, which the wind makes rotate the faster the stronger it is. This month Ottavia Lanzoni and Nicolò Fabbriani accompany the technician, and they arrive in the late afternoon, with the star low on the horizon.

The grazing light projects the shadow of the anemometer onto the white wall of the cabin. Nicolò notes that the shadow of one cup goes back and forth along a horizontal line, slows down at the ends and races through the centre. Ottavia answers that this shadow is the simplest drawing of a cosine.

## [tit] The shadow on the wall {#ombra}

The cup describes a horizontal circle of radius 12 centimetres. Ottavia puts the origin on the axis of the anemometer, and measures the angle $\theta$ of the arm from the direction parallel to the wall. The cup is at the point $(0.12\cos\theta;0.12\sin\theta)$, and the light, which arrives perpendicular to the wall, cancels the second coordinate: on the wall only the first is left, $0.12\cos\theta$. The shadow is the projection of the point on the line of the wall, and its position is the radius times the cosine of the angle.

The wind is constant, and the anemometer makes two turns a second. The angle therefore grows by $2\cdot2\pi=4\pi$ radians every second, $\theta=4\pi t$, and the position of the shadow over time is
$$x(t)=0.12\cos(4\pi t)\ \text{metres}.$$
A circular motion at constant speed, seen edge-on, becomes an oscillation. The slowing down at the ends that Nicolò noticed has a geometrical reason: when the arm is parallel to the wall, the cup moves perpendicularly to the wall, and its shadow hardly shifts; when the arm is perpendicular to the wall, the cup moves parallel to the wall, and the shadow runs at the same speed as the cup.

## [tit] Amplitude, period, phase {#parametri}

The analogy gives a concrete meaning to the three parameters of a sinusoid. The amplitude is the radius of the circle: the shadow moves away from the centre by at most 12 centimetres. The period is the time of one turn, half a second: after that time the shadow repeats the same movement. The phase is the position of the arm at the initial instant: if at the beginning the arm formed an angle $\varphi$ with the direction of the wall, the shadow would follow $0.12\cos(4\pi t+\varphi)$, the same oscillation shifted in time.

If the wind strengthens and the anemometer makes three turns a second, the amplitude stays the same and the period shortens to a third of a second. If the technician fitted longer arms, the amplitude would grow and the period would stay that of the turn. The two parameters act on different directions of the graph: the amplitude on the ordinates, the period on the abscissae.

On a wall perpendicular to the first, lit by a light arriving parallel to the first wall, the shadow of the same cup would follow the second coordinate, $0.12\sin(4\pi t)$. The two shadows are the same oscillation, a quarter of a turn out of phase: when one passes through the centre, the other is at one end.

## [tit] The two shadows together {#insieme}

Ottavia asks Nicolò to imagine the two shadows recorded together, one on the horizontal axis and one on the vertical axis of a sheet of paper. At each instant the two positions, $0.12\cos(4\pi t)$ and $0.12\sin(4\pi t)$, identify a point, and the point reconstructs the circle described by the cup: the fundamental identity guarantees that its distance from the centre always stays 0.12 metres. The two oscillations are the two coordinates of a single circular motion.

Nicolò also works out the speed of the shadow at the central point, where it is greatest. At that instant the cup moves parallel to the wall, and the shadow has the same speed as the cup, which covers the circumference of $2\pi\cdot0.12\approx0.754$ metres twice a second: about 1.51 metres per second. At the ends, instead, the speed of the shadow vanishes for an instant, and the direction of the motion is reversed. The technician remarks that the same drawing describes a piston connected to a wheel by a very long connecting rod: the rotary motion of the wheel becomes the back-and-forth motion of the piston.

## [tit] Two positions, the same shadow {#ambiguita}

The technician asks Nicolò to say, looking only at the shadow, where the cup is. Nicolò realises that the task is impossible: a shadow 6 centimetres from the centre may come from a cup in front of the axis or from one behind it, that is from an angle $\theta$ or from the angle $-\theta$. It is the relation $\cos(-\theta)=\cos\theta$: the projection loses the information about the side. To recover it the second shadow is needed too, that of the sine, which distinguishes the front from the back with its sign.

Ottavia adds that the same happens with the inverse functions: the arccosine of 0.5 gives back a single angle, $60°$, even though $-60°$ has the same cosine. The calculator chooses by convention, and whoever knows the problem must decide which angle is needed.

## [tit] When the analogy breaks down {#limiti}

Ottavia asks the class where the image of the shadow stops working. If the wind blows in gusts, the anemometer speeds up and slows down, the angle stops growing uniformly, and the shadow draws an irregular oscillation, which no simple sinusoid describes: a sinusoid requires a rotation at constant speed. The light, moreover, must arrive with parallel rays: a nearby lamp would project a distorted shadow, larger on the side closer to the lamp. The star is far enough away to give rays that are practically parallel. Finally, the wall shows only positions, while sine and cosine are defined for every real angle, even for enormous or negative angles, which no anemometer reaches in an afternoon.

## What remains {#bilancio}

The cosine and the sine of an angle are the projections of a point of the circle on the two axes, like the shadows of a cup on two perpendicular walls. A uniform circular motion, when projected, becomes a sinusoid: the amplitude is the radius, the period the time of one turn, the phase the initial position. A single projection confuses $\theta$ and $-\theta$, and the sign of the other coordinate resolves the ambiguity. The two shadows together reconstruct the circular motion, and the speed of the shadow is greatest at the centre and zero at the ends. The analogy holds as long as the rotation is uniform and the light parallel. Before leaving, the technician checks that the anemometer turns freely, and downloads the month’s wind record.

## Check questions {#controllo}

::: esercizio [blocco] The position of the shadow [base]
With $x(t)=0.12\cos(4\pi t)$, where is the shadow at the instant $t=\tfrac1{12}$ of a second?
>>> soluzione
The angle is $4\pi/12=\pi/3$, and $x=0.12\cos\tfrac\pi3=0.12\cdot\tfrac12=0.06$ metres: 6 centimetres from the centre.
:::

::: esercizio [blocco] The period [base]
What period does the oscillation of the shadow have if the anemometer makes 5 turns a second? Write the function of the position.
>>> soluzione
The period is $\tfrac15$ of a second; the angle grows by $10\pi$ radians per second, and $x(t)=0.12\cos(10\pi t)$.
:::

::: esercizio [blocco] Two angles, one shadow [base]
Find two angles between $-180°$ and $180°$ for which the shadow on the first wall is at $-6$ centimetres from the centre.
>>> soluzione
We need $\cos\theta=-0.5$: $\theta=120°$ or $\theta=-120°$.
:::

::: esercizio [blocco] The speed of the shadow [base]
With arms of 15 centimetres and three turns a second, what maximum speed does the shadow of a cup reach?
>>> soluzione
The maximum speed is that of the cup: $2\pi\cdot0.15\cdot3\approx2.83$ metres per second, reached when the shadow passes through the centre.
:::
