---
id: m16
titolo: An antenna on the Islo greenhouses
sottotitolo: The choices of a community that has to divide radio frequencies among its settlements, read with frequencies; the band that every transmission takes up, guard bands, interference, priorities for emergencies, the precedent of the international rules on Earth and the choice of the sampling frequency for music
tipo: societa
livello: base
minuti: 35
luogo: sito:serre-abbandonate
concetti: sampling and aliasing; translations, phases and filters; phasors, interference and beats; discrete Fourier transform
fonti: Matematica di base, course book, advanced topic P09 “Onde, frequenze e ricostruzione”, paragraphs “La stessa energia in coordinate diverse”, “Fasi che si accordano e traiettorie che ruotano” and “Misure regolari e frequenze indistinguibili”; International Telecommunication Union, institutional pages on the history of the body and on the Radio Regulations; the colony’s radio network and the discussion are invented
---
## A tower among the frames {#serre}

The Islo greenhouses were abandoned fourteen years ago, after a parasitic fungus had destroyed three harvests in a row; the light of the star was enough for the crops, but the water came from the colony {{colonia}}, and the community decided to concentrate it elsewhere. Inside the broken frames the plants of that time have reproduced by themselves, without care. The greenhouses stand on a rise, and the colony’s assembly proposes to mount there a radio tower that links the city, the mines, the outposts and the weather stations. Arduino Tamburrini, the communications technician, has to present a plan for dividing the frequencies among the users, and asks Gelsomina Rapisarda’s class for help.

## Every transmission takes up a band {#banda}

Arduino explains the problem with frequencies. A radio transmission shifts its signal around a carrier frequency, and the signal, like every signal that changes in time, is a sum of oscillations. The more rapidly the signal changes, the more frequencies it contains: a voice needs a few thousand cycles per second, a fast flow of data many more. Around the carrier the transmission therefore takes up a band of frequencies whose width is proportional to the quantity of information transmitted every second.

Olindo Ceccarelli recalls the receiver of the Isver lighthouse: two transmissions are well separated only if their bands do not overlap, and if the receiver listens long enough to distinguish the frequencies. If two transmissions use overlapping frequencies, their contributions add up in the receiver like phasors, and produce interference: beats, hisses, incomprehensible messages. This is why between one channel and the next a guard band is left, a free space that takes account of imperfect filters, which can attenuate unwanted frequencies only gradually.

## Who receives how much {#ripartizione}

The tower can use a certain range of frequencies, and the sum of the bands requested exceeds the space available. The users present their requests to the assembly. The mines want to transmit the summaries of the vibrations of the machines, which after the accident of the Vaora mine are considered indispensable; Ernestina Malvezzi’s outpost wants to send photographs of the mesas and of the dunes; the greenhouses ask for a channel for the humidity sensors; the colony wants a voice channel that is always free for emergencies.

Gelsomina proposes distinguishing between the needs. Some requests can be reduced without losing what counts: photographs are compressed, keeping the coefficients of the low frequencies; vibrations are summed up with the peaks of the spectrum calculated on the spot. Others can be distributed in time: the outpost’s photographs can travel at night, when the mines are still. The emergency channel, by contrast, must stay free and reserved, even if it is unused almost all the time. Nevio Bortolotti observes that an empty channel seems a waste until the emergency arrives.

The assembly also discusses a principle of fairness. Arduino works out that, according to the volume of data, the mines would be entitled to almost half of the band; Filomena Zappalà, a grower from the Pamar greenhouses, observes that the greenhouses’ sensors transmit little but concern everyone’s food, and asks that their channel have the same protection from interference as that of the mines. Gelsomina points out that mathematics says how much band each transmission needs and how much space should be left between the channels; which use should have precedence remains a decision of the community.

## The precedent on Earth {#terra}

Arduino tells how the problem was faced on Earth. In 1865 twenty European states founded in Paris the International Telegraph Union, to agree on the rules of the telegraph lines that crossed borders. With the arrival of radio the body also took charge of the waves, and today, with the name of International Telecommunication Union, it is an agency of the United Nations. Every few years a world conference updates the Radio Regulations, a treaty that establishes which bands are assigned to air and sea navigation, to television broadcasts, to satellites, to radio astronomy, to emergencies. Within those rules every state then assigns the frequencies to its own users.

Olindo observes that on Earth too frequencies are a common and limited resource, like the water of the greenhouses, and that a disturbing transmission harms all those who use the same band, even far away. Gelsomina adds that radio astronomy has protected bands in which nobody may transmit, because the signals from the sky are millions of times weaker than those on Earth: an example of a use that produces no profit and that the international community has decided to safeguard.

## The colony’s music {#musica}

During the discussion someone asks whether the tower will be able to transmit music as well. Arduino takes the opportunity for another example of a technical choice with consequences for everyone. The human ear perceives sounds up to about twenty thousand cycles per second, and to record music in digital form it has to be sampled at more than twice that frequency. Compact discs, introduced on Earth at the beginning of the 1980s, use 44,100 samples per second, a little more than twice twenty thousand, with a filter that eliminates the higher frequencies before the sampling, to prevent them from being disguised as audible sounds.

To transmit music with little band, compressions are used that discard the least perceptible frequencies, exploiting the properties of hearing. Gelsomina points out that this too is a decision with consequences: whoever designs the compression decides what everyone else will hear, and what is discarded cannot be recovered.

## What remains {#bilancio}

Radio frequencies are a common resource, divided into bands whose width depends on the quantity of information transmitted. Guard bands, filters and the choice of transmission times derive from the properties of frequencies; priorities, the protection of emergencies and fairness among users are decisions of the community, which on Earth are taken through international agreements. Mathematics makes clear the consequences of every choice, and the choice remains with those who bear its effects.

## Check questions {#controllo}

::: esercizio Channels in a range [base]
A range of 100,000 cycles per second has to hold voice channels 4000 cycles per second wide, separated by guard bands of 1000. How many channels fit into it?
>>> soluzione
Every channel with its guard band takes up 5000 cycles per second, so $100{,}000/5000=20$ channels fit.
:::

::: esercizio The sampling of compact discs [base]
With 44,100 samples per second, what is the highest frequency represented faithfully? How much margin is left above 20,000 cycles per second?
>>> soluzione
Half of the sampling frequency, 22,050 cycles per second; the margin is 2050 cycles per second, the space in which the filter passes from transmission to attenuation.
:::

::: esercizio A sound in disguise [medio]
If a sound at 30,000 cycles per second reached the recorder without a filter, with 44,100 samples per second, what audible frequency would it produce?
>>> soluzione
$44{,}100-30{,}000=14{,}100$ cycles per second, a high and clearly audible sound that was not there in the original music.
:::
