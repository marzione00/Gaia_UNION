---
id: m03
titolo: The pendulum and the gravity of the planet
sottotitolo: Why the clock of the first expedition ran late
tipo: capitolo
livello: applica
minuti: 40
luogo: sito:spedizione, sito:osservatorio
concetti: simple pendulum; small-angle approximation; dependence of the period on g and on the length; measuring g with a pendulum; isochronism; harmonic motion and uniform circular motion
fonti: Book of the galaxy, chapter “Harmonic oscillations”, section 5.5; V. F. Lenzen, R. P. Multhauf, Development of Gravity Pendulums in the 19th Century, United States National Museum Bulletin 240 (1965); Dictionary of Scientific Biography, entry “Richer, Jean”
c-L1: 1
c-P1: 2*pi*sqrt(L1/g)
c-P1E: 2*pi*sqrt(L1/g0)
c-rate: sqrt(g/g0)
c-lossDay: 86400*(1-rate)
c-lossH: lossDay/3600
c-Ls: g/pi^2
c-LsE: g0/pi^2
c-Lb: 0.6
c-Pb: 2*pi*sqrt(2*Lb/(3*g))
c-Leq: 2*Lb/3
c-wrot: 2*pi/(dayH*3600)
c-acen: wrot^2*R*1000
c-acr: acen/g
c-acp: 100*acr
c-dTp: 50*acr
c-minday: dTp/100*1440
c-short: 100*(1-gRel)
c-alpha: 1.2e-5
c-dTemp: 10
c-drift: 0.5*alpha*dTemp*86400
c-Lm: 0.85
c-Pm: 2*pi*sqrt(Lm/g)
c-n20: 20*Pm
c-gm: 4*pi^2*Lm/Pm^2
c-dLm: 0.002
c-dt20: 0.2
c-relg: dLm/Lm + 2*dt20/n20
c-dg: relg*gm
---
## The clock that ran late {#ritardo}

Among the objects kept at the camp of the first expedition there is a pendulum clock, brought from Earth almost as a joke by a crew member with a passion for antique instruments. The logbook tells that, after the first twenty-four hours on the planet, the clock was almost three hours behind the electronic chronometers of the shuttle. Some thought of a fault in the mechanism. The explanation was another, and the first expedition found it in a few lines of calculation: the clock was working perfectly, but on a planet with a weaker gravity its pendulum swung more slowly.

On {{pianeta}} gravity is {{gRel|2}} times the Earth’s. The period of a pendulum is inversely proportional to the square root of $g$, so every oscillation lasts longer by a factor $\sqrt{g_0/g}$, and the clock, which counts the oscillations, advances at the rate of {{rate|3}} seconds for every true second. In an Earth day of 86,400 seconds it loses {{lossDay|0}} seconds, about {{lossH|1}} hours. It is the delay that surprised the expedition.

A very similar episode happened on Earth in 1672. The French astronomer Jean Richer was sent by the Academy of Sciences in Paris to Cayenne, in French Guiana, about five degrees from the equator, for astronomical observations. His pendulum clock, regulated in Paris, lost about two and a half minutes a day in Cayenne; historical reconstructions give two minutes and 28 seconds. To obtain the right rhythm again Richer had to shorten the pendulum. The result was soon interpreted as proof that gravity at the equator is a little weaker than in Paris. This chapter reconstructs the reasoning behind both discoveries.

## The model of the simple pendulum {#modello}

A simple pendulum is a model: a point mass $m$ hanging from a wire of length $L$, massless and inextensible, free to swing in a vertical plane around the point of suspension. A real pendulum, such as a metal sphere hanging from a thin wire, comes close to the model when the sphere is small compared with the length of the wire and the wire weighs much less than the sphere.

The position of the pendulum is described by a single number, the angle $\theta$ between the wire and the vertical, measured in radians and positive on one side. Two forces act on the mass: the tension of the wire, directed along the wire towards the point of suspension, and the weight $mg$, directed downwards. It is best to resolve the weight into two parts. The component along the wire, $mg\cos\theta$, combines with the tension and determines the centripetal force that keeps the mass on the circle. The component perpendicular to the wire, tangent to the trajectory, is $-mg\sin\theta$ and is the one that makes the mass move along the arc: it is the restoring force of the pendulum. The minus sign indicates that it always points towards the vertical.

