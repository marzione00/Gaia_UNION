---
id: m03
titolo: Adding waves and taking them apart
sottotitolo: Field chapter in the workshop of the outpost where the colony’s luthier tunes her instruments, on superposition and interference, reflection at the ends of a string, standing waves and normal modes, beats, the decomposition of a sound into its harmonics and sampling, as far as the waves in the open water between the floes of pack ice, where the velocity depends on the wavelength
tipo: capitolo
livello: approfondisci
minuti: 60
luogo: sito:avamposto
concetti: superposition and interference; reflection; standing waves and normal modes; air columns and harmonics; Fourier analysis and sampling; dispersion, phase and group velocity
fonti: Book of the galaxy, chapter “Waves and superposition”, paragraphs “Superposition, reflection and standing waves”, “Real waves: spectrum, dispersion and impedance” and “Waves, frequencies, Fourier analysis and sampling”; J. Fourier, Théorie analytique de la chaleur (Paris, 1822)
c-vc: 2*0.65*196
c-tc: 0.0012*(2*0.65*196)^2
c-pi: 343/(4*0.5)
c-po: sqrt(1.35*8.314*T/(co2*0.044+(1-co2)*0.028))/(4*0.5)
c-cp: sqrt(g*10/(2*pi))
c-ce: sqrt(9.81*10/(2*pi))
c-cg: sqrt(g*10/(2*pi))/2
---
## The workshop {#bottega}

The outpost on the coast, a day’s rover journey from {{colonia}}, houses the workshop of Mira Sandoval, greenhouse technician and luthier. Inside the pressurised module, among pieces of wood grown in the greenhouses and reels of strings, Mira builds violins, guitars and flutes for the colony’s school. Davi Brandão goes to see her with a laptop and a microphone, to record the sound of the instruments and take it apart. Mira suggests that he begin with a single string.

## Adding two waves {#sovrapposizione}

