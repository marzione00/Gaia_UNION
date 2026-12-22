---
id: m05
titolo: The race in the crater
sottotitolo: An experiment on the inner wall of an impact crater, where six bodies roll down the same inclined board, to check that shape wins and that mass and radius do not count, with a surprise brought by a tin of brine
tipo: esperimento
livello: applica
minuti: 45
luogo: raro:cratere
concetti: rolling without slipping; energy in rolling; notable moments of inertia; moment of inertia; rotational kinetic energy
fonti: Book of the galaxy, chapter “Rotation and moment of inertia”, paragraph “Rotational energy and rolling”; measurements by Ravi Menon and Amani Njoroge in the crater, invented data built for the exercise
c-gs: g*sin(8*pi/180)
c-ps: sqrt(6/(g*sin(8*pi/180)/1.4))
c-pc: sqrt(6/(g*sin(8*pi/180)/1.5))
c-pg: sqrt(6/(g*sin(8*pi/180)/(5/3)))
c-pa: sqrt(6/(g*sin(8*pi/180)/2))
c-pb: sqrt(6/(g*sin(8*pi/180)/1.1))
c-pz: sqrt(6/(g*sin(8*pi/180)))
---
## The track {#pista}

The crater to the south of {{colonia}} is a little less than a kilometre wide, and its inner wall goes down towards the bottom with a gentle, regular slope, covered with compact sand. Ravi Menon and Amani Njoroge bring there a planed wooden board three metres long and rest it on the wall, checking with an inclinometer that it makes an angle of eight degrees with the horizontal. Along the board they fix two strips that act as rails, so that the bodies come down straight.

The question of the experiment comes from the book of the galaxy: a body that rolls without slipping down an inclined plane arrives at the bottom with a velocity that depends only on the ratio between its moment of inertia and the product of its mass and the square of its radius. Ravi wants to see it with his own eyes, and wants to see what happens with a body that the book does not consider.

## The prediction {#previsione}

For a body rolling down a plane inclined at an angle $\theta$, the second law applied to the translation and to the rotation gives a constant acceleration,

$$ a = \frac{g \sin\theta}{1 + I_\text{cm}/(M R^2)} , $$

and the time for travelling a length $L$ starting from rest is $t = \sqrt{2L/a}$. On the wall of the crater, with the gravity of the planet, the numerator is about {{gs|3}} m/s². Ravi prepares the table of the predictions for three metres of descent: a solid sphere should take about {{ps|2}} s, a solid cylinder about {{pc|2}} s, a thin spherical shell about {{pg|2}} s, a ring about {{pa|2}} s. A block sliding without friction would take about {{pz|2}} s.

## The bodies {#corpi}

There are six kinds of competitor. A steel marble two centimetres in diameter and a steel ball of ten centimetres, to check that the radius and the mass do not count. A solid aluminium cylinder. A thin-walled hollow steel sphere, made from a float. A ring cut from a steel pipe. And two identical tins, filled to the brim: one contains frozen salt water, solid; the other brine, which in the cold of the crater stays liquid.

## The method {#metodo}

Amani holds each body still at the top with a stick and releases it by lifting the stick suddenly, so that it starts without a push. Ravi, at the bottom, stops the stopwatch when the body crosses the finishing line. To reduce the error due to reflexes, every body comes down five times, and Ravi takes the mean. The trials with times very different from the others, due to a crooked start or to a knock against the strip, are repeated.

## The data {#dati}

| body | prediction (s) | mean time measured (s) | deviation |
|---|---:|---:|---:|
| small marble | {{ps|2}} | 2.55 | +1.4% |
| large ball | {{ps|2}} | 2.54 | +1.0% |
| solid cylinder | {{pc|2}} | 2.64 | +1.5% |
| hollow sphere | {{pg|2}} | 2.79 | +1.7% |
| ring | {{pa|2}} | 3.07 | +2.2% |
| tin of ice | {{pc|2}} | 2.65 | +1.8% |
| tin of brine | | 2.31 | |

## The comparison {#confronto}

