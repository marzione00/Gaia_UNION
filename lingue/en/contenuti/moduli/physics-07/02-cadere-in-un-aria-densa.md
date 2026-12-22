---
id: m02
titolo: Falling through dense air
sottotitolo: The two laws of the resistance of a fluid, terminal velocity and a method for calculating motion in small steps, tried out from the tower of the weather station
tipo: capitolo
livello: applica
minuti: 55
luogo: sito:stazione
concetti: viscous drag; quadratic drag; terminal velocity; step-by-step calculation; contact forces and field forces
fonti: Book of the galaxy, chapter “Friction and constraints”, paragraphs “Drag in a medium and terminal velocity” and “Drag in a medium: a second look and step-by-step calculation”; G. G. Stokes, On the Effect of the Internal Friction of Fluids on the Motion of Pendulums, Transactions of the Cambridge Philosophical Society 9 (1851); O. Reynolds, An Experimental Investigation of the Circumstances which Determine whether the Motion of Water shall be Direct or Sinuous, Philosophical Transactions of the Royal Society 174 (1883); R. Gunn, G. D. Kinzer, The Terminal Velocity of Fall for Water Droplets in Stagnant Air, Journal of Meteorology 6 (1949)
c-rho: pPa*0.029/(8.314*T)
c-kp: 0.5*pPa*0.029/(8.314*T)*0.5
c-vt: sqrt(80*g/(0.5*pPa*0.029/(8.314*T)*0.5))
c-vte: sqrt(2*80*9.80665/(1.2*0.5))
c-hh: 80*g/(0.5*pPa*0.029/(8.314*T)*0.5)/(2*9.80665)
c-tau: sqrt(80*g/(0.5*pPa*0.029/(8.314*T)*0.5))/g
c-re: pPa*0.029/(8.314*T)*8*0.5/2.05e-5/1e6
c-vs: 2*(1e-5)^2*1000*g/(9*2.05e-5)
c-fr: 0.5*pPa*0.029/(8.314*T)*1.5*10^2
c-fre: 0.5*1.2*1.5*10^2
c-rat: pPa*0.029/(8.314*T)/1.2
c-nu: 2.05e-5/(pPa*0.029/(8.314*T))
---
## The tower {#traliccio}

The weather station, on the headland to the north of the harbour, has a steel lattice tower thirty metres high, with anemometers and thermometers at different heights. Tomás Ortega also uses it for an experiment that he shows to visitors newly arrived from Earth. From the platform at the top he drops, one after the other, a steel marble, a tennis ball and a thin plastic balloon. The marble arrives at the ground first, the ball much later, and the balloon comes down with the slowness of a leaf, swaying. On Earth the three falls would last, apart from the balloon, a little more than two and a half seconds each. Here the air, with a density of about {{rho|0}} kilograms per cubic metre, about {{rat|0}} times that of the Earth’s air at sea level, brakes everything that moves.

The module explains what the force exerted by a fluid on a moving body depends on, why every falling body reaches a maximum velocity, and how motion is calculated when the formulas of kinematics cease to work.

## The force of a fluid {#fluido}

A body moving in a fluid, air or water, undergoes a contact force opposite to its velocity with respect to the fluid: drag. The force arises in two ways. The fluid has a viscosity, an internal friction between its layers, and the body drags along with it the nearest fluid, which in its turn drags the more distant fluid. The body, moreover, has to push aside the fluid it meets, setting it in motion, and the fluid pushed forwards and sideways reacts on the body, by the third law.

According to which of the two mechanisms prevails, drag follows two different laws. At low velocities, for small bodies and very viscous fluids, viscosity prevails, and the force is proportional to the velocity. At high velocities, for large bodies and fluids of low viscosity, the displaced fluid prevails, and the force is proportional to the square of the velocity. The criterion that separates the two regimes is a pure number, the Reynolds number, which Osborne Reynolds introduced in 1883 while studying the motion of water in pipes:

$$ Re = \frac{\rho\, v\, L}{\eta} , $$

where $\rho$ is the density of the fluid, $v$ the velocity, $L$ the size of the body and $\eta$ the viscosity of the fluid. For $Re$ much smaller than 1 the drag is viscous; for $Re$ of a few thousand or more it is quadratic; in between, the two are mixed.

