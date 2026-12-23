---
id: m13
titolo: The rescue at the old outpost
sottotitolo: The story of an eclipse afternoon, with a stranded team, a rescue rover, a drone and three meetings calculated with uniform motion
tipo: cronaca
livello: applica
minuti: 30
luogo: sito:abbandonato
concetti: meeting and overtaking of two bodies; relative motion on the line; uniform rectilinear motion; position law and trajectory; space-time diagrams and timetables; units of speed and conversions
fonti: Book of the galaxy, chapter “Uniform straight-line motion”, paragraph “Uniform straight-line motion”; the story is invented
c-tr: 33.5/19
c-xr: 16*tr
c-td: 53.5/63
c-xd: 60*(td-1/3)
---
## From the colony’s bulletin {#bollettino}

The bulletin of {{colonia}} publishes an account of events every week. The one for the week of the eclipse takes up two pages, and the operations room has added to it the calculations made that afternoon, so that the pupils of the school can do them again. The positions are measured along the track that goes from the colony to the old abandoned outpost, 32 kilometres away, with the origin at the colony.

## 13.50 {#ore-1350}

A team of three geologists, who left in the morning for the old outpost, reports by radio that their rover has been stopped by a fault in the heating system of the batteries, which froze during a halt. They are sheltering in the rooms of the outpost, which still have a small supply of oxygen. The supply will last until evening. In an hour the eclipse of the star by one of the planet’s moons will begin, and the light will fade for almost an hour.

## 14.10 {#ore-1410}

A rescue rover leaves the colony, driven by Tariq Haddad, who leaves the little mine train to a colleague. On the packed track the rover travels at 16 km/h, a cautious speed because of the poor light expected. If nobody else moved, it would arrive at the outpost in exactly two hours, at 16.10. The operations room prepares a space-time diagram, with time horizontally and the position along the track vertically, and draws the line of the rover: it starts from zero at 14.10 and rises with a slope of 16 km an hour.

## 14.30 {#ore-1430}

From the hangar a cargo drone takes off with a cylinder of oxygen and spare batteries for heating the suits. The drone flies at 60 km/h in a straight line above the track. The diagram in the operations room receives a second line, much steeper, which starts from zero at 14.30.

## 14.40 {#ore-1440}

The geologists decide against waiting. With their suits heated by the reserve batteries, they set off on foot along the track towards the colony, at 3 km/h, to go to meet the rescuers and gain time. In the diagram a third line appears, which starts from 32 km at 14.40 and goes down slowly, with a slope of minus 3 km an hour.

The operations room calculates where and when the drone will reach the geologists. Measuring the time $\tau$ in hours starting from 14.10, the equations of motion are

$$ x_\text{drone} = 60\left(\tau - \tfrac13\right), \qquad x_\text{geologists} = 32 - 3\left(\tau - \tfrac12\right) . $$

The drone and the geologists meet when the two positions coincide: $60\tau - 20 = 33.5 - 3\tau$, that is $63\tau = 53.5$, from which $\tau \approx {{td|3}}$ hours, at about 15.01. The meeting will take place about {{xd|1}} km from the colony, a good kilometre from the outpost on the way back.

## 14.55 {#ore-1455}

The eclipse begins. The dark disc of the moon bites into that of the star, and the light falls to a grey twilight. Tariq switches on the headlights and keeps the speed at 16 km/h even on the stretches where he could have accelerated. The diagram does not change.

## 15.01 {#ore-1501}

The drone lands beside the geologists, exactly where expected. The three change the batteries of their suits and connect the cylinder of oxygen. They start walking again towards the colony.

## 15.56 {#ore-1556}

The rescue rover meets the geologists. The operations room had predicted the meeting with the equations of motion of the rover and of the geologists:

$$ 16\,\tau = 33.5 - 3\,\tau \qquad\Rightarrow\qquad \tau = \frac{33.5}{19} \approx {{tr|3}}\ \mathrm{h} , $$

that is about an hour and 46 minutes after 14.10, at 15.56, about {{xr|1}} km from the colony. The calculation is quicker with relative motion: at 14.40, when the geologists set off, the rover is 8 km from the colony and the geologists 32, 24 km apart. They approach at $16 + 3 = 19$ km/h, and cover 24 km in about an hour and 16 minutes. The geologists’ walk brought the meeting forward by fourteen minutes compared with the arrival of the rover at the outpost.

## 17.40 {#ore-1740}

The rover returns to the colony with the three geologists on board. The return journey, at 16 km/h for 28 km, took an hour and 45 minutes. Their broken-down rover stays at the outpost, waiting for a recovery team.

## Comment of the operations room {#commento}

The bulletin closes with a comment. The space-time diagram made it possible to predict both meetings with an error of one minute, because all the motions really were uniform: the rover at constant speed, the drone in level flight, the geologists at a regular pace. The prediction would have been spoiled if someone had changed speed without reporting it; for this reason, during rescue operations, every change of speed must be announced by radio, and the room updates the corresponding line. The diagram was useful afterwards too, to check in hindsight that no decision taken that afternoon had reduced the margin of oxygen below the safety limit.

## Reading the diagram in hindsight {#diagramma}

The space-time diagram of the operations room, hung in the council room after the operation, contains three lines and two crossings. The line of the rover rises with constant slope from 14.10 until the meeting with the geologists, then goes down towards the colony. The line of the drone rises much more steeply, stops in a horizontal stretch after the landing beside the geologists and, later, returns towards the hangar. The line of the geologists goes down slowly from the outpost and ends at the meeting with the rover, where it merges with that of the returning rover.

The diagram also makes it possible to answer questions that nobody had asked that afternoon. If the geologists had set off towards the colony half an hour earlier, at 14.10, the meeting with the rover would have taken place about five minutes earlier. If they had stayed where they were, the rover would have arrived at the outpost at 16.10, and the drone would have reached them only a minute later than expected. The decision to walk gained little time for the drone and a quarter of an hour for the rover. The commander of the room remarks that this small advantage came at the cost of a risk: three people walking in the half-light of the eclipse, on a track where a false step on bare ice might have left someone injured.

## Check questions {#controllo}

::: esercizio If the geologists had stayed where they were [base]
If the geologists had stayed at the outpost, at what time would the drone, which left at 14.30 at 60 km/h, have reached them?
>>> soluzione
The drone would have travelled 32 km in $32/60 \approx 0.533$ h, that is 32 minutes: it would have arrived at 15.02, just one minute later.
:::

::: esercizio A faster rover [medio]
If the rescue rover had left at 14.10 at 20 km/h, when and where would it have met the geologists on their walk?
>>> soluzione
With $20\tau = 33.5 - 3\tau$ we obtain $\tau = 33.5/23 \approx 1.457$ h, that is at about 15.37, about 29.1 km from the colony.
:::
