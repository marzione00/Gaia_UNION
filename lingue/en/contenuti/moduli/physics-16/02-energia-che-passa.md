---
id: m02
titolo: Energy changing hands
sottotitolo: Velocity, kinetic energy and elastic energy along a cycle
tipo: capitolo
livello: applica
minuti: 35
luogo: sito:miniera, sito:avamposto
concetti: velocity and acceleration in harmonic motion; kinetic energy and elastic potential energy; conservation of energy and phase portrait; harmonic motion and uniform circular motion; limits of the ideal model (large amplitudes, friction)
fonti: Book of the galaxy, chapter “Harmonic oscillations”, section 5.4; H. D. Young, R. A. Freedman, University Physics, chapter on oscillations (recent editions)
c-mc: 400
c-kc: 2.5e5
c-wc: sqrt(kc/mc)
c-Pc: 2*pi/wc
c-fc: 1/Pc
c-dc: mc*g/kc
c-dcE: mc*g0/kc
c-Ac: 0.012
c-Ec: 0.5*kc*Ac^2
c-vc: wc*Ac
c-ac: wc^2*Ac
c-acg: ac/g
c-ms: 0.8
c-ks: 180
c-As: 0.04
c-Es: 0.5*ks*As^2
c-vs: sqrt(2*Es/ms)
c-ws: sqrt(ks/ms)
c-ls: ms*g/ks
c-lsE: ms*g0/ks
c-xh: As/2
c-vh: ws*sqrt(As^2-xh^2)
c-xq: As/sqrt(2)
c-mp: 0.5
c-vp: 4
c-Mb: 60
c-Sb: 0.25
c-kb: 1000*g*Sb
c-u: mp*vp/(Mb+mp)
c-Ki: 0.5*mp*vp^2
c-Kf: 0.5*(Mb+mp)*u^2
c-Ab: u*sqrt((Mb+mp)/kb)
c-Lp: 2
c-th: 0.15
c-Ep: 0.5*Mb*g*Lp*th^2
c-EpE: 0.5*Mb*g0*Lp*th^2
c-vpend: th*sqrt(g*Lp)
c-Pc2: 2*pi*sqrt(2*mc/kc)
---
## The cage of the mine {#gabbia}

In the area’s mine the miners go down the shafts inside a steel cage hanging from a cable. When the cage stops suddenly on arrival, for a few instants it bounces up and down, while the cable lengthens and shortens by a few millimetres. The miners say that “the cable is breathing”. The phenomenon is harmless, but the team that designed the plant had to calculate it with care, because a cable that vibrates too much wears out quickly and a cage that bounces makes the people inside it uneasy.

The first field chapter of this planet described harmonic motion through forces. This chapter describes it through energy. The point of view of energy has two advantages. It makes it possible to answer many questions, such as the velocity at a certain point or the amplitude after a collision, without knowing the law of motion. And it explains naturally why real oscillations die out: the energy of the motion does not disappear, it passes to the surroundings.

## Velocity and acceleration along the cycle {#velocita}

In harmonic motion the position is $x(t) = A\cos(\omega t + \varphi)$. The velocity is the rate at which the position changes, and the acceleration the rate at which the velocity changes. The connection with uniform circular motion, introduced in the first chapter, makes it possible to write them without calculations. A point going round a circle of radius $A$ with angular velocity $\omega$ has a velocity of magnitude $\omega A$, tangent to the circle, and an acceleration of magnitude $\omega^2 A$, directed towards the centre. Projecting these two vectors onto the diameter we obtain

$$v(t) = -\omega A \sin(\omega t + \varphi), \qquad a(t) = -\omega^2 A \cos(\omega t + \varphi) = -\omega^2 x(t).$$

The three functions have the same form and the same period, but they are out of phase. The velocity reaches its maximum, $v_{\max} = \omega A$, a quarter of a period after the position has touched an extreme, that is when the body passes through equilibrium. The acceleration is always in opposite phase to the position: greatest and positive when the body is at the lowest point, greatest and negative at the highest point.