## Viscous drag {#viscosa}

For a sphere of radius $r$ in the viscous regime, George Gabriel Stokes derived in 1851 an exact formula:

$$ F = 6\pi\,\eta\, r\, v . $$

The force depends on the viscosity of the fluid and on the size of the sphere, while the density of the fluid is absent from the formula. It is a surprising consequence, which on {{pianeta}} has an observable effect. The viscosity of a gas, as James Clerk Maxwell proved in the middle of the nineteenth century, depends very little on the pressure: the planet’s atmosphere, although tens of times denser than the Earth’s, has a viscosity of about $2 \times 10^{-5}$ Pa·s, almost the same as that of the Earth’s air. Cloud droplets, with a radius of a hundredth of a millimetre, fall in the viscous regime, and their terminal velocity, about {{vs|3}} m/s, is very close to that of the droplets of the Earth’s clouds, a little more than one centimetre per second. The planet’s clouds float like those of the Earth.

## Quadratic drag {#quadratica}

For a larger or faster body, drag is quadratic, and is written

$$ F = \tfrac12\,\rho\, C\, A\, v^2 , $$

where $A$ is the area of the cross-section of the body perpendicular to the motion and $C$, the drag coefficient, is a pure number that depends on the shape: about 0.5 for a sphere, about 1 for a human body standing up, more than 1 for an open parachute, a little more than 0.04 for a streamlined profile. Here the density of the fluid appears, and counts more than anything else.

A rover of the colony, with an effective cross-section $C A$ of 1.5 square metres, travelling at 10 m/s, undergoes a drag of about {{fr|0}} N, against the {{fre|0}} N or so that it would undergo on Earth at the same speed. For this reason the harbour rovers travel slowly, rarely above 30 kilometres per hour, and have the shape of a flattened egg: every reduction in the shape coefficient translates into energy saved.

## Terminal velocity {#limite}

A body falling from rest starts without drag, because its velocity is zero, and accelerates with the acceleration of gravity. As the velocity grows, so does the drag, which opposes the weight, and the acceleration decreases. When the drag becomes equal to the weight, the resultant vanishes, and the body goes on at constant velocity: it is the terminal velocity. In the quadratic regime it is obtained by equating the two forces,

$$ m g = \tfrac12\,\rho\, C A\, v_\ell^2 \qquad\Rightarrow\qquad v_\ell = \sqrt{\frac{2 m g}{\rho\, C A}} . $$

For a person of 80 kilograms, lying flat, with $C A$ of about 0.5 square metres, the terminal velocity on {{pianeta}} is about {{vt|1}} m/s; on Earth the same person would reach about {{vte|0}} m/s. The difference has practical consequences. A person who falls from a cliff on the planet’s coast arrives at the ground, at most, with the velocity that on Earth they would reach by jumping from about {{hh|1}} metres. The Reynolds number of that fall, about {{re|1}} million, confirms that the regime is quadratic.

Terminal velocity grows with the square root of the mass and decreases with the square root of the cross-section. For bodies of the same shape and the same material, the mass grows with the cube of the size and the cross-section with the square, so the terminal velocity grows with the square root of the size: a big stone falls faster than a small one. What decides is the ratio between the mass and the cross-section, and this is why, from the tower, the steel marble, small and dense, beats the tennis ball, which is larger and almost empty. Galileo was right to maintain that all bodies fall with the same acceleration, but his statement concerns the vacuum, and on {{pianeta}} the vacuum is a very long way off.

## How quickly the limit is reached {#tempo}

A falling body reaches terminal velocity in a time of the order of $v_\ell/g$, the time it would take to reach it in free fall. For the person of the example this time is about {{tau|2}} s: after a couple of seconds the fall is already almost uniform. On Earth the characteristic time is more than five seconds, and a parachutist takes about ten seconds to come close to terminal velocity.

The Earth’s raindrops, studied with great precision by Ross Gunn and Gilbert Kinzer in 1949, reach terminal velocity after falling a few metres, and the largest, of five or six millimetres, fall at about nine metres per second. On {{pianeta}} a drop of two millimetres falls at about one metre per second, and the rain, seen from the harbour, seems to come down in slow motion.