The displacement along the arc is $s = L\theta$. The second law of dynamics applied in the tangential direction gives

$$m\,\frac{\mathrm{d}^2 s}{\mathrm{d}t^2} = -m g \sin\theta \qquad\Longrightarrow\qquad L\,\frac{\mathrm{d}^2 \theta}{\mathrm{d}t^2} = -g\sin\theta .$$

The mass appears on both sides and cancels. The motion of a simple pendulum is independent of the hanging mass: a sphere of lead and one of cork, if the air did not slow them differently, would swing together. Galileo described experiments of this kind in the *Discourses* of 1638, and the reason is the same that makes the time of fall of bodies of different mass equal: the force that moves them, their weight, is proportional to the mass, that is to the same quantity that measures their inertia.

## The small-angle approximation {#piccoli}

The equation found is not yet that of harmonic motion, because on the right $\sin\theta$ appears instead of $\theta$. The restoring force of the pendulum follows Hooke’s law only approximately, because it grows less than in proportion to the angle. For small angles, however, the sine of an angle expressed in radians is very close to the angle itself.

| Angle | In radians | $\sin\theta$ | Relative error of $\sin\theta \approx \theta$ |
|---|---|---|---|
| 5° | 0.08727 | 0.08716 | 0.13% |
| 10° | 0.17453 | 0.17365 | 0.51% |
| 20° | 0.34907 | 0.34202 | 2.1% |
| 30° | 0.52360 | 0.50000 | 4.7% |

Up to about ten degrees the error stays below one per cent. With the substitution $\sin\theta \approx \theta$ the equation becomes

$$\frac{\mathrm{d}^2 \theta}{\mathrm{d}t^2} = -\frac{g}{L}\,\theta ,$$

which is the equation of harmonic motion with the quantity $\theta$ in place of $x$ and with

$$\omega^2 = \frac{g}{L} .$$

The pendulum, for small oscillations, is a harmonic oscillator. Its “elastic constant” is made of gravity instead of an elastic material, and the place of the mass is taken by the length. Everything established in the previous chapters can be transferred: the solution is $\theta(t) = \theta_0\cos(\omega t + \varphi)$, the motion is isochronous, the energy passes between kinetic and potential twice per cycle.

::: errore Degrees or radians
The approximation $\sin\theta \approx \theta$ holds only with the angle in radians. In degrees the sine of 5° is about 0.087, very far from 5. A frequent error in calculations on pendulums is to enter the amplitude in degrees into formulas that require it in radians.
:::

## The period of the pendulum {#periodo}

From the angular frequency follows the period:

::: legge Period of the simple pendulum
For small oscillations
$$T = 2\pi\sqrt{\frac{L}{g}},$$
independent of the mass and, within the small-angle approximation, of the amplitude.
:::

The formula contains only two quantities, and both appear under the square root. A pendulum four times as long has twice the period. A pendulum taken to a planet with four times weaker gravity also has twice the period. Length and gravity play opposite, symmetrical parts: lengthening the pendulum is equivalent, as far as its rhythm is concerned, to weakening gravity.

With the numbers of {{pianeta}}, where $g = {{g|2}}\un{m/s^2}$, a pendulum one metre long has period

$$T = 2\pi\sqrt{\frac{1\un{m}}{{{g|2}}\un{m/s^2}}} = {{P1|3}}\un{s},$$

against {{P1E|3}} s on Earth. The “seconds pendulum”, the one that takes one second for each half oscillation and so has a period of two seconds, is {{LsE|3}} m long on Earth. On {{pianeta}} it must be $L = g/\pi^2 = {{Ls|3}}\un{m}$ long. The colony’s first clockmaker, who built a pendulum clock for the school, had to shorten the pendulum by more than twenty centimetres compared with the designs from Earth.

Dimensional analysis confirms the form of the formula. The quantities that could influence the period are the length in metres, gravity in metres per second squared, the mass in kilograms and the amplitude, a pure number. No combination of metres and metres per second squared contains kilograms, so the mass cannot enter; the only combination with the dimensions of a time is $\sqrt{L/g}$. Dimensional analysis leaves open only the possibility that the numerical factor depends on the amplitude: it is precisely what happens at large amplitudes, as the module “When the pendulum stops being harmonic” shows.

