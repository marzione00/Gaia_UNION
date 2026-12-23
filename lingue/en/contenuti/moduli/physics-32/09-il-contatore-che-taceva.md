---
id: m09
titolo: The counter that fell silent
sottotitolo: Discovery told among the ruins of the Elora lighthouse, where an old Geiger counter falls silent in front of too intense a source, to retrace how in 1958 the first American satellite recorded counts that vanished at high altitude, how a student understood that the counter was blinded and how James Van Allen’s group discovered the belts of particles trapped around Earth
tipo: scoperta
livello: base
minuti: 30
luogo: sito:faro
concetti: magnetic mirrors and radiation belts; auroras and cosmic rays; Larmor radius
fonti: Book of the galaxy, chapter “Charged particles in magnetic fields”, paragraphs “Before you start” and “Van Allen belts and magnetic mirrors”; for the chronology, the reports of the University of Iowa group and the 1958 bulletin of the International Geophysical Year
---
## The lighthouse counter {#faro}

The Elora lighthouse is a stone tower that has lost its roof, on a rock off the coast north of {{colonia}}. The first expedition had set up a small measuring station there, and among the rubble Ginevra Montaldi and Leandro Bassetti find a Geiger counter that still works, with its loudspeaker crackling. In the open the counter gives a few clicks a minute, the background from cosmic rays and from the rock. Leandro brings it close to the check source that Ginevra has brought from the infirmary, and the clicks become dense, then turn into a continuous hum. When he puts the tube almost in contact with the source, the loudspeaker falls silent and the display shows zero. Leandro thinks he has broken it. Ginevra smiles: exactly this happened, in 1958, to the first American satellite, and from that silence a discovery was born.

## The first American satellite {#explorer}

On 31 January 1958 the United States launched Explorer 1 from Cape Canaveral, four months after the Soviet Sputnik. The main instrument on board was a Geiger counter built at the University of Iowa by James Van Allen’s group, with George Ludwig, Carl McIlwain and Ernest Ray. It was meant to count cosmic rays above the atmosphere, in order to study the particles too slow to reach the ground. The tape recorder planned for the counter had been left on the ground, and the data arrived only when the satellite passed over a receiving station.

## The counts that vanished {#sparivano}

The data were bewildering. At low altitude the counter recorded the counts expected; on certain passes, when the satellite climbed towards the highest point of its orbit, the counts grew and then went down to zero, to return to normal on the way down. The group considered the possibility of a fault. A counter that breaks, though, stays broken, and the one on Explorer 1 went back to counting.

McIlwain, back from an expedition to launch rockets, looked at the data and proposed another explanation: the flux of particles might be so intense that it saturated the tube. In a Geiger counter every particle causes a discharge in the gas, and for some tens of microseconds after each discharge the tube remains insensitive. If the particles arrive faster than the tube can recover, the discharges overlap, the tube goes on conducting and the counting circuit stops receiving distinct pulses. An enormous flux produces zero counts. McIlwain checked the idea in the laboratory, exposing a tube of the same type to an intense source of X-rays: the tube behaved like the one in orbit.

## The recorder of Explorer 3 {#nastro}

After the failed launch of Explorer 2, on 26 March 1958 Explorer 3 left, with the same type of counter and a miniature tape recorder designed by Ludwig, which stored the counts of a whole orbit and transmitted them in a few seconds on the pass over a station. The continuous recording made clear what the fragmentary data of Explorer 1 only allowed one to guess: beyond a certain altitude the counter passed rapidly from growing counts to silence, and the silence lasted as long as the satellite stayed high. Van Allen, who received the first data while he was in Washington, spent the night plotting graphs of them. On 1 May 1958, in a special meeting at the National Academy of Sciences, the group presented the result. Around Earth there was a region with fluxes of particles at least a thousand times greater than those expected from cosmic rays alone.

## Trapped particles {#trappola}