For the cage of the mine, of mass $m = {{mc}}\un{kg}$ hanging from a cable that behaves like a spring of constant $k = {{kc}}\un{N/m}$, the angular frequency is $\omega = \sqrt{k/m} = {{wc|1}}\un{rad/s}$ and the period {{Pc|3}} s: about {{fc|1}} bounces per second, the “breathing” that the miners feel. If after the braking the cage oscillates with an amplitude of {{Ac|3}} m, a little more than a centimetre, the maximum velocity is $\omega A = {{vc|2}}\un{m/s}$ and the maximum acceleration $\omega^2 A = {{ac|1}}\un{m/s^2}$, about {{acg|1}} times the planet’s gravity. It is an acceleration that can be felt in the legs, and the design keeps it under control through the choice of cable and brake.

## The work of the spring and elastic potential energy {#potenziale}

To stretch a spring work has to be done, because the spring opposes a force that grows with the extension. The work is calculated as the area under the graph of the force as a function of the displacement. By Hooke’s law the graph of $kx$ is a straight line starting from the origin, and the area up to the displacement $x$ is that of a triangle of base $x$ and height $kx$:

$$U(x) = \tfrac12\,k\,x^2 .$$

This is elastic potential energy, the energy stored in the deformation. It depends on the square of the displacement, so it is the same for an equal extension and compression, and becomes four times as great if the displacement doubles. It is positive at every point except at equilibrium, where it is zero: stable equilibrium is the lowest point of a parabola-shaped “valley” of potential energy.

::: definizione Elastic potential energy
The potential energy of a system with restoring force $F = -kx$ is $U = \frac12 k x^2$, measured from the equilibrium position. It is the work needed to take the system from equilibrium to the displacement $x$.
:::

There is a delicate point for the cage, which hangs and so is subject to gravity too. The weight pulls the cable and stretches it before any oscillation: at equilibrium the static extension is $mg/k = {{dc|4}}\un{m}$ on {{pianeta}}, against {{dcE|4}} m on Earth. It might be feared that the energy of the motion has to contain one more gravitational term. The calculation shows that, if the displacement $x$ is measured from the new equilibrium position, the sum of the elastic energy of the cable and of the gravitational potential energy of the cage is $\frac12 k x^2$ plus a constant. The linear term due to the weight cancels with the one due to the static extension. For the oscillations, then, only $\frac12 k x^2$ counts, and the planet’s gravity plays a part only in fixing where the equilibrium is.

::: approfondimento The calculation of the cancellation
Let $y$ be the total extension of the cable and $y_0 = mg/k$ the static one. With $y = y_0 + x$ the elastic energy is $\frac12 k (y_0 + x)^2 = \frac12 k y_0^2 + k y_0 x + \frac12 k x^2$. The gravitational energy of the cage, which goes down by $x$, changes by $-mgx = -k y_0 x$. Adding them up, the linear terms cancel and there remains $\frac12 k y_0^2 + \frac12 k x^2$, a constant plus the energy of a horizontal spring.
:::

## Kinetic energy and total energy {#totale}

A body of mass $m$ moving with velocity $v$ possesses kinetic energy $K = \frac12 m v^2$. In an oscillator without friction the only force that does work is the restoring one, which is conservative, and so the sum

$$E = K + U = \tfrac12 m v^2 + \tfrac12 k x^2$$

stays constant during the motion. At the turning points the velocity is zero and all the energy is potential: $E = \frac12 k A^2$. At equilibrium the displacement is zero and all the energy is kinetic: $E = \frac12 m v_{\max}^2$. Setting the two expressions equal we find $v_{\max} = A\sqrt{k/m} = \omega A$ again, the same result obtained with the projection of circular motion.

::: legge Energy of the harmonic oscillator
In the absence of friction the mechanical energy of the oscillator stays constant and is $E = \frac12 k A^2$: it depends on the square of the amplitude and on the elastic constant, while the mass makes no difference.
:::

