---
id: m08
titolo: The gravity that seemed to have vanished
sottotitolo: The loading log of a wreck tells how a technician secured the crates of a shuttle convinced that in orbit there was no gravity, and how the confusion between absence of weight and absence of gravity cost a whole load
tipo: errore
livello: base
minuti: 30
luogo: sito:relitto
concetti: gravitational field; mass and weight; variation of the field with altitude; equivalence principle; inertial mass and gravitational mass
fonti: Book of the galaxy, chapter “Gravitation”, paragraphs “Spherical bodies and gravity near the surface” and “The limits of Newtonian gravitation”; the log of the wreck is invented
c-g3: g*(R/(R+300))^2
c-fr: (g*(R/(R+300))^2)/g*100
c-fc: 400*3*9.81
c-nb: 70*(g-2)
---
## The shuttle on the beach {#navetta}

On the southern beach of the main island, to the south of {{colonia}}, lies the wreck of a cargo shuttle, one of the first to go back and forth between the ship in orbit and the surface. The shuttle landed without damage, but its load arrived destroyed: the crates, having slipped out of their straps, had crashed against the front bulkhead. Lucía Ferreyra takes Mateus Ribeiro to see the hold, still marked by the impacts, and shows him the loading log, kept in the colony’s museum. On the last page, the technician who had secured the crates wrote a justification that Lucía uses every year as an example at school.

## The reasoning in the log {#ragionamento}

The technician writes that the crates were loaded in orbit, on board the ship, where objects float. Up there, the reasoning goes, there is no gravity, and the crates have no weight; light straps are enough, sufficient to prevent them from wandering about the hold. The heavy straps, prescribed by the manual for a load of four hundred kilograms, were left in the ship’s store to save mass.

## The first error {#primo}

The first error concerns gravity in orbit. The ship was orbiting at a height of about 300 km. At that distance from the centre of the planet the gravitational field is $g\,(R/(R+h))^2$, about {{g3|2}} m/s², {{fr|0}} per cent of the field at the ground. There is gravity in orbit, and it is almost the same as at the surface: it is precisely what keeps the ship in orbit, continually bending its trajectory around the planet.

The objects on board float for another reason. The ship and everything that it contains fall together towards the planet, with the same acceleration, and their sideways velocity turns the fall into an orbit. Since they fall together, no object presses on the floor and no strap is stretched: the support is missing, while gravity remains. It is the same phenomenon that would be felt for an instant in a mine cage whose cable broke, and it is the idea from which Einstein started for the equivalence principle: in free fall, locally, the field is not felt.

## The second error {#secondo}

The second error is the one that destroyed the load. Even granting that in orbit the crates barely press on the straps, the shuttle leaves orbit: it must brake, cross the atmosphere and land. During the firing of the engines to leave orbit, during the braking in the air and during the landing, the shuttle accelerates, and the crates, because of their inertia, tend to go on with the velocity that they had. The straps must supply them with the force needed to follow the shuttle. If the shuttle brakes with an acceleration of three times the Earth’s gravity, as happened in the most intense phase of the entry into the atmosphere, a crate of 400 kg requires a force of about {{fc|0}} N, the weight of more than a tonne on Earth.

The inertia of a body depends on its mass, which stays the same everywhere, in orbit as on the ground. The technician had confused mass with weight: in orbit the crates pressed little or not at all, yet their mass was whole, and with it the inertia that the light straps could not hold back.

## The correction {#correzione}

The shuttle’s manual, which Lucía opens beside the log, prescribed straps sized for the maximum acceleration expected in all the phases of the flight, multiplied by a safety margin, and independent of the place where the crates were loaded. The correct rule is simple: a fastening must hold back the mass of the load, that is its inertia, for all the accelerations that the vehicle will undergo. The gravity of the place of loading has nothing to do with it.

## How the manuals explain it {#manuali}

Lucía shows the class the page of the shuttle’s manual devoted to loads, written after the accident. The page distinguishes three phases of the flight. In orbit, with the engines off, the load and the shuttle fall together, and the straps serve only to prevent the crates from shifting because of small knocks or attitude corrections. During the firing of the engines, the shuttle accelerates and the straps must transmit to the load the same acceleration. During the entry into the atmosphere and the landing, the braking produces the strongest accelerations. For each phase the manual gives the maximum acceleration, and the straps are sized for the largest, with a margin. On the page the word weight is entirely absent; the manual speaks only of mass and of acceleration, and this is the lesson that Lucía wants the students to remember.

## Errors of the same family {#famiglia}

Lucía lists for the class other sentences that contain the same misunderstanding. Astronauts float because they are outside the Earth’s gravity. Gravity ends where the atmosphere ends. On the Moon there is no gravity, because there is no air. In each of them a consequence of motion, or of the air, is mistaken for the presence of the field. The Earth’s field extends well beyond the Moon, which is kept in orbit by that very field; the Moon has a gravity of its own, about a sixth of the Earth’s, which keeps astronauts on the ground and makes them jump in a strange way. Air and gravity are two different things: a room emptied of air with a pump is still full of gravity.

## Check questions {#controllo}

::: esercizio The field at the station [base]
A space station orbits at a height of 400 km above the Earth, which has a radius of 6371 km. What fraction of the field at the ground acts on the station?
>>> soluzione
$(6371/6771)^2 \approx 0.885$: about 88 per cent.
:::

::: esercizio The crate under braking [base]
A shuttle brakes with an acceleration of 20 m/s². What force must the strap exert on a crate of 150 kg, if the braking is horizontal?
>>> soluzione
$F = m a = 150 \times 20 = 3000$ N, regardless of the place where the shuttle is.
:::

::: esercizio Scales in orbit [medio]
An astronaut steps onto bathroom scales on board a station in orbit. What do the scales read? Why?
>>> soluzione
Zero, or almost: the scales and the astronaut fall together, and the scales do not have to support them. Gravity acts on both; only the contact force is missing.
:::

::: esercizio The falling cage [medio]
In a mine cage that descends with a downward acceleration of 2 m/s², what do scales show for a person of 70 kg on the planet?
>>> soluzione
The scales measure the supporting force: $N = m(g - a) = 70 \times ({{g|2}} - 2)$, about {{nb|0}} N, less than the weight.
:::
