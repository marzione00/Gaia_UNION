---
id: m16
titolo: The dam on the river
sottotitolo: In the common house of the village, the colony presents the project of a dam upstream of the lagoon and listens to those who live by the floods of the river, while the physics of fluids puts on the table the thrust of the water on the barrier, the energy of the current and two lessons from the Earth
tipo: societa
livello: approfondisci
minuti: 40
luogo: villaggio
concetti: Stevin's law; pressure; flow rate and continuity equation; Bernoulli's equation; communicating vessels; limits of the ideal fluid
fonti: Book of the galaxy, chapter “Fluids and pressure”, paragraphs “Stevin’s law” and “Fluids in motion: applications of Bernoulli’s equation”; the meeting is invented
c-fd: 1000*g*200*30^2/2/1e6
c-pm: 1000*g*30/1e5
c-pw: 1000*g*64*25*0.85/1e6
c-pe: 1000*9.81*64*25*0.85/1e6
c-vr: 64*86400*365.25/1e9
---
## The proposal {#proposta}

The river that flows into the sea at {{colonia}} crosses, shortly before its mouth, a low, warm lagoon, where the nearby village has always fished. Upstream, a narrow gorge offers an ideal site for a dam: a barrier thirty metres tall and two hundred wide, which would stop the floods, would give the colony a reserve of water for dry years and would feed a hydroelectric power station. Lieke Vermeulen has prepared the project, and the colony has decided to present it in the common house of the village before any decision, because the river serves everyone, and those who live downstream have a right to speak on what happens upstream.

At the meeting, besides Lieke, there are Jonah Petrakis, who has prepared the calculations, Senu, a fisherwoman of the village, who knows the currents of the lagoon, and the representatives of the families of the village and of the colony.

## The thrust on the barrier {#spinta}

Lieke begins with the question that everyone asks first: will the dam hold? The thrust of the water on a vertical wall grows with depth, according to Stevin’s law: at the surface the gauge pressure is zero, at the foot of the dam, thirty metres below, it is about {{pm|2}} bar. The average pressure on the wall is half of that at the foot, and the total force on a dam of width $W$, with water of height $h$, is

$$F = \tfrac12 \rho g h^2 W \approx {{fd|0}}\ \text{MN}.$$

The force grows with the square of the depth: a dam twice as tall receives a thrust four times as great. And the thrust is concentrated low down: its point of application is a third of the height up from the bottom. For this reason gravity dams have a triangular section, wide at the base and thin at the top, and for this reason the extent of the lake behind the dam makes no difference to the calculation: only the depth of the water against the barrier counts.

## The energy of the current {#energia}

Then Jonah presents the power station. The river carries on average about 64 cubic metres per second; the dam would create a drop of about 25 metres between the lake and the turbines. The power of the falling water is $\rho g Q h$, and with turbines and generators that convert about 85 per cent of it the power station would supply about

$$P = \eta\,\rho g Q h \approx {{pw|1}}\ \text{MW},$$

more than the colony consumes today. On Earth, with the same flow rate and the same drop, the power would be about {{pe|1}} MW: the planet’s weaker gravity reduces the energy of every cubic metre that falls. In one year, the river carries to the lagoon about {{vr|1}} billion cubic metres of water.

## What the river carries {#sedimenti}

Senu asks to speak. The river, she says, carries more than water. Every year the floods drag down from the mountain mud and leaves that settle in the lagoon, and the fish that the village catches follow the floods, because the turbid waters are rich in nourishment. The families of the village remember the years of flood and the years of drought, and know that after a drought the fishing is poor. She asks what would happen to the lagoon if the dam stopped the floods.

Lieke recognises that the question is right, and that the answer is not in her project. In an artificial lake the water slows down, and by the continuity equation, in a much larger section, its velocity becomes very small: the mud that the current kept suspended settles on the bottom of the lake. Downstream of the dam the river would arrive clearer, more regular and poorer.

Jonah recalls an example from the Earth. The great Aswan dam, completed in Egypt in 1970, stopped the floods of the Nile, which for millennia had brought fertile mud to the valley and to the delta. The delta began to erode, because the sea took away more sand than the river brought; and the sardine fishery off Egypt collapsed in the following years, because the river no longer carried to the sea the nutrients of the floods. The dam gave Egypt electricity and protection from famines, and its costs fell largely on those who lived on the delta and on the sea.

## The risk {#rischio}

A representative of the colony asks whether the dam is safe. Lieke answers that a well-designed barrier holds the thrust of the water with ample margins, but that the history of dams shows a different risk. On 9 October 1963, in the Vajont valley, in the Italian Alps, a landslide of about 270 million cubic metres broke away from the side of a mountain and plunged into the lake of a newly built dam. The wave went over the barrier and destroyed the villages downstream, with almost two thousand victims. The dam held; what gave way was the slope, whose signs of instability had been observed and underestimated during the filling of the lake.

For the gorge upstream of the lagoon, Lieke proposes studying the stability of the slopes before any excavation, and making the results public.

## The decision {#decisione}

The meeting does not close with a decision, and nobody expected it to. It closes with three commitments. The colony will study a lower dam, with gates that open during the floods, to let part of the mud through towards the lagoon. The village and the colony will measure together, for two years, the flow rate of the river, the mud that it carries and the fishing in the lagoon, so as to know the present state before changing it. And no work will begin without the consent of the village, which lives downstream and would bear the consequences.

In his notebook Jonah writes that the physics of fluids answered in a few minutes the questions about the thrust and the power, and that the hardest questions of the evening, what the river carries and to whom, required measurements that nobody had yet made.

## Check questions {#controllo}

::: esercizio The double dam [base]
If the dam were 60 metres tall instead of 30, with the same width, by how much would the total thrust of the water grow?
>>> soluzione
The thrust grows with the square of the height of the water: four times.
:::

::: esercizio The power of the drop [medio]
With the same flow rate, a lower dam creates a drop of 12 metres instead of 25. What power would the power station supply, with the same efficiency?
>>> soluzione
The power is proportional to the drop: $12/25$ of {{pw|1}} MW, about 5.7 MW.
:::

::: esercizio The mud in the lake [avanzato]
The river, 40 metres wide and 2 deep, enters an artificial lake 400 metres wide and 20 deep. By how much is the velocity of the current reduced, and why does the mud settle?
>>> soluzione
The section goes from 80 to 8000 m², and by continuity the velocity is reduced a hundred times. The slow current can no longer support the particles of mud, which fall to the bottom.
:::
