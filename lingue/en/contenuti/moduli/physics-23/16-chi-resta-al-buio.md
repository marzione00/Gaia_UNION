---
id: m16
titolo: Who is left in the dark
sottotitolo: Society, in the control room of the reactor among the rock chimneys, where the colony’s council must decide in what order to disconnect the loads when in the long winter nights there is not enough energy for everyone, between the balance of powers, the limits of the cables, survival, food, work and fairness among families
tipo: societa
livello: applica
minuti: 35
luogo: raro:camini
concetti: power and Joule effect; Kirchhoff's laws; resistors in series and in parallel; electromotive force and internal resistance
fonti: Book of the galaxy, chapter “Circuits and Ohm’s law”, paragraphs “Kirchhoff’s laws” and “Power and the Joule effect”; the council meeting is invented
c-nt: dayH/2
c-nb: 11*dayH/2
---
## The meeting at the reactor {#riunione}

The reactor of {{colonia}} stands among the Rinsil rock chimneys, a few kilometres from the village, inside a pit dug in the regolith, which absorbs its radiation. Its large radiators, spread over the rock, give off into the thin air the heat that the turbines do not turn into electricity. Beside it there is a small control room, and there the colony’s council meets at the beginning of every winter of the planet, when the nights grow longer.

Aigerim Nurlanova opens the meeting with a problem in arithmetic. The reactor supplies 40 kW day and night. By day the solar fields add up to 75. By night, which in winter lasts up to fifteen hours or so, the solar fields are silent, and the batteries of the village, with 300 usable kWh, can add about twenty kilowatts on average for the whole night. In all about 60 kW. If everything were switched on at night, the loads of the village would call for 103 kW.

## The balance of powers {#bilancio-potenze}

All the loads of the village are connected in parallel to the same grid, and each draws its own current. By the junction rule the current that the main node has to supply is the sum of the currents of the branches, and the total power is the sum of the powers: switching on one more load always means asking more of the generator. Aigerim projects the list:

| Load | Power (kW) |
|---|---|
| Air exchange and scrubbing | 18 |
| Heating of the modules | 12 |
| Greenhouse lamps | 25 |
| Regolith plant | 30 |
| Homes, lights and appliances | 8 |
| Workshops | 10 |

There is also a limit that does not depend on the energy. The main line from the reactor works at 400 V and can carry at most 160 A without overheating; with 60 kW it carries about 150. Even if the energy were there, the grid could not carry much more of it without the Joule effect in the cables becoming dangerous, and the circuit breakers that protect the line would trip.

## The positions {#posizioni}

Nobody disputes the first two items: the air exchange and the heating of the living modules are the very life of the village, and they come first, with 30 kW. Ingvild Haugen asks that together with them the circuit of the suits and the infirmary, small but vital, should always stay on, and the council adds it to the first band.

The representative of the growers defends the greenhouses. Plants are the colony’s food, and a long interruption of the lamps slows down the harvests. Ignacio Valdivia observes, however, that plants also need darkness, and that the day of the planet lasts more than twenty-nine hours: the lamps can be concentrated in the hours of light, when the solar fields produce more than the village consumes, leaving the greenhouses a natural night. The problem of the greenhouses becomes a problem of timetables.

The regolith plant extracts oxygen and metals, and it is the largest load. The director of the plant explains that it can work intermittently, but that every stop and restart of the furnaces costs time and energy. She proposes that the plant should work only by day, at full power, and stop every night.

There remain the homes and the workshops. The representative of the residents asks that the cut, when it is needed, should affect all families in the same way, and that no module should be left in the dark while another has all its lights on. The workshops ask to be able to work at night for urgent repairs.

## The plan {#piano}

After two hours the council approves a plan in bands, which the control system applies by itself when the available power falls.

The first band, which always stays supplied, comprises the air, the heating, the infirmary and the suits: about 32 kW. The second comprises the homes, with an equal power limit for each module, and communications: another 9 kW. The third comprises the workshops, which at night may use up to 10 kW only for repairs declared urgent. The greenhouse lamps and the regolith plant work only when the solar fields are producing. In a winter night the village thus calls for about 51 kW, within the 60 available, with a margin for emergencies and for a night colder than expected.

The plan is published in full on the screens of all the modules, with the state of the batteries updated hour by hour, and every disconnection is recorded with its reason. The council will review it at the end of the winter.

## Automatic disconnection {#automatico}

The plan has to work even when nobody is at the command node. Each group of loads is connected to the grid through a remotely controlled switch, and the control system watches two numbers: the power that the village is absorbing and the voltage of the main grid. If the power called for exceeds the power available, the batteries must supply the difference with a larger current, and because of their internal resistance the voltage of the grid falls. When the voltage goes below a first threshold, the system disconnects the third band; if it goes on falling, the second. Disconnecting the first band is reserved for an operator, who has to decide it in person.

Aigerim reminds the council of the lesson of the Riar outpost. A low voltage may mean that the energy is running out, or only that the batteries are cold and their internal resistance has grown. The control system of the village tells the two cases apart by comparing the voltage with the current supplied, and before disconnecting a load it tries to warm the batteries.

::: esercizio The voltage drop [medio]
The battery bank of the village has an overall internal resistance of 0.02 Ω and works at around 400 V. By how much does the voltage of the grid fall when the batteries go from 50 A to 150 A?
>>> soluzione
The internal drop grows by $0.02 \cdot 100 = 2$ V: the voltage of the grid falls by about two volts, a small but measurable signal.
:::

## What remains {#bilancio}

In a network in parallel the powers of the loads add up, and the sum cannot exceed the power of the generators or the current that the cables bear without heating up too much. When the power is insufficient, deciding what to disconnect calls for criteria: survival before everything, then the possibility of shifting in time the loads that allow it, then fairness among those who are left with less. Physics says how much can be switched on; the choice of what to switch on, and the openness with which it is communicated, is a decision for the community.

## Check questions {#controllo}

::: esercizio The current of the first band [base]
What current does the first band, with 32 kW, call for from the 400 V line?
>>> soluzione
$I = 32{,}000/400 = 80$ A.
:::

::: esercizio The batteries [medio]
If the night lasts {{nt|1}} hours and the village calls for 51 kW, how much energy must come from the batteries, with the reactor at 40 kW?
>>> soluzione
The batteries must supply 11 kW for the whole night: about {{nb|0}} kWh, within the 300 kWh available.
:::

::: esercizio The limit of the line [medio]
The 400 V line bears 160 A. What is the greatest power it can carry, and why can the council not get round the limit by switching on more loads?
>>> soluzione
$P = 400 \cdot 160 = 64$ kW. Switching on more loads in parallel increases the total current in the line beyond the limit, and the circuit breakers disconnect it to prevent the cables from overheating.
:::
