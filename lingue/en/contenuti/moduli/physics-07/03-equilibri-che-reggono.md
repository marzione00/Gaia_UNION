---
id: m03
titolo: Equilibria that hold, equilibria that give way
sottotitolo: The condition of equilibrium, stability, the oscillations of a spring and the forces that appear in an accelerated frame, studied among the ruins of the observatory on the hill
tipo: capitolo
livello: approfondisci
minuti: 55
luogo: sito:osservatorio
concetti: equilibrium condition; stability of equilibrium; oscillations of a mass on a spring; accelerated frames and apparent forces; centripetal force; constraint reactions
fonti: Book of the galaxy, chapter “Friction and constraints”, paragraphs “Springs, equilibrium and small oscillations”, “Equilibrium and stability”, “Dynamics of circular motion” and “Accelerated frames and apparent weight”; A. P. French, Vibrations and Waves (Norton, 1971); D. Kleppner, R. Kolenkow, An Introduction to Mechanics (Cambridge University Press, 2014), chapters 3 and 9
c-pb: 2*pi*sqrt(0.5/g)
c-sx: 0.4*g/40*100
c-ps: 2*pi*sqrt(0.4/40)
c-ps2: 2*pi*sqrt(1.6/40)
c-th: atan(1.5/g)*180/pi
c-ap: sqrt(g^2+1.5^2)
c-om: 2*pi/4
c-ac: (2*pi/4)^2*2
c-fc: 50*(2*pi/4)^2*2
c-mu: (2*pi/4)^2*2/g
---
## The ruins on the hill {#rovine}

On the hill that overlooks the harbour there remain the walls of an observatory built by the first settlers and then abandoned, when they realised that the planet’s clouds let the sky be seen only a few nights a year. Of the dome there remains the ring of rails on which it turned, of the telescope mounting a basalt pillar with a revolving platform. Mei Zhou climbs up there with her classmates for an afternoon of experiments: a bowl and a marble, a spring and a few masses, a plumb line, and the revolving platform, which still turns if it is pushed.

Every experiment concerns the same theme: a body in equilibrium, and what happens when it is displaced. The module follows the experiments in the order in which Mei did them.

## The condition of equilibrium {#condizione}

A point body is in equilibrium when the resultant of the forces acting on it is zero:

$$ \sum \vec F = \vec 0 . $$

By the first law, a body in equilibrium at rest stays at rest. The equality is a vector one, and is written component by component: the sum of the horizontal components is zero, and so is that of the vertical components. For an extended body, which can also rotate, a second condition is needed, on the moments of the forces, which the module leaves to other chapters: here the bodies are small, or the forces all pass through the same point.

The marble at rest at the bottom of the bowl is in equilibrium because its weight, downwards, is balanced by the reaction of the bowl, perpendicular to the surface, which at the bottom points upwards. The same marble at rest on top of an upturned bowl is in equilibrium too: the reaction of the surface, at the highest point, still points upwards, and balances the weight. The condition of equilibrium is satisfied in both cases. And yet anyone knows that the two equilibria are very different.

## Stable, unstable, neutral {#stabilita}

The difference is seen by displacing the marble a little. In the upright bowl, the marble displaced towards the edge finds itself on an inclined surface, the reaction tilts towards the centre, and the resultant of weight and reaction pushes the marble towards the bottom: the marble comes back. On the upturned bowl, the marble displaced from the highest point finds itself on a surface inclined outwards, the resultant pushes it even further away, and the marble rolls off. On a horizontal table, finally, the displaced marble stays where it is put, because the resultant is zero at every point.

The three cases define three types of equilibrium. An equilibrium is stable if, after a small displacement, the resultant of the forces brings the body back towards the position of equilibrium; it is unstable if it moves it away; it is neutral if it remains zero. The criterion concerns small displacements: a marble in the bowl, displaced until it goes over the edge, falls out, and a stable equilibrium remains so only within a certain distance.

The criterion has a continual practical use. A crane, a rover on a slope, a lattice tower in the wind, a pile of crates in the harbour warehouse: for each of them we ask whether the equilibrium holds and up to what displacement. An engineer, to judge the stability of a structure, imagines displacing the structure a little and looks at the direction of the resultant force. If the force brings it back, the structure holds; if it moves it away, a breath is enough to make it fall.

