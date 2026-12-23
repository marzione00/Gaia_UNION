---
id: m06
titolo: The balance of speeds
sottotitolo: An estimate, made at the base’s tracking station, of how much velocity every journey around the planet costs, from the ground to low orbit, from low orbit to the synchronous one and from there towards space, and of how much propellant each stretch requires
tipo: stima
livello: applica
minuti: 40
luogo: sito:stazione
concetti: circular orbital velocity; Hohmann transfer; synchronous orbit; escape velocity; energy of a circular orbit; low orbits
fonti: Book of the galaxy, chapter “Circular orbits”, paragraphs “Energy of orbits and escape velocity” and “Artificial satellites and space missions”; H. D. Curtis, Orbital Mechanics for Engineering Students (Butterworth-Heinemann, 2014), chapters 6 and 11
c-v1: sqrt(g*(R*1000)^2/((R+100)*1000))
c-rs: (g*(R*1000)^2*(dayH*3600/(2*pi))^2)^(1/3)/1000
c-d1: sqrt(g*(R*1000)^2*(2/((R+100)*1000)-2/((R+100)*1000+(g*(R*1000)^2*(dayH*3600/(2*pi))^2)^(1/3))))-sqrt(g*(R*1000)^2/((R+100)*1000))
c-d2: sqrt(g*(R*1000)^2/((g*(R*1000)^2*(dayH*3600/(2*pi))^2)^(1/3)))-sqrt(g*(R*1000)^2*(2/((g*(R*1000)^2*(dayH*3600/(2*pi))^2)^(1/3))-2/((R+100)*1000+(g*(R*1000)^2*(dayH*3600/(2*pi))^2)^(1/3))))
c-de: (sqrt(2)-1)*sqrt(g*(R*1000)^2/((R+100)*1000))
c-th: pi*sqrt((((R+100)*1000+(g*(R*1000)^2*(dayH*3600/(2*pi))^2)^(1/3))/2)^3/(g*(R*1000)^2))/3600
c-vl: sqrt(g*(R*1000)^2/((R+100)*1000))/1000
---
## The station’s blackboard {#lavagna}

The tracking station, on a rise to the west of {{colonia}}, follows with its aerials all the vehicles that go round the planet, and keeps the register of their consumption. Sigrid Holm has a blackboard there on which she has written the price of every journey, measured in velocity instead of money: how much the velocity of a vehicle has to change, adding up all the firings of the engines, to go from one orbit to another. Engineers call this quantity delta-v. Dmitri Volkov asks her to explain the numbers to him, and she proposes working them out again together, with rounded estimates.

## From the ground to low orbit {#salita}

The first stretch is the climb from the ground to a circular orbit at 100 km. The velocity of the orbit is about {{v1|0}} m/s. A rocket has to supply almost all of it, less the small help from the rotation of the planet, some hundreds of metres per second at the equator; it must also pay for the gravity loss, the part of the thrust spent on supporting itself against its weight during the climb, which Sigrid estimates at some hundreds of metres per second for a rapid climb. On the airless planet there is no aerodynamic resistance, and the rocket can tilt towards the horizontal at once. The sum gives about 8.2 km/s. On Earth the same stretch costs more than nine, because the air makes it necessary to climb vertically first and slows the rocket in the first kilometres.

## From low orbit to synchronous orbit {#hohmann}

The second stretch takes a satellite from low orbit to synchronous orbit, at about {{rs|0}} km from the centre. The most economical way, discovered by the German engineer Walter Hohmann in 1925, uses two firings. The first, in low orbit, increases the velocity just enough to turn the circle into an ellipse with its pericentre on the low orbit and its apocentre on the synchronous one: about {{d1|0}} m/s. The satellite climbs the ellipse in about {{th|1}} hours, slowing down, and arrives at the apocentre too slow to stay on the synchronous orbit. The second firing, at the apocentre, gives it the missing velocity: about {{d2|0}} m/s. In all, about four kilometres per second.

Dmitri notices that the two firings take place at the points where the ellipse touches the departure and the arrival orbit, where the vehicle moves tangentially to both: there every metre per second serves entirely to lengthen or to round the orbit, without waste for changing direction. Sigrid adds a principle that mission planners use everywhere: a firing yields more where the vehicle is going faster, because there the same variation in velocity changes the kinetic energy more.