## The physical pendulum {#fisico}

Many real pendulums have their mass distributed along the body: a rod, a door, a leg that swings as we walk. A rigid body free to rotate about a horizontal axis that does not pass through its centre of mass is called a physical pendulum. Its period for small oscillations is

$$T = 2\pi\sqrt{\frac{I}{m g d}},$$

where $I$ is the moment of inertia about the axis of rotation and $d$ the distance between the axis and the centre of mass. The simple pendulum is the particular case in which all the mass is at distance $L$, with $I = mL^2$ and $d = L$, and the formula becomes $2\pi\sqrt{L/g}$ again.

For a thin, uniform rod of length $\ell$, hung by one end, $I = \frac13 m\ell^2$ and $d = \ell/2$, so

$$T = 2\pi\sqrt{\frac{2\ell}{3g}} .$$

A rod {{Lb|1}} m long on {{pianeta}} oscillates with period {{Pb|3}} s, like a simple pendulum {{Leq|2}} m long: the equivalent length of a rod hung by one end is two thirds of its length. The legs of a walking person are physical pendulums of this type, and the natural rhythm of the step, the one that is kept up without effort, depends on their length and on gravity. On a planet with lower gravity the natural step is slower; the colony’s explorers notice it in the first days, when they walk “as in a dream”.

## Measuring g with a pendulum {#misura}

The formula of the period can be read the other way round: by measuring the length and the period of a pendulum we obtain gravity,

$$g = \frac{4\pi^2 L}{T^2} .$$

For centuries it was the most precise method for measuring $g$, and geodesists used it until the middle of the twentieth century. Measuring $L$ with a tape measure is easy; measuring the period requires more care. A hand-operated stopwatch has an uncertainty of about two tenths of a second, due to the reflexes of the person using it, and it is a large uncertainty compared with a period of two seconds. The solution is to measure the time of many oscillations: the uncertainty of the stopwatch stays the same and is divided by the number of oscillations.

An example with numbers. A pendulum of length $L = {{Lm|2}}\un{m}$ on {{pianeta}} has period {{Pm|3}} s; twenty oscillations last {{n20|1}} s. If the length is known to within {{dLm|3}} m and the time of the twenty oscillations to within {{dt20|1}} s, the relative uncertainty on $g$ is the sum of the relative uncertainty of the length and of twice that of the time, because the time appears squared:

$$\frac{\Delta g}{g} = \frac{\Delta L}{L} + 2\,\frac{\Delta t}{t} = {{relg|4}} .$$

The measurement therefore gives $g = ({{gm|2}} \pm {{dg|2}})\un{m/s^2}$. The dominant term is that of the time: to improve the measurement it is better to count more oscillations than to measure the length with a more precise rule. The module “Measuring gravity at the marker” of this planet carries out the measurement at the marker of the first expedition, and it teaches how to choose the number of oscillations.

::: metodo Counting oscillations
The stopwatch is started when the pendulum passes through the lowest point, instead of when it reverses its motion, because at the lowest point the mass is fast and the instant of the passage is better defined. We count “zero” at the first passage in the same direction, then “one”, “two” and so on, up to the chosen number.
:::

## Gravity, rotation and shape of the planet {#rotazione}

Let us go back to Richer’s clock. Isaac Newton, in the *Principia*, interpreted the delay at Cayenne with two effects. The first is the rotation of the Earth: a body at the equator describes a wide circle every day, and a small part of gravity serves to supply it with the centripetal force, so that the apparent weight decreases. The second is the shape of the Earth, flattened at the poles and widened at the equator: anyone at the equator is farther from the centre and gravity is a little weaker. Measurements with pendulums in many places thus became one of the ways of determining the shape of the planet.

The same reasoning holds on {{pianeta}}. The planet completes a turn on itself in about {{dayH|1}} hours and has a radius of about {{R|0}} km. At the equator the centripetal acceleration required by the rotation is

$$a_c = \omega_{\text{rot}}^2 R = {{acen|4}}\un{m/s^2},$$