## Step-by-step calculation {#passi}

The motion of a body with quadratic drag has an exact solution, but it is enough to change the problem a little, for example by adding a wind that changes with height, for the formulas to become impossible to solve by hand. There is a method, however, that always works: step-by-step calculation, which divides time into short intervals $\Delta t$ and, in each interval, treats the acceleration as constant.

The simplest method, attributed to Leonhard Euler, uses two rules. At the beginning of every interval the acceleration is calculated with the second law, using the velocity at that instant:

$$ a_n = g - \frac{k\, v_n^2}{m} , \qquad k = \tfrac12\,\rho\,C A . $$

Then the velocity is updated, supposing that the acceleration stays the same for the whole interval:

$$ v_{n+1} = v_n + a_n\,\Delta t . $$

With $\Delta t = 0.25$ s, the calculation for the person of the example, with $k$ of about {{kp|1}} kg/m, gives the following table, compared with the exact solution.

| time (s) | step-by-step velocity (m/s) | exact velocity (m/s) |
|---:|---:|---:|
| 0.00 | 0.00 | 0.00 |
| 0.25 | 2.26 | 2.20 |
| 0.50 | 4.34 | 4.10 |
| 0.75 | 5.95 | 5.54 |
| 1.00 | 6.99 | 6.52 |
| 1.50 | 7.85 | 7.54 |
| 2.00 | 8.04 | 7.91 |

The step-by-step calculation reproduces the right trend: the velocity grows quickly at first, then more and more slowly, and approaches the limit. The values, however, are systematically a little too high, because in every interval the method uses the acceleration at the beginning, which is the largest in the interval. The error depends on the step. With $\Delta t = 0.05$ s, five times smaller, the velocity at one second turns out to be 6.61 m/s, within a little more than one per cent of the exact value. Reducing the step costs more calculations and gives better results: it is the compromise of every numerical calculation.

The method has a merit that exact formulas lack: it adapts itself to any force. Tomás uses it with a spreadsheet to predict where the ballast of the weather balloons will fall, with a wind that changes in direction and strength from one height to another. The laws are the same as those of the module; only the way of solving them changes.

## What to take with you {#portare}

The drag of a fluid is a contact force opposite to the velocity of the body with respect to the fluid. For small Reynolds numbers it is viscous, proportional to the velocity, and depends on the viscosity and on the size of the body; for large Reynolds numbers it is quadratic, and depends on the density of the fluid, on the cross-section and on the shape. A falling body reaches terminal velocity when the drag equals the weight. When formulas are not enough, motion is calculated in steps, updating acceleration and velocity at short intervals.

The step-by-step method is taken up again, with other numerical examples, in the paragraph [“Drag in a medium: a second look and step-by-step calculation”](unit:physics-07#s-2-11).

## Check questions {#controllo}

::: esercizio The marble from the tower [medio]
A steel marble has a radius of 1 cm and a mass of 33 g. With $C = 0.5$, what is its terminal velocity on {{pianeta}}? Does it reach the limit before touching the ground, after thirty metres of fall?
>>> soluzione
$A = \pi \times 0.01^2 \approx 3.14 \times 10^{-4}$ m². $v_\ell = \sqrt{2 \times 0.033 \times {{g|2}}/({{rho|1}} \times 0.5 \times 3.14 \times 10^{-4})} \approx 9.3$ m/s. The characteristic time is about one second, and in that time the marble travels a few metres: it arrives at the ground almost at terminal velocity.
:::

::: esercizio The next step [base]
Starting from the table of the module, work out with the step-by-step method the velocity at 0.25 s from that at 0 s, showing the calculation.
>>> soluzione
At $t = 0$ the velocity is zero and $a_0 = g$. So $v_1 = 0 + {{g|2}} \times 0.25 \approx 2.26$ m/s.
:::

::: esercizio The indifferent droplet [medio]
Explain why the velocity of fall of a cloud droplet is almost the same on Earth and on {{pianeta}}, while that of a person is very different.
>>> soluzione
The droplet falls in the viscous regime, where the drag depends on the viscosity of the gas, almost equal on the two planets, and is indifferent to the density. The person falls in the quadratic regime, where the drag is proportional to the density, tens of times greater on {{pianeta}}.
:::
