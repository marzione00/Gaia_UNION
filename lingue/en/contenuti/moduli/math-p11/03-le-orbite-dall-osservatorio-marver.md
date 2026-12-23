---
id: m03
titolo: The orbits from the Marver observatory
sottotitolo: An advanced chapter on the motion of two bodies that attract each other with the inverse-square law, starting from the measurements that the first expedition made from the observatory now abandoned; angular momentum and the law of areas, the equation of the trajectory and the conics, energy and eccentricity, the vis viva and the law of periods, the mass of the star and the orbit of a comet
tipo: capitolo
livello: approfondisci
minuti: 55
luogo: sito:osservatorio
concetti: angular momentum and the law of areas; conic orbits and eccentricity; orbital energy, vis-viva and the law of periods; dimensions and homogeneity of laws
fonti: Matematica di base, course book, advanced topic P11 “Scala, energia, equilibrio e trasformazioni”, paragraphs “Una legge di forza disegna una conica”, “Eliminare il tempo per riconoscere la traiettoria” and “Energia ed eccentricità”; the comet is invented
---
## The collapsed dome {#cupola}

The Marver observatory was built by the first expedition, even before the colony {{colonia}} existed. When the colony had an observatory of its own, the old one was abandoned; the dome has collapsed, and the telescope has been taken to the outpost. There remain the concrete pillars and a register of observations, from which the expedition obtained two fundamental numbers: the length of the year, about 487 Earth days, and the mean distance from the star, about 1.21 astronomical units. Gregorio Cavazzuti, the colony’s astronomer, accompanies Tecla Pedrazzini’s class here to show why those two numbers are linked, and what they allow us to deduce about the star.

## A force directed towards the centre {#forza}

Consider two point bodies of masses $M$ and $m$, isolated from everything else, that attract each other according to Newton’s law of gravitation, with speeds small enough for classical mechanics to be sufficient. If $\mathbf r$ is the vector that goes from the first body to the second, subtracting the two equations of motion we obtain a single equation for the relative position:
$$\ddot{\mathbf r}=-\gamma\frac{\mathbf r}{r^3},\qquad\gamma=G(M+m),\qquad r=\|\mathbf r\|.$$
The constant $\gamma$ has dimension $L^3T^{-2}$. The two-body problem thus becomes the motion of a single point attracted by a fixed centre; only when $M$ is much larger than $m$ can the larger body be considered almost still at the centre. For the planet and its star the ratio of the masses is about one to half a million, and the difference is negligible.

## Equal areas in equal times {#aree}

The acceleration has the direction of $\mathbf r$: it is central. It follows that the vector $\mathbf h=\mathbf r\times\dot{\mathbf r}$, the angular momentum per unit mass, is constant, because its derivative is $\dot{\mathbf r}\times\dot{\mathbf r}+\mathbf r\times\ddot{\mathbf r}=\mathbf 0$: both cross products involve parallel vectors. A constant vector perpendicular to $\mathbf r$ obliges the motion to stay in a plane. In the plane polar coordinates are used, $\mathbf r=r(\cos\theta,\sin\theta)$, and the modulus of the angular momentum becomes $h=r^2\dot\theta$.

While the body moves through a small angle $d\theta$, the radius sweeps out a thin triangle of area $dA=\frac12r^2d\theta$. Dividing by the time,
$$\frac{dA}{dt}=\frac12r^2\dot\theta=\frac h2.$$
The area swept out grows uniformly: in equal times the radius covers equal areas. It is Kepler’s second law, and the proof uses only the fact that the force is directed towards the centre, whatever its strength. Arcangelo Iacobelli draws a consequence from it: since $\dot\theta=h/r^2$, the body rotates faster when it is close to the centre and more slowly when it is far away.

## Eliminating time {#traiettoria}

To find the shape of the orbit it is best to describe the distance as a function of the angle instead of the time. The radial component of the acceleration in polar coordinates is $\ddot r-r\dot\theta^2$, and the equation of motion becomes
$$\ddot r-r\dot\theta^2=-\frac\gamma{r^2}.$$
We introduce $u(\theta)=1/r$. Using $\dot\theta=hu^2$ and the chain rule we find $\dot r=-hu'$ and $\ddot r=-h^2u^2u''$, where the primes indicate derivatives with respect to the angle; moreover $r\dot\theta^2=h^2u^3$. Substituting and dividing by $-h^2u^2$,
$$u''+u=\frac\gamma{h^2}.$$
The right-hand side is constant precisely because the force decreases with the square of the distance: with another law of force a function of $u$ would appear. The equation is linear, and its general solution is $u=\frac\gamma{h^2}\bigl(1+e\cos(\theta-\theta_0)\bigr)$. Choosing the axis so that $\theta_0=0$ and setting $p=h^2/\gamma$,
$$r=\frac p{1+e\cos\theta}.$$
It is the polar equation of a conic with a focus at the centre of attraction: a circle for $e=0$, an ellipse for $0<e<1$, a parabola for $e=1$, a branch of a hyperbola for $e>1$. The geometrical classification of the conics, studied with distances and coordinates, appears here from a precise dynamical hypothesis.

