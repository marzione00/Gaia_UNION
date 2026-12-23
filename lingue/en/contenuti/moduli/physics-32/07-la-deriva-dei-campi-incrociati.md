---
id: m07
titolo: The drift of crossed fields
sottotitolo: Proof written on the terraces of Norqua, among the travertine basins of a spring, to prove that in a uniform field the trajectory really is a circle, that the period depends only on the ratio of charge to mass and that in crossed electric and magnetic fields every charge, positive or negative, light or heavy, drifts at the same velocity E/B
tipo: dimostrazione
livello: approfondisci
minuti: 45
luogo: raro:travertino
concetti: Lorentz force; cyclotron frequency; helical motion; velocity selector; Hall effect
fonti: Book of the galaxy, chapter “Charged particles in magnetic fields”, paragraphs “The magnetic field and the Lorentz force”, “Crossed fields: Thomson’s electron”, “The Hall effect” and “Circular motion: radius and cyclotron frequency”
c-vg: 1.673e-27*g/(1.602e-19*1.7e-5)*1000
---
The terraces of Norqua are a stairway of white travertine basins, deposited over thousands of years by the calcareous water of a spring that comes down the side of a hill, a day by shuttle from {{colonia}}. Ascanio Ferrucci and Leandro Bassetti stop there during the journey to the orbital hangar. Ascanio has with him the design of a Hall-effect thruster, and he wants Leandro to understand the motion that makes that engine work. First, though, he asks him to prove with paper and pencil three things that so far he has taken on trust.

## The circle {#cerchio}

Let the field $\vec B$ be uniform and directed along the axis $z$, and let the charge $q$ of mass $m$ move in the plane $xy$. The components of the force $q\,\vec v\times\vec B$ are $qv_yB$ along $x$ and $-qv_xB$ along $y$. With the angular frequency $\omega = qB/m$ the equations of motion become

$$\frac{dv_x}{dt} = \omega v_y, \qquad \frac{dv_y}{dt} = -\omega v_x.$$

Multiplying the first by $v_x$, the second by $v_y$ and adding, we obtain $\tfrac{d}{dt}(v_x^2 + v_y^2) = 0$: the magnitude of the velocity stays constant, as expected of a force that does no work. Differentiating the first equation again and substituting the second we find

$$\frac{d^2v_x}{dt^2} = -\omega^2 v_x,$$

the equation of a harmonic oscillation. The solutions are $v_x = v\cos\omega t$ and $v_y = -v\sin\omega t$, and integrating once we find the coordinates, $x = x_0 + (v/\omega)\sin\omega t$ and $y = y_0 + (v/\omega)\cos\omega t$. It is a circle with centre $(x_0, y_0)$ and radius $v/\omega = mv/(qB)$, travelled clockwise for a positive charge with the field coming out of the page. The period $2\pi/\omega = 2\pi m/(qB)$ does not contain the velocity.

## The helix {#elica}

Along $z$ the force is zero, because $\vec v\times\vec B$ is perpendicular to $\vec B$: so $v_z$ stays constant and $z = z_0 + v_z t$. The complete motion is the composition of the circle in the plane $xy$ with a uniform motion along $z$, a helix of radius $mv_\perp/(qB)$ and pitch $2\pi v_z/\omega$. Leandro observes that the proof holds for any charge and any velocity, provided the field is uniform: all the complications of space, from mirrors to drifts, arise where the field changes from one point to another.

## Crossed fields {#incrociati}

Ascanio adds a uniform electric field $\vec E$ along the axis $y$, perpendicular to the magnetic field. Now the equations are more complicated, and Ascanio suggests a trick: a change of reference frame. Let the motion be observed from a frame that moves with constant velocity $\vec v_d$. In that frame the charge has velocity $\vec v' = \vec v - \vec v_d$, and the force, which at velocities small compared with that of light is the same in the two frames, is written

$$\vec F = q\left(\vec E + \vec v_d\times\vec B\right) + q\,\vec v'\times\vec B.$$

The first term vanishes if $\vec v_d$ is chosen so that $\vec v_d\times\vec B = -\vec E$. With $\vec E$ along $y$ and $\vec B$ along $z$, it is enough to take $\vec v_d$ along $x$ with magnitude

$$v_d = \frac{E}{B}.$$

In this frame only the magnetic force remains, and the charge travels round a circle. In the starting frame the circle is dragged along $x$ at the velocity $E/B$, and the trajectory becomes a cycloid, the curve described by a point on the rim of a rolling wheel.

## One velocity for all {#tutti}

