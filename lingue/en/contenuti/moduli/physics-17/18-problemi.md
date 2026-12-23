---
id: m18
titolo: [titolo] Wave problems on {{pianeta}}
sottotitolo: Fifteen problems on three levels, from the wavelength of a tuning fork to the group velocity of the waves between the floes, by way of strings stretched by weights, the power of a wave, harmonics, pipes, decibels, impedance, the Doppler effect, the Mach cone, beats and sampling
tipo: problemi
livello: applica
minuti: 90
luogo: base
concetti: wavelength, frequency and speed; speed on a string; energy and power of a wave; standing waves and normal modes; speed of sound; sound intensity and level; air columns and harmonics; Doppler effect; shock waves and Mach number; impedance; superposition and interference; dispersion, phase and group velocity; Fourier analysis and sampling
fonti: Book of the galaxy, chapter “Waves and superposition”, paragraph “Exercises”; original problems written for this planet
c-cs: sqrt(1.35*8.314*T/(co2*0.044+(1-co2)*0.028))
c-ra: pPa*(co2*0.044+(1-co2)*0.028)/(8.314*T)
c-p1: sqrt(1.35*8.314*T/(co2*0.044+(1-co2)*0.028))/256
c-p2t: 5*g
c-p2v: sqrt(5*g/0.002)
c-p3: 0.5*0.05*(2*pi*5)^2*0.02^2*sqrt(80/0.05)
c-p4: sqrt(1.35*8.314*T/(co2*0.044+(1-co2)*0.028))/(4*0.8)
c-p6: 10*log10(0.01/(4*pi*25)/1e-12)
c-p7: pPa*(co2*0.044+(1-co2)*0.028)/(8.314*T)*sqrt(1.35*8.314*T/(co2*0.044+(1-co2)*0.028))
c-p8: 400*sqrt(1.35*8.314*T/(co2*0.044+(1-co2)*0.028))/(sqrt(1.35*8.314*T/(co2*0.044+(1-co2)*0.028))-30)
c-p9: asin(sqrt(1.35*8.314*T/(co2*0.044+(1-co2)*0.028))/700)*180/pi
c-p13: sqrt(g*25/(2*pi))
c-p13g: sqrt(g*25/(2*pi))/2
c-p14: 100*(sqrt(1.35*8.314*(T+10)/(co2*0.044+(1-co2)*0.028))/sqrt(1.35*8.314*T/(co2*0.044+(1-co2)*0.028))-1)
---
## The data {#dati}

The problems use the planet’s data: gravity {{g|2}} m/s², air at {{pBar|3}} bar and {{Tc|0}} °C, with a density of about {{ra|3}} kg/m³ and a speed of sound of about {{cs|0}} m/s. Inside the pressurised modules sound travels at 343 m/s. Where needed, the ratio of the specific heats of the planet’s air is 1.35.

## How to check a result {#verifica}

Three checks help to avoid the most common errors. The medium: the velocity of a wave belongs to the medium, and a problem about sound in the open and one about sound indoors have different speeds. The source: the frequency belongs to the source, and stays the same from one medium to another. Decibels: they are added only when the intensities are multiplied, and two equal sources produce three decibels more, never twice the decibels.

## Basic level {#base}

::: esercizio The tuning fork in the open [base]
A tuning fork vibrates at 256 Hz. How long is its wave in the planet’s air?
>>> soluzione
$\lambda = c/f \approx {{p1|2}}$ m.
:::

::: esercizio The string stretched by a weight [base]
A string of 2 grams per metre holds up a weight of 5 kg hanging from a pulley. What is the tension, and at what velocity do waves run along it?
>>> soluzione
$T = mg \approx {{p2t|1}}$ N; $v = \sqrt{T/\mu} \approx {{p2v|0}}$ m/s.
:::

::: esercizio The power of a wave [base]
A string of 50 g/m, stretched with 80 N, carries a harmonic wave of 5 Hz and an amplitude of 2 cm. What average power does it carry?
>>> soluzione
$\bar P = \tfrac12\mu\omega^2A^2v$, with $v = \sqrt{80/0.05} = 40$ m/s: about {{p3|2}} W.
:::

