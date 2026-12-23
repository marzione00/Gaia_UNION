---
id: m05
titolo: The register of the anemometer mast
sottotitolo: Reading a recording of oscillations and deciding whether the harmonic model holds
tipo: dati
livello: applica
minuti: 30
luogo: sito:stazione
concetti: period and frequency; isochronism; limits of the ideal model (large amplitudes, friction); natural frequency and resonance; uncertainty of a time measurement
fonti: Book of the galaxy, chapter “Harmonic oscillations”, sections 5.6 and 5.7; A. P. French, Vibrations and Waves, MIT Introductory Physics Series (1971), chapters 3 and 4
c-Pa: 0.84
c-q: 0.94
c-A0: 12
c-A1: A0*q
c-A2: A0*q^2
c-A3: A0*q^3
c-A4: A0*q^4
c-A5: A0*q^5
c-A10: A0*q^10
c-t1: Pa
c-t2: 2*Pa
c-t3: 3*Pa
c-t4: 4*Pa
c-t5: 5*Pa
c-me: 35
c-ka: 4*pi^2*me/Pa^2
c-fa: 1/Pa
c-loss: 1-q^2
c-lossp: 100*loss
c-Qa: 2*pi/loss
c-Da: 0.08
c-vr: fa*Da/0.2
c-n2: ln(0.5)/ln(q)
c-fa2: fa/sqrt(2)
c-vr2: vr/sqrt(2)
c-f1: ka*0.01
---
## A request from the weather station {#richiesta}

The area’s weather station measures the wind with an anemometer mounted at the top of a steel mast a few metres tall. For some weeks the technician on duty, Ines Maralda, has noticed that on days of light breeze the mast vibrates visibly, while in strong wind it stays almost still. She fixed a displacement sensor at the top of the mast and, on a windless day, gave the mast a sharp blow with a rubber mallet to record its free oscillations. The log, reduced to essentials, is given below: for each crest of the recording the instant is noted at which the mast reaches its greatest displacement towards the east, together with the value of that displacement.

| Crest | Instant | Maximum displacement |
|---|---|---|
| 0 | 0.00 s | {{A0|1}} mm |
| 1 | {{t1|2}} s | {{A1|1}} mm |
| 2 | {{t2|2}} s | {{A2|1}} mm |
| 3 | {{t3|2}} s | {{A3|1}} mm |
| 4 | {{t4|2}} s | {{A4|1}} mm |
| 5 | {{t5|2}} s | {{A5|1}} mm |

The task of this module is to read the table as a physicist would read it: extracting the period and the frequency, checking whether the motion is isochronous, quantifying the damping, estimating the stiffness of the mast and, finally, explaining the vibrations in a light breeze.

## The period and the frequency {#periodo}

The crests follow one another at regular intervals of {{Pa|2}} s. The period can thus be read directly, but it is best to obtain it from the longest interval available, from crest 0 to crest 5, for the same reason for which at the marker twenty oscillations are timed instead of one: the uncertainty with which the instant of a crest is identified weighs less on a long interval. Five periods in {{t5|2}} s give $T = {{Pa|2}}\un{s}$ and a frequency

$$f = \frac1T = {{fa|2}}\un{Hz}.$$

One detail of the table should be noted: the instants of the crests are equally spaced although the amplitude decreases from one crest to the next. The period stayed the same while the amplitude fell by more than a quarter. It is the experimental proof of isochronism for this oscillator, at least within the range of amplitudes observed, and indicates that the force with which the mast tends to straighten is proportional to its bending, as in Hooke’s law.

## The stiffness of the mast {#rigidezza}

The mast is an extended object, which bends along its whole height, but for its slowest oscillations it behaves like a spring with a mass at its end. The builders give an effective mass, the mass that, placed at the end of an ideal spring, would oscillate with the same period; for the station’s mast it is about {{me}} kg, anemometer included. From the formula of the period we obtain the effective elastic constant:

$$k = \frac{4\pi^2 m}{T^2} = {{ka|0}}\un{N/m}.$$

The number says that, to shift the top of the mast by one centimetre, a force of about {{f1|0}} N is needed, the push of a firm hand. This estimate will be useful for judging whether the wind can bend the mast dangerously.

