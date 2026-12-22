---
id: m04
titolo: The slope of the dune
sottotitolo: Measuring the angle of the leeward slope of a barchan and resolving the weight of a grain along the slope
tipo: esperimento
livello: applica
minuti: 40
luogo: raro:barcane
concetti: resolution along oblique directions; change of axes and rotations; equilibrium of forces; uncertainty of vector measurements; magnitude, line of action and direction; trigonometry and radians
fonti: Book of the galaxy, chapter “Vectors and reference frames”, paragraph “Unit vectors, projections and components along oblique directions”; R. A. Bagnold, The Physics of Blown Sand and Desert Dunes (1941); M. G. Kleinhans and others, Static and dynamic angles of repose in loose granular materials under reduced gravity, Journal of Geophysical Research 116 (2011) E11004; the measurements are invented
c-hm: (3.30+3.36+3.28+3.41+3.33+3.35)/6
c-tm: asin(hm/6)*180/pi
c-sh: sqrt(((3.30-hm)^2+(3.36-hm)^2+(3.28-hm)^2+(3.41-hm)^2+(3.33-hm)^2+(3.35-hm)^2)/5)
c-se: sh/sqrt(6)
c-dt: se/(6*cos(tm*pi/180))*180/pi
c-gp: g*sin(tm*pi/180)
c-gq: g*cos(tm*pi/180)
c-mu: tan(tm*pi/180)
c-gs: g*sin(9*pi/180)
---
## A dune as a weathervane {#banderuola}

Half an hour by rover from the colony begins the field of the barchans, isolated crescent-shaped dunes that move over the hard plain like a flock. Every barchan has two slopes. The one exposed to the wind rises gently, with a gradient of a few degrees; the leeward one is steep and smooth, an inclined plane down which the sand slides in small avalanches. The two tips of the crescent, the horns, stretch out in the direction in which the wind blows. It had been described in 1941 by the British engineer Ralph Bagnold, who studied the sand of the Libyan desert and reproduced it in a wind tunnel.

A barchan is therefore a natural weathervane. The straight line that passes through the top of the dune and the midpoint between the horns indicates the direction of the prevailing wind, and the horns indicate its sense. Selin Aydın uses the barchans to find her way on days when the raised sand hides the star. Ada Ferri’s team, with four pupils from the school, measures that day the axis of a barchan some ten metres high: the horns point towards a course of about 70 degrees, and the prevailing wind therefore blows from about 250 degrees, from the west-south-west towards the east-north-east.

The second measurement is more delicate, and concerns the steep slope. Dry sand stays still on a slope only up to a certain angle, called the angle of repose; beyond that angle it slides. The experiment aims to measure it on {{pianeta}} and to understand, with vectors, why it exists.

## Material and method {#metodo}

The team brings two pegs, a graduated rope, a mason’s spirit level one metre long, a plumb line and a rigid rule. The method uses a right-angled triangle. One peg is planted at the top of the leeward slope, a second lower down, along the line of steepest slope. The rope stretched between the two pegs, resting on the sand, follows the slope: its length between two marks, exactly six metres, is the hypotenuse of the triangle. The difference in level between the two marks is the vertical side, and is measured with the level and the plumb line. The sine of the angle of the slope is the ratio between the difference in level and the hypotenuse.

The team chooses six different lines of steepest slope, some metres apart from one another, and repeats the measurement on each. The choice serves to separate two sources of variability: that of the measurement, due to the reading of the level and to the small irregularities of the surface, and the true one of the slope, which may be a little steeper at one point than at another. With six measurements the mean and the dispersion can be estimated.

## The measurements {#misure}

| Line | Hypotenuse (m) | Difference in level (m) | Angle |
|---|---|---|---|
| 1 | 6.00 | 3.30 | 33.4° |
| 2 | 6.00 | 3.36 | 34.1° |
| 3 | 6.00 | 3.28 | 33.1° |
| 4 | 6.00 | 3.41 | 34.6° |
| 5 | 6.00 | 3.33 | 33.7° |
| 6 | 6.00 | 3.35 | 33.9° |

The mean difference in level is {{hm|3}} m, with a standard deviation of about {{sh|3}} m and an uncertainty of the mean of about {{se|3}} m. The angle corresponding to the mean difference in level is about {{tm|1}} degrees. The uncertainty of the mean on the difference in level is translated into an uncertainty on the angle: since $h = L\sin\theta$, a small variation of $h$ produces a variation of $\theta$ equal to $\Delta h/(L\cos\theta)$, in radians. With the team’s numbers we obtain about {{dt|1}} degrees. The measurement is therefore written $\theta = ({{tm|1}} \pm {{dt|1}})^\circ$, with the statistical uncertainty only.

