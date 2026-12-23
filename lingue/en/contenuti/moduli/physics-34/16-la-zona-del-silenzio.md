---
id: m16
titolo: The zone of silence
sottotitolo: Society and collective choices, discussed in the abandoned outpost of Raar, which the colony would like to reopen as a depot for the rovers right halfway between the houses and the aerials of the observatory, to understand how strong a household transmitter is compared with the radio sky, how far the waves reach on an airless planet, which appliances disturb even without transmitting and how a radio quiet zone is decided
tipo: societa
livello: applica
minuti: 35
luogo: sito:abbandonato
concetti: radio receivers; mutual inductance and transformers; alternating current and impedance; resonance and quality factor
fonti: Book of the galaxy, chapter “Induction, oscillating circuits and radio”, paragraphs “Damping and resonance” and “Receivers for radio astronomy”; for the radio quiet zone of the United States, the pages of the Green Bank observatory and of the National Radio Astronomy Observatory
---
## The disputed depot {#deposito}

The Raar outpost is a group of abandoned modules halfway between {{colonia}} and the Palo observatory, twelve kilometres from the aerials. The mine crews would like to reopen it as a depot for the rovers, with an induction charging pad, a workshop and a radio to communicate with the colony. Tiziana Moretto has asked the council to discuss the proposal before approving it. The council meets in Raar itself, in the least damaged module, with Settimio Ronchi, who chairs it, Duccio Vannini for the technical systems and the heads of the mines.

## How weak the sky is {#debole}

Tiziana begins with a comparison. Radio astronomers measure sources in janskys: one jansky is a flux of $10^{-26}$ watts per square metre for every hertz of band. The brightest sources in the low-frequency sky reach a few thousand or tens of thousands of janskys; those Tiziana studies are a thousand times weaker. A small one-watt transmitter, like the radio of a rover, produces at twelve kilometres a flux of

$$\frac{P}{4\pi r^2} = \frac{1}{4\pi\times(1.2\times10^{4})^2}\ \text{W/m}^2 \approx 5.5\times10^{-10}\ \text{W/m}^2.$$

If that power occupies a band of ten thousand hertz, this makes about $5\times10^{-14}$ watts per square metre per hertz: five thousand billion janskys. The rover, even far away, is hundreds of millions of times brighter than the strongest source in the sky. A very selective resonant circuit can keep out a signal that falls in another band; it can do nothing if the disturbance falls in the very band one wants to observe.

## How far the waves reach {#orizzonte}

Settimio asks whether the curvature of the planet might protect the observatory. Duccio works out the horizon. For an aerial of height $h$ on a planet of radius $R$, the horizon is at about $\sqrt{2Rh}$. With the aerials of Palo two metres above the ground and an aerial at Raar on a ten-metre pole, the two horizons add up: about 5 and 11 kilometres, 16 in all. Raar, at twelve kilometres, is in direct view. Duccio adds that at low frequency the waves bend around the curvature of the ground and arrive beyond the horizon as well, only a little weakened. On Earth the ionosphere makes short waves bounce thousands of kilometres away; here it is missing, and this is the only good news: a disturbance more than a few tens of kilometres away never comes back down from the sky.

## Who disturbs without transmitting {#senza}

One of the heads of the mines proposes a simple solution: no radio at Raar, only telephones by cable. Tiziana thanks him and explains that this falls short. An induction charging pad works at 85 kilohertz, and its currents, which are less than perfect sine waves, also contain the harmonics, multiples of the fundamental frequency, up to a few megahertz. The switching power supplies of the computers, of the lamps and of the rover batteries chop the current thousands or millions of times a second, and every wire connecting those circuits becomes a small aerial. The electric motor of a rover makes sparks at its brushes, if it has any, and every spark is a radio flash over a very wide band. None of these appliances transmits on purpose, and all of them can be heard at Palo.

## What is done on Earth {#terra}

