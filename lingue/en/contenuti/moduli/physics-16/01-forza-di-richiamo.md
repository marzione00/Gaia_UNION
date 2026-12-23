---
id: m01
titolo: The force that brings things back
sottotitolo: From the buoy that bobs on the lagoon to the equation of harmonic motion
tipo: capitolo
livello: base
minuti: 35
luogo: sito:avamposto, colonia
concetti: restoring force and equilibrium position; Hooke's law and spring constant; equation of harmonic motion; amplitude, angular frequency, phase; period and frequency; isochronism
fonti: Book of the galaxy, chapter “Harmonic oscillations”, sections 5.1-5.3; R. Hooke, Lectures de potentia restitutiva (1678)
c-d: 0.4
c-Tf: 2*pi*sqrt(d/g)
c-TfE: 2*pi*sqrt(d/g0)
c-ratio: Tf/TfE
c-m: 12
c-k: 300
c-w: sqrt(k/m)
c-Ts: 2*pi/w
c-f: 1/Ts
c-A: 0.05
c-Fmax: k*A
c-amax: w^2*A
c-d2: 4*d
c-mb: 60
c-Sb: 0.25
c-rho: 1000
c-db: mb/(rho*Sb)
c-kb: rho*g*Sb
c-Tb: 2*pi*sqrt(mb/kb)
c-Tbd: 2*pi*sqrt(db/g)
c-v0: 0.3
c-wb: 2*pi/Tb
c-Ab: v0/wb
c-Tf2: 2*pi*sqrt(d2/g)
---
## A buoy that always returns to its place {#boa}

The walkways of the settlement {{colonia}} rest on hollow floats, anchored to the bottom of the lagoon. Anyone who crosses them for the first time notices a curious fact: when a load resting on a walkway is suddenly removed, the float beneath it rises, falls, rises again, and for a few seconds goes on moving up and down with a regular rhythm. If the float is pressed hard and let go, the movement is wider; if it is barely pressed, it is smaller. The rhythm, however, seems the same. A child at the colony’s school counted the rises with a stopwatch and found about one and a half oscillations every two seconds, whether the push was hard or gentle.

This chapter explains why this happens. The explanation is the same for the buoy, for a mass hanging from a spring, for a branch that vibrates after an animal has passed and, with some caution, for a pendulum. All these systems have a position in which they stay still, and when they move away from it a force appears that pushes them back. From this property alone, if the force grows in proportion to the distance, there follows a motion with very precise characteristics, which physicists call harmonic motion.

## Equilibrium and restoring force {#equilibrio}

An equilibrium position is a point at which the sum of the forces on a body is zero. The buoy at rest on the lagoon is in equilibrium because the upward push of the water, Archimedes’ buoyant force, exactly compensates its weight. To describe the motion around this point it is best to choose a vertical axis with its origin right at the equilibrium position and to call $x$ the displacement: $x$ is positive if the buoy is higher up, negative if it is lower down.

If the buoy is pushed down by a few centimetres, a larger part of its volume ends up under water and the buoyant force grows, while the weight stays the same. The two forces cease to compensate each other and the buoyant force prevails: the resultant force is directed upwards, towards equilibrium. If the buoy is lifted, the opposite happens: the immersed part decreases, the weight prevails and the resultant force points downwards, once again towards equilibrium. In both cases the resultant force has the direction opposite to the displacement. A force with this property is called a restoring force.

::: definizione Restoring force
A restoring force is a force that vanishes at the equilibrium position and that, when the body moves away from it, points towards it. In one dimension, with the origin at equilibrium, it has the opposite sign to the displacement $x$.
:::

An equilibrium with a restoring force is called stable: a small disturbance produces a motion that stays close to equilibrium. A pencil balanced on its point is the opposite example: a tiny disturbance generates a force that takes the pencil still farther away, and the equilibrium is unstable. Oscillations are observed only around stable equilibria.

## The force proportional to the displacement {#hooke}

