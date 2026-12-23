---
id: m15
titolo: The seismometer beside the Saxum Velsil
sottotitolo: A bridge between differential equations and geophysics; a balanced boulder that records the earthquakes of the past, the threshold of acceleration that would make it fall, the seismometer as a damped oscillator, the characteristic equation with its three families of solutions and the choice of the damping
tipo: ponte
livello: applica
minuti: 40
luogo: raro:masso
concetti: oscillations and second-order equations; first-order differential equations; second derivative and convexity; exponential and composition law
fonti: Matematica di base, course book, advanced topic P04 “Limiti, variazione e accumulazione”, paragraphs “Equazioni del secondo ordine e oscillazioni” and “Quando l’incognita è una funzione del tempo”, and problem AV-P04.10; use of balanced rocks to estimate the shaking of the ground in the last few millennia; quasi-static toppling threshold equal to the acceleration of gravity times the tangent of the toppling angle; principle of the mass-and-spring seismometer; the dimensions of the boulder and the parameters of the instrument are invented
---
## A boulder that remembers {#masso}

The Saxum Velsil weighs about 490 tonnes and is balanced on a narrower pedestal of rock, worn away at the bottom by the sand that the wind makes bounce near the ground. It stays in equilibrium as long as the vertical through its centre of mass falls inside the supporting base. The planet’s gravity, {{gRel|2}} times that of the Earth, fixes its weight, about 3800 kilonewtons, while the condition of equilibrium depends only on the geometry. An earthquake with accelerations equal to an appreciable fraction of gravity would make it fall. This is why geologists use balanced rocks as witnesses: if a boulder like this is still standing, the ground has never shaken enough to overturn it since it took that shape.

Olimpia Sbaraglia has installed a seismometer beside the boulder, and brings its data to Gilberta Mazzocchi’s class. Ninfa Bellagamba asks two things: how much the ground must shake to make the boulder fall, and how the instrument manages to measure the shaking.

## The boulder’s threshold {#soglia}

Olimpia has measured the boulder. Its centre of mass is about 2.4 m above the supporting base, and the edge of the base is about 0.6 m from the vertical of the centre of mass. If the ground accelerates horizontally with acceleration $a$, in the boulder’s reference frame a horizontal apparent push appears, proportional to $a$, which is added to the weight. The boulder begins to rotate about the edge of the base when the resultant of the two pushes passes outside the support, that is when $a/g$ exceeds the ratio between the distance of the edge and the height of the centre of mass. Calling $\alpha$ the angle between the vertical and the line from the centre of mass to the edge, the threshold is
$$a=g\tan\alpha=g\cdot\frac{0.6}{2.4}=0.25\,g.$$
Ninfa notes that the threshold, expressed as a fraction of $g$, is the same on every planet: it depends only on the shape of the boulder. On this planet it corresponds to about 1.9 m/s². Olimpia adds that this is a quasi-static threshold, valid for slow shocks; for rapid shocks the boulder can withstand slightly larger accelerations, because it does not have time to rotate.

## A mass hanging from a spring {#sismometro}

Olimpia’s seismometer contains a mass hanging from a spring inside a box fixed to the ground. When the ground moves, the box moves with it, while the mass, by inertia, tends to stay still: the instrument measures the displacement $y$ of the mass with respect to the box. Gilberta writes the equation of motion of the mass, when the ground has stopped: the spring pulls the mass back with a force proportional to $y$, and a damper slows it with a force proportional to the velocity $y'$. Divided by the mass, the equation is
$$y''+2\zeta\omega_0\,y'+\omega_0^2\,y=0,$$
where $\omega_0$ is the instrument’s own angular frequency and $\zeta$ a pure number that measures the damping. It is a second-order equation: two initial data are needed, the position and the velocity, to identify the solution.

## Without damping {#libero}

Gilberta begins with the case without a damper, $\zeta=0$: $y''+\omega_0^2y=0$. The solutions are $y=A\cos(\omega_0t)+B\sin(\omega_0t)$, and the two initial data fix the two constants: $A$ is the initial position, $B$ the initial velocity divided by $\omega_0$. The mass would oscillate for ever. Gilberta proves that the solution with those data is unique. The difference $w$ between two solutions solves the same equation with zero data, and the quantity $w'^2+\omega_0^2w^2$ has derivative $2w'\,(w''+\omega_0^2w)=0$; it is therefore constant and initially zero, and since it is a sum of squares, $w$ is always zero. Ninfa recognises in the conserved quantity the energy of the spring and the mass, apart from a factor.

## The characteristic equation {#caratteristica}

