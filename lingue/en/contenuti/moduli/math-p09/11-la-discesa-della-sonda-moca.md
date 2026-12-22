---
id: m11
titolo: The descent of the Moca probe
sottotitolo: A dialogue in front of the data of a probe that came down by parachute recording the temperature twice a second; a slow oscillation that was a fast oscillation in disguise, the filter that was missing, the compression of the telemetry with the largest coefficients and the price paid near a jump
tipo: dialogo
livello: approfondisci
minuti: 35
luogo: sito:sonda
concetti: sampling and aliasing; reconstruction and Parseval's identity; Fourier series and Gibbs phenomenon; translations, phases and filters; discrete Fourier transform
fonti: Matematica di base, course book, advanced topic P09 “Onde, frequenze e ricostruzione”, paragraphs “La stessa energia in coordinate diverse”, “Dal blocco di dati a un segnale continuo” and “Misure regolari e frequenze indistinguibili”; the probe, its data and the dialogue are invented
---
## The scene {#scena}

The Moca probe was launched from the colony {{colonia}} to study the atmosphere. It lost contact during the descent, but its recorder went on working: it came down by parachute measuring pressure and temperature all the way to the ground, where it recorded {{pBar|2}} bar and {{Tc|0}} degrees. A team from the colony has recovered its memory, and Arduino Tamburrini, the communications technician, is examining the data. Olindo Ceccarelli joins him in the laboratory, where the graph of the temperature during the descent takes up the whole screen.

## The dialogue {#dialogo}

**Olindo.** The temperature rises as the probe goes down, and that I expected. But on top of the trend there is a regular ripple, with a period of about three seconds. What is it?

**Arduino.** It is the question that the team has been discussing for weeks. Someone proposed that they were waves in the atmosphere, warmer and colder layers of air crossed one after another. I think it is the parachute.

**Olindo.** The parachute was swinging every three seconds?

**Arduino.** No, and that is the point. Under the parachute the probe was rotating on itself, much faster. The sun sensor, which recorded the direction of the star a hundred times a second, shows a rotation period of about six tenths of a second, that is about 1.67 revolutions per second. At every revolution the temperature sensor passed from the side exposed to the star to the side in shadow.

**Olindo.** But the temperature recorder was taking two samples a second. An oscillation at 1.67 per second is faster than half the sampling frequency.

**Arduino.** Exactly. With two samples a second, a frequency of 1.67 gives the same samples as a frequency of $1.67-2=-0.33$, that is 0.33 oscillations per second. A period of about three seconds. The ripple is the rotation in disguise.

**Olindo.** Can it be proved? Waves in the atmosphere would produce a similar ripple.

**Arduino.** There are two checks. The first: the sun sensor, sampled fast enough, shows the rotation for what it was, and the frequency obtained from it, disguised by the sampling of the temperature, gives precisely 0.33 cycles per second. The second: if they were layers of air, the period of the ripple would change with the speed of descent, which decreases as the air becomes denser. Instead the ripple has the same period from beginning to end.

**Olindo.** Then it is enough to remove the ripple from the data and we have the true temperature.

**Arduino.** We can remove the component at 0.33, because we know that it is not an atmospheric phenomenon. But what sampling has destroyed stays lost. If there really were alternating layers in the air with that period, their signal would be mixed with that of the rotation, in the same coefficient, and no calculation could separate them. Two frequencies that differ by a multiple of the sampling frequency are indistinguishable, once the measurements have been taken.

**Olindo.** Could the designers have avoided it?

**Arduino.** With a filter before the sampling: a sensor that responds slowly, or a circuit that attenuates changes faster than one cycle per second. The rotation would have vanished from the data instead of appearing in disguise. Or by sampling more than 3.3 times a second, to see the rotation for what it was. The pressure recorder had a filter, and indeed the pressure does not show the ripple.

**Olindo.** There is another strange thing. In the telemetry received by the colony before contact was lost, the temperature curve is smoother than the one recorded in memory.

**Arduino.** Because the probe compressed the data before transmitting them. The radio link was slow. Every block of 64 measurements was transformed with the discrete Fourier transform, and the probe transmitted only the largest coefficients, usually eight, with the conjugate pairs taken together. On the ground the block was reconstructed with the inverse transform.

**Olindo.** And how much was lost?

**Arduino.** Parseval’s identity says it exactly: the energy of the error is one sixty-fourth of the sum of the squares of the discarded coefficients. For a quiet stretch of the descent the eight coefficients kept more than 99 per cent of the energy of the variations, and the error was a few hundredths of a degree. The ripple of the rotation, which was in a single pair of coefficients, was well represented; the noise of the sensor, scattered over all the coefficients, was almost all eliminated.

**Olindo.** So the compression also cleaned the data.

**Arduino.** In those stretches, yes. But look at the last block, the one of the landing. When the probe touched the ground, the sensor passed in an instant from the air to the scorching soil, and the temperature measured rose suddenly by many degrees. In the compressed version, around the jump, oscillations appear that are not there in the memory.

**Olindo.** The Gibbs oscillations. A jump needs all the frequencies, and with eight coefficients the sum oscillates near the jump.

**Arduino.** Just so, with one complication. The discrete transform treats the block as a period that repeats, so it also sees a jump between the last measurement and the first of the block, if they are different. In the landing block the end is much hotter than the beginning, and the reconstruction oscillates at the edges too. Those who analysed the telemetry at the time mistook those oscillations for a bounce of the probe.

**Olindo.** Could it have been done better?

**Arduino.** By subtracting from the block the straight line that joins the first and the last value before transforming it, the jump at the edges would have disappeared. For the true jump of the landing, on the other hand, more coefficients had to be transmitted, or the jump had to be reported separately. The transform is innocent. A signal with a jump is simply badly summed up by a few oscillations.

**Olindo.** And the temperature at the ground? Is it reliable?

**Arduino.** The one in memory, yes. After landing the probe stayed still, the rotation had stopped, and the sensor recorded for hours the temperature of the soil and of the air. The mean value coincides with that of our stations.

## What remains {#bilancio}

The descent of the probe shows sampling and compression in real use. An oscillation faster than half the sampling frequency appears disguised as a slow oscillation, and after the measurement no calculation can separate it from a true signal at the same apparent frequency; the remedy is a filter before the sampling or a higher rate. Compression with the largest coefficients preserves regular signals well and measures the error with Parseval’s identity, but produces oscillations near jumps and at the edges of the blocks.

## Check questions {#controllo}

::: esercizio The apparent period [base]
If the probe had rotated with a period of 0.8 seconds, with two samples a second, what apparent period would the ripple have had?
>>> soluzione
The frequency is 1.25 per second, and the apparent one $|1.25-2|=0.75$ per second: an apparent period of about 1.33 seconds.
:::

::: esercizio The error of the compression [medio]
In a block of 64 measurements, the discarded coefficients have a sum of the squares of the moduli equal to 6.4 square degrees. What root mean square deviation per measurement does the compression produce?
>>> soluzione
The energy of the error is $6.4/64=0.1$ square degrees over the whole block, that is $0.1/64$ per measurement. The root mean square deviation is $\sqrt{0.1/64}\approx0.04$ degrees.
:::

::: esercizio The subtracted line [medio]
A block of four measurements is $(20,22,24,26)$. Subtract the line that passes through the first and the last value, and explain why the new block is better suited to compression.
>>> soluzione
The line goes from 20 to 26 in three steps, with values $(20,22,24,26)$, and the difference is $(0,0,0,0)$. The original block, repeated periodically, would jump from 26 to 20; the corrected one is free of jumps, and so of the oscillations due to the join.
:::