When two waves cross the same stretch of a medium, the displacement of the medium is the sum of the displacements that the two waves would produce on their own. It is the [principle of superposition](unit:physics-17#s-5-10), valid for waves of small amplitude, to which the medium responds linearly. Two pulses running along a string in opposite directions pass through each other, add up for an instant and go on intact, as if the other were not there.

Two waves of the same frequency that are superposed produce interference. Where they arrive in phase, crest on crest, the amplitudes add up: constructive interference. Where they arrive in opposition, crest on trough, they subtract: destructive interference. Mira shows Davi two loudspeakers, in the workshop, fed with the same tone of 500 hertz: walking slowly in front of them, Davi passes through zones in which the sound is loud and zones in which it almost disappears. The sound cancels where the distances from the two loudspeakers differ by half a wavelength, or by an odd number of half wavelengths. The noise-cancelling headphones of the colony’s pilots use the same principle: a microphone picks up the noise of the engines, and a loudspeaker emits an opposite wave that cancels it near the ear.

## Reflection at the ends {#riflessione}

A pulse that arrives at the end of a string is reflected and goes back. If the end is fixed, like a string tied to a wall, the pulse comes back upside down: the string cannot move at the fixed point, and the reflection has to produce there a displacement opposite to that of the arriving pulse. If the end is free, like a string tied to a ring that slides on a rod without friction, the pulse comes back the right way up. Davi had seen this in the colony’s yard, where the hump in the rope came back upside down from the fixed pulley.

Reflection happens in general at every boundary between different media: between a thin string and a thick one, between the air and the helmet of a suit, between rock and ice. Part of the wave is reflected, part passes; how much is reflected depends on the difference between the impedances of the two media.

## Standing waves and normal modes {#stazionarie}

A guitar string is fixed at both ends. When plucked, it produces waves that run towards the ends, are reflected, come back and are superposed on the arriving waves. For certain frequencies the superposition produces a pattern that stays still: points that never move, the nodes, and points that oscillate with the greatest amplitude, the antinodes. It is a [standing wave](unit:physics-17#s-5-10). Since the fixed ends are nodes, the length $L$ of the string must contain a whole number of half wavelengths, $L = n\lambda/2$, and the possible frequencies are

$$f_n = n\,\frac{v}{2L}, \qquad n = 1, 2, 3, \dots$$

They are the normal modes of the string: the fundamental, with $n = 1$, and the harmonics, whole multiples of the fundamental. The G string of one of Mira’s guitars, 65 centimetres long, is tuned to 196 hertz; so the waves run along it at $v = 2Lf$, about {{vc|0}} m/s, and for a string with a mass of 1.2 grams per metre the tension needed is $T = \mu v^2$, about {{tc|0}} newtons. The harmonics vibrate at 392, 588, 784 hertz, and so on.

Plucked at one point, a string vibrates in many modes at the same time, with different amplitudes. The sound that comes out of it contains the fundamental and the harmonics, and their proportions, which depend on where and how the string is plucked and on the shape of the instrument, determine the timbre: the reason why a violin and a flute playing the same note can be told apart.

## Columns of air {#colonne}

The air in a pipe has its normal modes too. In a flute, open at both ends, the ends are displacement antinodes, and the frequencies are once again whole multiples of $c/(2L)$. In a pipe closed at one end, like a stopped organ pipe or a bottle that someone blows across, the closed end is a node and the open one an antinode: the length contains an odd number of quarter wavelengths, and the frequencies are $f_n = n\,c/(4L)$ with $n$ odd. The even harmonics are missing, and the sound is darker.

Mira points out to Davi a fact that the colony’s musicians soon discover. A closed pipe half a metre long sounds, in the air of the modules, at about {{pi|0}} hertz. Taken outside, in the planet’s air, it would sound at about {{po|0}} hertz, because the frequency of a column of air is proportional to the speed of sound: wind instruments are tuned indoors, and change note in the open. Strings, instead, keep their note, because they depend on the tension and on the mass of the string.

## Beats {#battimenti}

Mira tunes two strings in unison by playing them together. When their frequencies differ by a little, for example 440 and 443 hertz, the overall sound swells and fades periodically, three times a second: these are beats. The two waves are in turn in phase and in opposition, and the amplitude of the sum oscillates with a frequency equal to the difference between the two frequencies. When the beats slow down until they disappear, the two strings are in tune.

## Taking a sound apart {#fourier}

Davi records the G string and has the laptop analyse it, which shows the spectrum of the sound: a series of peaks at 196, 392, 588 hertz and beyond, of decreasing height. The computer has done in reverse what the string does: it has written the recorded signal as a sum of sinusoids of different frequencies. The idea goes back to Joseph Fourier, who at the beginning of the nineteenth century, while studying the propagation of heat, showed that a very general periodic function can be written as a sum of sines and cosines with frequencies that are multiples of the fundamental. [Fourier analysis](unit:physics-17#s-0-37) is today the tool with which sounds, earthquakes, radio signals and images are studied.

To analyse the sound, the laptop measures its value at regular intervals, tens of thousands of times a second, instead of recording it continuously. It is sampling, and it has a fundamental rule. To represent a frequency correctly, it has to be sampled at least twice per cycle; if the sampling frequency is less than twice the highest frequency present, the frequencies that are too high appear in the spectrum disguised as lower ones, an error called aliasing. A recorder that samples 8000 times a second represents sounds well up to 4000 hertz; a tone of 5000 hertz would appear in the spectrum as a tone of 3000. This is why recorders filter out the frequencies that are too high before sampling.

## The waves between the floes {#dispersione}

On the way back to the colony, Davi’s rover skirts a channel of open water between the floes of the pack ice, opened by the wind, where waves propagate. On the surface of deep water, the velocity of the waves depends on their length: long waves are faster than short ones. For gravity waves in deep water the velocity is $c = \sqrt{g\lambda/(2\pi)}$, and a wave ten metres long runs, on the planet, at about {{cp|2}} m/s, faster than on Earth, where it would run at about {{ce|2}} m/s, because the stronger gravity calls it back downwards more vigorously.

When the velocity depends on the wavelength, the medium is said to be dispersive, and a new distinction appears. A group of waves, a limited train like the one raised by a stone thrown into the channel, advances with a velocity different from that of the individual crests: the group velocity. For waves in deep water the group velocity is half of the phase velocity. Davi observes the phenomenon without knowing it: in the wave train the crests are born at the tail, advance through the group and disappear at the head. The energy travels with the group, and it reaches a distant floe at the group velocity, about {{cg|2}} m/s.

## Summary {#riassunto}

For waves of small amplitude the principle of superposition holds: the displacement is the sum of the displacements of the individual waves, which pass through one another unaltered and produce constructive or destructive interference. A wave is reflected at the ends of a string, upside down if the end is fixed, and at every boundary between media of different impedance. In a string fixed at its ends and in a column of air standing waves form with frequencies that are multiples of a fundamental, and they determine the note and the timbre. Two frequencies close to each other produce beats. Every periodic signal can be decomposed into harmonics with Fourier analysis, and to sample it we have to exceed twice the highest frequency. In dispersive media the velocity depends on the wavelength, and the energy travels at the group velocity.

## Check questions {#controllo}

::: esercizio The third harmonic [base]
What frequency does the third harmonic of the 196 Hz G string have, and how many nodes does it have, including the ends?
>>> soluzione
$3 \times 196 = 588$ Hz, with four nodes: the two ends and two internal points, at one third and at two thirds of the string.
:::

::: esercizio The flute outside the module [medio]
A flute plays the A at 440 Hz inside a module, where sound travels at 343 m/s. What note would it play in the open, with the same length?
>>> soluzione
The frequency is proportional to the speed of sound: $440 \times 260/343 \approx 334$ Hz, more than four semitones below the A.
:::

::: esercizio Aliasing [avanzato]
A recorder samples 10,000 times a second. At what frequency does a tone of 7000 Hz, arriving without a filter, appear in the spectrum?
>>> soluzione
The limit is 5000 Hz. A tone of 7000 Hz appears folded back with respect to that limit, at $10{,}000 - 7000 = 3000$ Hz.
:::