## The restoring force {#richiamo}

In the stable equilibrium of the bowl, the force that brings the marble back grows with the displacement: for small displacements it is, to a good approximation, proportional to the displacement and opposite to it. It is the same behaviour as that of a spring, and the resemblance is profound. Near a stable equilibrium, almost every system behaves like a mass attached to a spring, with a restoring force

$$ F = -k\,x , $$

where $x$ is the displacement from the position of equilibrium and $k$ a constant that measures the stiffness of the restoring force. For the marble in the bowl, the constant depends on the curvature of the bottom; for a real spring, on the material and on the shape of the coil; for the deck of a ferry that pitches, on the shape of the hull.

The consequence of a restoring force proportional to the displacement is an oscillating motion. The marble released from a point near the bottom of the bowl comes down, goes past the bottom, climbs the other side, stops, comes back, and oscillates about the bottom. If the bottom of the bowl is a spherical cap of radius 50 cm, and the marble slides without rolling, small oscillations have a period of about {{pb|2}} s, the same as that of a pendulum half a metre long.

## The spring and its oscillations {#molla}

Mei hangs a mass of 400 grams from the spring. The spring, with a constant of 40 N/m, stretches to a new position of equilibrium, where the elastic force equals the weight: the extension is $m g/k$, about {{sx|1}} cm. Then Mei pulls the mass down by a few centimetres and lets it go.

The mass oscillates about the position of equilibrium, and the second law, written for the displacement $x$ from the position of equilibrium, gives

$$ m\,a = -k\,x . $$

The weight has disappeared from the equation: it is already balanced by the part of the elastic force that corresponds to the equilibrium extension, and only the additional force due to the displacement counts. The solution of the equation is a harmonic oscillation, with a period

$$ T = 2\pi\sqrt{\frac{m}{k}} . $$

With Mei’s numbers the period is about {{ps|3}} s. The period has three properties that are easily checked. It grows with the square root of the mass: with a mass four times larger, 1.6 kilograms, it doubles, and becomes about {{ps2|2}} s. It decreases with the square root of the constant: a stiffer spring oscillates more quickly. And it is independent of the amplitude, at least as long as the spring follows Hooke’s law: an oscillation of one centimetre and one of five last the same time.

The period is also independent of gravity. The same spring with the same mass oscillates with the same period on Earth, on {{pianeta}} and on a station in orbit, where the mass has no apparent weight at all. Gravity changes only the position of equilibrium, the initial extension. For this reason, on orbiting stations, astronauts weigh themselves with an oscillating spring: from the period they obtain the mass.

## Dense air damps {#smorzamento}

On Earth Mei’s mass would oscillate for minutes before stopping. On {{pianeta}} it stops after a few tens of oscillations, because the dense air brakes it at every passage. Air resistance takes energy away from the oscillation, and the amplitude decreases at every cycle: it is a damped oscillation. With a cardboard disc attached to the mass, which increases the cross-section, Mei obtains an oscillation that dies out in three or four cycles. The period, meanwhile, changes very little: damping reduces the amplitude much more than it lengthens the period, at least as long as it remains weak.

Damping is the principle of the shock absorbers of the rovers. The spring of the suspension absorbs the unevenness of the ground, and by itself would make the rover oscillate for a long time after every hole; the shock absorber, a piston moving in a viscous oil, damps the oscillation in one cycle or a little more.

## The plumb line in the rover {#piombo}

The fourth experiment is done on the way back. Mei hangs a plumb line from the ceiling of the rover, and watches the line as the rover sets off. The line, vertical as long as the rover is at rest, tilts backwards during the acceleration, and becomes vertical again when the velocity settles.

Seen by someone outside the rover, in an inertial frame, the phenomenon is explained with the second law. The bob accelerates together with the rover, with a horizontal acceleration $a$. Only two forces act on the bob: the weight, vertical, and the tension of the line. For the resultant to be horizontal and equal to $m\,a$, the tension must tilt forwards, with a horizontal component $m\,a$ and a vertical one $m\,g$. The line makes with the vertical an angle whose tangent is $a/g$. With an acceleration of 1.5 m/s², the angle is about {{th|1}} degrees.

