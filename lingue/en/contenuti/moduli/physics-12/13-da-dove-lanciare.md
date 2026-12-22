---
id: m13
titolo: Where to launch from
sottotitolo: The case of choosing the place from which to launch towards the ship in orbit the samples collected by the colony, between the colony’s jetty, an abandoned outpost near the equator and moving the orbit of the ship, with energy, the rotation of the planet and safety as criteria
tipo: caso
livello: applica
minuti: 45
luogo: sito:abbandonato
concetti: gravitational potential energy; escape velocity; gravitational potential; variation of the field with altitude; law of universal gravitation; surface gravity
fonti: Book of the galaxy, chapter “Gravitation”, paragraph “Gravitational potential and energy”; H. D. Curtis, Orbital Mechanics for Engineering Students (Butterworth-Heinemann, 2014), chapters on circular orbits and plane changes; the case is invented, and the values are rounded
c-vo: sqrt(g*(R*1000)^2/((R+200)*1000))
c-ve: 2*pi*R*1000/(dayH*3600)
c-v35: 2*pi*R*1000/(dayH*3600)*cos(35*pi/180)
c-v5: 2*pi*R*1000/(dayH*3600)*cos(5*pi/180)
c-dk: (0.5*(sqrt(g*(R*1000)^2/((R+200)*1000)))^2+g*R*1000*200/(R+200))/1e6
c-pc: 2*sqrt(g*(R*1000)^2/((R+200)*1000))*sin(35/2*pi/180)
c-v60: 2*pi*R*1000/(dayH*3600)*0.5
c-v2: 2*2*pi*R*1000/(dayH*3600)*cos(5*pi/180)
c-p20: 2*sqrt(g*(R*1000)^2/((R+200)*1000))*sin(10*pi/180)
c-pv: 2*sqrt(g*(R*1000)^2/((R+200)*1000))*sin(5/2*pi/180)
---
## The problem {#problema}

The ship that brought the settlers remains in orbit around the planet, at a height of about 200 km, on an orbit above the equator, and every year sets off again on a supply voyage. The colony has to send up to it the samples of rock, water and organisms collected during the year, some hundreds of kilograms, with a small two-stage rocket built in the workshop. Bao Tran and Lucía Ferreyra must propose the launch site to the council. Mateus Ribeiro takes part in the meetings and prepares the tables.

## How much energy is needed {#energia}

To reach orbit, every kilogram of load has to gain two things: the potential energy to climb to 200 km, and the kinetic energy to move at the velocity of a circular orbit at that height. The orbital velocity is obtained by setting the attraction of the planet equal to the centripetal force: $v = \sqrt{GM/(R+h)}$, about {{vo|0}} m/s. The total energy, adding the kinetic energy of the orbit and the difference in potential energy between the ground and 200 km, is about {{dk|1}} million joules per kilogram, about half of that needed to escape from the planet altogether. To this ideal energy have to be added the losses due to air resistance, small in the thin atmosphere of the planet, and those due to the time spent pushing against gravity during the climb.

## The planet’s help {#rotazione}

The planet rotates, and a rocket at rest on the ramp is already moving eastwards with the velocity of the ground. At the equator this velocity is $2\pi R$ divided by the length of the day, about {{ve|0}} m/s; at a latitude $\varphi$ it is reduced by the factor $\cos\varphi$. If it is launched eastwards, the rocket starts with that velocity as a gift, and has to supply only the difference up to the orbital velocity. The colony’s jetty is at about 35 degrees of latitude, where the ground moves at about {{v35|0}} m/s; the abandoned outpost on a smaller island of the archipelago, about 5 degrees from the equator, at about {{v5|0}} m/s.

## The plane of the orbit {#piano}

The difference in ground velocity between the two places is small. Another factor counts much more, which Bao explains with a globe. A rocket launched from a latitude of 35 degrees enters an orbit that passes over that latitude, and is therefore inclined by at least 35 degrees to the equator; the ship, instead, orbits above the equator. To reach it, the rocket would have to rotate the plane of its own orbit, and changing the direction of a velocity of almost six kilometres per second costs a great deal. For a plane change by an angle $\Delta i$, the variation in velocity is about $2v\sin(\Delta i/2)$: for 35 degrees, about {{pc|0}} m/s, more than half of the orbital velocity itself. From the outpost at 5 degrees, the plane change costs about {{pv|0}} m/s, a modest cost.

