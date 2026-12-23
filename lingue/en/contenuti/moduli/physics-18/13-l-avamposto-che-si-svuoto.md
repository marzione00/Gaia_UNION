---
id: m13
titolo: The outpost that emptied out
sottotitolo: Case of the outpost abandoned after a leak of air, reconstructed from the pressure curve of its recorder with the gas equation and with critical flow through a hole, to estimate the size of the breach and the time that the occupants had, beside the tragedy of Soyuz 11 in 1971
tipo: caso
livello: applica
minuti: 40
luogo: sito:abbandonato
concetti: ideal gas equation; kinetic theory of pressure; root-mean-square speed; partial pressures; gas laws
fonti: Book of the galaxy, chapter “Ideal gases”, paragraph “Kinetic theory of gases”; for Soyuz 11, the reconstructions published by NASA in its safety messages (“Descent into the void”)
c-cst: 0.5787*sqrt(1.4*287*293)
c-tau: 3*3600/ln(2)
c-ar: 40/(cst*tau)*1e6
c-dd: sqrt(4*ar/pi)
c-pcr: 1.893*pPa/1000
c-tf: tau*ln(100/(1.893*pPa/1000))/3600
c-taur: round(tau/100)*100
c-tau10: 40/(cst*pi*(0.01)^2/4)/60
---
## The recorder of the Excubitorium Nemo {#nemo}

The Excubitorium Nemo was an isolated living module, with an internal volume of about 40 cubic metres, installed on a ridge half a day’s rover journey from {{colonia}} to watch over a field of geysers. One night, three years ago, the module lost its air. The two occupants were alerted by the pressure alarm, put on their suits and reached the rover; nobody was hurt. The outpost was abandoned, and the investigation was entrusted to Defne Kaya.

The module is still there, open to the planet’s air. Defne goes back with Oluwaseun Adeyemi to recover the pressure recorder and to find the breach. The memory of the recorder contains the complete curve of that night: the pressure starts from 100 kPa, drops smoothly and after about three hours is halved. In the morning the module is at the outside pressure.

## The breach from the data {#falla}

The curve has a recognisable shape: in equal times the pressure is reduced by the same factor. It is an exponential curve, $p(t) = p_0\,e^{-t/\tau}$, with a characteristic time $\tau$ that is obtained from the halving time: $\tau = t_{1/2}/\ln 2 \approx {{taur|0}}$ seconds, a little more than four hours.

To understand what determines $\tau$, Defne uses kinetic theory. If the pressure inside is more than about 1.9 times that outside, the gas comes out of a hole at a velocity that cannot exceed that of sound in the expanding gas. The flow is called critical, or choked, and the mass that comes out every second is proportional to the pressure inside and to the area of the hole, and independent of the pressure outside. The flow stays critical as long as the pressure inside is above about {{pcr|1}} kPa, that is for almost the whole descent.

With a flow proportional to the pressure, the moles in the module fall in proportion to how many there are, and the curve is exponential. The characteristic time is

$$\tau = \frac{V}{A\,c^*},$$

where $V$ is the volume, $A$ the effective area of the hole and $c^*$ a discharge velocity that for air at 293 K is about {{cst|0}} m/s, a little more than half the speed of sound. The formula holds if the gas stays at the temperature of the walls, a good approximation for a leak that lasts hours.

With $V = 40$ m³ and $\tau \approx {{taur|0}}$ s, the effective area of the hole turns out to be about {{ar|1}} square millimetres, equal to a circular hole of about {{dd|1}} millimetres in diameter. The real hole is a little larger, because the gas does not cross the whole area at the same velocity.

## The search {#ricerca}

A breach of about a dozen square millimetres is hard to see in a module of 40 cubic metres, especially if it has the shape of a crack. Defne and Oluwaseun look for it where leaks are most likely: the seals of the hatches, the cable passages, the welds. They find it in a cable gland in the floor: the rubber seal, stiffened by the cold of the night, had come away from the metal leaving a thin crack, a few centimetres long. The area of the crack is compatible with the estimate.

The reconstruction explains why there were no victims that night. A leak with a characteristic time of four hours leaves time to react: after ten minutes the pressure has dropped by just 4 per cent, and the alarm, set to a fall of 3 per cent, had already gone off. The partial pressure of oxygen drops to dangerous levels only after an hour or two. In the morning, after about {{tf|1}} hours, the flow ceases to be critical and the pressure inside slowly approaches that outside.

## Soyuz 11 {#soyuz}

A much more rapid leak, in 1971, killed the three cosmonauts of Soyuz 11, Georgy Dobrovolsky, Vladislav Volkov and Viktor Patsayev. On 30 June, after twenty-three days aboard the first space station, Salyut 1, their capsule separated from the rest of the spacecraft for re-entry. The jolt of the separation opened a pressure equalisation valve, which was meant to open only a few kilometres from the ground to let in the outside air. At an altitude of more than a hundred kilometres, the valve opened onto the vacuum.

The capsule was small, and the cosmonauts were not wearing pressure suits, because there was no room for three people with suits. With a small volume and an opening of that size, the characteristic time was a few tens of seconds: in less than two minutes the pressure in the capsule was almost zero. The biomedical data recorded showed that the cosmonauts lost consciousness in less than a minute. The capsule landed normally, and the recovery teams found the three men lifeless in their seats.

After the accident, Soviet cosmonauts always wore a pressure suit during launch and re-entry, and for some years the crews of the Soyuz went down from three to two people, to make room for the suits. The rule that arose from it holds for the colony too: every inhabited volume must have a characteristic emptying time long enough to allow a reaction, or else people must already be wearing their protection.

## Summary {#riassunto}

The pressure curve of a module that loses air through a small hole is exponential, because the flow through the hole is critical and proportional to the pressure inside. The characteristic time is $\tau = V/(Ac^*)$, with $c^*$ about half the speed of sound. From the halving time we obtain the area of the breach: for the Excubitorium Nemo, a hole of about a dozen square millimetres, compatible with the detached seal of a cable gland. A characteristic time of hours leaves time to react; in Soyuz 11, with a small volume and a large opening, the pressure fell almost to zero in less than two minutes, and the tragedy led to the compulsory use of pressure suits.

## Check questions {#controllo}

::: esercizio The double hole [base]
If the outpost’s breach had had twice the area, what would the halving time have been?
>>> soluzione
The characteristic time is inversely proportional to the area: it is halved, and the halving time drops to an hour and a half.
:::

::: esercizio The larger module [medio]
A module of 400 cubic metres has a breach equal to that of the Excubitorium Nemo. After how long is its pressure halved?
>>> soluzione
The characteristic time is proportional to the volume: ten times longer. The halving time rises to about thirty hours.
:::

::: esercizio A hole of one centimetre [medio]
In the Excubitorium Nemo, with a circular hole one centimetre in diameter, what would the characteristic time be?
>>> soluzione
$\tau = V/(Ac^*) = 40/({{cst|0}} \times \pi \times 0.01^2/4)$ seconds, about {{tau10|0}} minutes.
:::
