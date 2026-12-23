---
id: m13
titolo: The hidden fault of the Vaora mine
sottotitolo: A case study on a bearing that broke in a mine without the monitoring system reporting it, reconstructed with frequencies; a defect disguised precisely at the frequency of the motor, the choice of the rate and of the filter, the resolution needed, the volume of the data and the decision to calculate the spectrum on the spot
tipo: caso
livello: approfondisci
minuti: 45
luogo: sito:miniera-abbandonata
concetti: sampling and aliasing; discrete Fourier transform; fast Fourier transform; translations, phases and filters; reconstruction and Parseval's identity
fonti: Matematica di base, course book, advanced topic P09 “Onde, frequenze e ricostruzione”, paragraphs “Raddoppiare il problema dividendolo in due”, “Dal blocco di dati a un segnale continuo” and “Misure regolari e frequenze indistinguibili”; the mine, the fault, the frequencies and the costs are invented
---
## A closed mine {#miniera}

The Vaora mine was closed nine years ago, when the vein of silicates ran out: taking the ore away from the planet required exceeding the escape velocity, almost 13 kilometres per second, and with a poor vein the cost exceeded the value of the load. The tanks, the containers and a large motionless crusher remain. Nevio Bortolotti, who today directs the Tenmar mine for the colony {{colonia}}, worked here as a technician, and brings Gelsomina Rapisarda’s class before the crusher to tell of an accident that happened some years before the closing. The main shaft snapped because of the breaking of a bearing, and the mine stood still for four months. The system that monitored the vibrations had given no alarm.

## The monitoring system {#sistema}

An accelerometer on the support of the shaft recorded the vibrations at 100 samples per second. Every minute the mine’s computer carried out the discrete transform of one second of data and checked the height of certain peaks: that of the motor, which turned at 30 revolutions per second, and its harmonics at 60 and at 90 cycles per second. If a peak exceeded a threshold, the alarm went off. In the weeks before the break the peak at 30 cycles per second had grown by about 20 per cent, below the threshold; the technicians had attributed it to an imbalance of the rotor, a common defect and not very dangerous.

## What happened {#analisi}

Arduino Tamburrini has reconstructed the accident with the data saved. A bearing with a defect on its outer ring produces a series of knocks at a frequency that depends on the geometry of the bearing and on the speed of the shaft; for that bearing, at 30 revolutions per second, the frequency of the knocks was about 130 cycles per second. Olindo Ceccarelli does the sum at once: with 100 samples per second, half the sampling frequency is 50, and a vibration at 130 appears as $130-100=30$ cycles per second.

The defect had disguised itself precisely at the frequency of the motor. Its signal ended up in the same coefficient of the transform, and the growth of the peak at 30, attributed to the imbalance, was in reality the bearing wearing out. Gelsomina stresses the bad luck and the lesson together: with another geometry too the defect would have appeared at a false frequency, perhaps at a point of the spectrum that nobody was checking. Without a filter before the sampling, every vibration above 50 cycles per second was brought back between 0 and 50, and confused with the true ones. The very harmonics checked at 60 and at 90 cycles per second were in disguise: at 100 samples per second they appeared at 40 and at 10.

## The choices for the new system {#scelte}

After the accident the mine had to design a new system, and Nevio asks the class to go through the choices again.

The first concerns the rate. The defects of the bearings of those machines produce frequencies up to about 400 cycles per second, and the first harmonics of the knocks go higher. To represent correctly frequencies up to 400 a rate above 800 samples per second is needed; the technicians chose 2000, with a margin. The second concerns the filter: a circuit that attenuates the vibrations above 500 cycles per second, in front of the recorder, so that nothing faster could disguise itself as a lower frequency. Between 500 and 1000, half of the rate, the filter has room to pass from transmission to attenuation.

The third concerns resolution. The frequency of a defect is not exactly a multiple of the speed of the shaft, and a defect at 128 cycles per second has to be distinguished from the fourth harmonic of the motor, at 120, and from other nearby vibrations. With blocks of one second the coefficients are one cycle per second apart, which is sufficient; with blocks of a tenth of a second they would be ten cycles per second apart, and the peaks would be confused. Olindo works out that one second at 2000 samples per second means transforms of 2048 points, if we round to the nearest power of two, which with the fast algorithm require about $2048\cdot11\approx22{,}500$ elementary operations, against the four million or so of the direct calculation.

## The volume of the data {#dati}

The fourth choice was the most discussed. With twelve accelerometers, 2000 samples per second each and 16 binary digits per sample, the flow of data is $12\cdot2000\cdot16=384{,}000$ binary digits per second. The mine’s radio link transmitted about 50,000 of them. Nevio says that the first proposal was to reduce the rate to make the data fit into the radio link, that is to fall back into the error that had caused the accident.

The solution adopted was to calculate the spectrum on the spot, with a small computer beside every accelerometer, and to transmit only a summary: the frequencies and the amplitudes of the thirty highest peaks of every block, plus the total energy. Gelsomina shows that Parseval’s identity allows the quality of the summary to be checked: the difference between the total energy and that of the thirty peaks says how much of the vibrations is not represented. If that difference grows, something new is appearing in the spectrum even if no single peak exceeds the threshold. With thirty peaks of 32 binary digits each, every accelerometer transmits about a thousand binary digits per second, and the twelve together fit comfortably into the radio link.

## What it cost {#costi}

Nevio draws up the balance. The new system cost as much as two weeks of the mine’s production; the breaking of the shaft had cost four months of it. In the following five years, until the closing, the system reported three deteriorating bearings, replaced during scheduled stops. Olindo observes that the old system worked as it had been designed: it correctly carried out a transform on data that, because of the way they had been collected, lacked the information sought.

## What the case teaches {#lezione}

The class gathers three lessons. The first: the rate and the filter should be chosen on the basis of the frequencies of the phenomena that one wants to see, even before thinking about the transmission capacity; a datum sampled too rarely stays wrong for ever. The second: a peak that grows should be interpreted by taking into account all the frequencies that may be disguised as it. The third: when there are too many data, it is best to calculate the spectrum where the data are born and to transmit a checked summary, instead of impoverishing the measurement.

## Check questions {#controllo}

::: esercizio The disguise of a harmonic [base]
With 100 samples per second and no filter, where does a vibration at 170 cycles per second appear?
>>> soluzione
$170-200=-30$, so at 30 cycles per second, again at the frequency of the motor.
:::

::: esercizio The resolution needed [medio]
To distinguish a defect at 123 cycles per second from the fourth harmonic of the motor, at 120, what minimum duration must every block have?
>>> soluzione
The difference is 3 cycles per second; blocks of at least $1/3$ of a second are needed, and to be safe longer ones, because a peak takes up a few coefficients.
:::

::: esercizio The check with Parseval [medio]
In a block, the total energy is 1000 units and the thirty peaks transmitted contain 960 of them. After a week the peaks still contain 960, but the total energy has risen to 1200. What does the datum suggest?
>>> soluzione
The part left out of the peaks has gone from 40 to 240 units. A new vibration, distributed over many frequencies, like the irregular knocks of a damaged bearing, is growing without producing a single high peak.
:::