The order of arrival is the one predicted: the two solid spheres arrive first, side by side, then the cylinder and the frozen tin, then the hollow sphere, the ring last. The two spheres, with radii in the ratio of one to five and masses in the ratio of one to a hundred and twenty-five, arrive with a difference of a hundredth of a second, much smaller than the uncertainty of the stopwatch. Mass and radius really have disappeared from the physics of the race.

All the measured times exceed the predictions by a couple of percentage points. The deviation, always in the same direction, indicates a systematic effect: the rolling resistance, due to the small deformation of the wood beneath the body, and the air, which on the planet is thin and counts for little at these velocities. The ring, which wobbles a little between the strips, has the largest deviation.

## Where the energy goes {#energia}

Amani asks why the sphere wins, and Ravi replies with a calculation on energy. All the bodies start with the same potential energy per kilogram, and transform it into kinetic energy. A part goes into the translation of the centre, which decides how soon the body arrives; the rest goes into the rotation, which decides only how fast the body turns. The fraction assigned to rotation is $c/(1+c)$, where $c$ is the ratio $I_\text{cm}/(MR^2)$: two sevenths for the solid sphere, a third for the cylinder, two fifths for the hollow sphere, a half for the ring. The body that assigns less energy to rotation keeps more of it for coming down, and wins.

The tin of brine takes the argument to its extreme: almost all its energy goes into the translation, because the liquid, which is most of the mass, turns little. In a race between a tin of brine and a block sliding without friction, the block would win all the same, because it has nothing to give to rotation.

## The surprise {#sorpresa}

The tin of brine beats everyone, even the marble. The frozen tin, instead, behaves like the solid cylinder, as predicted. The explanation lies in the liquid. When the tin begins to roll, the metal turns, but the liquid inside, free to flow with respect to the walls, stays largely without rotating: it slides along the inner wall and moves forwards together with the tin. Almost all the energy goes into the translation, and the tin behaves like a body with a very small ratio $I_\text{cm}/(MR^2)$, due almost only to the metal. If the metal were a tenth of the total mass and the liquid did not rotate at all, the tin would take about {{pb|2}} s; the measured value is a little longer, because the viscosity of the brine drags a part of the liquid into rotation.

Amani draws from it a practical rule that she uses in her work: to understand how something rolls what counts is the moment of inertia of the part that really rotates. Ravi also notes a curious consequence. When the two tins are set rolling on a table with the same velocity, the one with brine stops first, because the internal friction of the liquid dissipates its energy.

## What remains to be done {#resta}

The experiment leaves two questions. The first concerns the angle: at eight degrees all the bodies roll without slipping, but on much steeper slopes the static friction required exceeds that available, and the bodies begin to slip; Ravi wants to look for the angle at which this happens for each body. The second concerns the tin of brine over longer distances, where the viscosity has more time to set the liquid rotating.

## Check questions {#controllo}

::: esercizio The deviation [base]
With the data in the table, work out the relative deviation of the solid cylinder from the prediction and compare it with that of the hollow sphere.
>>> soluzione
The cylinder exceeds the prediction by about 1.5%, the hollow sphere by 1.7%. The deviations are similar and of the same sign, as we expect from a common systematic effect.
:::

::: esercizio The ratio measured [medio]
From the time measured for the ring, derive the ratio $I_\text{cm}/(MR^2)$ that the data suggest, using $a = 2L/t^2$ and the formula of the prediction.
>>> soluzione
$a = 6/3.07^2 \approx 0.637$ m/s². The ratio is $g\sin\theta/a - 1$, that is about $1.33/0.637 - 1 \approx 1.09$, a little more than the predicted unity: the excess measures the losses.
:::

::: esercizio On another planet [avanzato]
On a planet with twice the gravity, would the order of arrival change? And the times?
>>> soluzione
The order stays the same, because it depends only on the ratio $I_\text{cm}/(MR^2)$. All the times would be reduced by the same factor, $1/\sqrt2$, because the acceleration is proportional to $g$.
:::