## The losses of the climb {#perdite}

Mateus points out that the calculated energy is the ideal one, and asks how much of it is really lost. Bao explains the two main losses. The first is air resistance, which slows the rocket in the first kilometres, where the air is denser; on the planet, with less than half an atmosphere at the ground, it costs the rocket a few tens of metres per second, much less than on Earth. The second is the gravity loss: as long as the rocket climbs with its engines on, a part of the thrust serves only to support it against its own weight, without increasing its velocity. The faster the rocket accelerates, the less time it spends fighting against gravity and the smaller this loss is; but too strong an acceleration stresses the load and the structure. For the colony’s rocket, Bao estimates total losses of some hundreds of metres per second, to be added to the orbital velocity, less than the difference between the proposals due to the plane of the orbit.

## Three proposals {#proposte}

The first proposal is to launch from the colony’s jetty, where the workshop is, and to have the rocket carry out the plane change. It is the most convenient for the logistics and the most expensive in propellant: the rocket would have to be much larger, or the load much smaller.

The second is to launch from the abandoned outpost near the equator. The rocket is the smallest possible, but the rocket, the propellant and the team have to be carried there by boat, the outpost reopened and a ramp built. The island is uninhabited, and the eastward launch flies only over open sea.

The third is to ask the ship to move to an orbit inclined by 35 degrees, which passes over the colony. It is the ship, then, that pays for the plane change, with its engines and its propellant, which however it needs for the supply voyage.

## Safety {#sicurezza}

To the table Mateus adds a column that the first calculations had neglected: where the stages fall. The first stage of the rocket, once exhausted, separates after a couple of minutes and falls back into the sea, some hundreds of kilometres from the ramp in the direction of the launch. From the colony’s jetty, eastwards, the fall zone would cross the strait and the waters in which the boats of the {{villaggio}} fish. From the equatorial outpost it would be in open sea. Lucía proposes that, whatever the choice, the calendar of the launches be agreed with the village, and that the fall zones be announced in advance.

## The return {#ritorno}

Mateus asks one last question: what happens to the energy when something comes down from the ship, like the supply crates? Bao explains that the descent is the inverse process, and that the energy of a kilogram in orbit, almost nineteen million joules, has to be dissipated before landing. A part of it is removed by a firing of the engines that slows the capsule and makes it fall into the atmosphere; the rest is dissipated by the air, which transforms it into heat on the heat shield. In the thin atmosphere of the planet the braking is slower and longer than on Earth, and the colony’s capsules use larger parachutes and a final braking rocket. Gravitation, which makes the climbing rocket a gift of the velocity of the ground, on the way down presents it with the bill for the accumulated energy.

## The decision {#decisione}

The council chooses the equatorial outpost. The saving in propellant compared with the launch from the jetty is so great that it makes up for the cost of the logistics, and the ship keeps its propellant for the voyage. The rocket and the propellant will be taken to the island in two trips by boat in the calm season, and the outpost, reopened, will become the colony’s launch base. The rotation of the planet, which at 5 degrees gives away almost all of its velocity, is an additional advantage. Bao notes in the minutes that on Earth launch bases are built near the equator for the same reasons, and that for an equatorial orbit the decisive factor is almost always the plane of the orbit, more than the velocity of the ground.

## Check questions {#controllo}

::: esercizio The velocity of the ground [base]
What is the velocity of the ground due to the rotation at a latitude of 60 degrees on the planet?
>>> soluzione
The velocity at the equator times $\cos 60° = 0.5$: about {{v60|0}} m/s.
:::

::: esercizio Launching westwards [medio]
By how much would the velocity that the rocket has to supply grow if, from the equatorial outpost, it were launched westwards instead of eastwards?
>>> soluzione
Eastwards the ground gives about {{v5|0}} m/s as a gift; westwards the rocket has first to cancel them and then to reach the orbital velocity in the opposite direction. The difference is twice the velocity of the ground, about {{v2|0}} m/s.
:::

::: esercizio The cost of the plane change [medio]
With an orbital velocity of about {{vo|0}} m/s, how much would a plane change of 20 degrees cost?
>>> soluzione
$2v\sin(10°)$, about {{p20|0}} m/s.
:::