Knowing that the force points towards equilibrium is not enough to predict the motion; we also need to know how large it is. The simplest case, and the most important, is the one in which the force is proportional to the displacement. For a spring the fact was stated by Robert Hooke, who published it in 1678 in his lectures on “restitutive power” with the Latin motto *ut tensio, sic vis*, that is “as the extension, so the force”. In modern form the law is written

$$F = -k\,x$$

where $k$ is the elastic constant of the spring, measured in newtons per metre. The minus sign expresses the restoring action: if $x$ is positive the force is negative and vice versa. The value of $k$ says how stiff the spring is: a spring with $k = 300\un{N/m}$ exerts a force of 300 newtons if it is stretched by one metre, of 15 newtons if it is stretched by 5 centimetres.

::: legge Hooke’s law
For small deformations the elastic force is proportional to the displacement from the equilibrium position and opposite to it: $F = -kx$. The constant $k > 0$ depends on the material and on the shape of the elastic body.
:::

The buoy on the lagoon obeys the same law, with an elastic constant that the planet itself helps to fix. If the horizontal cross-section of the float at water level has area $S$, a displacement $x$ changes the immersed volume by $S x$ and the buoyant force by $\rho g S x$, where $\rho$ is the density of the water and $g$ the acceleration of gravity. The resultant force is therefore $F = -\rho g S\, x$, a Hooke’s law with constant

$$k_{\text{buoy}} = \rho\, g\, S .$$

On {{pianeta}}, where $g = {{g|2}}\un{m/s^2}$, the constant of a buoy is about {{gRel|2}} times the one that the same buoy would have on Earth. It is the first clue to a fact that will return in many modules of this planet: some oscillators depend on gravity, others do not.

The proportionality between force and displacement holds only within certain limits. A spring stretched too far is permanently deformed; a buoy pushed down so far that it ends up completely under water ceases to receive a growing push. There is, however, a deep reason why Hooke’s law describes well almost all small motions around a stable equilibrium. Any regular restoring force, looked at from very close up, resembles a straight line passing through equilibrium, just as any smooth curve, sufficiently enlarged, resembles its tangent line. The module “When the pendulum stops being harmonic” of this planet shows where this approximation ceases to work.

## From force to motion {#moto}

The second law of dynamics links force to acceleration: $F = m a$. If the only force that counts is the restoring one, we obtain

$$m\,a = -k\,x \qquad\text{that is}\qquad a = -\frac{k}{m}\,x .$$

This equality is the equation of harmonic motion. It says that at every instant the acceleration is proportional to the displacement and has the opposite direction. When the body passes through equilibrium, the force and the acceleration are zero and the velocity is greatest. When the body reaches the farthest point, the velocity vanishes for a moment and the acceleration is greatest, directed towards the centre.

The ratio $k/m$ has the dimensions of the inverse of a time squared: newtons per metre divided by kilograms gives $\mathrm{s^{-2}}$. It is natural then to define a quantity $\omega$, the angular frequency, such that

$$\omega^2 = \frac{k}{m}, \qquad \omega = \sqrt{\frac{k}{m}} .$$

The angular frequency is measured in radians per second. With this notation the equation of motion takes the form that is met throughout physics, from acoustics to electronics to quantum mechanics:

$$a = -\omega^2 x .$$

## The solution: a cosine {#soluzione}

It remains to find the function $x(t)$ that describes the position over time. One way of guessing it without the tools of calculus goes through uniform circular motion. Let us imagine a point that travels along a circle of radius $A$ with constant angular velocity $\omega$. Its acceleration is centripetal, directed towards the centre, and is $\omega^2 A$. If the point is looked at from the side, that is if its motion is projected onto a diameter, the projection moves back and forth along a segment. The position of the projection is $x = A\cos(\omega t + \varphi)$, where $\varphi$ is the initial angle, and its acceleration is the projection of the centripetal acceleration, that is $-\omega^2 x$. The projection of a uniform circular motion therefore obeys precisely the equation of harmonic motion.

