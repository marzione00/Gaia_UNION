---
id: m04
titolo: A dictionary for rotation
sottotitolo: The quantities of motion in a straight line translated, one by one, into the quantities of rotation, on the lantern of an abandoned lighthouse that turned floating on mercury, with the points where the translation ceases to work
tipo: analogia
livello: base
minuti: 35
luogo: sito:faro
concetti: angular position and velocity; angular acceleration; moment of inertia; torque and angular acceleration; angular momentum; rotational kinetic energy
fonti: Book of the galaxy, chapter “Rotation and moment of inertia”, paragraph “Angular kinematics and rigid bodies”; Encyclopaedia Britannica, entry “Lighthouse”, section on the optical apparatus; United States Lighthouse Society, T. Tag, “Lens Rotation”, on rotating optics and mercury floats
c-om: 2*pi/20
c-ir: 3000*0.8^2
c-tw: 20*g*0.05
c-ts: (2*pi/20)/(20*g*0.05/(3000*0.8^2))
c-ke: 0.5*3000*0.8^2*(2*pi/20)^2
c-lm: 3000*0.8^2*2*pi/20
---
## The lantern on mercury {#lanterna}

On the rocky point to the east of {{colonia}} there is an abandoned lighthouse. It was built by the first settlers on an ancient model, with a large optic of faceted glass that turned around the lamp and threw a beam of light over the sea at regular intervals. The optic, with its carriage, weighs about three tonnes, and to turn it with little effort the builders made it float in a ring-shaped trough full of mercury, which supports it almost without friction. On Earth the idea had been proposed by Augustin Fresnel in 1825 and put into practice in 1890 by Léon Bourdelles, chief engineer of the French lighthouse service; from then on many optics of several tonnes turned on a bath of mercury, driven by a clockwork mechanism moved by a weight that slowly descended in a tube.

Amani Njoroge, who trains the young people of the colony in running and skating, goes with Ravi Menon to the lighthouse. Ravi wants to understand whether the optic would still turn. Amani knows well the mechanics of motion in a straight line, that of her tracks: position, velocity, acceleration, mass, force. Ravi proposes an exercise to her: to translate every word of that mechanics into a word of rotation, and see whether the laws translate too.

## The words {#parole}

The position of a runner on the track is given by a distance from a starting point. The position of the optic is given by an angle from a reference direction, measured in radians. The velocity of the runner is the rate at which their position changes; the angular velocity of the optic is the rate at which its angle changes. When the lighthouse was working, the optic completed a revolution every twenty seconds, that is about {{om|3}} radians per second. Acceleration becomes angular acceleration, the rate at which angular velocity changes.

The formulas of uniformly accelerated motion translate without changing form. If the optic starts from rest with a constant angular acceleration, its angular velocity grows as $\omega = \alpha t$ and the angle travelled as $\theta = \tfrac12 \alpha t^2$, exactly like the velocity and the distance of a sprinter coming off the blocks.

## The laws {#leggi}

The translation goes on with the quantities that describe the causes of motion. Mass, which measures how much a body resists a change in its velocity, becomes the moment of inertia, which measures how much it resists a change in its angular velocity. The optic of the lighthouse, with its three tonnes distributed at about eighty centimetres from the axis on average, has a moment of inertia of about {{ir|0}} kg·m². Force becomes torque, and Newton’s second law, $F = ma$, becomes $\tau = I\alpha$.

The weight of the clockwork, twenty kilograms hung from a rope wound on a drum five centimetres in radius, exerts on the gear a torque of about {{tw|1}} N·m. If all that torque reached the optic without reductions and without friction, it would take it from rest to its running speed in about {{ts|0}} seconds. In real lighthouses a governor limited the speed, and the weight served above all to overcome the residual friction for hours, until the next winding.

## Energy and angular momentum {#energia}