The independence of the mass may be surprising. It is explained by observing that the energy is fixed by the initial deformation: to stretch by $A$ a spring of constant $k$ the same work is always needed, whatever is hanging from it. A larger mass will receive that same energy while moving more slowly. For the cage of the mine, with $A = {{Ac|3}}\un{m}$, the energy of the bounce is $\frac12 k A^2 = {{Ec}}\un{J}$, very little compared with the energy of the descent, but enough to make the cable vibrate for many cycles.

## The exchange within a cycle {#scambio}

Following the energy along a cycle helps us to visualise the motion. Take a sensor of mass $m = {{ms|1}}\un{kg}$ mounted on a spring of constant $k = {{ks}}\un{N/m}$, of the type used in the anemometers of the weather station, and shift it by $A = {{As|2}}\un{m}$ from equilibrium. The total energy is $\frac12 k A^2 = {{Es|3}}\un{J}$ and the angular frequency $\omega = {{ws}}\un{rad/s}$.

| Position | Potential energy | Kinetic energy | Velocity |
|---|---|---|---|
| $x = A$ | $E$ | $0$ | $0$ |
| $x = A/2$ | $E/4$ | $3E/4$ | $\frac{\sqrt3}{2}\,\omega A$ |
| $x = 0$ | $0$ | $E$ | $\omega A$ |
| $x = -A/2$ | $E/4$ | $3E/4$ | $\frac{\sqrt3}{2}\,\omega A$ |
| $x = -A$ | $E$ | $0$ | $0$ |

The table contains a fact that is not very intuitive: halfway between the extreme and equilibrium the body already possesses three quarters of the maximum kinetic energy and 87% of the maximum velocity. With the numbers of the sensor, at $x = {{xh|2}}\un{m}$ the velocity is ${{vh|3}}\un{m/s}$ against a maximum velocity of ${{vs|2}}\un{m/s}$. The body spends little time near the centre, where it is fast, and a long time near the extremes, where it slows down and turns back. For this reason a photograph taken at a random instant catches the body more often near the extremes than at the centre.

From the equality between the total energy and the sum of the two energies the velocity is also obtained as a function of the position, a useful relation when what matters is the velocity with which the body passes a point and the moment of the passage makes no difference:

$$v(x) = \pm\,\omega\sqrt{A^2 - x^2}.$$

The double sign reminds us that for every position the body passes twice in a cycle, once on the way out and once on the way back.

The two energies, considered separately, oscillate in time with twice the frequency of the position: the potential energy touches its maximum at both extremes, that is twice per cycle. Their average value over a cycle is the same, $E/2$ each. It is a result that is found again in the theory of gases and of heat, where every mode of vibration of a molecule carries on average half of its energy as kinetic and half as potential.

## The phase portrait {#fase}

A compact way of representing the oscillator is to draw, instead of position and velocity as functions of time, the velocity as a function of the position. Every instant of the motion becomes a point of the plane $(x, v)$, and the whole motion a curve, which is called the phase portrait. From the conservation of energy,

$$\frac{x^2}{A^2} + \frac{v^2}{(\omega A)^2} = 1,$$

which is the equation of an ellipse with semi-axes $A$ and $\omega A$. The representative point travels along the ellipse clockwise, taking one period for a full turn. Oscillations with greater energy correspond to larger ellipses, all with the same shape: the phase portrait of the harmonic oscillator is a family of concentric ellipses.

::: figura fase
{"w":420,"h":250,"items":[{"t":"axes","o":[210,125],"x":[190,"x"],"y":[110,"v"],"sx":1,"sy":1},{"t":"line","p":[30,125,210,125],"c":"ax"},{"t":"line","p":[210,235,210,125],"c":"ax"},{"t":"poly","pts":[[350,125],[343,153],[324,177],[294,196],[257,208],[210,212],[163,208],[126,196],[96,177],[77,153],[70,125],[77,97],[96,73],[126,54],[163,42],[210,38],[257,42],[294,54],[324,73],[343,97],[350,125]],"c":"force"},{"t":"poly","pts":[[280,125],[276,139],[267,151],[252,160],[233,166],[210,168],[187,166],[168,160],[153,151],[144,139],[140,125],[144,111],[153,99],[168,90],[187,84],[210,82],[233,84],[252,90],[267,99],[276,111],[280,125]],"c":"force2"},{"t":"text","p":[352,112],"s":"A","a":"start"},{"t":"text","p":[218,32],"s":"ωA","a":"start"}]}
---
Phase portrait of the harmonic oscillator: each ellipse corresponds to an energy; the inner ellipse has half the amplitude and a quarter of the energy of the outer one.
:::