The explanation came from the physics of charges in magnetic fields. At the beginning of the twentieth century the Norwegian Carl Størmer, while studying aurorae, had calculated the trajectories of charged particles in the field of a dipole, and had found that some can stay tied to the field for long times. The particles that saturated the counter were protons and electrons trapped by Earth’s field: they spiralled along the field lines, were reflected near the poles, where the field is more intense, and bounced from one hemisphere to the other. In the months that followed Explorer 4, launched in July, and the Pioneer 3 probe, launched in December towards the Moon without reaching it, crossed more distant regions and supplied the data that led to the recognition of a second belt, further out. The two regions took the name of Van Allen belts, the first great discovery of the space age.

## The lesson of the silence {#lezione}

Ginevra points out to Leandro the aspect of this story that she likes best. The Iowa group could have discarded the data as a defect of the instrument. Instead it took an anomaly seriously, looked for a physical mechanism that would explain it, checked it in the laboratory and designed a better measurement. For the missions that followed the group built screened counters and different detectors, able to measure very high fluxes without being blinded. The satellite that the base keeps around {{pianeta}} descends from that lesson: it carries three detectors with different sensitivities, and when the first saturates the second goes on counting.

## Dead time {#tempo-morto}

Leandro wants to understand better the silence of the lighthouse counter. Ginevra shows him a simple model. If a tube after each discharge remains insensitive for a time $\tau$, and every particle that arrives in that time prolongs the insensitivity, the number of counts per second $m$ recorded with a true flux of $n$ particles per second is

$$m = n\,e^{-n\tau}.$$

For small fluxes, with $n\tau \ll 1$, we have $m \approx n$. The count reaches a maximum when $n = 1/\tau$ and then falls: with a flux ten times greater, the counter records about a thousandth of the maximum counts. A counter of this type, looked at on its own, confuses an enormous flux with zero flux. The way to tell them apart is the one that the Iowa group used: to follow the count while the flux grows, and to see the maximum before the silence.

## Summary {#riassunto}

Explorer 1, launched on 31 January 1958, carried a Geiger counter of Van Allen’s group, which at high altitude stopped counting. McIlwain understood that the tube was saturated by too intense a flux and checked it with a source of X-rays. Explorer 3, launched on 26 March with a tape recorder, confirmed the phenomenon, and on 1 May 1958 the group announced a region with fluxes at least a thousand times greater than predicted. The particles were trapped by Earth’s field, which reflects them near the poles; Explorer 4 and Pioneer 3 later revealed a second belt. A counter with dead time records $n\,e^{-n\tau}$ counts, which vanish for very large fluxes.

## Check questions {#controllo}

::: esercizio The tube that recovers [base]
A counter has a dead time of 100 µs. How many counts per second does it record at most, according to the model in the text, and with what true flux?
>>> soluzione
The maximum occurs for $n = 1/\tau = 10^{4}$ particles per second, with $m = n\,e^{-1} \approx 3700$ counts per second.
:::

::: esercizio The flux ten times greater [medio]
With the same counter the true flux rises to $10^{5}$ particles per second. How many counts does it record?
>>> soluzione
$m = 10^{5}\,e^{-10} \approx 10^{5}\times4.5\times10^{-5} \approx 4.5$ counts per second, about a thousandth of the maximum.
:::

::: esercizio Two fluxes with the same count [avanzato]
The counter records 1000 counts per second. Show that the true flux may be about 1100 or about 36,000 particles per second, and explain how to tell the two cases apart.
>>> soluzione
With $n = 1100$ we have $n\tau = 0.11$ and $m = 1100\,e^{-0.11} \approx 985$; with $n = 36{,}000$ we have $n\tau = 3.6$ and $m = 36{,}000\,e^{-3.6} \approx 980$. Both values give almost 1000 counts. To tell the cases apart the source is brought closer or moved away: if the count grows as it comes closer, we are on the branch of small fluxes; if it falls, on that of large fluxes.
:::
