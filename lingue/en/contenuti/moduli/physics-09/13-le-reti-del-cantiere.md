---
id: m13
titolo: The nets of the building site
sottotitolo: A design case on the safety of work at height at the abandoned outpost that the colony is rebuilding, with three ways of stopping a fall compared by means of impulse, energy and the planet’s strong gravity
tipo: caso
livello: applica
minuti: 45
luogo: sito:abbandonato
concetti: impulse of a force; impulse theorem; average force in a collision; momentum; kinetic energy in collisions
fonti: Book of the galaxy, chapter “Momentum and collisions”, paragraph “Momentum and impulse”; standard EN 355 on energy absorbers for protection against falls; Occupational Safety and Health Administration, 29 CFR 1926.502, limits on the arresting force; invented data for the case
c-pw: 90*g
c-v3: sqrt(2*g*3)
c-v3e: sqrt(2*9.80665*3)
c-p3: 90*sqrt(2*g*3)
c-fa: 90*g*(1+3/0.05)
c-fb: 90*g*(1+3/1.0)
c-tb: 2*1.0/sqrt(2*g*3)
c-fc: 90*g*(1+1.8/1.0)
c-fce: 90*9.80665*(1+1.8/1.0)
c-ft: 0.5*g*20/0.002
---
## The building site {#cantiere}

The outpost on the east coast, abandoned twenty years ago when a storm destroyed its jetty, is about to come back into use: the colony wants to make it a base for deep-sea fishing. The first job is the rebuilding of the signal tower, twelve metres high, on which a team will work for weeks. Teodora Lungu is responsible for the safety of the site, and has to decide how to protect those who work at height from a fall. The planet, with its gravity stronger than the Earth’s, makes the problem more serious than on Earth.

## What it means to stop a fall {#caduta}

A worker of 90 kilograms, equipment included, who slips from a scaffold and falls for three metres, arrives at the end of the fall at a velocity of $\sqrt{2 g h}$, about {{v3|2}} m/s on {{pianeta}}, against the {{v3e|2}} m/s or so that they would reach on Earth. Their momentum is about {{p3|0}} kg·m/s, and any system that stops them has to take it away. The impulse theorem says that the impulse needed is always the same; the choice of the system decides only in how much time, and so with what force, the momentum is taken away.

There is also a second way of looking at the same problem, with energy. The arrest system has to dissipate the potential energy lost in the fall, including that lost while the system deforms. If the body, after a free fall of height $h$, is stopped over a distance $d$ by an average force $F$, the balance gives $F\,d = m g (h + d)$, that is

$$ F = m g\left(1 + \frac{h}{d}\right) . $$

The average force is the weight of the body multiplied by a factor that depends on the ratio between the height of the fall and the stopping distance. It is the formula on which Teodora compares the solutions.

## Three solutions {#soluzioni}

**A rigid platform.** The simplest solution is a wooden platform three metres below the working level. A body that falls onto a rigid surface stops in a few centimetres, those that flesh and bones can be compressed by. With five centimetres of stopping distance, the average force is about {{fa|0}} N, some sixty times the weight, enough for serious fractures. The platform prevents a fall to a lower level, and stops the fall in a dangerous way.

**A safety net.** A net stretched three metres below the working level deforms under the body that strikes it, and stops it over a much longer distance. With one metre of give, the average force falls to about {{fb|0}} N, four times the weight of the body, and the arrest lasts about {{tb|2}} s. It is a collision that a human body can bear, spread over the whole surface in contact with the net. The net has two drawbacks, however: it has to be mounted beneath the whole working area, and it leaves without protection anyone who falls outside its edge, for example towards the outside of the tower.

**A harness with an energy absorber.** Every worker wears a harness connected, by a short rope, to an anchorage point above them. If they slip, they fall freely until the rope is taut, for about one metre and eighty, then an energy absorber, a stitched strap that tears progressively, brakes them over one metre. The average force is about {{fc|0}} N. Safety standards fix a limit to the force that an arrest system may pass on to the body: six kilonewtons according to the European standard on energy absorbers, about eight kilonewtons according to the United States rules for harnesses. The value calculated is below both limits.

## The gravity of the planet {#gravita}

All the forces calculated are proportional to gravity, because they are proportional to the weight of the body. On Earth the same harness, with the same fall and the same absorber, would pass on an average force of about {{fce|0}} N; on {{pianeta}} the force is a fifth larger. An absorber designed on Earth to stay below the limit with a narrow margin, on a heavier planet, might exceed it. Teodora therefore orders absorbers longer than those used on Earth, which lengthen the stopping distance and bring the force back to the value required by the standards.

There is also a less obvious effect. For the same height of fall, the body arrives with a greater momentum than on Earth, because the velocity grows with the square root of gravity; the duration of the arrest, with the same give, becomes shorter. The force is greater both because the momentum is greater and because the time for taking it away is shorter.

## Falling objects {#oggetti}

The site has a second risk: tools that fall from above onto those working beneath the tower. A spanner of half a kilogram falling from twenty metres arrives at the ground with a modest momentum, but if it hits a helmet and stops in two millimetres, the average force is about {{ft|0}} N, concentrated at one point. The helmet works by lengthening the arrest: the rigid shell spreads the force over a wide area, and the inner padding, squashed by a few centimetres, reduces the force on the head about ten times. To the design Teodora adds toe boards along the edges of the scaffolds and the cords that tie the tools to the wrists.

## A trial on the site {#prova}

Before approving the nets, Teodora makes a trial with a sack of sand of ninety kilograms, dropped from three metres onto the net mounted beneath the scaffold. An accelerometer fixed to the sack records the deceleration during the arrest. The graph shows a bell-shaped curve, with a peak of about six times the planet’s acceleration of gravity and a duration of about twenty-four hundredths of a second. The area under the curve, multiplied by the mass, gives the impulse of the resultant force, and coincides to within five per cent with the momentum of the sack on arrival: the impulse theorem verified with a sack of sand. The peak, about twice the average deceleration, confirms the practical rule of the fenders: the maximum force of an arrest is always greater than the average one, and the design has to be checked against the peak.

## The decision {#decisione}

The final design combines the solutions: harnesses with lengthened absorbers for those who work on the tower, nets beneath the wider working areas, compulsory helmets for anyone who enters the site, tied tools and toe boards on the scaffolds. The criterion of all the choices is the same: the momentum of a falling body has to be taken away, and the least dangerous way of taking it away is to lengthen the time and the distance of the arrest.

## Questions for discussion {#domande}

::: esercizio The nearer net [base]
If the net were mounted two metres below the working level instead of three, with the same give of one metre, what average force would stop the worker?
>>> soluzione
$F = m g (1 + 2/1) = 3\,m g$, about 3160 N, three times the weight instead of four.
:::

::: esercizio The absorber for the planet [medio]
What stopping distance must the absorber have so that, with 1.8 m of free fall, the average force on {{pianeta}} is the same as on Earth with an arrest of 1 m?
>>> soluzione
On Earth $F = 90 \times 9.81 \times 2.8 \approx 2470$ N. On the planet $90 \times {{g|2}} \times (1 + 1.8/d) = 2470$ is needed, that is $1 + 1.8/d \approx 2.34$, from which $d \approx 1.34$ m.
:::
