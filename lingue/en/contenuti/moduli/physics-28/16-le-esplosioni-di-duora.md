---
id: m16
titolo: The Duora explosions
sottotitolo: Society, in the meeting room of the Duora mine, where the colony’s council discusses the explosions that serve to dig out the metal for the new domes and that shake the ground under the telescopes of the interferometer, and has to weigh with seismometers and with fringes the value of the ore, that of the hours of observation and the cost of each remedy
tipo: societa
livello: applica
minuti: 35
luogo: sito:miniera
concetti: astronomical interferometers; coherence; length measurements with light; superposition and phase
fonti: Book of the galaxy, chapter “Interference and interferometers”, paragraphs “Astronomical interferometers” and “Gravitational waves: LIGO and Virgo”; for the seismic isolation of the LIGO detector at Livingston, the public documents of the LIGO collaboration on the system installed in 2004; the council meeting and the names are invented
c-dh: dayH
c-perc: 4*3/(dayH*60)*100
c-gt: sqrt(g*3000)
---
## The complaint {#lamentela}

The Duora mine supplies {{colonia}} with titanium for the beams and the seals of the new domes, and to break it out of the rock it uses explosive charges, four times a day. Three kilometres away, on the plain, stand the telescopes of the colony’s interferometer. Aurelio Brambilla, who runs it, has brought to the council a log of three months: every explosion interrupts the observations, and some of the longest measurements, which require hours of stable fringes on a faint star, have been left unfinished. Teodoro Brandani, the manager of the mine, answers that without the explosions the building site of the domes comes to a halt. The council meets in the hall of the mine and asks Galina Petrova, the station’s geophysicist, to measure the problem.

## What reaches the telescopes {#misura}

Galina has put a seismometer beside each telescope. An explosion at Duora produces on the plain a train of waves that lasts about ten seconds, with a peak ground velocity of about half a millimetre per second and a dominant frequency of about fifteen hertz. For an oscillation of frequency $f$ and peak velocity $v$ the greatest displacement is

$$x = \frac{v}{2\pi f} = \frac{0.5 \times 10^{-3}}{2\pi \times 15} \approx 5 \times 10^{-6}\ \text{m}.$$

Five micrometres may seem little, but they are about ten wavelengths of visible light. The interferometer combines the light of telescopes hundreds of metres apart after passing it through the delay lines, which make the paths equal; to have visible fringes the paths must stay equal to within the coherence length of the filtered light, a few micrometres, and stable to within a tenth of a wavelength during each exposure. When two telescopes oscillate by five micrometres in different ways, the fringes leave the coherence window and the system that tracks them loses them. After the shock the fringes have to be found again and the measurement in progress has to be repeated.

## How much it really costs {#costo}

The manager of the mine has done a sum: if each explosion makes them lose three minutes, four explosions cost {{perc|1}} per cent of a day of {{dh|1}} hours, a minimal fraction. Aurelio has shown that the sum is right for short measurements and wrong for long ones. A measurement that requires three hours of continuous fringes, begun at any moment, is almost always interrupted by an explosion, because about four hours pass between one explosion and the next. Without an atmosphere the sky is black by day too, and the interferometer observes at every hour, away from the star: this is why there are no dead hours in which the mine could work without causing disturbance.

## The miners’ remedy {#ritardi}

Brandani has proposed a remedy that miners have long known. A blast is made of many charges, and the vibration depends above all on the charge that explodes at the same instant. The empirical laws of mines describe the peak ground velocity with a formula of the type

$$v = K\left(\frac{D}{\sqrt{W}}\right)^{-\beta},$$

where $D$ is the distance, $W$ the charge that explodes together, $K$ a constant of the terrain and $\beta$ an exponent that is often around 1.6. If the same charge is divided into eight parts that explode some tens of milliseconds apart, $W$ becomes eight times smaller, and the ground velocity is reduced by a factor $8^{0.8} \approx 5$. The rock broken out is the same, and electronic detonators cost little.

## The other remedies {#altri}