The kinetic energy $\tfrac12 m v^2$ becomes $\tfrac12 I \omega^2$: the moving optic possessed about {{ke|0}} J, the energy of a runner of sixty kilograms jogging at a little less than two metres per second. The work of a force along a displacement, $F\,s$, becomes the work of a torque along an angle, $\tau\,\theta$, and the power $F v$ becomes $\tau \omega$. Momentum $m v$ becomes angular momentum $I \omega$, about {{lm|0}} kg·m²/s for the moving optic, and the conservation of momentum in the absence of external forces becomes the conservation of angular momentum in the absence of external torques.

| motion in a straight line | rotation about a fixed axis |
|---|---|
| position $x$ | angle $\theta$ |
| velocity $v$ | angular velocity $\omega$ |
| acceleration $a$ | angular acceleration $\alpha$ |
| mass $m$ | moment of inertia $I$ |
| force $F$ | torque $\tau$ |
| $F = m a$ | $\tau = I \alpha$ |
| momentum $m v$ | angular momentum $I\omega$ |
| kinetic energy $\tfrac12 m v^2$ | kinetic energy $\tfrac12 I \omega^2$ |
| work $F s$, power $F v$ | work $\tau \theta$, power $\tau \omega$ |

Amani observes that, with this dictionary, half the work on rotation is already done: every problem of rotation about a fixed axis has a twin on the track, and the solution is translated word for word.

## A collision translated {#urto}

Amani puts the dictionary to the test with a problem from her tracks: two trolleys that couple. A moving trolley hits a trolley at rest and the two go on together; momentum is conserved, kinetic energy is partly lost. Ravi finds the twin in the lighthouse. The clockwork mechanism was connected to the optic through a clutch, which engaged it when the lantern had to be set in motion again. If a gear turning with moment of inertia $I_1$ and angular velocity $\omega_1$ engages with an optic at rest with moment of inertia $I_2$, during the engagement only torques internal to the two bodies act, and angular momentum is conserved:

$$ \omega_f = \frac{I_1 \omega_1}{I_1 + I_2} . $$

The kinetic energy, as in the collision of the trolleys, decreases: the fraction conserved is $I_1/(I_1 + I_2)$, and the rest is transformed into heat in the discs of the clutch. It is the same phenomenon that is felt in a car when the clutch is released too quickly, and the reason why clutches wear out.

## Where the dictionary stops {#limiti}

Ravi shows her three points where the translation limps. The first concerns mass. A body has a single mass, while it has a different moment of inertia for every axis: the optic of the lighthouse, if it were made to rotate about a horizontal axis, would have another moment of inertia. The second concerns variability. The mass of a runner stays the same during the race; the moment of inertia of a skater changes when she opens or closes her arms, and with it the angular velocity changes, for constant angular momentum. No runner speeds up by drawing in their arms.

The third point concerns space. Two displacements on the track add up in any order. Two finite rotations about different axes give different results depending on the order: a book rotated by ninety degrees about a horizontal axis and then about the vertical one ends up in a position different from the one it reaches with the same rotations in the reverse order. For this reason the dictionary works well for a fixed axis, like that of the lighthouse, and requires richer tools for bodies that rotate freely in space.

## Check questions {#controllo}

::: esercizio Translating a problem [base]
A trolley of 50 kg, pushed by a constant force of 10 N, starts from rest. Write the twin problem for a disc with a moment of inertia of 50 kg·m² driven by a torque of 10 N·m, and work out the angular velocity after 5 s.
>>> soluzione
The trolley: $a = 0.2$ m/s², $v = 1$ m/s after 5 s. The disc: $\alpha = 0.2$ rad/s², $\omega = 1$ rad/s after 5 s.
:::

::: esercizio The power of the motor [base]
A motor turns an optic at 0.30 rad/s overcoming a friction torque of 4 N·m. What power must it supply?
>>> soluzione
$P = \tau\omega = 4 \times 0.30 = 1.2$ W.
:::

::: esercizio The rotated book [medio]
Take a book: rotate it by ninety degrees about a horizontal axis and then about the vertical one, and repeat in the reverse order. What do you conclude about the dictionary?
>>> soluzione
The two final positions are different. Finite rotations about different axes depend on the order, unlike displacements, and the dictionary should be used with caution outside the case of the fixed axis.
:::