## Energy and eccentricity {#energia}

Which conic is realised depends on the energy. The mechanical energy per unit mass of the relative motion,
$$E=\frac12\|\dot{\mathbf r}\|^2-\frac\gamma r,$$
is constant, because when it is differentiated the scalar product of velocity and acceleration cancels the derivative of the second term. With $\|\dot{\mathbf r}\|^2=\dot r^2+r^2\dot\theta^2$ and $h=r^2\dot\theta$ we obtain
$$E=\frac{\dot r^2}2+V_{\mathrm{eff}}(r),\qquad V_{\mathrm{eff}}(r)=\frac{h^2}{2r^2}-\frac\gamma r.$$
The first term of the effective potential comes from the angular motion and keeps the body away from the centre. The radii that can be reached satisfy $E\ge V_{\mathrm{eff}}(r)$, because $\dot r^2/2$ cannot be negative. Substituting the solution for $u$, with $\dot r=\gamma e\sin\theta/h$, we find
$$E=\frac{\gamma^2}{2h^2}(e^2-1),\qquad e^2=1+\frac{2Eh^2}{\gamma^2}.$$
A negative energy gives an ellipse, and the smallest possible, $-\gamma^2/(2h^2)$, corresponds to the circle; a zero energy gives a parabola, a positive energy a hyperbola. Gregorio sums up: bodies bound to the star have negative energy and travel along ellipses; those that arrive from outside with positive energy pass once only and move away.

## The effective potential in numbers {#efficace}

Arcangelo wants to see the effective potential at work, and Gregorio proposes units in which $\gamma=1$ and $h=1$. Then $V_{\mathrm{eff}}(r)=\frac1{2r^2}-\frac1r$ has its minimum at $r=1$, where it is $-1/2$: it is the circular orbit. With an energy $E=-0.4$, the radii that can be reached are those at which $V_{\mathrm{eff}}(r)\le-0.4$. At the ends equality holds, which multiplied by $r^2$ becomes $0.4r^2-r+0.5=0$, with roots
$$r=\frac{1\pm\sqrt{0.2}}{0.8}\approx0.691\quad\text{and}\quad1.809.$$
The body oscillates between these two distances. The formula for the eccentricity gives the same result by another road: $e^2=1+2(-0.4)=0.2$, so $e\approx0.447$, and with $p=h^2/\gamma=1$ the extreme radii are $1/(1+e)\approx0.691$ and $1/(1-e)\approx1.809$. At the two points the radial velocity is zero, but the body goes on turning: it is the angular component, $h/r$, that carries it forward. Arcangelo observes that two independent calculations, one with a quadratic equation and one with the formula of the orbit, give the same numbers: it is the kind of cross-check that makes a result reliable.

## The vis viva and the law of periods {#periodi}

For an ellipse the smallest and largest radii are $p/(1+e)$ and $p/(1-e)$, and the semi-major axis, half their sum, is $a=p/(1-e^2)$. It follows that $E=-\gamma/(2a)$: the energy depends only on the semi-major axis. Equating this with the expression for the energy we obtain the relation called vis viva,
$$v^2=\gamma\left(\frac2r-\frac1a\right),$$
which gives the speed at every point of the orbit. The area of the ellipse is $\pi ab$, with $b=a\sqrt{1-e^2}$, and the radius sweeps it out at the constant speed $h/2$; the period is therefore $2\pi ab/h$, and using $h^2=\gamma a(1-e^2)$,
$$T_p^2=\frac{4\pi^2}\gamma a^3.$$
It is Kepler’s third law, obtained from the conservations and from geometry. The check of the dimensions confirms it: $a^3/\gamma$ has dimension $L^3/(L^3T^{-2})=T^2$.

## The planet’s year and the mass of the star {#anno}

