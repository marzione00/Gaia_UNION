---
id: m13
titolo: The surveys that kept slipping
sottotitolo: Case of an opencast mine where the position transmitters, synchronised in the workshop and then mounted at different heights, made the surveys slip by a few metres a day, to recognise an error due to general relativity in a system designed as if time flowed in the same way up above and down below
tipo: caso
livello: applica
minuti: 35
luogo: sito:miniera
concetti: relativity and satellite navigation; time dilation
fonti: Book of the galaxy, chapter “Special relativity”, paragraphs “Time dilation” and “Relativity in orbit: GPS”; the story of the mine is invented
c-fr: g*2800/299792458^2
c-fr13: fr*1e13
c-ns: fr*86400*1e9
c-md: fr*86400*299792458
c-mw: md*7
---
## The case {#caso}

The Cato mine extracts copper from a large opencast pit, dug in steps into the side of a mountain north of {{colonia}}. The bottom of the pit lies three hundred metres below the level of the plain, and the walls are so high that from the bottom one sees few satellites of the navigation network, always in the same small slice of sky. To guide the drills to the centimetre, the mine has installed a local positioning system: six transmitters on the ground, each with a small atomic clock, which emit signals similar to those of the satellites. Two are at the bottom of the pit, three on the intermediate steps and one on the crest of the mountain, 2500 metres above the plain, where it serves to link the system with the satellite network.

The clocks of the transmitters were carefully synchronised in the colony’s workshop, side by side, and then mounted in their places. For a few days everything worked. Then Gaspare Viscardi, the mine’s surveyor, noticed that the positions of the drill holes, checked with a tape measure, were moving away from those calculated by a few metres a day, always in the same direction. After a week the error exceeded forty metres, and drilling was suspended.

## A clue in the data {#indizio}

Before calling for help, Gaspare had looked at the raw data. The system obtains the positions indirectly. For each transmitter it measures the time its signal takes to reach the receiver of the drill, and from those times it calculates the distances and then the position. Gaspare plotted, for each transmitter, the difference between the distance calculated and the true one, measured by hand with the theodolite. For the five transmitters of the pit the differences stayed small and wavered around zero. For the one on the crest the difference grew in a straight line, day after day, always with the same sign: its signal seemed to leave each time a little later than it should, and therefore to travel for less time, as if the transmitter were coming closer. The calculated positions consequently slipped towards the crest.



Gaspare considered the obvious explanations first. A transmitter shifted by a landslide? Their positions, measured again, were the same as ever. A fault in the clocks? Each clock, checked on its own, beat regularly. An error in the program? The same program worked well in the quarries of the plain. Then he called Velio Gherardini, who looks after the clocks of the satellites.

Velio asked only one thing: at what height each transmitter stood. Then he did a sum in his head.

## The explanation {#spiegazione}

According to general relativity, a clock higher up in a gravitational field beats faster than one lower down. Close to the surface of a planet, the fraction by which two clocks separated by a height $h$ differ is

$$\frac{\Delta f}{f}=\frac{g\,h}{c^2}.$$

Between the crest and the bottom of the pit the difference in height is 2800 metres, and with the planet’s gravity the fraction is about {{fr13|1}} parts in $10^{13}$. In a day the clock on the crest gains about {{ns|0}} nanoseconds on those at the bottom. Multiplied by the speed of light, this is a distance error of about {{md|1}} metres a day, and in a week of about {{mw|0}} metres: exactly the error Gaspare had seen growing.

Synchronised in the same room, the clocks agreed; taken to different heights, each went on correctly measuring its own proper time, and their times drew apart. None was faulty. The error lay in the design, which treated them as if they all beat at the same rate.

## The proof {#prova}

Gaspare wanted a confirmation before changing the program. Velio proposed a simple experiment: take the clock from the crest down into the pit, beside one of those at the bottom, and let them work together for two days. Side by side, the two clocks beat at the same rate, to within a nanosecond a day. Taken back to the crest, the clock started running ahead again by about {{ns|0}} nanoseconds a day. No fault could switch itself on and off with height in that way: general relativity, measured with the instruments of a mine.

## The correction {#correzione}

The solution is the same as for the satellites. Velio had the program corrected: it now calculates for each transmitter the expected shift of its clock on the basis of its height and subtracts it before calculating the positions. He also had the clocks resynchronised every hour with a common signal, transmitted from the crest, so that small residual errors do not build up. Since then the drill holes have fallen within two centimetres of the planned point.

Ivano Calamai, who has followed the affair, asks whether the motion of the vehicles counts too. Velio answers that the time dilation of a transmitter mounted on a lorry travelling at 15 metres per second is about one part in $10^{15}$: two hundred times less than the effect of height, and negligible for a mine. Special relativity counts for the satellites, which race along at kilometres per second; general relativity counts even for a mountain.

## The lesson {#lezione}

The Cato case has entered the courses for the colony’s technicians. Atomic clocks are precise enough to feel the height at which they stand, and every system that compares them at a distance has to know where they are. On Earth the same problem concerns the laboratories that compare optical clocks in different cities, and the networks that transmit the time: two identical clocks, one at sea level and one in the mountains, after a while always show different times. In 1976 Claudio Briatore and Sigfrido Leschiutta compared for weeks two caesium clocks, one in Turin, at an altitude of about 250 metres, and one at Plateau Rosa, above Cervinia, at about 3500 metres: the one in the mountains ran ahead by about thirty nanoseconds a day, in agreement with general relativity. Gaspare has added a line to the mine’s instructions: before mounting a clock, write down its height.

## Check questions {#controllo}

::: esercizio The fraction [base]
Work out $g\,h/c^2$ for $h=2800$ m and $g={{g|2}}$ m/s².
>>> soluzione
${{g|2}}\times2800/(3.0\times10^8)^2$, about {{fr13|1}} parts in $10^{13}$.
:::

::: esercizio The daily delay [medio]
With the fraction of the previous exercise, by how many nanoseconds do the two clocks draw apart in a day, and to how many metres of distance error does this correspond?
>>> soluzione
Multiplying by 86,400 s one obtains about {{ns|0}} ns; times $c$, about {{md|1}} m a day.
:::

::: esercizio The lorry [avanzato]
Compare the fraction $v^2/(2c^2)$ for a transmitter on a lorry at 15 m/s with the fraction due to height.
>>> soluzione
$15^2/(2\times9.0\times10^{16})\approx1.3\times10^{-15}$, about two hundred times less than {{fr13|1}} parts in $10^{13}$.
:::

::: esercizio The bottom of the pit [medio]
The bottom of the pit lies 300 m below the plain of the colony. By how many nanoseconds a day does a clock at the bottom fall behind one on the plain, with $g={{g|2}}$ m/s²?
>>> soluzione
The fraction is $g\,h/c^2\approx{{g|2}}\times300/(3.0\times10^8)^2\approx2.9\times10^{-14}$; in 86,400 s this makes about 2.5 ns.
:::
