---
id: m10
titolo: How far the energy formulas hold
sottotitolo: The formulas mgh, one half kx squared and one half mv squared put to the test with the fall of a probe from orbit, a buffer compressed too far and a velocity close to that of light
tipo: limiti
livello: approfondisci
minuti: 40
luogo: sito:sonda
concetti: gravitational potential energy and escape velocity; gravitational potential energy; elastic potential energy; kinetic energy; conservation of mechanical energy; work of dissipative forces
fonti: Book of the galaxy, chapter “Work and energy”, paragraphs “Gravitation as an energy application, rotation and systems” and “Conservative forces and potential energy”; A. Einstein, Ist die Trägheit eines Körpers von seinem Energieinhalt abhängig?, Annalen der Physik 18 (1905); D. Kleppner, R. Kolenkow, An Introduction to Mechanics (Cambridge University Press, 2014), chapters 5 and 13
c-va: sqrt(2*g*5e5)
c-vb: sqrt(2*6.674e-11*M*(1/(R*1000)-1/(R*1000+5e5)))
c-rr: sqrt((R*1000+5e5)/(R*1000))
c-hr: 5e5/(R*1000)*100
c-vf: sqrt(2*6.674e-11*M/(R*1000))/1000
c-rel: 0.75*(sqrt(2*6.674e-11*M/(R*1000))/2.99792458e8)^2
c-k9: (1/sqrt(1-0.9^2)-1)/(0.5*0.9^2)
c-k5: (1/sqrt(1-0.5^2)-1)/(0.5*0.5^2)
---
## The fallen probe {#sonda}

A day’s walk from the colony, on the plain of frost, lie the remains of a probe that the first explorers of the system left in orbit around the planet, at a height of five hundred kilometres, and which decades later, when the fuel of its control engines had run out, fell. The crater it dug is shallow, and the wreckage is scattered over hundreds of metres. Oksana Hrytsenko takes Ananya Rao there with a question: at what velocity would the probe have arrived at the ground if it had fallen straight down, starting from rest at the height of the orbit? The question is artificial, because a probe in orbit is already moving at a very high velocity, but it serves to put a much-used formula to the test.

## The formula near the surface {#mgh}

With the formula $m g h$, the conservation of energy gives $\tfrac12 v^2 = g h$, and for a fall from five hundred kilometres, neglecting the air, $v = \sqrt{2 g h}$, about {{va|0}} m/s. The formula, however, supposes that the weight stays constant throughout the fall. At a height of five hundred kilometres the probe is farther from the centre of the planet, and gravity, which decreases with the square of the distance, is weaker.

With the exact potential energy, $-G M m/r$, the balance becomes

$$ \tfrac12\, v^2 = G M \left(\frac{1}{R} - \frac{1}{R + h}\right) , $$

and the velocity at the ground turns out to be about {{vb|0}} m/s. The approximate formula overestimates the velocity: the ratio between the two, about {{rr|3}}, grows with the height. For a fall from one hundred metres the two formulas differ by about ten millionths; from five hundred kilometres, a height equal to about {{hr|0}} per cent of the radius, the difference is a few per cent. The practical rule is simple: the formula $m g h$ holds as long as the difference in height stays small compared with the radius of the planet.

For a fall from an infinite distance the approximate formula gives an infinite velocity, an absurd result, while the exact one gives the escape velocity, about {{vf|2}} km/s on {{pianeta}}. Every body that falls onto the planet from very far away, starting from rest, arrives at the ground with this velocity, the air apart: it is also the minimum velocity with which meteorites strike the surface.

## The thin air {#aria}

The atmosphere of the planet is very thin, with a pressure of a few hundredths of a bar, and at the velocity at which the probe falls its resistance is enormous all the same. A probe that enters the atmosphere at two or three kilometres per second compresses the air ahead of it and heats it, and an important part of its kinetic energy becomes heat. The wreckage scattered around the crater shows signs of surface melting. The conservation of mechanical energy, in this phase, ceases to hold: the work of air resistance, which is negative, takes mechanical energy away, and the correct balance has to include it. On the planet, with such thin air, a heavy probe loses only a part of its velocity before the impact; on a planet with a dense atmosphere the braking would be much greater.