Gregorio chooses convenient units: distances in astronomical units, the mean distance between the Earth and the Sun, and times in Earth years. For the Earth around the Sun $a=1$ and $T_p=1$, so $\gamma_{\text{Sun}}=4\pi^2$ in these units. For a star of mass $M$, neglecting the mass of the planet, $\gamma=4\pi^2M/M_{\text{Sun}}$, and the law of periods becomes $T_p^2=a^3M_{\text{Sun}}/M$.

With the data of the register, $a=1.212$ and $T_p=487.2/365.25\approx1.334$ years, we find $a^3\approx1.780$ and $T_p^2\approx1.779$: the ratio is one within the digits of the data, and the star has the same mass as the Sun. It is consistent with its spectrum, of type G2 like that of the Sun. Arcangelo notes that the third law turns two measurements of position and of time into a measurement of mass, without any need to weigh the star.

With the same units the vis viva gives the orbital speed of the planet. If the orbit is almost circular, $v=\sqrt{4\pi^2/1.212}\approx5.71$ astronomical units a year, that is about 27 kilometres per second, because one astronomical unit a year is about 4.74 kilometres per second. A body that started from the planet’s distance with zero energy, that is at the escape velocity from the star, would have to have $\sqrt2$ times that speed, about 38 kilometres per second.

## A comet in the system {#cometa}

In the observatory’s register a comet also appears, observed for a few months. The expedition estimated its minimum distance from the star, 0.5 astronomical units, and its maximum, 4.5. The semi-major axis is half the sum, $a=2.5$, and the eccentricity is $e=(4.5-0.5)/(4.5+0.5)=0.8$: a very elongated ellipse. The period is $\sqrt{2.5^3}\approx3.95$ years. The speeds at the two extremes are obtained from the vis viva:
$$v_{\min r}=\sqrt{4\pi^2\left(\frac2{0.5}-\frac1{2.5}\right)}\approx11.9,\qquad v_{\max r}=\sqrt{4\pi^2\left(\frac2{4.5}-\frac1{2.5}\right)}\approx1.32$$
astronomical units a year, that is about 56 and 6.3 kilometres per second. Their ratio is 9, equal to the inverse ratio of the distances: at the two extremes the velocity is perpendicular to the radius, and the conservation of $h=rv$ imposes it. The comet spends most of the time far from the star, where it moves slowly, and crosses the near part in a few weeks.

## What stays outside the model {#limiti}

Gregorio concludes with the hypotheses. The exact conic belongs to the problem of two isolated bodies: the attractions of the other planets and of the moons perturb the orbits, and the ellipse slowly rotates or is deformed. For planets very close to their star relativistic corrections are needed: for Mercury relativity adds a rotation of the ellipse of about 43 seconds of arc per century, a discrepancy with Newton’s theory that astronomers had noticed as early as the nineteenth century; for comets the gas that sublimes near the star pushes the nucleus like a small rocket. Kepler’s laws remain the starting point on which these corrections are built.

## Check questions {#controllo}

::: esercizio A period in years [base]
An asteroid of the system has a semi-major axis of 4 astronomical units. How long is its year?
>>> soluzione
With a star of solar mass, $T_p^2=a^3=64$, so $T_p=8$ Earth years.
:::

::: esercizio The ratio of the speeds [base]
A body on an elliptical orbit has extreme distances of 1 and 3 astronomical units. What is the ratio between its speed at the nearest point and that at the furthest?
>>> soluzione
At the extreme points the velocity is perpendicular to the radius, and $rv=h$ is constant: the ratio of the speeds is the inverse ratio of the distances, $3/1=3$.
:::

::: esercizio Energy and shape [medio]
In units with $\gamma=1$, a body is at a distance $r=2$ with speed $v=1$. What type of orbit does it travel along? What is its semi-major axis?
>>> soluzione
The energy is $\frac12-\frac12=0$: the orbit is a parabola, and the body will not return. The semi-major axis is not defined, because $E=-\gamma/(2a)$ would require an infinite $a$.
:::

::: esercizio The angular momentum of the comet [avanzato]
For the comet of the register work out the angular momentum per unit mass in the units chosen and check the relation $h^2=\gamma a(1-e^2)$.
>>> soluzione
At the nearest point $h=r v\approx0.5\cdot11.92\approx5.96$. On the other hand $\gamma a(1-e^2)=4\pi^2\cdot2.5\cdot0.36\approx35.5$, whose square root is about 5.96. The two expressions coincide, and the same value is obtained at the furthest point: $4.5\cdot1.325\approx5.96$.
:::
