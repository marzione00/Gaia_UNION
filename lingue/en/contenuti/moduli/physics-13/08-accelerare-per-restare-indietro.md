---
id: m08
titolo: Speeding up to fall behind
sottotitolo: The flight log of a crashed shuttle tells how a pilot, to reach the station that was ahead on the same orbit, fired the engines forwards and saw it move away, and how in orbit whoever is ahead is reached by braking
tipo: errore
livello: base
minuti: 30
luogo: sito:relitto
concetti: orbital rendezvous; circular orbital velocity; orbital period; energy of a circular orbit; Kepler's third law; elliptic, parabolic and hyperbolic orbits
fonti: Book of the galaxy, chapter “Circular orbits”, paragraphs “Energy of orbits and escape velocity” and “Artificial satellites and space missions”; H. D. Curtis, Orbital Mechanics for Engineering Students (Butterworth-Heinemann, 2014), chapter on orbital rendezvous; the log of the wreck is invented
c-v1: sqrt(g*(R*1000)^2/((R+100)*1000))
c-t1: 2*pi*sqrt(((R+100)*1000)^3/(g*(R*1000)^2))
---
## The shuttle on the plain {#navetta}

On the lava plain to the east of {{colonia}} lie the remains of a shuttle, which crashed in the founding years during an attempt to reach the orbital station with its propellant almost gone. The crew was saved by the emergency capsules, and the flight log, recovered from the wreckage, has become the first compulsory reading for the base’s trainee pilots. Rui Carvalho, pilot of the shuttle that today goes back and forth to the station, takes Dmitri Volkov there and has him read the last pages.

## The reasoning in the log {#ragionamento}

The shuttle was on the same circular orbit as the station, at a height of 100 km, but about twenty kilometres behind. The pilot wrote that the solution was obvious: fire the engines forwards for a few seconds, increase the velocity and reach the station, as is done with a rover to catch up with the one ahead on the track. The pilot carried out the manoeuvre. Half an hour later the station was farther away than before, and the shuttle was higher up. The pilot repeated the firing, for longer, with the same result. At the third attempt the remaining propellant was no longer enough to brake for a controlled descent.

## The error {#errore}

On a rover, the forward velocity adds to the velocity with which the track is being travelled, and the track does not change. In orbit, every change of velocity changes the orbit. By firing the engines forwards, the pilot had increased the energy of the shuttle and had put it on an ellipse with its pericentre at the point of the firing and its apocentre, higher up, on the opposite side of the planet. On the ellipse, larger than the circle of the station, the period is longer, by Kepler’s third law. Half a turn later, the shuttle was higher and slower than the station, and on returning to the starting point it arrived later: every turn left it farther behind.

The log shows the numbers. The station went round at about {{v1|0}} m/s with a period of about {{t1|0}} s. A forward firing of 10 m/s put the shuttle on an ellipse with its apocentre about 33 km higher and a period longer by about twenty seconds: in one turn the shuttle lost about one hundred and fifty kilometres on the station, instead of gaining twenty.

## The right manoeuvre {#giusta}

Rui explains to Dmitri the correct manoeuvre, which he carries out today every week. To reach a vehicle that is ahead on the same orbit, it is necessary to brake. A backward firing reduces the energy of the shuttle and puts it on a smaller ellipse, with its apocentre at the point of the firing and its pericentre lower down. On the smaller ellipse the period is shorter, and the shuttle, as it descends, goes faster: at every turn it gains ground on the station. When the delay has been made up, a second firing, forwards, at the same point of the orbit, brings the shuttle back to the circle of the station, right beside it.

The manoeuvre is called phasing, and its cost is small: two equal and opposite firings. The price is time: to make up twenty kilometres a braking of a little more than one metre per second and a wait of one turn, about an hour and a half, are enough, followed by the opposite firing. The pilot of the wreck was in a hurry, and reasoned as on a track.

## Why intuition deceives {#intuizione}

Dmitri observes that the error comes from one of the truths of the module on the energy of orbits: to climb, energy has to be given, and on climbing we go more slowly. A vehicle that accelerates climbs, and a vehicle that climbs slows down: acceleration, in orbit, produces in the end a slower vehicle. Rui adds a second trap: a firing directed towards the planet, instead of making the shuttle descend and keeping it lower down, puts it on an ellipse with almost the same semi-major axis, and so with almost the same period, which after one turn brings it back to the starting point. Every manoeuvre in orbit has to be thought of in terms of orbits, more than of directions.

## Errors of the same family {#famiglia}

Rui reminds Dmitri of other errors from the same root, collected in the courses for pilots. Throwing an object forwards from the station, expecting to see it move away in a straight line, and seeing it instead climb, slow down and come back from above. Thinking that a vehicle lower down, and therefore faster, has to accelerate to stay where it is. Believing that it is enough to point the nose at the station and fire the engines. In all these cases, the pilot treated the orbit as a flat road, and forgot that every metre per second changes the shape of the path.

## An error in history {#gemini}

The error in the log has an illustrious precedent. On 3 June 1965 the American capsule Gemini 4, with James McDivitt and Edward White on board, was to stay close to the upper stage of the rocket that had taken it into orbit, a few hundred metres away. McDivitt pointed the capsule towards the stage and fired the thrusters to approach it, as would be done with a car or a ship. The stage, instead of coming closer, seemed to move away and to drop below the capsule. After a few attempts, with a large part of the manoeuvring propellant already consumed, it was decided to give up.

The episode showed that orbital rendezvous had to be planned with celestial mechanics and taught to pilots in a new way, with procedures based on relative orbits. In December of the same year the capsules Gemini 6A and Gemini 7 came within less than a metre of each other, in the first rendezvous in orbit between two crewed vehicles. Rui tells the episode to every new pilot of the base: experts too, at their first attempt, steered as on the road.

## Check questions {#controllo}

::: esercizio Ahead or behind [base]
A shuttle is on the same circular orbit as the station, but 50 km ahead. Must it accelerate or brake to let itself be reached, that is to fall back?
>>> soluzione
It must accelerate: it climbs to a larger ellipse, with a longer period, and at every turn it falls back with respect to the station. When the gap has been cancelled, it brakes at the same point to return to the circle.
:::

::: esercizio The longer period [medio]
Why does an ellipse with its pericentre at the height of the station and its apocentre higher up have a longer period than the circular orbit of the station?
>>> soluzione
Because its semi-major axis is larger than the radius of the circle, and by Kepler’s third law the period grows with the semi-major axis raised to three halves.
:::

::: esercizio The thrown object [medio]
An astronaut throws a spanner forwards, along the direction of motion, at 1 m/s from the station. Where will the spanner be after one turn?
>>> soluzione
Behind the station: the spanner enters a slightly larger ellipse, with a slightly longer period, and returns to the starting point later than the station, after passing above it.
:::