The phase portrait becomes precious when the model gets complicated. An oscillator with friction loses energy at every cycle and its curve stays open, winding in a spiral towards the origin. A pendulum with large amplitudes has curves that are deformed compared with ellipses. Recognising a spiral or a deformed curve at a glance is the first step towards understanding that the ideal model is no longer enough.

## A guided example: the stone on the buoy {#sasso}

The energy method shows its strength in problems in which the motion begins with a collision. A boy of the colony drops a stone of {{mp|1}} kg onto a buoy of the walkway, at rest at equilibrium; the stone arrives with a velocity of {{vp}} m/s and stays on top of the buoy. The buoy has mass {{Mb}} kg and, as calculated in the first field chapter, an elastic constant $k = \rho g S = {{kb}}\un{N/m}$. How far down will the buoy go at its lowest point?

The problem is solved in two phases, and confusing them is the most frequent error. During the collision, which is very brief, the internal forces between stone and buoy are very large and a part of the kinetic energy becomes heat and deformation. What is conserved, instead, is momentum. Just after the collision buoy and stone move together with velocity

$$u = \frac{m_s v_s}{M + m_s} = {{u|4}}\un{m/s}.$$

The kinetic energy of the stone before the collision was {{Ki|1}} J; that of the system just after is {{Kf|4}} J. Almost all the energy of the stone has been dissipated in the collision: a collision in which the bodies stay together is the most dissipative possible.

In the second phase mechanical energy is conserved. The system starts from equilibrium with velocity $u$ and oscillates; the initial kinetic energy is entirely transformed into elastic energy at the lowest point, so $\frac12 (M + m_s) u^2 = \frac12 k A^2$, from which

$$A = u\sqrt{\frac{M + m_s}{k}} = {{Ab|4}}\un{m}.$$

An amplitude of a few millimetres: the buoy hardly notices the stone. The calculation neglects a detail that is worth mentioning. The stone, by staying on top of the buoy, increases its weight, and the equilibrium position drops by $m_s g/k$; the oscillation takes place around the new equilibrium, starting from a point above it. Strictly speaking, the initial energy also includes this small deviation, which increases the amplitude slightly. The problem module of this planet proposes the complete version.

## The pendulum seen through energy {#pendolo}

Energy also offers the quickest way to understand why the planet’s gravity enters the rhythm of a pendulum and stays out of that of a spring. A pendulum of length $L$ shifted by an angle $\theta$ from the vertical is higher than its lowest point by $L(1 - \cos\theta)$. For small angles, measured in radians, $1 - \cos\theta \approx \theta^2/2$, and the potential energy is

$$U \approx \tfrac12\, m g L\, \theta^2 .$$

It has the same form as elastic energy, with the angle in place of the displacement and with $mgL$ in place of $k$. The “restoring” action of the pendulum is made of gravity: where gravity is lower, the valley of potential energy is less steep and the pendulum comes back more slowly. For a swing {{Lp}} m long with a child and the seat, {{Mb}} kg in all, pushed up to {{th|2}} rad, about nine degrees, the energy of the motion is {{Ep}} J on {{pianeta}} and would be {{EpE}} J on Earth, with the same amplitude. The velocity at the lowest point, $\theta\sqrt{gL}$, is {{vpend|2}} m/s.

The third field chapter of this planet develops the pendulum in full; here it is enough to observe that the comparison between the two energies, $\frac12 k x^2$ and $\frac12 mgL\theta^2$, already contains the answer to a question that the settlers often ask: why spring clocks brought from Earth work and pendulum clocks have to be adjusted.

## Counting the energy of a vibration {#bilancio}

