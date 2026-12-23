---
id: m16
titolo: Whose sky it is
sottotitolo: In the canteen of the Oraca mine, the proposal of a satellite constellation for the mine opens an assembly on who may occupy orbits, on the limited number of places in synchronous orbit and on debris, which on an airless planet stays in orbit for ever
tipo: societa
livello: approfondisci
minuti: 35
luogo: sito:miniera
concetti: synchronous orbit; low orbits; orbital period; perturbations and the three-body problem; circular orbital velocity; energy of a circular orbit
fonti: Book of the galaxy, chapter “Circular orbits”, paragraph “Artificial satellites and space missions”; Treaty on Principles Governing the Activities of States in the Exploration and Use of Outer Space (1967); D. J. Kessler, B. G. Cour-Palais, “Collision Frequency of Artificial Satellites”, Journal of Geophysical Research 83 (1978); G. Hardin, “The Tragedy of the Commons”, Science 162 (1968); the assembly is invented
c-rs: (g*(R*1000)^2*(dayH*3600/(2*pi))^2)^(1/3)/1000
c-cs: round(2*pi*(g*(R*1000)^2*(dayH*3600/(2*pi))^2)^(1/3)/1e6)*1000
c-ds: 2*pi*(g*(R*1000)^2*(dayH*3600/(2*pi))^2)^(1/3)/1000/180
c-v8: sqrt(g*(R*1000)^2/((R+800)*1000))/1000
c-vr: sqrt(2)*sqrt(g*(R*1000)^2/((R+800)*1000))/1000
c-ek: 0.5*0.01*(sqrt(g*(R*1000)^2/((R+800)*1000)))^2/1000
---
## The proposal {#proposta}

The Oraca mine is the colony’s largest undertaking: an extractor digging an open-cast deposit of metals, living modules shielded against meteorites, a small reactor, rows of radiators and fields of solar panels. A few dozen people work there in shifts. One evening the management of the mine calls an assembly in the canteen and presents a project: a constellation of forty satellites at a height of 800 km, to control the vehicles on the surface and to communicate with the teams on the most distant faces. The mine would pay for everything.

Sigrid Holm, the base’s flight controller, is invited to speak. She begins with a question that nobody in the room had asked: whose are the orbits?

## The Earth’s answer {#terra}

On Earth the question has had a legal answer since 1967. The Outer Space Treaty, signed in that year and today ratified by more than a hundred States, establishes that space is free for exploration and use by all, and that no State may appropriate it by a claim of sovereignty, by use or by occupation. An orbit, in this sense, belongs to everyone and to no one.

The rule seemed simple, until the synchronous orbit turned out to be a limited resource. In 1976, with the Bogotá declaration, eight countries crossed by the equator claimed sovereignty over the stretches of the geostationary orbit above their own territory, maintaining that that orbit depends on the Earth’s gravity and is therefore a natural resource like the others. The claim was rejected by the other States and came to nothing. It raised, however, a real problem: whoever arrives first occupies the best places, and the countries that would arrive later risked finding them full. Today positions in geostationary orbit and radio frequencies are coordinated by the International Telecommunication Union, which has introduced plans to guarantee every country at least one position.

## How many places there are {#posti}

The synchronous orbit is a ring: all the satellites that are still in the sky are on the same circle, above the equator, at about {{rs|0}} km from the centre of the planet. The circle is about {{cs|0}} km long, a distance that seems enormous. But two synchronous satellites that are too close interfere: the aerials on the ground, pointed at one, also receive the signal of the other. On Earth the minimum angular distance between two satellites that use the same frequencies is about two degrees. With the same criterion, on the planet’s synchronous ring there is room for 180 satellites, about {{ds|0}} km apart from each other. And since the places above inhabited longitudes are worth more than the others, the places that are really useful are fewer still.

For the colony, which today uses only one synchronous satellite, the problem seems far off. Sigrid recalls that the Earth thought so too, in 1965, when geostationary satellites were a handful.

## The debris that does not fall {#detriti}

