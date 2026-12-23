---
id: m15
titolo: Three days at the marker
sottotitolo: From the logbook of the first expedition
tipo: diario
livello: applica
minuti: 15
luogo: minore:cippo, minore:grotta
concetti: measuring g with a pendulum; uncertainty of a time measurement; dependence of the period on g and on the length; simple pendulum
fonti: Book of the galaxy, chapter “Harmonic oscillations”, section 5.5; the diary and the crew are invented
c-Ld: 1
c-Pd: 2*pi*sqrt(Ld/g)
c-n50: 50*Pd
c-bad: 49*Pd
c-gbad: g*(50/49)^2
c-gd: 4*pi^2*Ld/Pd^2
c-dgd: gd*(0.003/Ld+2*0.2/n50)
---
## Day 36 {#giorno36}

Wind from the west all morning, gusts up to twelve metres per second according to the portable anemometer. We gave up the measurement and used the hours to build the shelter: a low wall of dry stones one and a half metres tall, in a semicircle, open towards the east. Stones are easy to find on the slope, flat ones, of a dark rock that splits into slabs. Mirela says that the wall is excessive for a thread and a stone. I reminded her that the measurement serves a purpose: the inertial sensors of the shuttle give a gravity that seems to us too low, and before recalibrating them we want an independent value, obtained with a method that depends on no electronics.

We planted the spare aerial pole among the stones and fixed a hook to it. The thread is the one from the repair box, braided, with little stretch. The stone is an almost perfect sphere picked up in the bed of the dry stream, of about three hundred grams.

## Day 37 {#giorno37}

Calm air at dawn. We adjusted the length to the centre of the sphere to exactly one metre, checking it three times with the tape measure: the uncertainty on the position of the centre is about three millimetres. First series: fifty swings, amplitude of a few degrees, stopwatch by hand. Mirela counts, I do the timing.

The first time is {{bad|1}} seconds. From it we derive a gravity of {{gbad|2}} metres per second squared, higher than the value of the sensors. It seems the confirmation of our suspicion, and Daran proposes recalibrating the sensors at once. Then Mirela realises that she counted “one” at the first passage instead of “zero”: the swings timed were forty-nine. With the correct count the period lengthens and gravity comes down. I write down the error so that those who come later may avoid it: we count “zero” when the stopwatch is started.

Second and third series, with the correct count: fifty swings in {{n50|1}} seconds, with deviations of two tenths between the trials. The period is {{Pd|3}} seconds. On Earth, with the same thread, it would be about two seconds: the planet slows us down.

## Day 38 {#giorno38}

Final calculations, done by hand and then checked again with the computer. From the formula $g = 4\pi^2 L/T^2$ we obtain $g = {{gd|2}}\un{m/s^2}$. The uncertainty comes above all from the stopwatch: two tenths of a second in {{n50|0}} seconds, which count twice because the period is squared, plus three millimetres in one metre. In all about {{dgd|2}} metres per second squared.

The value agrees with that of the inertial sensors within the uncertainty. Gravity seemed low because it is low: this planet has little more than three quarters of the Earth’s. We have decided not to recalibrate anything.

Before setting off again we turned the shelter into a marker: we closed the semicircle of stones around the pole and fixed a plaque with the date, our names and the result. Beneath the value Mirela engraved the formula of the pendulum, so that whoever passes by may repeat the measurement without instruments. The thread and the stone we left in the box beneath the stones.

## Comment for the student {#commento}

The diary is invented, but every detail corresponds to a real problem of measurements with the pendulum. The wind is a disturbance that is avoided instead of being corrected. The length is measured to the centre of the mass. The error of counting one swing in fifty shifts the result by about 4%, because the period enters squared, and in the diary it went precisely in the direction that the crew expected: an error that confirms a suspicion is the most insidious, because nobody looks for it. It remains a blunder, which is recognised by comparing the result with expectations and which is not to be confused with the uncertainty of the measurement. Finally, the crew’s conclusion is a correct example of a comparison between two independent measurements: the two values agree within the uncertainties, and so neither of the two instruments is to be corrected.

## Check question {#controllo}

::: esercizio Mirela’s error [medio]
Why does counting “one” at the first passage lead us to overestimate $g$ by about 4%?
>>> soluzione
At the count of “fifty” only 49 swings have gone by, but the time is divided by 50: the calculated period is shorter than the true one by a factor $49/50$, that is by 2%. Since $g \propto 1/T^2$, the error on $g$ is about twice as great, 4%, in excess.
:::
