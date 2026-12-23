---
id: m07
titolo: The equation of the string
sottotitolo: Proof, at the foot of the monolith where the guy wires of an aerial sing in the wind, of the wave equation for a stretched string starting from Newton’s second law, with the velocity that follows from it, the solutions that travel without deforming and the standing waves obtained as the sum of two opposite waves
tipo: dimostrazione
livello: approfondisci
minuti: 40
luogo: raro:inselberg
concetti: speed on a string; standing waves and normal modes; superposition and interference; mechanical wave; wavelength, frequency and speed
fonti: Book of the galaxy, chapter “Waves and superposition”, paragraphs “Mechanical waves: propagation and energy transport” and “Partial differential equations and boundary conditions”; J. le Rond d’Alembert, “Recherches sur la courbe que forme une corde tendue mise en vibration”, Histoire de l’Académie royale des sciences et belles-lettres de Berlin (1747)
c-tt: 4*30^2*4^2*0.6
c-tv: 2*30*4
---
## The singing guy wires {#tiranti}

On top of the monolith to the north of {{colonia}}, an isolated rock about thirty metres tall, the station has mounted an aerial for communications with the distant outposts. The mast of the aerial is held upright by steel guy wires, thirty metres long, anchored to the rock. When the wind blows hard, the guy wires vibrate and produce a low, continuous sound, which can hardly be heard in the thin air but which Kwabena Ofori records with a geophone resting on the rock. Kwabena takes Davi Brandão to check them, because a guy wire that changes note has changed tension, and a guy wire that slackens puts the aerial in danger.

To understand the link between the note and the tension, Kwabena suggests to Davi that they derive the equation governing the vibrations of a stretched string.

## The hypotheses {#ipotesi}

The string has a uniform mass per unit length $\mu$ and is stretched with a tension $T$. At rest it lies along the $x$ axis; when it vibrates, each of its points moves perpendicularly to the axis, by a stretch $y(x, t)$. The displacements are small, and so are the slopes of the string, $\partial y/\partial x$: the string tilts by a few degrees. In these conditions the tension stays practically the same along the string, and gravity, which produces a small sag in the guy wires, can be neglected compared with the tension.

## A stretch of string {#tratto}

Let us consider a stretch of string between the positions $x$ and $x + \Delta x$, with a mass $\mu\,\Delta x$. Two forces act on it: the tension at the right-hand end, which pulls to the right along the direction of the string at that point, and the tension at the left-hand end, which pulls to the left. If the string were straight, the two forces would be opposite and would cancel. If the string is curved, the two forces have different inclinations, and their sum has a component perpendicular to the axis.

The vertical component of the tension at a point is $T\sin\theta$, where $\theta$ is the inclination of the string at that point. For small inclinations the sine coincides with the tangent, which is the slope of the string: $T\sin\theta \approx T\,\partial y/\partial x$. The resultant vertical force on the stretch is therefore

$$F_y = T\left.\frac{\partial y}{\partial x}\right|_{x+\Delta x} - T\left.\frac{\partial y}{\partial x}\right|_{x} \approx T\,\frac{\partial^2 y}{\partial x^2}\,\Delta x.$$

The difference between the slopes at the two ends is the variation of the slope along the stretch, that is the second derivative times the length of the stretch: the force is proportional to the curvature of the string. A string that sags downwards is pulled upwards, and vice versa.

The horizontal components, $T\cos\theta$, are almost equal at the two ends, because the cosine of a small angle is almost one, and they cancel: the stretch of string moves only vertically, as expected.

## The wave equation {#equazione}

By Newton’s second law, the vertical force is equal to the mass of the stretch times its vertical acceleration:

$$\mu\,\Delta x\,\frac{\partial^2 y}{\partial t^2} = T\,\frac{\partial^2 y}{\partial x^2}\,\Delta x.$$