::: legge Law of harmonic motion
A body subject only to a restoring force $F = -kx$ moves according to
$$x(t) = A\cos(\omega t + \varphi), \qquad \omega = \sqrt{k/m},$$
where the amplitude $A$ and the initial phase $\varphi$ depend on how the motion began.
:::

Those who know derivatives can check directly that the function works: differentiating $A\cos(\omega t + \varphi)$ twice with respect to time we obtain $-\omega^2 A\cos(\omega t + \varphi)$, that is $-\omega^2 x$. The module “Why the cosine”, at the Go deeper level, also shows that there are no other solutions.

The three constants of the law of motion have distinct meanings. The amplitude $A$ is the greatest displacement from equilibrium, in metres. The angular frequency $\omega$ fixes the rhythm and is decided by the system, that is by $k$ and by $m$. The initial phase $\varphi$, in radians, says at what point of the cycle the body was at time zero: with $\varphi = 0$ the body starts at rest from the highest point; with $\varphi = \pi/2$ it starts from equilibrium moving downwards. Amplitude and phase depend on the history, the angular frequency on the nature of the system.

## Period and frequency {#periodo}

The cosine repeats itself every time its argument grows by $2\pi$. The time needed is the period

$$T = \frac{2\pi}{\omega} = 2\pi\sqrt{\frac{m}{k}},$$

and its inverse is the frequency $f = 1/T$, the number of complete oscillations per second, measured in hertz. For a mass of {{m}} kg hanging from a spring with $k = {{k}}\un{N/m}$ we find $\omega = {{w|2}}\un{rad/s}$, $T = {{Ts|2}}\un{s}$ and $f = {{f|2}}\un{Hz}$. This result holds identically on Earth and on {{pianeta}}: $g$ does not appear in the formula. Gravity shifts the equilibrium position of the hanging mass, because the spring stretches a little more where the weight is greater, but it does not change the rhythm of the oscillations around that position.

The buoy behaves differently. Its mass is linked to the immersed volume by Archimedes’ principle: at equilibrium the weight $mg$ equals the buoyant force $\rho g S d$, where $d$ is the depth of immersion, and so $m = \rho S d$. Substituting into the formula of the period, density and area cancel:

$$T_{\text{buoy}} = 2\pi\sqrt{\frac{m}{k_{\text{buoy}}}} = 2\pi\sqrt{\frac{\rho S d}{\rho g S}} = 2\pi\sqrt{\frac{d}{g}} .$$

The period of a buoy depends only on its draught and on the planet’s gravity. A float immersed by {{d|1}} m oscillates with a period of {{Tf|2}} s on {{pianeta}} and of {{TfE|2}} s on Earth: on this planet the rhythm is slower by a factor {{ratio|2}}. The child who counted the rises had measured precisely this.

::: nota An approximation to remember
The calculation for the buoy neglects the water that the float drags along as it moves, which increases the effective mass a little and lengthens the period, and the friction with the water, which damps the motion in a few cycles. The value found is therefore an underestimate of the real period.
:::

## Isochronism: the rhythm does not depend on the push {#isocronismo}

The observation from which the chapter started now finds an explanation. In the formula of the period $m$ and $k$ appear, never the amplitude $A$. A wide oscillation and a small one last the same time. This property is called isochronism, from the Greek for “same time”.

An argument without formulas makes the fact less mysterious. If the amplitude doubles, the body has to cover twice the path; but the restoring force, proportional to the displacement, is in its turn twice as great at every corresponding point of the path, and so the acceleration and the velocity are twice as great too. Twice the path covered at twice the velocity requires the same time. The argument works only because the force grows exactly like the displacement: with a force that grew faster, wide oscillations would be quicker; with one that grew more slowly, slower.