Seen by someone inside the rover, the bob is at rest, and the line is tilted. To explain the equilibrium of a body at rest with a tilted line, the observer on board has to add a third force, horizontal, directed backwards, equal to $-m\,\vec a$. It is an apparent force: no body exerts it, and it appears only because the frame of the rover is accelerating. With this force added, the passenger can use the conditions of equilibrium as if the frame were inertial. The weight and the apparent force together behave like an effective gravity, tilted, of magnitude $\sqrt{g^2 + a^2}$, about {{ap|2}} m/s²: it is the force that the passenger feels pressing them against the back of the seat and the seat itself.

## The revolving platform {#piattaforma}

The last experiment is the most amusing. The platform of the mounting has a radius of two metres, and the pupils make it turn once every four seconds. Mei sits on the edge, and feels a force that pushes her outwards.

For someone watching from the ground, Mei travels round a circle of two metres in radius with an angular velocity of about {{om|2}} rad/s. A body in uniform circular motion has an acceleration directed towards the centre, the centripetal acceleration, which is $\omega^2 r$, about {{ac|2}} m/s². By the second law a force directed towards the centre is needed, the centripetal force, which for a girl of 50 kilograms is about {{fc|0}} N. No rope holds Mei: the centripetal force is the static friction between her trousers and the platform, directed towards the centre. The coefficient of static friction must be at least {{mu|2}}, otherwise Mei slides outwards.

The word centripetal describes the role of the force, and the force, each time, has a concrete origin: the tension of a rope that whirls a stone, the friction of tyres on a bend, the gravity of the star for a planet in orbit. The free-body diagram of a body in circular motion contains only the true forces; the centripetal force is their resultant, and adding it as a separate force would mean counting it twice.

For Mei, sitting on the platform, the frame rotates, and she is at rest. To explain her own equilibrium she has to add an apparent force, directed outwards, the centrifugal force, of magnitude $m\,\omega^2 r$: it is what she feels. In the frame of the platform the centrifugal force balances the friction; in the frame of the ground the centrifugal force is absent, and the friction is the centripetal force that bends the trajectory. The two descriptions are equivalent, provided each remains consistent with its own frame.

## What to take with you {#portare}

A body is in equilibrium when the resultant of the forces is zero, and the equilibrium is stable if a small displacement produces a force that brings it back. Near a stable equilibrium the restoring force is proportional to the displacement, and the body oscillates with a period $2\pi\sqrt{m/k}$, independent of the amplitude and of gravity. In an accelerated frame apparent forces appear, $-m\,\vec a$ for a straight-line acceleration and the centrifugal force for a rotation: they make it possible to treat the body as in equilibrium in the accelerating frame, and they disappear in the inertial frame, where the centripetal force is the resultant of the true forces.

Bends, inclined planes and bodies connected by strings come back in the paragraphs [“Inclined plane”](unit:physics-07#s-2-14) and [“Connected bodies and constraints”](unit:physics-07#s-2-15).

## Check questions {#controllo}

::: esercizio The spring scale of orbiting stations [medio]
A seat mounted on springs, with an overall constant of 2000 N/m, oscillates with a period of 0.80 s when it is empty and of 1.50 s with an astronaut sitting in it. What is the mass of the seat? And that of the astronaut?
>>> soluzione
From $T = 2\pi\sqrt{m/k}$ we obtain $m = k T^2/(4\pi^2)$. Empty: $m \approx 2000 \times 0.64/39.5 \approx 32$ kg. With the astronaut: $m \approx 2000 \times 2.25/39.5 \approx 114$ kg. The astronaut therefore has a mass of about 82 kg. An instrument of this type flew on the Skylab station in 1973.
:::

::: esercizio The plumb line in braking [base]
The rover brakes with a deceleration of 2 m/s². Which way does the plumb line tilt, and by what angle?
>>> soluzione
The line tilts forwards, in the direction of motion, by an angle with tangent $2/{{g|2}}$, about 12.5 degrees.
:::

::: esercizio The highest point [medio]
A small ball resting on top of a smooth dome is in equilibrium. Of what type? What would change if the dome had a small hollow at the top?
>>> soluzione
On top of the smooth dome the equilibrium is unstable. With a small hollow, the ball is in stable equilibrium for displacements smaller than the width of the hollow, and unstable for larger ones: stability depends on the size of the displacement.
:::
