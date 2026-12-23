---
id: m16
titolo: The hour of the planet
sottotitolo: A question discussed by the colony’s council and the representative of the village at the station where the transmitter of the official time is to stand, to understand why choosing a common time requires relativity, what it means to synchronise distant clocks and how the Earth is facing the same problem for the Moon
tipo: societa
livello: applica
minuti: 35
luogo: sito:stazione
concetti: relativity and satellite navigation; relativity of simultaneity; time dilation
fonti: Book of the galaxy, chapter “Special relativity”, paragraphs “The relativity of simultaneity”, “Time dilation” and “Relativity in orbit: GPS”; for lunar time, the memorandum of the White House Office of Science and Technology Policy of 2 April 2024; for leap seconds, the decision of the General Conference on Weights and Measures of November 2022
c-dh: dayH
c-ds: dayH*3600
c-gp: g*R*1000/299792458^2*86400e6
---
## A question on the agenda {#domanda}

Until now every group in {{colonia}} has kept time in its own way. The greenhouses follow the rising and setting of the star, the mines their shifts, the Rais station the atomic clock of the satellites, and radio messages with the ships in orbit sometimes carry three different times. After a supply convoy waited half an hour for a team that was convinced it was early, the council decided to choose an official time for the planet and to transmit it with a radio signal from the Marra weather station, on the highest point of the plain. Dorotea Manzotti, who chairs the council, has called the meeting in the station itself, and has invited Taliva, who represents the {{villaggio}} in common decisions, and Velio Gherardini, who looks after the clocks.

## What the same time means {#stessa}

Velio begins with a clarification that surprises many. Two identical clocks, set together, stop showing the same time if one is taken up a mountain or put into orbit: each measures its own proper time, and proper times along different paths are different. An official time is therefore something other than the time of one clock; it is a convention built by combining many clocks, each corrected for its height and its motion, as if they all beat in the same place.

On Earth that ideal place is mean sea level. International Atomic Time comes from the average of hundreds of clocks in dozens of countries, each brought back to that surface; Coordinated Universal Time, the civil time of the world, derives from it. Velio proposes doing the same: keep the mean level of the plain as the reference surface, and calculate the planet’s time from the average of the clocks of the Rais station, of the old clock from the Marver lighthouse and of those of the satellites, all corrected.

## The distant time {#lontana}

A councillor asks what time it is now on a ship that is on the other side of the planet. Velio answers that the question has to be made precise. For distant events simultaneity depends on the frame of reference: two distant clocks can be synchronised only by choosing a convention, for example by sending a radio signal from one to the other and correcting for the time it takes to arrive. For the planet’s time, the natural convention is that of the frame of reference of the planet itself, with its origin at the centre and axes fixed with respect to the distant stars: it is the same frame in which the navigation network calculates its corrections. The ships and the satellites receive the Marra signal and correct it for their distance and for their motion.

## A day unlike the Earth’s {#giorno}

Then there is the calendar. The planet’s day lasts about {{dh|2}} Earth hours, that is about {{ds|0}} seconds. Some councillors want to count hours of 3600 seconds, as on Earth, and accept that noon falls at a different hour every day; others prefer to divide the planet’s day into twenty-four parts, with “hours” shorter than those of Earth. Velio recalls that those who work with the rovers on Mars have done so for decades, counting the Martian day, the sol, which lasts about 24 hours and 40 minutes, with a clock of its own.

Finally there is the problem of rotation, which is less than perfectly regular. On Earth, to keep civil time close to the rotation, since 1972 a leap second has been added every now and then; but leap seconds create problems for computer networks, and in November 2022 the General Conference on Weights and Measures decided to stop adding them by 2035, letting atomic time and that of the Sun slowly drift apart.

## The village’s questions {#villaggio}

Taliva asks three questions. Who will keep the clocks from which the time comes, and will the village be able to check that nobody shifts it? Will the signal be free of charge and receivable with the simple radios that the village already uses for storm warnings? And will the Marra aerial disturb the path that leads from the village to the river? Velio answers the first by proposing that the data of the clocks be public and open to anyone, and that the village have a monitoring receiver of its own. Dorotea answers the second and the third: the signal will be transmitted on an open frequency, and the aerial will be mounted on the station’s existing mast, far from the path.

## The signal {#segnale}

Velio describes what the signal will be like. Every second the Marra transmitter will send out a short pulse, and every minute a coded sequence with the date and the time; a recorded voice will announce the time every quarter of an hour for those who listen with an ordinary radio. Whoever receives the signal receives it a little late, because radio waves take about 3.3 microseconds for every kilometre. For a house in the village, some ten kilometres away, the delay is about 33 microseconds: irrelevant for an appointment, important for a navigation receiver or for an experiment that compares clocks, which will have to correct it knowing their distance from the station. Taliva asks whether the signal will be heard during storms as well. Velio answers that the long waves chosen for the transmitter pass well through rain and forest, and that in any case the satellites will give the time to anyone with a navigation receiver.

## The Moon, a case from Earth {#luna}

Velio closes with an example from Earth. On 2 April 2024 the White House Office of Science and Technology Policy asked NASA to prepare by the end of 2026 a strategy for a Coordinated Lunar Time. On the Moon, because of the weaker gravity and of the motion around the Earth, a clock gains on average about 58.7 microseconds a day compared with one on Earth, and a lunar navigation network without a common time would build up errors of some twenty kilometres a day. The same holds for their planet: a clock far from any mass would beat faster than one on the plain by about {{gp|0}} microseconds a day, and every link with distant ships has to take account of it.

The council approves Velio’s proposal with an amendment by Taliva: there will be two clocks, one at the Rais station and one in the school, close to the village, and the official time will be the average of the two and of the satellites. The calendar remains to be decided, at a later meeting, in which Taliva asks that some young people from the village who work with the colony in the greenhouses and in the stations also take part, because they will be the ones to use the new time longest of all. Dorotea accepts, and the session closes while the first test pulse of the transmitter, still connected to a temporary aerial, reaches the radio in the room with its short signal.

## Check questions {#controllo}

::: esercizio The day in seconds [base]
How many seconds does a day of {{dh|2}} hours last?
>>> soluzione
${{dh|2}}\times3600\approx{{ds|0}}$ s.
:::

::: esercizio The time of the Moon [medio]
A clock on the Moon gains about 58.7 μs a day compared with one on Earth. How much does it gain in a year of 365 days? To what distance error would this correspond, multiplied by $c$?
>>> soluzione
$58.7\times365\approx2.14\times10^4$ μs, that is about 21 ms; times $c$, about 6400 km.
:::

::: esercizio Far from the planet [avanzato]
A clock far from any mass beats faster than one on the surface of the planet by a fraction $GM/(Rc^2)=gR/c^2$. What is this fraction, and how many microseconds a day does it make?
>>> soluzione
$gR/c^2={{g|2}}\times{{R|0}}\times10^3/(3.0\times10^8)^2$, about $5\times10^{-10}$; in a day about {{gp|0}} μs.
:::

::: esercizio An hour of the planet [base]
If the planet’s day, of {{ds|0}} s, were divided into 24 “hours”, how many Earth minutes would each last?
>>> soluzione
${{ds|0}}/24$ s, that is about {{dh|2}}/24 Earth hours: a little less than 46 minutes.
:::