Isochronism is the reason why harmonic oscillators are so useful for measuring time. A pendulum clock, a tuning fork or a quartz crystal keep their rhythm even when the amplitude changes a little, for example because the clock is running down. The module on the history of clocks follows this idea from 1602 to the present day.

## What decides the rhythm {#ritmo}

Without solving any equation the form of the period can be predicted with dimensional analysis. A mass–spring oscillator is described by two quantities, the mass $m$ in kilograms and the constant $k$ in $\mathrm{kg/s^2}$. The only combination of the two that gives a time is $\sqrt{m/k}$; the period must therefore be proportional to this square root, and the theory fixes the numerical factor $2\pi$. The same argument applied to the buoy, described by the depth $d$ and by gravity $g$, leads to $\sqrt{d/g}$.

The qualitative consequences can be read off at once. A more massive body, on the same spring, oscillates more slowly: the same force gives it a smaller acceleration. A stiffer spring, with the same mass, oscillates more rapidly. Making the mass four times as great doubles the period, because the period follows the square root. For the buoy the same pattern holds: a float with four times the draught, {{d2|1}} m instead of {{d|1}} m, oscillates with twice the period, {{Tf2|2}} s.

The quantities of harmonic motion can also be compared with one another. With amplitude $A = {{A|2}}\un{m}$ the mass hanging from the spring considered earlier undergoes a maximum force $kA = {{Fmax}}\un{N}$ and a maximum acceleration $\omega^2 A = {{amax|2}}\un{m/s^2}$, both reached at the turning points, where the velocity is zero. The energy of this motion is the subject of the second field chapter, “Energy changing hands”.

::: sintesi What to take away
- Around a stable equilibrium a restoring force acts; if it is proportional to the displacement, $F = -kx$, the motion is harmonic.
- The equation of motion is $a = -\omega^2 x$ with $\omega = \sqrt{k/m}$; the solution is $x(t) = A\cos(\omega t + \varphi)$.
- The period $T = 2\pi/\omega$ depends only on the system, and the amplitude makes no difference: it is isochronism.
- A mass on a spring oscillates at the same rhythm on every planet; a buoy, with $T = 2\pi\sqrt{d/g}$, oscillates more slowly where gravity is lower.
:::

## A buoy of the walkway, with its numbers {#numeri}

It is worth going over the reasoning again with a concrete float. The buoys of the walkways of {{colonia}} are hollow cylinders of mass $m = {{mb}}\un{kg}$, load included, with a horizontal cross-section of area $S = {{Sb|2}}\un{m^2}$. The water of the lagoon has a density close to $\rho = {{rho}}\un{kg/m^3}$, like fresh water on Earth.

The first step is to find the equilibrium. The buoy floats when the buoyant force equals the weight, that is when $\rho g S d = m g$. Gravity appears on both sides and cancels: the depth of immersion is

$$d = \frac{m}{\rho S} = {{db|2}}\un{m},$$

the same that the buoy would have on Earth. On a planet with lower gravity the float weighs less, but the water that it displaces also weighs less in the same proportion.

The second step is the elastic constant: $k = \rho g S = {{kb}}\un{N/m}$. Here gravity remains, because the restoring force is a weight of water too many or too few. The third step is the period: $T = 2\pi\sqrt{m/k} = {{Tb|2}}\un{s}$. The same number is obtained from the reduced formula $2\pi\sqrt{d/g}$, as it must be: {{Tbd|2}} s.

If a settler, on stepping onto the walkway, gives the buoy an initial velocity of {{v0|1}} m/s downwards starting from equilibrium, the amplitude of the motion is obtained from the maximum velocity, which in harmonic motion is $\omega A$. With $\omega = 2\pi/T = {{wb|2}}\un{rad/s}$ we find $A = v_0/\omega = {{Ab|3}}\un{m}$, that is about {{Ab|2}} m: an oscillation of a few centimetres, damped after a few cycles by the friction of the water.

## Recognising a harmonic motion in a graph {#grafico}