To this uncertainty the systematic ones must be added. The rope resting on the sand bends slightly in the small hollows of the slope, and its length then measures more than the true hypotenuse; the level has its own tolerance; the plumb line swings in the wind. The team estimates that together they amount to a few tenths of a degree. The slope exposed to the wind, measured with the same method, has a gradient of about 9 degrees.

## The weight of a grain on the slope {#scomposizione}

To understand why the sand stops at precisely that angle, Ada has the pupils draw the forces that act on a grain resting on the slope. There are three: the weight, directed vertically downwards; the normal force, which the slope exerts perpendicularly to its surface; the friction, parallel to the surface and directed up the slope, which opposes the sliding.

With horizontal and vertical axes, the weight has a single component, while the normal force and the friction have two each. It is best to rotate the axes so that the $x$ axis is parallel to the slope, directed downwards, and the $y$ axis perpendicular to it. In these axes the normal force and the friction have a single component each, and the weight is resolved into two: the component along the slope is $mg\sin\theta$, the perpendicular one $mg\cos\theta$. With the gravity of {{pianeta}}, {{g|2}} m/s², and the angle measured, the two components of the acceleration of gravity are about {{gp|2}} m/s² along the slope and {{gq|2}} m/s² perpendicularly.

A useful check is to verify that the magnitude is conserved: $\sqrt{{{gp|2}}^2 + {{gq|2}}^2}$ must give ${{g|2}}$ again. The change of axes has changed the components, and the vector has stayed the same.

## The comparison with the model {#confronto}

The grain stays still if friction can balance the component of the weight along the slope. In the simplest model the maximum static friction is $\mu N$, where $\mu$ is the coefficient of friction and $N = mg\cos\theta$ is the normal force. The condition of equilibrium becomes

$$ mg\sin\theta \le \mu\, mg\cos\theta \qquad\Rightarrow\qquad \tan\theta \le \mu . $$

The angle of repose is therefore the angle for which $\tan\theta = \mu$: with the angle measured, the effective coefficient of friction of the sand is about {{mu|2}}. Mass and gravity appear on both sides of the inequality and cancel: according to the model, the angle of repose depends only on the material, and a dune of the same sand would have the same slope on Earth, on {{pianeta}} or on a moon.

The value measured is in good agreement with that of dunes on Earth, where the leeward slope of barchans is usually around 30-35 degrees. The team notes, however, that the model neglects many things: the shape of the grains, their moisture, the fact that moving sand and sand at rest behave differently. Avalanches begin when the slope exceeds a static angle, and stop at a lower dynamic angle.

## What remains to be understood {#resta}

In 2011 Maarten Kleinhans and his colleagues measured the angles of repose of various materials in rotating cylinders on board an aeroplane in parabolic flight, with effective gravities from a tenth of the Earth’s up to the Earth’s. They found that at very reduced gravity the static angle grows by about 5 degrees and the dynamic one decreases by about 10: the simple model, with a friction independent of gravity, is an approximation. On {{pianeta}} gravity is higher than on Earth, and no known measurement says in which direction and by how much the angles change in these conditions.

The team therefore proposes a sequel to the experiment: measuring with the same method the static angle, just before an avalanche, and the dynamic angle, just after, and comparing them with those of the same sand measured on Earth from the samples kept in the colony. If the two planets gave angles different beyond the uncertainties, the difference would be new information on the physics of granular materials.

## Check questions {#controllo}

::: esercizio The slope exposed to the wind [base]
The slope exposed to the wind has a gradient of 9°. What is the component of the acceleration of gravity along this slope on {{pianeta}}? Why does the sand on this slope stay still?
>>> soluzione
$g\sin 9^\circ \approx {{gs|2}}$ m/s². The sand stays still because $\tan 9^\circ \approx 0.16$ is much smaller than the coefficient of friction, about {{mu|2}}: friction is enough to balance the weight.
:::

::: esercizio Ropes that are too long [medio]
If the rope, bending in the hollows, measured 6.00 m when the true hypotenuse is 5.95 m, would the angle calculated be too large or too small? Estimate the error for a difference in level of 3.34 m.
>>> soluzione
The sine calculated, $3.34/6.00 \approx 0.557$, is smaller than the true one, $3.34/5.95 \approx 0.561$, and the angle turns out too small: about $33.8^\circ$ instead of $34.1^\circ$, an error of about three tenths of a degree.
:::