Cancelling $\Delta x$ we obtain the one-dimensional [wave equation](unit:physics-17#s-0-33):

$$\frac{\partial^2 y}{\partial t^2} = \frac{T}{\mu}\,\frac{\partial^2 y}{\partial x^2}.$$

The ratio $T/\mu$ has the dimensions of the square of a velocity: it is the square of the velocity of the waves on the string, $v = \sqrt{T/\mu}$. The law that Davi had used in the colony’s yard, and in Melde’s experiment in the greenhouses, follows from Newton’s second law applied to a stretch of string.

## The solutions that travel {#soluzioni}

In 1747 the French mathematician Jean le Rond d’Alembert showed that the equation has a surprisingly simple general solution. Any function of the form $y = f(x - vt)$, with $f$ arbitrary and regular enough, satisfies it. To verify this it is enough to differentiate: with respect to $x$, twice, we obtain $f''$; with respect to $t$, twice, $v^2 f''$, because every differentiation with respect to time brings a factor $-v$. The two members of the equation coincide.

The physical meaning is that any shape, a hump, a harmonic wave, an irregular profile, travels along the string towards increasing $x$ with velocity $v$, without deforming. In the same way, $g(x + vt)$ travels towards decreasing $x$. And since the equation is linear, the sum of two solutions is still a solution: it is the principle of superposition, which arises from having neglected large inclinations.

## Standing waves {#stazionarie}

A string fixed at its ends, like a guy wire anchored to the rock and to the mast, hosts waves that travel in the two directions and are reflected at the ends. The sum of two equal harmonic waves travelling in opposite directions is, by the sum-to-product formulas,

$$A\sin(kx - \omega t) + A\sin(kx + \omega t) = 2A\sin(kx)\cos(\omega t).$$

The result has stopped travelling: it is a profile $2A\sin(kx)$ that oscillates all together in time, with nodes at rest where $\sin(kx) = 0$. For the ends of the string too, at $x = 0$ and $x = L$, to be nodes, we must have $\sin(kL) = 0$, that is $kL = n\pi$, and the frequency must be

$$f_n = \frac{n v}{2L} = \frac{n}{2L}\sqrt{\frac{T}{\mu}}.$$

## The tension from the note {#tensione}

Kwabena applies the formula to the guy wires. A guy wire 30 metres long, with a mass of 0.6 kg per metre, vibrating with a fundamental of 4 hertz, is traversed by waves at $v = 2Lf$, about {{tv|0}} m/s, and has a tension

$$T = \mu\,(2Lf)^2 \approx {{tt|0}}\ \text{N},$$

about 35 kilonewtons. If the guy wire slackened to half the tension, its fundamental would drop by a factor $\sqrt 2$, to about 2.8 hertz: a variation that Kwabena’s geophone records at once. The note of a guy wire is a free tension meter.

## What the proof excludes {#esclude}

Davi rereads the hypotheses. If the inclinations are not small, the tension changes along the string and the sine differs from the tangent: the equation becomes nonlinear, and large waves deform as they travel. If the string is stiff, like a steel rod, the resistance to bending is added to the tension, and short waves run faster than long ones: the string becomes dispersive, and the harmonics of a piano string are slightly higher than the exact multiples of the fundamental. If the string is immersed in a fluid or has internal friction, the waves are damped. In all these cases the wave equation remains the starting point, to which corrective terms are added.

## Check questions {#controllo}

::: esercizio Curvature and force [base]
At a point where the string is straight, even if tilted, the resultant vertical force on a small stretch is zero. Why?
>>> soluzione
Because the force is proportional to the curvature, the second derivative of the displacement: in a straight stretch the slope is the same at the two ends, and the vertical components of the tension cancel.
:::

::: esercizio A solution to be verified [medio]
Verify that $y = A e^{-(x - vt)^2/b^2}$, a bell-shaped hump, satisfies the wave equation with velocity $v$.
>>> soluzione
It is a function of the combination $x - vt$ alone. The second derivatives with respect to $x$ and to $t$ differ only by the factor $v^2$, because every differentiation with respect to $t$ brings a factor $-v$: the equation is satisfied.
:::

::: esercizio The longer guy wire [medio]
A guy wire of the same cable, 40 metres long, is stretched with the same tension. What fundamental does it have?
>>> soluzione
The velocity is the same, about 240 m/s, and the fundamental is $v/(2L) = 240/80 = 3$ Hz.
:::