Tiziana tells how the Earth has faced the same problem. In 1958 the United States established, around the Green Bank observatory in West Virginia and a nearby naval station, the National Radio Quiet Zone, an area of about 34 thousand square kilometres in which every new fixed transmitter has to be coordinated with the observatory. In the nearest zone, within sixteen kilometres, the restrictions are the strictest, and mobile phones are almost absent. A law of the state of West Virginia forbids, within that distance, the use of electrical appliances that disturb reception. The most recent large radio telescopes too have been built in remote, protected regions.

Duccio adds that the same problem already exists inside the colony. When the induction hob in the kitchen is on, a small radio placed beside it picks up the harmonics as a whistle. At twelve kilometres the whistle is billions of times weaker, and still too strong for Palo.

## The proposals {#proposte}

Duccio presents three technical solutions for Raar. The first is to move the depot: another group of abandoned modules, closer to the colony and behind a hill as seen from Palo, would cost two more days of work and would make the rovers’ journeys six kilometres longer. The second is shielding: enclosing the pad and the workshop in metal modules connected to earth, with filters on all the cables that come out, a Faraday cage in which the currents induced by the waves oppose the waves themselves. The third is the calendar: concentrating the charging and the noisy work in the hours when the observatory is looking towards the star, when the radio sky is dominated by its bursts in any case. The heads of the mines prefer Raar and the shielding; Tiziana prefers the move.

## The decision {#decisione}

After an hour the council votes. The depot will move to the modules behind the hill, out of sight of the aerials. Raar will stay closed, and around Palo a radio quiet zone is born, with a radius of twenty kilometres: inside it, every new electrical appliance must be approved by the observatory, and rovers in transit switch off their radios and communicate through a cable along the route. To make up for the six extra kilometres, the observatory will give the mines access to the data of its receiver that watches the bursts of the star, useful for forecasting storms. Settimio closes the meeting by recalling that the radio sky of a planet without an ionosphere is a rare heritage, and that a broken silence is hard to rebuild.

## What remains {#bilancio}

The sources of the radio sky have fluxes from fractions of a jansky to a few thousand janskys, and a one-watt transmitter at twelve kilometres exceeds them hundreds of millions of times. A selective receiver rejects out-of-band disturbances, while those in the same band call for distance, obstacles or silence. On an airless planet the waves travel in direct view, with a horizon of a few kilometres, and at low frequency they bend a little beyond it. Appliances with no transmitter disturb too, such as induction pads with their harmonics, power supplies and motors. The quiet zone is a collective choice that balances the costs for those who work against the value of an observable sky.

## Check questions {#controllo}

::: esercizio The horizon [base]
How far away is the horizon for an aerial 2.0 m high on a planet with a radius of 6205 km?
>>> soluzione
$\sqrt{2Rh} = \sqrt{2\times6.205\times10^{6}\times2.0} \approx 5.0\times10^{3}$ m, about 5 km.
:::

::: esercizio The flux of the rover [medio]
A rover transmits 0.10 W over a band of 10 kHz at 20 km from the aerials. What flux per hertz arrives, in janskys?
>>> soluzione
$0.10/(4\pi\times4.0\times10^{8}) \approx 2.0\times10^{-11}$ W/m²; divided by $10^{4}$ Hz, $2.0\times10^{-15}$ W/m²/Hz, that is $2\times10^{11}$ Jy.
:::

::: esercizio The harmonics of the pad [avanzato]
The pad works at 85 kHz. Which harmonic falls near 5.0 MHz, one of the observatory’s frequencies? Why are the odd harmonics usually the strongest in an almost square wave?
>>> soluzione
$5.0\times10^{6}/8.5\times10^{4} \approx 59$: the fifty-ninth harmonic, at 5.015 MHz. A symmetrical square wave contains only odd harmonics, with amplitudes that fall as $1/n$; the fifty-ninth is odd, and an almost square wave still contains some of it.
:::
