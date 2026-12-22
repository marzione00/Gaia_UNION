---
id: m17
titolo: Fined by the average speed
sottotitolo: The colony discusses whether to check speed on the ice track with two gantries and a clock, as many motorways on Earth have done for twenty years
tipo: societa
livello: approfondisci
minuti: 40
luogo: sito:stazione
concetti: average velocity; instantaneous velocity; units of speed and conversions; uniform rectilinear motion; models and domain of validity; limit and derivative
fonti: Book of the galaxy, chapter “Uniform straight-line motion”, paragraph “Velocity: how quickly position changes”; Autostrade per l’Italia and Polizia di Stato, information material on the SICVe system; Court of Appeal of Rome, judgment of 10 April 2018 on the patent of the system, and Italian Court of Cassation, judgment 21405 of 14 August 2019; the discussion in the colony is invented
c-tt: 2000/(130/3.6)
c-er: 100*0.1/tt
c-vl: 130/0.95
c-tp: 2000/(45/3.6)
---
## The ice track {#pista}

The track that connects {{colonia}} with the weather station runs for some kilometres over a stretch of flat, smooth ice. It is every driver’s temptation: after the winding tracks among the seracs, the straight stretch invites them to accelerate. In one year there were three accidents, one with a person injured, all due to excessive speed on bare ice, where brakes are of little use. The limit on the track is 40 km/h, but nobody checks it.

The colony’s council is discussing a proposal from the head of the station: to install two gantries, 2 km apart, that recognise every rover as it passes and record the exact time. By dividing the distance between the gantries by the time taken, a computer would obtain the average speed of every rover over the stretch. Anyone exceeding the limit would receive a warning, and at the third a suspension of the colony’s driving licence. The proposal divides the assembly, and the debate touches on questions of physics, of metrology and of living together.

## How it works on Earth {#terra}

The idea is an old one. In Italy the system called SICVe, known as Tutor, was introduced by Autostrade per l’Italia at the end of 2005. Gantries placed at the beginning and at the end of a stretch of motorway read the number plates of the vehicles and record the instant of passage; the average speed over the stretch is obtained by dividing the length of the stretch by the interval between the two passages. Similar systems have been in use since the early 2000s in the United Kingdom and in several other European countries.

To a check of the instantaneous speed, made with a speed camera at one point, the system adds an important property: it measures behaviour over kilometres of road. A driver can brake in front of a speed camera and accelerate straight afterwards; to reduce the average speed over a stretch he has to go slowly for the whole stretch. The operator and the police have credited the system with a strong reduction of speeds and of fatal accidents on the stretches monitored.

The system has also had a history in the courts. On 10 April 2018 the Court of Appeal of Rome ruled that the Tutor infringed the patent of a small Tuscan company, which had patented a system for checking average speed at the end of the 1990s, and ordered its removal. The operator replaced it with a different version, which recognises vehicles by a different method. In August 2019 the Court of Cassation set aside that judgment and sent the case back for a new trial, and the devices that had been switched off were turned on again. The story shows that even a measurement as simple as an average speed, once it has become a public instrument, involves rights, interests and courts.

## What physics says {#fisica}

The first to speak in the assembly is Noah Brandt, invited as the representative of the school. A rover can exceed the limit for a few seconds and still have an average speed below the limit: the system would let it pass. The converse, instead, is impossible. If the average speed over the stretch exceeds 40 km/h, the rover must have exceeded 40 km/h at least at one instant. For a continuous motion it is a consequence of a theorem of analysis, Lagrange’s mean value theorem: the average velocity over an interval is equal to the instantaneous velocity at one instant of the interval at least. A fine based on the average speed is therefore always justified from the physical point of view, even if it does not say where and when the excess took place.

## What metrology says {#metrologia}

The second to speak is Mirela Popescu, who knows measuring instruments well. The average speed depends on two quantities, the distance between the gantries and the interval of time, and each has its uncertainty.

Time requires the two gantries to have synchronised clocks. On an Earth motorway, at 130 km/h, a stretch of 2 km is travelled in about {{tt|1}} seconds; a synchronisation error of a tenth of a second would produce an error of about {{er|2}} per cent on the speed. It is little, but it has to be guaranteed with a common time reference and with periodic checks, as the colony has learned with its own clocks.

Distance is more delicate. A rover that takes a bend on the inside covers less road than one that takes it on the outside. To be fair, the system must use the shortest possible distance between the gantries: in this way the error always goes in the driver’s favour. Moreover the speed limit must be the same along the whole stretch, otherwise the average speed cannot be compared with a single limit.

Finally, like every instrument used for penalties, the system applies a tolerance. On Italian motorways the speed measured is reduced by 5 per cent, with a minimum of 5 km/h, and the penalty applies only if the reduced value exceeds the limit. With a limit of 130 km/h the penalty applies above about {{vl|1}} km/h. With the 40 km/h limit of the track, 5 per cent is only 2 km/h, and the minimum of 5 km/h applies: the warning would be sent above 45 km/h, that is for a rover that travels the 2 km in less than {{tp|0}} seconds.

## What living together says {#convivenza}

The third group of speeches concerns people. Some settlers are afraid of being watched: the gantries would record who passes and when, and those data might be used for something else, for example to reconstruct someone’s movements. Others recall that in a colony of a few hundred people a serious accident falls on everyone, because the injured take up the infirmary and the wrecked rovers are missed by all. Someone observes that a limit nobody checks becomes a piece of advice, and that advice ignored protects no one.

The discussion converges on some conditions. The data of the passages must be deleted after twenty-four hours, unless they have produced a warning; the system must be calibrated by the metrology office and checked every month; its presence must be announced with signs, because the purpose is to make people slow down, more than to punish; and every warning must report the distance, the two instants of passage, the speed calculated and the tolerance applied, so that anyone can redo the calculation.

## The decision {#decisione}

The assembly approves the proposal with these conditions, for a trial period of one year of the planet. At the end of the year the council will examine the number of warnings, the average speeds recorded and the accidents, and will decide whether to keep the system. Noah, meanwhile, proposes a project to the school: to measure with his film the instantaneous speed of the rovers at one point of the stretch, and compare it with the average speed from the gantries, to see how much drivers accelerate and brake along the straight.

## Check questions {#controllo}

::: esercizio A rover under examination [medio]
A rover passes the first gantry at 10.14.06 and the second at 10.16.36. The distance between the gantries is 2.000 km. Does it receive a warning, with the limit of 40 km/h and the minimum tolerance of 5 km/h?
>>> soluzione
The interval is 150 s, and the average speed is $2000/150 \approx 13.3$ m/s, that is 48 km/h. Reduced by 5 km/h it becomes 43 km/h, above the limit: the warning is sent.
:::

::: esercizio The mean value theorem [avanzato]
A rover travels the 2 km at 60 km/h for the first kilometre and at 30 km/h for the second. Work out the average speed. On which stretch did it exceed the limit, and what instantaneous speed equal to the average did it certainly have, if its speed changed continuously?
>>> soluzione
The times are 1 minute and 2 minutes, for a total of 3 minutes: the average speed is 40 km/h, exactly at the limit, and the system sends no warning. The rover exceeded the limit in the first kilometre. Passing continuously from 60 to 30 km/h, it had at one instant at least a speed of 40 km/h, equal to the average.
:::