One last exercise in reasoning concerns orders of magnitude. The energy of an oscillator often seems tiny, like the {{Es|3}} J of the sensor of the anemometer, and yet vibrations are a serious problem for structures. The reason is that an oscillator that is fed regularly accumulates energy cycle after cycle if the push arrives at the right moment. The wind blowing on the anemometer produces vortices that are shed at a regular rhythm; if that rhythm coincides with the natural frequency of the sensor, every vortex adds a little energy at the right phase, and the amplitude grows until the loss through friction in one cycle equals the energy received. With a high quality factor the balance is reached at a large amplitude.

This is the phenomenon of resonance, treated in the colony’s case on the walkways. From the point of view of energy it can be summed up like this: the steady amplitude is the one for which the energy dissipated in one cycle, proportional to $A^2$ divided by $Q$, equals the energy supplied in one cycle. Reducing $Q$, that is adding friction on purpose with a damper, is the simplest way of keeping the amplitude low.

## Where the energy goes when the motion dies out {#smorzamento}

No real oscillation lasts for ever. The cable of the mine dissipates energy inside itself, the steel fibres rub against one another, the air of the shaft slows the cage. At every cycle the oscillator gives up a small fraction of its energy to the surroundings in the form of heat. Since the energy is proportional to the square of the amplitude, a loss of 2% of energy per cycle reduces the amplitude by about 1% per cycle; after a hundred cycles the amplitude has dropped to about a third of its initial value.

Engineers describe the rapidity of this loss with the quality factor $Q$, linked to the number of cycles that the oscillator completes before its energy is appreciably reduced. The cage of a mine has a $Q$ of a few tens; a good steel tuning fork exceeds a thousand; a quartz crystal for clocks reaches tens of thousands. The higher $Q$, the more suitable the oscillator is for measuring time, because its rhythm depends less on how it is fed.

Damping does not cancel what has been said so far. As long as the loss per cycle is small, the period stays practically the ideal one and the energy of every cycle is still $\frac12 k A^2$ with the amplitude of that cycle. The ideal model describes the single cycle well; damping describes the slow descent from one cycle to the next. The chapter of the book treats damping quantitatively in section 5.6.

::: sintesi What to take away
- The velocity and the acceleration of the oscillator are sinusoids out of phase with the position; $v_{\max} = \omega A$, $a_{\max} = \omega^2 A$.
- Elastic potential energy is $\frac12 k x^2$; the total energy $E = \frac12 k A^2$ stays constant and passes between kinetic and potential form twice per cycle.
- For a hanging oscillator, if the displacement is measured from the new equilibrium, gravity vanishes from the energy of the motion.
- The phase portrait of the ideal oscillator is an ellipse; with friction it becomes a spiral.
:::

## Check questions {#controllo}

::: esercizio Half the amplitude [base]
The amplitude of the oscillations of the cage is halved. What happens to the energy of the motion and to the maximum velocity?
>>> soluzione
The energy, proportional to $A^2$, becomes a quarter; the maximum velocity, proportional to $A$, is halved. Anyone who answers that the energy is halved forgets that energy depends on the square of the amplitude.
:::

::: esercizio A heavier cage [medio]
In the same mine a cage of twice the mass is braked so that it oscillates with the same amplitude. Compare energy, period and maximum velocity with those of the cage of {{mc}} kg.
>>> soluzione
The energy $\frac12 k A^2$ is the same, because cable and amplitude are the same. The period grows by $\sqrt2$, from {{Pc|3}} s to {{Pc2|3}} s, because $T = 2\pi\sqrt{m/k}$. The maximum velocity $\omega A$ is reduced by the factor $\sqrt2$: the same kinetic energy is carried by twice the mass.
:::

::: esercizio Where it is halfway [medio]
In which position does the sensor of {{ms|1}} kg have half of its energy in kinetic form?
>>> soluzione
When $U = E/2$, that is $\frac12 k x^2 = \frac14 k A^2$, and so $x = A/\sqrt2 \approx 0.71\,A = {{xq|3}}\un{m}$. At half the amplitude, instead, the kinetic energy is already three quarters of the total.
:::
