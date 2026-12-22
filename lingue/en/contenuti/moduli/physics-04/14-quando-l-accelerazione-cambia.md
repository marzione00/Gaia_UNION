---
id: m14
titolo: When acceleration changes
sottotitolo: The descent of the old probe from orbit to the ground, read to understand where the hypothesis of constant acceleration works and where it gives way
tipo: limiti
livello: approfondisci
minuti: 40
luogo: sito:sonda
concetti: air resistance and terminal velocity; free fall and gravitational acceleration; piecewise motions; step-by-step integration; instantaneous acceleration; uniformly accelerated motion
fonti: Book of the galaxy, chapter “Uniformly accelerated motion”, paragraphs “Vertical motion and free fall” and “Variable acceleration: reconstructing motion step by step”; I. Newton, Philosophiae Naturalis Principia Mathematica (1687), book III; the descent of the probe is invented
c-gh: g*(R/(R+100))^2
c-gp: 100*(1-(R/(R+100))^2)
c-g1: 100*(1-(R/(R+1))^2)
c-vc: 9.81*365.25*86400
---
## The wreck of the probe {#sonda}

The automatic probe that explored the planet before the arrival of the colony lies on a plateau to the east of the lagoon, with its parachute still spread out on the grass like a sheet. Its flight recorder has preserved the descent from orbit, and every year Ilse Varga uses it with the older children to discuss a theme that the laws of uniformly accelerated motion leave in the shade: when, and how far, constant acceleration is a good approximation.

The descent lasted about twenty minutes and was divided into four phases: entry into the atmosphere at high speed, protected by a heat shield; descent with a first small parachute; descent with the main parachute; the last metres, braked by small rockets. In no phase was the acceleration really constant. In some it was constant enough for the laws of uniformly accelerated motion to be used; in others the step-by-step method was needed.

## Gravity changes with height {#quota}

The first reason why the acceleration of gravity is not constant is the distance from the centre of the planet. Newton showed that gravitational attraction decreases with the inverse square of the distance, and the acceleration of gravity at a height $h$ above the surface is

$$ g(h) = g\left(\frac{R}{R + h}\right)^2 , $$

where $R$ is the radius of the planet, {{R|0}} km. At a height of 100 km, where the probe began to feel the atmosphere, the acceleration of gravity is about {{gh|2}} m/s², about {{gp|1}} per cent less than at the ground. For a stone dropped from a lighthouse the difference is irrelevant: at a height of one kilometre it is about {{g1|2}} per cent. For a satellite in orbit it is decisive instead, and the inverse square law is the only one that correctly describes its motion.

## Air changes everything {#aria}

The second reason is the atmosphere, much more important than the first for the probe. In the entry phase the probe was travelling at several kilometres per second, and the air, even though rarefied, braked it with a deceleration much larger than gravity: the recorder noted peaks of about ten times the planet’s gravity, for a few tens of seconds. The acceleration was changing continuously, because the probe was descending into denser and denser air and its velocity was falling. No law of uniformly accelerated motion describes this phase; the designers calculated it step by step, with a model of the density of the air as a function of height.

In the phases with the parachutes the situation is similar to that of the package of the weather station. After each opening the probe decelerated abruptly and then settled at a terminal velocity, first of about thirty metres per second with the small parachute, then of a few metres per second with the main one. On a planet with air as dense as the Earth’s, parachutes work well, and the probe needed very little fuel for the last metres.

During the descent with the main parachute, the terminal velocity changed slowly: the denser air near the ground brakes more, and the terminal velocity decreases as the probe comes down. The recorder shows a velocity that falls by a few tenths of a metre per second in a kilometre or so of descent: in that phase the motion is almost uniform, with a small acceleration that changes slowly.

## The last phase {#razzi}

About fifty metres from the ground, the braking rockets fired and brought the velocity from a few metres per second almost to zero. In this phase the thrust of the rockets was regulated by a computer that measured the height with a radar, and the acceleration was almost constant for several seconds. It is the phase in which the laws of uniformly accelerated motion describe the motion best, and it is also the one that the designers calculated with those laws: a constant deceleration, chosen so that velocity and height vanished together. The relation without time says what deceleration is needed: to stop from 6 m/s in 45 metres $6^2/(2 \times 45) = 0.4$ m/s² are enough in addition to gravity, which has to be compensated in any case.

The probe touched the ground at less than half a metre per second. Its parachute, released an instant earlier, settled beside it, where it still lies.

## Local gravity {#luogo}

Even at the ground, the acceleration of gravity changes from one point of the planet to another, by a little. The rotation of the planet reduces the acceleration measured at the equator compared with the poles, because a part of the attraction serves to keep bodies on their circular trajectory; the planet, flattened at the poles by its rotation, also has its poles a little closer to the centre. On Earth the two causes together make the acceleration of gravity vary by about half a percentage point between the equator and the poles, from about 9.78 to about 9.83 m/s². On {{pianeta}}, which rotates more slowly than the Earth, the effect of the rotation is smaller.

Smaller variations come from the rocks of the subsoil: a dense mass of minerals beneath our feet increases the acceleration a little, an empty cave decreases it. For the calculation of the descent of a probe these differences are irrelevant; for the calibration of a commercial balance, which measures a weight and converts it into mass, those between the equator and the poles already count. The value of {{g|3}} m/s² in the planet’s record is a mean value, measured near the colony: people who work with precision measure it on the spot.

## The limit of the speed of light {#luce}

There is a limit to constant acceleration that no probe has ever come near, but that a simple multiplication makes evident. A spaceship that accelerated at 9.81 m/s², the Earth’s gravity, for a whole year would reach, according to the law $v = at$, a velocity of about {{vc}} m/s, greater than the speed of light. Special relativity forbids it. A constant acceleration, measured on board by the spaceship’s accelerometers, produces a velocity that comes closer and closer to that of light without ever reaching it; seen by an observer at rest, the acceleration of the spaceship decreases as its velocity grows. The law $v = v_0 + at$ is an approximation valid as long as the velocities remain much smaller than that of light.

## A list of precautions {#cautele}

The descent of the probe suggests a list of questions to ask before using the laws of uniformly accelerated motion. Are the distances involved small compared with the radius of the planet, so that gravity stays constant? Is the velocity low enough, or the object compact and heavy enough, for air resistance to be negligible? Are the forces that act, such as the thrust of an engine, regulated to stay constant? Are the velocities much smaller than that of light? If all the answers are yes, the three laws work; if even one is no, the motion is divided into stretches, a better model is used or the calculation is made step by step.

## Check questions {#controllo}

::: esercizio Gravity in orbit [medio]
A station orbits around the planet at a height of 400 km. What is the acceleration of gravity there, as a percentage of that at the ground?
>>> soluzione
$(R/(R + 400))^2 = ({{R|0}}/({{R|0}} + 400))^2 \approx 0.86$: about 86 per cent of that at the ground. The astronauts in orbit are subject to almost the same gravity; they seem weightless because they fall freely together with the station.
:::

::: esercizio A year at one g [avanzato]
According to the law $v = at$, after how many days would a spaceship accelerating at 9.81 m/s² reach the speed of light? What does relativity say?
>>> soluzione
$t = c/a \approx 3.0 \times 10^8/9.81 \approx 3.06 \times 10^7$ s, about 354 days. Relativity says that the velocity comes close to $c$ without reaching it: after that time, for an observer at rest, the spaceship is going at about 70 per cent of the speed of light.
:::
