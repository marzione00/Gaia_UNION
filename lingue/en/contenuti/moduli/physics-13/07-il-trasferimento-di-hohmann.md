---
id: m07
titolo: The Hohmann transfer
sottotitolo: The derivation, starting from the conservation of energy and of angular momentum, of the velocities at the pericentre and at the apocentre of an ellipse and of the two firings that take a satellite from one circular orbit to another, with its limits, worked out beneath the monolith of the plain
tipo: dimostrazione
livello: approfondisci
minuti: 45
luogo: raro:inselberg
concetti: Hohmann transfer; energy of a circular orbit; Kepler's laws; elliptic, parabolic and hyperbolic orbits; circular orbital velocity; orbital period
fonti: Book of the galaxy, chapter “Circular orbits”, paragraphs “Energy of orbits and escape velocity” and “Artificial satellites and space missions”; W. Hohmann, Die Erreichbarkeit der Himmelskörper (Munich, 1925); H. D. Curtis, Orbital Mechanics for Engineering Students (Butterworth-Heinemann, 2014), chapter 6
c-v1: sqrt(g*(R*1000)^2/((R+100)*1000))
c-vp: sqrt(2*g*(R*1000)^2*((R+2000)*1000)/(((R+100)*1000)*((R+100)*1000+(R+2000)*1000)))
c-va: sqrt(2*g*(R*1000)^2*((R+100)*1000)/(((R+2000)*1000)*((R+100)*1000+(R+2000)*1000)))
c-v2: sqrt(g*(R*1000)^2/((R+2000)*1000))
c-d1: sqrt(2*g*(R*1000)^2*((R+2000)*1000)/(((R+100)*1000)*((R+100)*1000+(R+2000)*1000)))-sqrt(g*(R*1000)^2/((R+100)*1000))
c-d2: sqrt(g*(R*1000)^2/((R+2000)*1000))-sqrt(2*g*(R*1000)^2*((R+100)*1000)/(((R+2000)*1000)*((R+100)*1000+(R+2000)*1000)))
c-rs: (g*(R*1000)^2*(dayH*3600/(2*pi))^2)^(1/3)/1000
c-r1: R+100
c-rr: (g*(R*1000)^2*(dayH*3600/(2*pi))^2)^(1/3)/1000/(R+100)
c-tt: pi*sqrt((((R+100)+(R+2000))*1000/2)^3/(g*(R*1000)^2))/60
c-ms: a^3/(year/365.25)^2
c-tp: 0.5*((a+5)/2)^1.5/sqrt(a^3/(year/365.25)^2)
c-tpd: 0.5*((a+5)/2)^1.5/sqrt(a^3/(year/365.25)^2)*365.25
---
## Beneath the monolith {#monolite}

On the plain to the north of {{colonia}} a monolith of dark rock rises alone, more than two hundred metres tall, which the rover teams use as a landmark. In the shelter of its shadow, during a halt, Sigrid Holm suggests that Dmitri Volkov prove the rule that she uses every week to move the satellites: the Hohmann transfer, the manoeuvre with two firings that takes a vehicle from one circular orbit to another with the least consumption, among all the manoeuvres with two tangential firings. Dmitri has with him a pocket book and a pencil.

## The statement {#enunciato}

To pass from a circular orbit of radius $r_1$ to a coplanar circular orbit of radius $r_2 > r_1$, the Hohmann transfer uses an ellipse tangent to the two orbits, with its pericentre on the inner one and its apocentre on the outer one. The two variations in velocity are

$$ \Delta v_1 = \sqrt{\frac{GM}{r_1}} \left( \sqrt{\frac{2 r_2}{r_1 + r_2}} - 1 \right) , \qquad \Delta v_2 = \sqrt{\frac{GM}{r_2}} \left( 1 - \sqrt{\frac{2 r_1}{r_1 + r_2}} \right) , $$

and the transfer lasts half the period of the ellipse.

## The proof {#dimostrazione}

**Hypotheses.** The planet is spherical and attracts like a point of mass $M$; the two orbits are circular and lie in the same plane; the firings are so brief that they change the velocity without moving the vehicle; the mass of the vehicle is negligible compared with that of the planet.

**The velocities on the ellipse.** On the transfer ellipse energy and angular momentum are conserved. At the pericentre, at distance $r_1$, and at the apocentre, at distance $r_2$, the velocity is perpendicular to the radius, and the conservation of angular momentum gives $v_p r_1 = v_a r_2$. The conservation of energy per unit mass gives

$$ \tfrac12 v_p^2 - \frac{GM}{r_1} = \tfrac12 v_a^2 - \frac{GM}{r_2} . $$

Substituting $v_a = v_p r_1/r_2$ and solving for $v_p$:

$$ \tfrac12 v_p^2 \left( 1 - \frac{r_1^2}{r_2^2} \right) = GM \left( \frac{1}{r_1} - \frac{1}{r_2} \right) \quad\Longrightarrow\quad v_p^2 = \frac{2 GM\, r_2}{r_1 (r_1 + r_2)} . $$

The step uses the factorisation $1 - r_1^2/r_2^2 = (r_2 - r_1)(r_2 + r_1)/r_2^2$ and $1/r_1 - 1/r_2 = (r_2 - r_1)/(r_1 r_2)$. By symmetry, $v_a^2 = 2GM r_1/(r_2(r_1 + r_2))$.