equal to {{acp|2}}% of gravity. A pendulum at the equator would therefore swing more slowly than at the poles by about half of this fraction, {{dTp|2}}%, because the period follows the square root of $g$. On a clock the difference is about {{minday|1}} minutes a day, a value similar to the one measured by Richer: settlers who intend to build pendulum clocks for distant stations will have to regulate them place by place, as the astronomers of the seventeenth century did.

::: nota What a pendulum really measures
A pendulum measures the apparent gravity in the place where it is: the combination of the attraction of the planet and of the effect of the rotation. For this reason the value of $g$ that appears on the planets’ cards is an average reference value, and local measurements deviate from it slightly.
:::

## How precise a pendulum clock is {#precisione}

Once corrected for the gravity of the planet, a pendulum clock still has an enemy: temperature. A steel rod lengthens by about {{alpha}} of its length for every kelvin of increase in temperature; the number is called the coefficient of linear expansion. If between day and night the temperature of the classroom changes by {{dTemp}} degrees, the length of the pendulum changes by a fraction $\alpha\,\Delta T$, and the period, which follows the square root of the length, changes by half of that fraction. Accumulated over a whole day, the effect is

$$\Delta t \approx \tfrac12\,\alpha\,\Delta T \cdot 86{,}400\un{s} = {{drift|1}}\un{s}.$$

A few seconds a day seems little, but for an astronomical clock or for navigation it was an unacceptable error. The English clockmakers of the eighteenth century solved the problem with compensated pendulums: George Graham, in the 1720s, hung from the pendulum a vessel of mercury, which by expanding upwards shifted the centre of mass in the opposite direction to the lengthening of the rod; John Harrison built gridiron pendulums, with rods of brass and of steel arranged so that the expansions of the two metals compensated each other. In both cases the idea is the same: what counts is the distance between the point of suspension and the centre of oscillation, and it is kept constant by combining materials that expand differently.

A well-compensated pendulum, enclosed in a case that protects it from draughts, keeps the error within a fraction of a second a day. On {{pianeta}}, where the average temperature of the surface is about {{Tc|0}} °C and the damp air of the lagoon corrodes metals, the colony’s clockmaker has chosen a rod of carbon fibre, which expands very little. The module “Biography of a clock” tells how clocks then abandoned the pendulum for faster, more stable oscillators.

::: sintesi What to take away
- The restoring force of the pendulum is the component of the weight tangent to the arc, $-mg\sin\theta$; the mass cancels.
- For small angles, in radians, $\sin\theta \approx \theta$ and the pendulum is a harmonic oscillator with $\omega^2 = g/L$ and $T = 2\pi\sqrt{L/g}$.
- On {{pianeta}} a pendulum of one metre has a period of {{P1|2}} s and a pendulum clock regulated on Earth loses about {{lossH|1}} hours a day.
- By measuring $L$ and $T$ we obtain $g = 4\pi^2 L/T^2$; it is best to time many oscillations.
:::

## Check questions {#controllo}

::: esercizio Twice the mass [base]
Twice the mass is hung from the pendulum of the expedition’s clock, leaving the length unchanged. Does the delay of the clock change?
>>> soluzione
No. The period $2\pi\sqrt{L/g}$ is independent of the mass, because the mass appears both in the restoring force and in the inertia and cancels. To correct the delay the pendulum has to be shortened.
:::

::: esercizio How much to shorten it [medio]
By how much must a pendulum one metre long be shortened for it to have on {{pianeta}} the same period that it had on Earth?
>>> soluzione
The period stays the same if the ratio $L/g$ stays the same: $L' = L\,g/g_0 = 1\un{m}\cdot{{gRel|2}}$. The pendulum therefore has to be shortened to {{gRel|2}} m, that is by {{short|0}} cm.
:::

::: esercizio The slower step [medio]
Why does a person walking on {{pianeta}} tend to take slower steps than on Earth, without getting any more tired?
>>> soluzione
The leg that swings forwards during the step behaves like a physical pendulum, with a period proportional to $\sqrt{\ell/g}$. With a lower gravity the natural period of the leg lengthens by a factor $\sqrt{g_0/g}$ and the spontaneous rhythm of the step slows down.
:::
