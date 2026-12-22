---
id: m09
titolo: The pendulum in the cave
sottotitolo: How Léon Foucault, in 1851, showed the Parisians the rotation of the Earth with a pendulum hung from the dome of the Panthéon, and how the colony repeats the experiment in a cave where the wind does not reach
tipo: scoperta
livello: base
minuti: 35
luogo: minore:grotta
concetti: rotation of the planet; angular position and velocity; angular momentum; conservation of angular momentum; gyroscopes and precession
fonti: Book of the galaxy, chapter “Rotation and moment of inertia”, paragraph “Angular kinematics and rigid bodies”; L. Foucault, “Démonstration physique du mouvement de rotation de la Terre au moyen du pendule”, Comptes rendus de l’Académie des sciences 32 (1851), 135; American Physical Society, APS News, “February 3, 1851: Léon Foucault Demonstrates That Earth Rotates” (2007)
c-tp: 2*pi*sqrt(20/g)
c-pr: 360*sin(40*pi/180)/dayH
c-pt: dayH/sin(40*pi/180)
c-pp: 360/dayH
c-p6: dayH/sin(60*pi/180)
---
## A cave without wind {#grotta}

In the scarp to the south of {{colonia}} there opens a cave that widens into a tall, narrow hall: from the ceiling a natural chimney rises for about twenty metres, closed at the top by a wedged boulder. Inside, the air is motionless and the temperature stays almost the same day and night. Ravi Menon and Amani Njoroge have made it the place for an experiment that on the windswept plain would be impossible: they hang from the boulder a steel wire twenty metres long, with an iron ball of fifteen kilograms at its end, and let it swing. They want to see the planet turn without looking at the sky.

## A proof that was missing {#prova}

On Earth, in 1850, hardly anybody doubted that the planet rotated on itself. The proofs, however, were all indirect: the apparent motion of the stars could be explained by the sky turning around a motionless Earth, and attempts to measure the small eastward deviation of falling bodies gave delicate and disputed results. What was missing was a proof that anyone could see in a room, without telescopes or calculations.

Léon Foucault, a Parisian physicist who until then had worked on photography and on the speed of light, had the idea in the first days of January 1851. He tried it on 8 January in the cellar of his house, with a pendulum of two metres. A month later he repeated it in the meridian room of the Paris Observatory, with a wire of eleven metres, and on 3 February he presented the results to the Académie des sciences. In March the experiment was set up beneath the dome of the Panthéon: a wire of 67 metres and a ball of twenty-eight kilograms, which swung with a period of about sixteen seconds. A point beneath the ball left a mark in a ring of sand, and the public saw the plane of oscillation turn clockwise by about eleven degrees an hour, completing a turn in about thirty-two hours.

## Why the plane turns {#perche}

A pendulum hung from a support that lets it swing in any direction is free from forces that would turn its plane of oscillation: the weight and the tension of the wire both lie in that plane. If the pendulum were at the north pole, the plane would stay fixed with respect to the stars, the planet would turn beneath it, and anyone standing on the floor would see the plane rotate through a complete turn in one sidereal day, very close to the solar day.

Far from the pole the effect is reduced. What counts is only the component of the planet’s rotation along the local vertical, which is the angular velocity of rotation times the sine of the latitude. At the equator the vertical is perpendicular to the axis of the planet, and the plane of the pendulum stays still. In Paris, at almost 49 degrees of latitude, the sine is about 0.75, and the complete turn requires about thirty-two hours, as Foucault observed.

## The pendulum in the cave {#colonia}

The cave is at about forty degrees of latitude, where the sine is about 0.64. The day of the planet lasts {{dayH|1}} hours: at the pole the plane of the pendulum would turn by about {{pp|1}} degrees an hour, and at the latitude of the cave it turns by about {{pr|1}} degrees an hour, completing a turn in about {{pt|1}} hours. The pendulum of twenty metres swings with a period of about {{tp|1}} seconds.

Every hour Ravi marks on the sand floor the direction of the plane of oscillation. After three hours the direction has rotated by a little less than forty degrees, in the direction predicted for the hemisphere in which the colony lies. The planet really turns, and it can be seen in a cave.

## Two ways of looking {#guardare}

Amani asks Ravi who makes the plane of the pendulum turn, if no force pushes it. Ravi replies that it depends on who is looking. For an observer who looks from the stars at a pendulum at the pole, the plane stays still and the planet turns beneath it: no force is needed to explain the phenomenon. For someone standing on the floor of the cave, which rotates together with the planet, the plane turns, and to describe it we have to introduce the Coriolis force, an apparent force that appears in rotating reference frames and deflects moving bodies sideways. The same force makes the winds turn around the centres of low pressure in opposite directions in the two hemispheres, and on a planet that rotates fast like this one it has a more marked effect than on Earth.

The two descriptions give the same numbers. The first is simpler to understand, the second more convenient for those who live on the planet and measure everything with respect to the ground. The pendulum in the cave is the most direct way of feeling that the ground, strictly speaking, is a rotating reference frame.

## The difficulties {#difficolta}

The experiment seems simple and instead requires care. If the ball is released with a small sideways push, the pendulum describes an ellipse instead of a straight line, and the ellipse rotates on its own account, confusing the measurement. Foucault solved the problem by tying the ball to one side with a cotton thread and burning it to release the ball from rest. Ravi does the same with a piece of string and a match. The support must be symmetrical, so that the wire has no preferred direction; the heavy ball and the long wire reduce the effect of the air and lengthen the time before the oscillations die out.

## A way of measuring latitude {#latitudine}

Ravi turns the argument round. If the apparent rotation of the plane is the rotation of the planet times the sine of the latitude, then, once the first has been measured and the second is known, the latitude of the cave is obtained. Twelve hours of measurements, with a mark on the sand every hour, give him a rotation of {{pr|1}} degrees an hour with an uncertainty of about three tenths of a degree. The sine of the latitude is the ratio between this value and the {{pp|1}} degrees an hour of the pole, and the latitude turns out to be forty degrees with an uncertainty of about one degree.

The method is less precise than a measurement of the height of the stars, which the colony makes with the theodolite of the observatory, but it has a merit that Ravi underlines in his notebook: it works at the bottom of a cave, without seeing the sky, and uses only a wire, a ball and a clock.

## What changed {#cambio}

The experiment made visible what until then had been deduced. It was repeated in many cities in the following months, and in 1852 Foucault added a second demonstration to it, with a disc spinning rapidly mounted in a free support, and called it the gyroscope, the instrument for seeing rotation. In 1855 he received the Copley Medal of the Royal Society. The original ball of the Panthéon was transferred to the Conservatoire des arts et métiers in Paris, and a copy has been swinging beneath the dome since 1995.

## Check questions {#controllo}

::: esercizio The period of the Panthéon [base]
Check that a pendulum of 67 m on Earth swings with a period of about sixteen seconds.
>>> soluzione
$T = 2\pi\sqrt{67/9.81} \approx 16.4$ s.
:::

::: esercizio At the equator [base]
Why does a Foucault pendulum at the equator not show the rotation of the planet?
>>> soluzione
At the equator the local vertical is perpendicular to the axis of rotation, and the component of the rotation along the vertical is zero.
:::

::: esercizio A cave further north [medio]
If the cave were at sixty degrees of latitude, in how many hours would the plane complete a turn?
>>> soluzione
The day of the planet divided by the sine of sixty degrees, about 0.87: about {{p6|1}} hours.
:::