## The buffer compressed too far {#molla}

The formula $\tfrac12 k x^2$ for elastic potential energy has a domain of validity too. It holds for a spring that follows Hooke’s law, with a force proportional to the deformation. The buffer of the mine, a steel spring, follows Hooke’s law as long as its coils stay separate. If a wagon hits it too fast, the coils touch, the spring becomes an almost rigid block of steel, and the force grows abruptly, much more than the linear law predicts. Beyond a certain load, moreover, the steel is deformed permanently, and the spring, once unloaded, stays shorter: a part of the energy has been dissipated in deforming the metal, and the spring gives back less than it received.

The elastic cord of the hangar, measured in the first module of the planet, shows a different limit: its force grows less than in proportion to the extension, and the formula $\tfrac12 k x^2$ is wrong even for moderate extensions. For that cord the energy is calculated as the area under the measured graph, without a closed formula.

## The speed of light {#relativita}

The formula for kinetic energy, $\tfrac12 m v^2$, has a limit as well. In special relativity the kinetic energy of a body is $(\gamma - 1)\, m c^2$, where $c$ is the speed of light and $\gamma = 1/\sqrt{1 - v^2/c^2}$. For velocities small compared with that of light, the relativistic expression reduces to $\tfrac12 m v^2$, with a relative correction of about $\tfrac34 (v/c)^2$. At the escape velocity of the planet the correction is about {{rel}}: altogether negligible.

The correction grows rapidly when the velocity approaches that of light. At half the speed of light, the relativistic kinetic energy is about {{k5|2}} times the one calculated with Newton’s formula; at nine tenths, about {{k9|1}} times. For the particles in accelerators, which travel at velocities extremely close to that of light, the formula $\tfrac12 m v^2$ is wrong by enormous factors. In 1905 Einstein deduced from relativity that the energy contained in a body at rest also contributes to its mass, and that a body that loses energy also loses mass: a result that Newton’s mechanics could not foresee.

## The energy of a rotating system {#rotazione}

A last limit concerns extended bodies. The formula $\tfrac12 m v^2$ holds for a body that moves all with the same velocity, like a point. A rolling wheel, a flywheel, a planet spinning on itself have parts that move with different velocities, and their kinetic energy includes a term of rotation. A marble that rolls down a track arrives at the bottom more slowly than a block that slides without friction from the same height, because a part of its potential energy becomes energy of rotation: for a solid sphere, about two sevenths. The chapter on rotation, on another planet of the book, treats this energy in full.

The example shows that the formulas of energy, besides a domain of validity, have a domain of application: they describe a model of the body, point-like, rigid or elastic, and the model has to be chosen before the formula, like the system.

## What remains {#resta}

The three formulas of the mechanics of energy are approximations with clear domains. The formula $m g h$ holds for differences in height small compared with the radius of the planet; $\tfrac12 k x^2$ for deformations within the limit of proportionality of the material; $\tfrac12 m v^2$ for velocities small compared with that of light. The conservation of mechanical energy holds only in the absence of dissipation. The conservation of total energy, instead, remains valid in all these cases, provided all the forms of energy are included, from the heat of the probe’s impact to the mass energy of relativity.

## Exercises {#esercizi}

::: esercizio The error for a mountain [base]
An expedition climbs 3000 m up a mountain of the planet. By what fraction does the work against the weight calculated with $m g h$ differ from that calculated with the exact formula?
>>> soluzione
The relative difference is of the order of the ratio between the difference in height and the radius, $3/{{R|0}}$, about six ten-thousandths: altogether negligible for an expedition.
:::

::: esercizio The three quarters of the correction [avanzato]
Starting from $\gamma \approx 1 + \tfrac12 x + \tfrac38 x^2$ for small $x = v^2/c^2$, derive the relative correction of the kinetic energy with respect to $\tfrac12 m v^2$.
>>> soluzione
$(\gamma - 1)\,m c^2 \approx \tfrac12 m v^2 + \tfrac38 m v^4/c^2 = \tfrac12 m v^2 \left(1 + \tfrac34\, v^2/c^2\right)$. The relative correction is $\tfrac34 (v/c)^2$.
:::