The planet’s gravity does not appear in the formula. The mast is a “spring” oscillator, like the hanging mass of the first chapter, and its frequency would be the same on Earth. Gravity compresses the mast a little and makes it in reality slightly less stiff than a horizontal mast, but for a short, sturdy pole the effect is negligible.

## How strongly it is damped {#smorzamento}

The successive amplitudes always decrease in the same ratio: each crest is {{q|2}} times the previous one. A decrease with a constant ratio is called exponential decay, and is typical of oscillations slowed by a friction proportional to the velocity, like that of the air and the internal friction of steel. The constant ratio allows simple predictions: after ten periods the amplitude is $12 \cdot {{q|2}}^{10} = {{A10|1}}$ mm, and the amplitude is halved after about {{n2|1}} periods.

Since the energy is proportional to the square of the amplitude, at every cycle the mast keeps the fraction ${{q|2}}^2$ of its energy and loses {{lossp|1}}% of it. The quality factor, defined as $2\pi$ divided by the fraction of energy lost in one cycle, is

$$Q = \frac{2\pi}{1 - q^2} \approx {{Qa|0}}.$$

It is an intermediate value: high enough for the mast to oscillate for many cycles after a blow, low enough for the oscillations to die out in about half a minute.

::: nota Damping and the period
Damping lengthens the period slightly compared with the ideal oscillator, but for a quality factor of a few tens the correction is less than one part in ten thousand, entirely invisible in this table. The measured period can therefore be used as the period of the ideal oscillator.
:::

## Why the breeze does more damage than the strong wind {#brezza}

The technician’s question remains. When air flows around a cylinder, like the tube of the mast, alternating vortices are shed behind it, one on one side and one on the other, which exert on the mast an alternating sideways push. The frequency with which they are shed depends on the velocity of the wind $v$ and on the diameter $D$ of the tube; over a wide range of velocities it is about

$$f_{\text{vortices}} \approx 0.2\,\frac{v}{D},$$

where the number 0.2 is the Strouhal number, obtained from experiments. With a tube of diameter $D = {{Da|2}}\un{m}$ the frequency of the vortices coincides with the natural frequency of the mast, {{fa|2}} Hz, when the wind blows at about

$$v = \frac{f\,D}{0.2} = {{vr|2}}\un{m/s},$$

that is in an extremely light breeze. At that velocity every vortex pushes the mast at the right moment of its cycle, the energy accumulates from oscillation to oscillation and the amplitude grows until the loss per cycle balances it: it is resonance. In a strong wind the frequency of the vortices is much higher than the natural one and the pushes follow one another too quickly for the mast to follow them; the net effect is small.

The reading of the data suggests two remedies, which the station can weigh up. The first is to change the natural frequency of the mast, stiffening it with guys, so that resonance occurs at higher wind velocities, where the vortices are shed less regularly. The second is to lower the quality factor with a damper, for example a mass suspended in an oil bath at the top of the mast, so that the resonance amplitude stays small. The colony’s case on the walkways discusses the same choice on a larger scale.

## What the table does not say {#cautele}

A good reading of data also declares its own limits. The table records the crests in one direction only, east–west, and a mast can oscillate in two directions with different frequencies if it is not perfectly symmetrical. The measurement was made on a windless day, and in the wind the air flowing around the tube may add or remove damping. Finally the blow of the mallet excited above all the slowest mode of oscillation; the mast has others, faster ones, in which it bends into the shape of an “S”, and which a recording of the main crests alone does not show. The conclusions hold for the slowest mode, the one that worries the station.

## Check questions {#controllo}

::: esercizio Equally spaced crests [base]
What feature of the table shows that the motion of the mast is isochronous?
>>> soluzione
The instants of the crests are equally spaced, {{Pa|2}} s apart, while the amplitudes decrease. If the period depended on the amplitude, the intervals between the crests would change as the amplitude falls.
:::

::: esercizio A mast with an extra aerial [medio]
An aerial is mounted on the mast that brings the effective mass from {{me}} kg to twice as much, without changing the stiffness. At what wind velocity would resonance now occur?
>>> soluzione
The natural frequency, proportional to $1/\sqrt{m}$, decreases by the factor $\sqrt2$, to about {{fa2|2}} Hz. The resonance velocity is proportional to the frequency, so it too drops by the factor $\sqrt2$, to about {{vr2|2}} m/s: resonance remains a problem of light breezes.
:::