Galina has put three other possibilities on the table. The first is to move the telescopes away: with the same exponent, doubling the distance reduces the vibration by a factor $2^{1.6} \approx 3$, but moving the interferometer costs years of work. The second is to isolate the telescopes from the ground with active supports, which measure the motion of the terrain and compensate for it. On Earth the LIGO detector at Livingston, in Louisiana, often lost control of its arms by day, disturbed by logging and by the freight trains nearby; in 2004 a hydraulic active isolation system was installed there that reduced the motion by a factor of about ten and allowed it to work even while trains were passing. The third is a calendar: explosions at fixed times, announced a day ahead, so that long measurements can be scheduled in the widest intervals.

## One more question {#assestamento}

Galina has added a fact that nobody had asked for. The radar maps of the Para probe show that the ground above the deepest tunnels of Duora is sinking, by more than twenty centimetres in a little over a year. For an astronomical interferometer the position of the telescopes matters too: the distance between two telescopes has to be known with a precision much better than a millimetre, and a telescope built over sinking terrain would have to be measured again and again. The council has decided to forbid new telescopes in that area.

## The dust that flies {#polvere}

Ilario Ravelli, who looks after the maintenance of the telescopes, has raised another problem. Without air the fragments and the dust thrown up by an explosion follow parabolic trajectories like projectiles. On Earth the air slows the finest grains within a few metres and keeps them suspended; here even the thinnest dust flies as far as stones. To travel three kilometres with a launch at 45° a speed of about {{gt|0}} metres per second is enough, which the fastest splinters of a blast can reach. The mirrors of the telescopes carry layered coatings less than a micrometre thick, and a grain that hits them at that speed digs a small crater in them that scatters light. Ravelli has shown the council a mirror from the plain densely pitted on the side facing the mine. The remedy is an old one: the charges are covered with heavy mats of rubber and cables, which hold back the fragments, and the telescopes close their covers at the time of the explosions.

## The plan {#piano}

The council has approved four measures. From now on the mine uses detonators in sequence, and Galina checks with the seismometers that the vibration on the plain goes below a tenth of a millimetre per second. The explosions take place at fixed times, published in the colony’s calendar, and at the time of each blast the telescopes close their covers. No new telescope will rise above the tunnels. Within two years the telescopes closest to the mine will receive active supports, paid for in part with the mine’s own titanium. The council has also decided to look at the question again after a year, with the data of the seismometers and the log of the interrupted measurements.

## What remains {#bilancio}

An explosion three kilometres away moves the ground by a few micrometres, enough to push the fringes out of the coherence window of a stellar interferometer. The cost to observation is measured on the long measurements, which an interruption every few hours makes impossible, more than on the time lost. The empirical laws of mines indicate that the vibration depends on the charge that explodes together, and detonators in sequence reduce it several times for the same amount of rock dug out. Active isolation, distance and a calendar complete the remedies. The case of the Livingston detector shows that a similar problem has arisen on Earth too, and that it was solved with engineering more than with bans.

## Check questions {#controllo}

::: esercizio The displacement of the ground [base]
With a peak velocity of 0.1 mm/s at a frequency of 15 Hz, by how much does the ground move?
>>> soluzione
$x = 10^{-4}/(2\pi \times 15) \approx 1.1 \times 10^{-6}$ m, about one micrometre, five times less than before.
:::

::: esercizio Sixteen charges [medio]
With $\beta = 1.6$, by how much is the ground velocity reduced if the same charge is divided into sixteen parts in sequence?
>>> soluzione
$W$ becomes sixteen times smaller, $\sqrt W$ four times, and the velocity is reduced by a factor of $4^{1.6} \approx 9.2$.
:::

::: esercizio The three-hour measurement [avanzato]
The explosions take place about every four hours. A three-hour measurement begins at a moment chosen at random: what is the probability that it ends without interruptions? And with a calendar that makes it start straight after an explosion?
>>> soluzione
The measurement succeeds only if it begins in the first hour after an explosion, so the probability is about $1/4$. With the calendar the measurement starts straight after an explosion and ends an hour before the next one: the probability rises to almost one hundred per cent.
:::