::: esercizio The bottle in the open [base]
A bottle, comparable to a pipe closed at one end, has a column of air 80 cm long. What fundamental note does it produce in the open, on the planet?
>>> soluzione
$f_1 = c/(4L) \approx {{p4|0}}$ Hz.
:::

::: esercizio The decibels of two engines [base]
One engine produces 70 dB. How many decibels do two equal engines produce when they are running together?
>>> soluzione
The intensity doubles, and the level grows by $10\log_{10}2 \approx 3$ dB: about 73 dB.
:::

## Intermediate level {#medio}

::: esercizio A loudspeaker at five metres [medio]
A loudspeaker emits a sound power of 10 mW in all directions. What level is measured at 5 metres, neglecting absorption?
>>> soluzione
$I = P/(4\pi r^2)$ and $L = 10\log_{10}(I/I_0) \approx {{p6|0}}$ dB.
:::

::: esercizio The impedance of the air [medio]
Work out the acoustic impedance of the planet’s air and compare it with that of the Earth’s, about 413 kg/(m² s).
>>> soluzione
$Z = \rho c \approx {{p7|1}}$ kg/(m² s), about eleven times less.
:::

::: esercizio The rover’s buzzer [medio]
A rover emitting a tone of 400 Hz approaches at 30 m/s a microphone at rest in the open. What frequency does the microphone record?
>>> soluzione
$f' = fc/(c - v_s) \approx {{p8|0}}$ Hz.
:::

::: esercizio The cone of the aircraft [medio]
An aircraft flies at 700 m/s in the planet’s air. What Mach number does it have, and what is the half-angle of its shock cone?
>>> soluzione
The Mach number is about $700/{{cs|0}} \approx 2.7$, and the half-angle $\arcsin(1/M) \approx {{p9|0}}$ degrees.
:::

::: esercizio Beats [medio]
Two strings vibrate at 196 and at 199 Hz. How many beats per second can be heard? What does the luthier have to do to tune them?
>>> soluzione
Three beats per second. She has to change the tension of one of the two strings until the beats slow down and disappear.
:::

## Advanced level {#avanzato}

::: esercizio Tension from the sound [avanzato]
A steel string 30 cm long, of 4.5 g/m, is stretched with 9000 N. Work out its fundamental frequency and comment on the result.
>>> soluzione
$f_1 = \tfrac{1}{2L}\sqrt{T/\mu}$, with $v = \sqrt{9000/0.0045} \approx 1414$ m/s: $f_1 = v/(2L) \approx 2360$ Hz, a very high note. But 9000 N is far above the strength of such a thin string, which would snap: for high notes short strings are used, rather than extreme tensions.
:::

::: esercizio The node and the antinode [avanzato]
In a standing wave on a string, the distance between a node and the next antinode is 12 cm. What is the wavelength of the waves that make it up?
>>> soluzione
Between a node and an antinode there is a quarter of a wavelength: $\lambda = 48$ cm.
:::

::: esercizio The waves between the floes [avanzato]
A gravity wave 25 m long propagates in deep water between the floes of the pack ice. Work out the phase velocity and the group velocity, on the planet.
>>> soluzione
$c = \sqrt{g\lambda/(2\pi)} \approx {{p13|2}}$ m/s; the group velocity is half of this, about {{p13g|2}} m/s.
:::

::: esercizio The warmest afternoon [avanzato]
By what percentage does the speed of sound in the open grow if the temperature rises by 10 degrees?
>>> soluzione
The speed is proportional to the square root of the absolute temperature: about {{p14|1}} per cent.
:::

::: esercizio The sampling of the geophones [avanzato]
The geophones of a seismic station sample at 200 Hz. Up to what frequency do they record correctly? What happens to a vibration of 130 Hz that arrives without a filter?
>>> soluzione
Up to 100 Hz. The vibration of 130 Hz would appear in the data as a false vibration of $200 - 130 = 70$ Hz.
:::