Then Sigrid passes to the point that is closest to her heart. On Earth low satellites, below some hundreds of kilometres, re-enter the atmosphere in a few years, slowed by the highest layers of the air; their fragments burn up. The colony’s planet has no atmosphere, and nothing slows an object in low orbit. A dead satellite at a height of 800 km stays there, at a velocity of about {{v8|2}} km/s, until a perturbation of the moons brings it to crash onto the ground or a collision shatters it.

In 1978 Donald Kessler and Burton Cour-Palais, two NASA researchers, showed that, beyond a certain density of objects in a range of heights, collisions between pieces of debris produce new fragments faster than the old ones re-enter, and the population grows by itself. On 10 February 2009 the communications satellite Iridium 33 and the decommissioned Russian military satellite Kosmos 2251 collided at about 790 km above Siberia, producing thousands of fragments. On Earth the resistance of the air slowly cleans up the low orbits; on the colony’s planet the only sweeper would be time, on scales of millennia.

A fragment of one centimetre, a few grams, is already dangerous. At orbital velocity, an object of 10 grams has a kinetic energy of about {{ek|0}} kilojoules, and in a collision with a satellite travelling on another orbit the relative velocity may be comparable to the orbital velocity itself. To this artificial debris natural debris is added: the meteorite showers that cross the planet’s system.

## The rules of the Earth {#regole}

On Earth the rules for debris came late, and largely as recommendations. Since 2002 the guidelines of the committee that coordinates the space agencies on debris have asked for low orbits to be cleared within twenty-five years of the end of the mission, letting the air make the satellite re-enter or lowering its orbit with a last firing. For geostationary satellites, which no atmosphere can slow, the rule is different: at the end of the mission the satellite uses its remaining propellant to climb about 300 km above the ring, onto what is called a graveyard orbit, where it is in nobody’s way. In 2022 the United States communications authority reduced to five years the limit for the low satellites that it authorises, because constellations of thousands of satellites had made the interval of twenty-five too long.

Sigrid observes that on the colony’s planet none of these rules works without changes. In the absence of an atmosphere, the rule of twenty-five years reduces to that of geostationary satellites: every object, at whatever height, has to get out of the way under its own power, and the propellant to do so has to be set aside from the launch.

## The assembly {#assemblea}

The discussion lasts until late in the evening. The miners maintain that the constellation would save lives on the distant faces, and they are right. Rui Carvalho, pilot of the shuttle, recalls that every new low satellite is one more obstacle on the shuttle’s route towards the orbital station. A representative of the greenhouses asks whether the colony should reserve a part of the orbits for future settlements, which today have no voice.

Sigrid sums up the problem with an expression made famous by an article by the ecologist Garrett Hardin in 1968, the tragedy of the commons: when a resource belongs to everyone and nobody pays to use it, each has an interest in using more of it, and the sum of the individual choices exhausts it. The low orbits of an airless planet are a particularly fragile common good, because damage, once done, remains for centuries.

The assembly approves the project with three conditions. Every satellite must have enough propellant to leave the low orbits at the end of its mission, moving to a graveyard orbit far from the shuttle’s routes or towards the ground, in an uninhabited area. The orbits will be assigned by a register kept by the base, open to all the settlements. And half of the places on the synchronous ring will remain free for those who come later.

## Check questions {#controllo}

::: esercizio The relative velocity [medio]
Two satellites travel on circular orbits at the same height, with velocity $v$, on planes that cross at right angles. What is their relative velocity at the crossing point?
>>> soluzione
The two velocities are perpendicular and equal in magnitude, and the relative velocity is $v\sqrt{2}$: for $v = {{v8|2}}$ km/s, about {{vr|1}} km/s, more than ten kilometres per second.
:::

::: esercizio An argument for the Bogotá declaration [avanzato]
The signatories of the Bogotá declaration maintained that the geostationary orbit is a natural resource linked to the Earth’s gravity. What physical argument can be set against this, and what argument supports it?
>>> soluzione
In favour: the orbit exists because of the mass and the rotation of the Earth, and it is a definite physical object, like a deposit. Against: a geostationary satellite is still with respect to the ground thanks to the rotation of the whole planet, and its link with the territory below is a consequence of geometry, the same for all longitudes; moreover, perturbations push it to drift along the ring, beyond the borders of any stretch assigned.
:::