Leandro looks at the result and notices the thing that Ascanio wanted him to notice: the drift velocity $E/B$ contains neither the charge nor the mass. An electron and a proton, placed in the same crossed fields, turn in opposite directions on circles of very different radii, and the centre of their circles moves in the same direction, at the same velocity. Thomson’s selector is the special case of a charge that enters with an initial velocity equal to $E/B$: in the moving frame it is at rest, and in the laboratory frame it proceeds in a straight line without turning.

In general, any constant force $\vec F$, applied to a charge in a magnetic field, produces a drift $\vec v_d = \vec F\times\vec B/(qB^2)$. For the electric force, $\vec F = q\vec E$, the charge cancels out. For gravity, $\vec F = m\vec g$, the charge remains, and ions and electrons drift in opposite directions: their drifts form a current. Leandro connects the result with the radiation belts, where the drifts due to the non-uniform field carry protons one way and electrons the other.

## The drift of weight {#peso}

Leandro tries the general formula with the gravity of {{pianeta}}. A proton in the field of the base undergoes its own weight $m_pg$, which is vertical. For the drift only the component of the field perpendicular to gravity counts, that is the horizontal one, about 17 microteslas, and the drift is $m_pg/(eB_h)$. Leandro obtains about {{vg|1}} millimetres per second, and for an electron a velocity 1836 times smaller, in the opposite direction. The gravitational drift exists, but for particles as light as these it is negligible beside those produced by electric fields and by the shape of the magnetic field. It becomes important for charged grains of dust in the rings of giant planets, where the specific charge is small and the planet’s gravity large, and the dust follows orbits that are no longer Kepler’s.

## The thruster {#propulsore}

Ascanio opens the design. In a Hall-effect thruster an axial electric field accelerates xenon ions towards the exit, and a radial magnetic field, produced by coils around an annular channel, traps the electrons. The electrons, which are light, turn around the field on minute circles and drift at the velocity $E/B$ along the channel, in the azimuthal direction, perpendicular to both fields. The channel is a closed ring, and the electrons circulate in it without leaving: they form a circular current, the Hall current, which gives the thruster its name. Along their path they strike the xenon atoms and ionise them. The ions, about two hundred and forty thousand times heavier than the electrons, have Larmor radii much larger than the channel, and the magnetic field hardly deflects them: they come out almost straight, accelerated by the electric field, at tens of kilometres per second.

With an electric field of 20 thousand volts per metre and a magnetic field of 20 milliteslas, Leandro calculates a drift of one million metres per second. Ascanio confirms the order of magnitude and adds that it is precisely the separation between the two species, electrons guided by the field and ions almost free, that makes the engine efficient.

## What remains {#bilancio}

The equations of the magnetic force in a uniform field are those of a harmonic oscillator for the components of the velocity: the trajectory is a circle of radius $mv/(qB)$ travelled with angular frequency $qB/m$, and a component along the field, which stays constant, turns it into a helix. With a perpendicular electric field, in a frame that moves at $E/B$ a circle remains, and in the laboratory the charge drifts at $E/B$ in a direction perpendicular to the two fields, whatever its charge and mass. On this drift are based Thomson’s selector and the Hall-effect thruster.

## Check questions {#controllo}

::: esercizio The angular frequency [base]
Calculate the cyclotron angular frequency $\omega = eB/m$ of a proton in a field of 0.10 T and the radius of the circle for a velocity of $1.0\times10^{6}$ m/s.
>>> soluzione
$\omega = 9.58\times10^{7}\times0.10 \approx 9.6\times10^{6}$ rad/s; $r = v/\omega \approx 1.0\times10^{6}/9.6\times10^{6} \approx 0.10$ m.
:::

::: esercizio The drift [medio]
In a channel the electric field is $2.0\times10^{4}$ V/m and the magnetic field 20 mT, perpendicular to each other. What is the drift velocity of the electrons? And that of the ions, if they were equally guided by the field?
>>> soluzione
$v_d = E/B = 2.0\times10^{4}/0.020 = 1.0\times10^{6}$ m/s, equal for electrons and ions in the same direction: the drift does not depend on the charge or on the mass.
:::

::: esercizio The cycloid [avanzato]
A charge starts at rest in crossed fields $E$ and $B$. Show that its greatest velocity is $2E/B$ and that the greatest distance from the starting point, in the direction of the electric field, is $2mE/(qB^2)$.
>>> soluzione
In the frame moving at $E/B$ the charge starts with velocity $E/B$ and travels round a circle of radius $r = m(E/B)/(qB) = mE/(qB^2)$. In the laboratory the velocity is the sum of the velocity on the circle and of the drift velocity, and it is at most $2E/B$ when the two are parallel. The furthest point along $\vec E$ is one diameter away, $2mE/(qB^2)$.
:::