With the damper Gilberta looks for solutions of the form $e^{rt}$. Substituting, every term contains $e^{rt}$, which never vanishes, and the characteristic equation is left
$$r^2+2\zeta\omega_0\,r+\omega_0^2=0,\qquad r=-\zeta\omega_0\pm\omega_0\sqrt{\zeta^2-1}.$$
The three cases of the discriminant give three families. If $\zeta>1$ there are two negative real roots, and the solutions are sums of two decreasing exponentials: the mass returns to zero without oscillating, slowly. If $\zeta=1$ there is a double root, and the solutions are $(A+Bt)\,e^{-\omega_0t}$: the fastest return without oscillations. The factor $t$ is necessary, because two copies of the same exponential would not give two independent constants. If $\zeta<1$ the roots are complex conjugates, $-\zeta\omega_0\pm i\,\omega_d$ with $\omega_d=\omega_0\sqrt{1-\zeta^2}$, and the real solutions are $e^{-\zeta\omega_0t}\bigl(A\cos\omega_dt+B\sin\omega_dt\bigr)$: oscillations whose amplitude decreases exponentially.

## The choice of the damping {#scelta}

Olimpia’s instrument has a period of its own of one second, so $\omega_0=2\pi$ per second. With weak damping, $\zeta=0.05$, after a blow the mass would go on oscillating for a long time: the amplitude is reduced by a factor $e^{-0.31t}$, and after ten seconds 4% of the initial value is still left. The oscillations of the instrument would mix with those of the ground, and the trace would be difficult to read. With strong damping, $\zeta=2$, the mass would return to zero without oscillating, but slowly, because one of the two roots, about $-1.7$ per second, is small: the instrument would respond late to short shocks.

Olimpia tells that seismometers are often set near $\zeta=0.7$, a little below critical damping. With this value the amplitude after one second is reduced to about 1%, and the instrument follows the vibrations of the ground well over a wide range of frequencies. Ninfa observes that the choice is a compromise between two defects, like the choice of the step in derivatives from data.

## What the instrument records {#registra}

Ninfa asks what the seismometer measures while the ground is shaking. Gilberta adds to the equation a term that represents the motion of the ground: in the box’s reference frame, the acceleration of the ground appears as a push on the mass. Olimpia describes the behaviour that follows from it. For vibrations of the ground much faster than the instrument’s own oscillation, the mass stays almost still in space, and the displacement measured with respect to the box reproduces the displacement of the ground. For much slower vibrations, the mass follows the ground, and the small deformation of the spring is proportional to the acceleration of the ground. The same instrument therefore measures displacements for rapid waves and accelerations for slow ones, and damping near 0.7 makes the passage between the two behaviours smooth. To compare the data with the boulder’s threshold, Olimpia uses the accelerations: so far the strongest shock recorded has reached about a tenth of $g$, well below the quarter that would make it fall.

## What remains {#bilancio}

A balanced boulder falls when the horizontal acceleration of the ground exceeds a fraction of $g$ fixed by its geometry, and its presence limits the intensity of the earthquakes of the past. The seismometer is a damped oscillator described by a linear second-order equation with constant coefficients. The solutions are sought in the form $e^{rt}$, and the characteristic equation gives three families: two exponentials for strong damping, a double root with the factor $t$ for critical damping, damped oscillations for weak damping. Without damping a quantity is conserved, the energy, which also proves the uniqueness of the solutions.

## Check questions {#controllo}

::: esercizio Two data for an oscillation [base]
Solve $y''+4y=0$ with $y(0)=1$ and $y'(0)=-2$, and check that $y'^2+4y^2$ is constant.
>>> soluzione
$y=\cos2t-\sin2t$. Then $y'=-2\sin2t-2\cos2t$, and $y'^2+4y^2=4(\sin2t+\cos2t)^2+4(\cos2t-\sin2t)^2=8$, constant.
:::

::: esercizio A squatter boulder [base]
Another boulder has its centre of mass 1.5 m high and the edge of the base 0.9 m from the vertical of the centre of mass. What horizontal acceleration, as a fraction of $g$, would topple it?
>>> soluzione
$\tan\alpha=0.9/1.5=0.6$: an acceleration of about $0.6\,g$ is needed. A squatter boulder is a less sensitive witness.
:::

::: esercizio Critical damping [medio]
With $\omega_0=2\pi$ per second and $\zeta=1$, write the solution with $y(0)=1$ and $y'(0)=0$.
>>> soluzione
$y=(A+Bt)e^{-2\pi t}$ with $A=1$; from $y'(0)=B-2\pi A=0$ it follows that $B=2\pi$. So $y=(1+2\pi t)\,e^{-2\pi t}$.
:::

::: esercizio Weak damping [medio]
With $\omega_0=2\pi$ per second and $\zeta=0.05$, after how many seconds is the amplitude of the free oscillations reduced to a tenth?
>>> soluzione
The amplitude decreases like $e^{-\zeta\omega_0t}=e^{-0.314\,t}$. We need $0.314\,t=\ln10\approx2.30$, that is $t\approx7.3$ s, more than seven oscillations.
:::