The graph of the position as a function of time of a harmonic motion is a sinusoid, and all the quantities of the motion can be read from it. The vertical distance between the time axis and a crest is the amplitude $A$. The horizontal distance between two successive crests is the period $T$. The position of the first crest with respect to time zero gives the phase: if the curve starts from a crest, the initial phase is zero; if it starts from the axis going up, the phase is $-\pi/2$, because $\cos(\omega t - \pi/2) = \sin(\omega t)$.

The slope of the graph at a point is the velocity at that instant. At the crests and at the troughs the tangent is horizontal: the velocity is zero, the body reverses its motion. Where the curve crosses the axis the slope is greatest: the body passes through equilibrium at the highest velocity. The curvature instead tells of the acceleration: at the crests the curve bends downwards and the acceleration is negative, at the troughs it bends upwards and the acceleration is positive, always opposite to the displacement.

This reading also works the other way round, to decide whether an observed motion really is harmonic. A recording in which the crests have the same height and are equally spaced, and in which the rising stretch is the mirror image of the falling stretch, is compatible with a harmonic motion. If the crests become lower from cycle to cycle, there is damping; if the period changes with the amplitude, the restoring force follows a law different from Hooke’s. The data-reading module of this planet applies the criterion to a recording from the weather station.

## The same motion in different systems {#sistemi}

The equation $a = -\omega^2 x$ describes a very wide family of phenomena, because any quantity that, when shifted from an equilibrium value, generates a tendency to return proportional to the deviation, oscillates in the same way. Only the meaning of the letters changes.

A flexible branch of the rosette ferns that grow on the shores of the lagoon, bent by the passage of an animal, oscillates around its straight position: the “spring” is the elasticity of the tissue, the “mass” is that of the branch and of the leaves. A tuning fork vibrates in the same pattern, with a frequency fixed by the dimensions and by the metal of its prongs. In an electric circuit with a capacitor and a coil the quantity that oscillates is the charge: the coil opposes changes in current as a mass opposes changes in velocity, and the capacitor calls the charge back towards zero like a spring. In a molecule of water or of carbon dioxide the atoms vibrate around the equilibrium distances of the bonds, and those vibrations absorb infrared light: the module “Invisible springs, jellyfish and climate” follows this connection as far as the climate of the planet.

Recognising the same mathematical structure in such different systems makes it possible to transfer results. Everything that is proved for a mass on a spring, such as isochronism or the form of the period, holds for every system in which a proportional restoring force and a quantity acting as inertia have been identified.

## Check questions {#controllo}

::: esercizio The buoy pushed harder [base]
A buoy of the walkway is pressed down by 2 cm and then by 6 cm, and each time let go. How do the period and the maximum velocity change?
>>> soluzione
The period stays the same, $2\pi\sqrt{d/g}$, because it does not depend on the amplitude. The maximum velocity, instead, triples: in harmonic motion it is $\omega A$, proportional to the amplitude. The most common error is to think that a wider oscillation lasts longer: the path is longer, but it is covered faster in the same proportion.
:::

::: esercizio The travelling spring [base]
A mass hanging from a spring oscillates with a period of 0.8 s on {{pianeta}}. With what period would it oscillate on Earth?
>>> soluzione
With the same period, 0.8 s. The period $2\pi\sqrt{m/k}$ depends on the mass and on the elastic constant, both equal on the two planets. On Earth the spring stretches more at equilibrium, because the weight is greater, but the oscillations around the new equilibrium have the same rhythm.
:::

::: esercizio A buoy with a greater draught [medio]
A buoy immersed by {{d|1}} m oscillates on {{pianeta}} with period {{Tf|2}} s. How deep must a buoy sit to oscillate with twice the period, and why?
>>> soluzione
Since $T = 2\pi\sqrt{d/g}$, the period is proportional to the square root of $d$. To double the period the depth of immersion must be four times as great: {{d2|1}} m. Doubling the depth would increase the period only by the factor $\sqrt 2 \approx 1.41$.
:::
