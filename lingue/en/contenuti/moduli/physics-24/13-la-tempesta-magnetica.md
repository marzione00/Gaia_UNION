---
id: m13
titolo: The magnetic storm
sottotitolo: Case of the northern outpost left without power during a night of very intense auroras, when the transformer that connected it to the grid overheated and burnt out, reconstructed with Faraday’s law applied to the ground of the planet, the almost direct currents induced in the line, the saturated core of the transformer and Earth’s precedent of March 1989
tipo: caso
livello: applica
minuti: 40
luogo: sito:abbandonato
concetti: magnetic flux and Faraday's law; self-inductance and transformers; magnetic materials and magnetisation; motion of charges in a magnetic field; generators and alternating current
fonti: Book of the galaxy, chapter “Electromagnetic induction”, paragraphs “Magnetism, the Lorentz force and the sources of the field” and “Induction and Maxwell’s equations”; for the Quebec blackout, the accounts of the geomagnetic storm of 13 March 1989; the story of the outpost is invented
---
## The night of the auroras {#notte}

The Tomar outpost stood in the north of the continent, sixty kilometres from the colony, on a granite plateau where a small team studied the conifer forests of the planet. It was connected to the grid by a 15,000-volt line, with a transformer at each end; the star point of the windings of each transformer was connected to earth, as is done on Earth for safety.

One night the star hurled a cloud of particles towards the planet, and the sky over the outpost lit up with auroras so intense that they lit the forests like a full moon. At the command node of the colony the instruments showed an anomalous, almost direct current in the Tomar line, and a louder and louder hum from the transformer at the far end. After twenty minutes the protections disconnected the line; when the technicians arrived, the next morning, the Tomar transformer was blackened, with the insulation of its windings charred. The outpost spent the winter on batteries and a small generator, and was closed the following spring. Thandiwe Mokoena reconstructed what had happened.

## The changing magnetic field {#campo}

Auroras are the sign of great currents in the upper atmosphere. The particles of the star, guided by the magnetic field of the planet along its lines, come down towards the polar regions and excite the gases of the atmosphere; in the same regions currents of millions of amperes flow, about a hundred kilometres up. During a storm those currents change rapidly in strength and position, and the magnetic field at the ground, normally extremely stable, varies by hundreds of nanotesla in a few minutes. The magnetometers of the weather station, that night, recorded variations of almost a thousand nanotesla, about two per cent of the field of the planet.

By Faraday’s law a changing magnetic field produces an electric field. In the ground the induced electric field pushes currents through the rocks, and its strength depends on the resistivity of the subsoil: rocks that conduct well let currents circulate that reduce its effect, while highly resistive ones, like the granite of the plateau, sustain much greater fields. An estimate for variations of 500 nanotesla with a period of about ten minutes, over rock with a resistivity of ten thousand ohm metres, gives a geoelectric field of several volts per kilometre, in agreement with the values measured on Earth during the strongest storms.

## The current in the line {#linea}

A geoelectric field of a few volts per kilometre seems harmless. But a line sixty kilometres long, connected to earth at both ends, forms an enormous circuit together with the ground. With a field of 2 V/km, between the two earthing points there is a potential difference of about 120 V. The resistance of the circuit, made up of the conductors of the line, the windings of the two transformers and the earth connections, is a couple of ohms, and the resulting current is about 60 amperes.

It is a current that changes very slowly, over minutes: for transformers, which work at 50 cycles per second, it is almost a direct current. It is added to the normal alternating current of the windings, and a transformer is designed for everything except a direct current.

## The saturated core {#saturazione}

The iron core of a transformer works close to the limit of its magnetisation. Iron amplifies the field of the windings as long as its magnetic domains can still line up; when almost all are aligned, the iron saturates, and increasing the current no longer increases the flux by much. A direct current in the windings adds a constant flux to the alternating one, and pushes the core towards saturation in one of the two halves of every cycle.

In the half-waves in which the core is saturated, the transformer loses its ability to limit the current by self-induction: the inductance collapses, and the current drawn by the primary grows in violent pulses. The flux that the iron can no longer contain leaks into the metal parts around the core, where it induces eddy currents that heat them. The transformer hums, overheats, distorts the voltage of the grid. At Tomar the heat concentrated in some parts of the tank and of the windings exceeded what the insulation could bear.

## The precedent on Earth {#quebec}

In the colony’s archive Thandiwe found the case that engineering books always cite. On 13 March 1989 an exceptional geomagnetic storm, caused by a great solar eruption, struck Earth. The auroras were seen as far south as Texas and Florida. In Quebec, a region of ancient, highly resistive rocks crossed by very long lines, the induced currents saturated the transformers of the grid, and in less than two minutes the whole grid of the region collapsed. Six million people were left without electricity for about nine hours. In the United States a large transformer at a nuclear power station was damaged beyond repair.

## The messenger of the star {#messaggero}

The clouds of particles that cause magnetic storms leave the star during its most violent eruptions and cross space at speeds of hundreds or thousands of kilometres per second. The light of the eruption reaches {{pianeta}} in less than twenty minutes; the cloud takes one or more days. This is why the colony’s observatories, which photograph the star every hour, can give the alarm a day in advance when they see an eruption directed towards the planet. On Earth the agencies that watch the Sun do the same with probes placed between the Sun and Earth, which measure the magnetic field and the speed of the incoming solar wind and warn the electricity companies before the cloud reaches the atmosphere.

::: esercizio The travel time [base]
A cloud of particles leaves the star at 1000 km/s. How long does it take to cover 300 million kilometres?
>>> soluzione
$t = 3 \times 10^{11}/10^6 = 3 \times 10^5$ s, about three and a half days.
:::

## The conclusions {#conclusioni}

Thandiwe’s report recommended three changes, adopted for all the long lines of the north. Capacitors were inserted in the earth connections of the transformers, which let the alternating current of a fault pass and block the almost direct one induced by the storms. The weather station sends the command node the trend of the magnetic field in real time, and when the variations exceed a threshold the grid reduces the load on the exposed lines. And observations of the star, when they announce the arrival of a cloud of particles, trigger an alert a day in advance.

## Summary {#riassunto}

During magnetic storms the currents of the upper atmosphere make the magnetic field at the ground vary by hundreds of nanotesla in a few minutes. By Faraday’s law an electric field of several volts per kilometre arises in the ground, greater where the rocks are resistive. A long line, connected to earth at its ends, picks up a potential difference of over a hundred volts and carries an almost direct current that saturates the cores of the transformers: the inductance collapses, the magnetising currents grow in pulses, the leakage fluxes heat the metal parts. This is what put out the grid of Quebec in 1989 and destroyed the transformer of the Tomar outpost.

## Check questions {#controllo}

::: esercizio The longer line [base]
With a geoelectric field of 3 V/km, what voltage does a line of 200 km connected to earth at its ends pick up? With a total resistance of 5 Ω, what current flows?
>>> soluzione
600 V and 120 A.
:::

::: esercizio The direction of the line [medio]
The geoelectric field of the Tomar storm was directed from east to west. Why would a line running from north to south have picked up a much smaller voltage?
>>> soluzione
The voltage picked up is the component of the field along the line multiplied by its length: for a line perpendicular to the field that component is almost zero.
:::

::: esercizio The capacitor in the earth connection [medio]
Why does a capacitor inserted in the earth connection block the current of the storm and let through the alternating current of a fault?
>>> soluzione
The reactance of a capacitor, $1/\omega C$, is enormous for currents that change over minutes and small at 50 Hz: the almost direct current is blocked, the 50 Hz one passes.
:::
