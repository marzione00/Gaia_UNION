---
id: m16
titolo: The time of the colony
sottotitolo: Whether clocks should follow the rotation of the planet or the time of atoms, discussed at the camp of the first expedition starting from the history of leap seconds, abandoned on Earth by the decision of 2026, and from the eighteen-hour day that the colony lives by
tipo: societa
livello: approfondisci
minuti: 45
luogo: sito:spedizione
concetti: rotation of the planet; angular position and velocity; angular momentum; conservation of angular momentum
fonti: Book of the galaxy, chapter “Rotation and moment of inertia”, paragraph “Angular kinematics and rigid bodies”; Bureau international des poids et mesures, Resolution 4 of the 27th General Conference on Weights and Measures (2022) and Resolution 5 of the 28th General Conference (2026), on the use and the future of coordinated universal time; C. A. Czeisler and others, “Stability, precision, and near-24-hour period of the human circadian pacemaker”, Science 284 (1999), 2177; F. R. Stephenson, L. V. Morrison, C. Y. Hohenkerk, Proceedings of the Royal Society A 472 (2016), 20160404
c-ds: dayH*3600
c-hm: (dayH-floor(dayH))*60
c-hf: floor(dayH)
c-lo: dayH*60/24
c-dr: 24-dayH
c-yd: year*24/dayH
c-nn: 24/(24-dayH)
c-ls: dayH*3600/24
---
## The clocks of the camp {#campo}

Of the camp of the first expedition, on the coast to the north of {{colonia}}, there remain the foundations of three huts, a flagpole and a metal box with the log. The log is written with the hours of an Earth clock: the notes say “14 hours, sunset”, then, the next day, “8 hours, sunset”. The expedition had kept ship’s time, twenty-four hours a day, and the sun of the planet rose and set at hours that were always different. The council of the colony has decided to reopen a question that has been discussed ever since at every assembly: what time should the clocks of {{colonia}} show? Henrik Aalto, who has to schedule the turbines and the greenhouses, has asked the school to prepare the dossier. Ravi Menon and his class present it at the camp, beside the flagpole.

## The day of the planet {#giorno}

The planet completes a rotation with respect to the star in {{dayH|2}} hours, about {{ds|0}} seconds: {{hf|0}} hours and {{hm|0}} minutes on an Earth clock. A twenty-four-hour clock falls behind by about {{dr|1}} hours for every day of the planet, and sunset arrives each time at a different moment of the clock. In a year of the planet there are about {{yd|0}} days.

## How the Earth solved it {#terra}

On Earth the same problem, much smaller, occupied metrologists for half a century. Since 1967 the second has been defined by atomic clocks, and is constant; the rotation of the Earth, instead, is irregular and slowly slows down, braked by the tides, by about 1.8 thousandths of a second a century according to the records of ancient eclipses. Atomic time and the time of the rotation drift apart. Since 1972 coordinated universal time, that of civil clocks, has been kept within 0.9 seconds of the Earth’s rotation by adding, when needed, a leap second: twenty-seven times, the last on 31 December 2016.

Leap seconds have created growing problems for computer systems, for telecommunication networks and for navigation systems, which have to deal with a minute of sixty-one seconds announced a few months in advance. In recent years the Earth has speeded up its rotation a little, and for the first time there has appeared the prospect of a negative leap second, never tried before. In 2022 the General Conference on Weights and Measures decided to abandon leap seconds by 2035; on 15 October 2026, at Versailles, the following conference brought the choice forward: from 20 May 2027 coordinated universal time will run without interruptions, and may move away from the Earth’s rotation by up to an hour before it is decided how to correct it. For its own clocks the Earth has chosen the time of atoms.

## The proposals {#proposte}

The dossier of the class presents three proposals, each with those who support it.

The first is the time of the Earth. The clocks of the colony show coordinated universal time, as on ships and in communications with the Earth; the day and night of the planet run on above the clocks without being tied to them. It is supported by the communications office and by the crews of the ships, who want a single time for all.