**The two firings.** On the inner orbit the vehicle goes at the circular velocity $\sqrt{GM/r_1}$; to enter the ellipse it has to pass to $v_p$, and the first firing is $\Delta v_1 = v_p - \sqrt{GM/r_1}$, which can be rewritten in the form of the statement by factoring out $\sqrt{GM/r_1}$. At the apocentre the vehicle goes at $v_a$, slower than the circular velocity $\sqrt{GM/r_2}$ of the outer orbit; the second firing is $\Delta v_2 = \sqrt{GM/r_2} - v_a$.

**The duration.** The vehicle covers half of the ellipse, with semi-major axis $a = (r_1 + r_2)/2$. By Kepler’s third law the time is $\pi\sqrt{a^3/GM}$.

## An example on the planet {#esempio}

Dmitri applies the formulas to the transfer of a satellite from the orbital station, at a height of 100 km, to a circular orbit at 2000 km. On the low orbit the satellite goes at about {{v1|0}} m/s; at the pericentre of the ellipse it has to go at about {{vp|0}} m/s, with a first firing of about {{d1|0}} m/s. After about {{tt|0}} minutes it arrives at the apocentre at about {{va|0}} m/s, while the orbit at 2000 km requires about {{v2|0}} m/s: the second firing is about {{d2|0}} m/s. In all, a little more than nine hundred metres per second.

## Why two tangential firings {#perche}

Sigrid explains to Dmitri why the Hohmann manoeuvre is the most economical among those with two firings. Every firing tangential to the trajectory uses the whole variation in velocity to change the energy of the orbit, without spending any of it on changing its direction. The first firing takes place where the vehicle is fastest, and there a variation in velocity produces the greatest variation in kinetic energy, because the variation in energy per kilogram is about the velocity times the variation in velocity.

## From one planet to another {#pianeti}

Walter Hohmann published his calculation in 1925 thinking of journeys between planets, and his formulas hold for any central body: it is enough to replace the mass of the planet with that of the star. For a journey from Earth to Mars the transfer ellipse has its perihelion on the Earth’s orbit and its aphelion on that of Mars, a semi-major axis of about 1.26 astronomical units, and the journey lasts half its period, about 259 days. Departure, however, is possible only when Mars is at the right point of its orbit to arrive at the aphelion together with the vehicle, and this configuration recurs about every 26 months. The launch windows towards Mars, which still today set the calendar of space agencies, are a direct consequence of Hohmann’s geometry.

Sigrid does the same calculation for an expedition that the colony is planning towards a body of the outer system, at 5 astronomical units from the star. The colony’s planet goes round at {{a|2}} astronomical units, and the star, as the third law applied to the planet’s year teaches, has a mass of about {{ms|2}} solar masses. The transfer ellipse has a semi-major axis of about $({{a|2}} + 5)/2$ astronomical units, and half its period, with distances in astronomical units and times in years, is

$$t = \frac12 \sqrt{\frac{a_t^3}{M_\star}} \approx {{tp|2}}\ \text{years},$$

about {{tpd|0}} days. The mass of the star shortens the times compared with a journey of the same length around the Sun, because at the same distance the orbits around a more massive star are faster.

## Limits of validity {#limiti}

The proof supposes coplanar orbits: if the planes are different, the plane change has to be added and may cost more than the transfer itself. It supposes instantaneous firings: with weak engines, which push for hours, the trajectory becomes a spiral and the consumption grows. Finally, the Hohmann manoeuvre ceases to be the most economical when the ratio between the radii exceeds about 11.9: in that case a transfer with three firings is better, which first climbs much higher than the final orbit, where a small push changes the shape of the orbit a great deal, and then comes down again. For transfers between the low orbits and the synchronous orbit of the planet, with a ratio of about 7.5, the Hohmann transfer remains the best.

## Check questions {#controllo}

::: esercizio The return [base]
To come back from the orbit at 2000 km to the one at 100 km, which firings are needed, and in what direction?
>>> soluzione
The same two, reversed and braking: one on the high orbit, which reduces the velocity by the second variation and puts the vehicle on the ellipse, and one at the pericentre, which slows it by the first variation and makes it circular on the low orbit.
:::

::: esercizio The case of equal radii [base]
What do Hohmann’s formulas give if $r_2 = r_1$?
>>> soluzione
Both variations are zero: with $r_2 = r_1$, $\sqrt{2r_2/(r_1+r_2)} = 1$ and $\sqrt{2r_1/(r_1+r_2)} = 1$. Staying on the same orbit costs nothing.
:::

::: esercizio The ratio of the radii [medio]
Check that the ratio between the radius of the planet’s synchronous orbit and that of the orbit at 100 km is about 7.5.
>>> soluzione
The synchronous radius is about {{rs|0}} km, that of the low orbit about {{r1|0}} km: the ratio is about {{rr|1}}.
:::

::: esercizio Towards Mars [medio]
Find the duration of the Hohmann journey from Earth to Mars, with the orbit of Mars at 1.52 astronomical units from the Sun.
>>> soluzione
The semi-major axis of the ellipse is $(1 + 1.52)/2 = 1.26$ astronomical units, and the period, by the third law, $1.26^{3/2} \approx 1.41$ years. The journey lasts half the period, about 0.71 years, that is about 258 days.
:::