## From low orbit to space {#fuga}

The third stretch is escape. From a circular orbit, it is enough to raise the velocity to $\sqrt2$ times the circular value, with an increase of about {{de|0}} m/s. Sigrid points out that escaping from the planet from low orbit costs less than reaching the synchronous orbit: to go away altogether a single firing is enough, while to stop on a high orbit two firings are needed and the second is not free.

## The propellant {#propellente}

Delta-v turns into propellant through the rocket equation, studied on the planet of the jetties and the trolleys: the initial mass of a rocket is to its final mass as the exponential of the ratio between the delta-v and the exhaust velocity of the gases. With the base’s engines, whose exhaust velocity is about 3.5 km/s, the numbers are severe. For the 8.2 km/s of the climb, the mass at lift-off must be about ten times the mass that reaches orbit: nine tenths of the rocket are propellant. To climb and then reach the synchronous orbit, about 12 km/s in all, the ratio rises to about thirty. For this reason the satellites destined for the synchronous orbit are launched by a rocket with several stages, and the final transfer is entrusted to a small separate stage.

## The advantage of the launcher {#lanciatore}

Sigrid concludes with the colony’s advantage. The electromagnetic launcher of the outpost gives the capsules almost all the velocity of the climb with electricity, without propellant, and the vehicles that leave in this way have to pay with the rocket only for the later firings. On Earth a similar launcher is not practicable, because a projectile at eight kilometres per second in the dense air near the ground would burn up in a few instants; on the airless planet it is the most economical choice.

## The bill for the descent {#discesa}

Dmitri asks what it costs to come back. On Earth the answer is almost free in terms of propellant: a capsule returning from low orbit brakes in the atmosphere, and the heat shield turns almost all its kinetic energy into heat. The engine is needed only for the small firing that lowers the perigee to the denser layers of the air.

The colony’s planet has no atmosphere, and the descent costs as much as the climb. A capsule leaving the orbital station has to cancel with its engines almost all of the orbital velocity, about {{vl|2}} km/s, plus the gravity loss of the braked descent, which depends on the thrust: with powerful engines, which brake in a few minutes, the loss is small; with weak engines, which brake for a long time while the vehicle falls, it grows. On the Moon, which also has no air, the descent modules of the Apollo programme faced the same problem, on a smaller scale: they had to cancel more than a kilometre and a half per second of orbital velocity before touching down.

For the colony the consequence is practical: every capsule that comes down carries with it the propellant for the landing, and the rocket equation multiplies the mass at lift-off. The electromagnetic launcher helps only on the way up. A capsule that has to make the round trip, with about eight kilometres per second on the way up and as many on the way down, is a much harder problem than either of the two journeys alone, and this is why the base prefers to leave the shuttle in orbit and to send down only light capsules.

## The uncertainties {#incertezze}

The estimates on the blackboard ignore many things: the real losses of the climbs, which depend on the profile and on the thrust of the engines; course corrections; plane changes, if the departure orbit and the arrival orbit do not lie in the same plane, which may cost kilometres per second; the perturbations of the moons. The order of magnitude, however, is reliable: eight kilometres per second for low orbit, four more for the synchronous one, three more for escape. Dmitri copies the blackboard into his notebook.

## Check questions {#controllo}

::: esercizio Escaping from low orbit [base]
Why, to escape from the planet from low orbit, is it enough to increase the velocity by about 41 per cent?
>>> soluzione
Because the escape velocity at a certain distance is $\sqrt2$ times the circular velocity at the same distance, and $\sqrt2 \approx 1.41$.
:::

::: esercizio The mass ratio [medio]
A rocket with an exhaust velocity of 3.5 km/s has to supply 4 km/s of delta-v. What fraction of its initial mass is propellant?
>>> soluzione
$m_0/m_f = e^{4/3.5} \approx 3.1$: about two thirds of the initial mass are propellant.
:::

::: esercizio The time of the transfer [medio]
Why does the Hohmann transfer from low orbit to the synchronous one last half the period of the transfer ellipse?
>>> soluzione
Because the satellite covers only half of the ellipse, from the pericentre to the apocentre, where the second firing takes place.
:::