The second is the day of the planet divided into twenty-four local hours. Every local hour lasts about {{lo|1}} Earth minutes, and noon always falls at the middle of the day. It is supported by the growers of the greenhouses and by parents, who want timetables tied to the light. It has a drawback for Ravi’s school: a local hour is different from the hour of the international system, and every formula with time would have to carry a conversion factor along with it.

The third keeps the second of the international system and counts the seconds from dawn, or from local midnight: the clocks of the planet show from zero to {{hf|0}} hours and {{hm|0}} minutes, then begin again. It is Henrik’s proposal, because the turbines and the calculations already use the international second. It requires clocks built on purpose, and a new calendar.

## The human body {#corpo}

The most difficult question concerns sleep. The human biological clock has a period of its own of a little more than twenty-four hours: measurements made in the laboratory, with artificial days of twenty-eight hours that force the organism to follow its own rhythm, have estimated it at about 24 hours and 11 minutes. The light of morning realigns it every day with the solar day, but can shift it only a little. A day of {{dayH|1}} hours is too far away: those who live in the colony sleep according to their own inner rhythm, and shifts have to be organised so that sleep does not depend on the sun. The greenhouses, instead, follow the light of the planet, supplemented by lamps in the long winter nights.

There follows a conclusion that the dossier underlines. No proposal makes it possible to live by the sun of the planet: even with local clocks, people will need a time of work and sleep of about twenty-four hours, out of step with the light. The choice of the clocks therefore concerns the way of coordinating people, machines and plants, and every proposal favours one part.

## The case of Mars {#marte}

On Earth the problem really arose with Mars, whose day lasts 24 hours, 39 minutes and 35 seconds. The teams that drove the Martian rovers worked for months following the Martian day, moving the start of the shift by forty minutes every day, because the rovers worked by the light of the Martian sun. With a difference of forty minutes a day the human organism struggles but adapts; with almost six hours, as on {{pianeta}}, adaptation is impossible.

## A question of physics {#fisica}

Ravi adds to the dossier a paragraph on physics. The day of the planet depends on its angular momentum, which only the tides of the moons and of the star eat into, and extremely slowly, and on its moment of inertia, which changes very little: the rotation is stable for centuries. If the clocks followed the planet, sooner or later the colony too would have to measure precisely the small irregularities of the rotation, due to the winds, the tides and the movements of the interior, and decide whether to correct them with leap seconds, as the Earth did for fifty years before giving them up.

## The discussion {#discussione}

The assembly does not vote that day. Henrik asks the class to add to the dossier the questions that remain open: who should adapt to whom, among people, machines and plants; how much the link with the Earth counts for a colony that wants to become self-sufficient; whether civil time should be one only, or whether the colony can live with two clocks, one for the light and one for everything else. The class realises that physics supplies the numbers and leaves the choice to the community.

## Check questions {#controllo}

::: esercizio Out of step [base]
By how much does sunset come earlier, on the twenty-four-hour clock, from one day of the planet to the next? After how many days of the planet does the accumulated shift reach a whole day of the clock?
>>> soluzione
Sunset comes earlier each time by $24 - {{dayH|2}}$ hours, about {{dr|2}} hours. The 24 hours build up after about $24/{{dr|2}}$, that is {{nn|1}} days of the planet.
:::

::: esercizio The leap second [medio]
If the Earth’s day were longer by 2 thousandths of a second than the 86,400 atomic seconds, after how many days would a leap second be needed?
>>> soluzione
The gap builds up at a rate of 2 thousandths a day: one second after about 500 days, a little less than a year and a half.
:::

::: esercizio The local hour [medio]
With the second proposal, how long is a local hour in seconds? How would the formula for free fall change if written with the time in local hours?
>>> soluzione
About {{ls|0}} seconds. With the time in local hours, the formula $h = \tfrac12 g t^2$ would require $t$ to be converted into seconds, multiplying by that factor, or else $g$ to be expressed in metres per local hour squared.
:::
