---
id: m10
titolo: The microphone
sottotitolo: Biography of an instrument, from the carbon transmitters of the first telephones to the condenser microphone, from permanently charged diaphragms to tiny silicon microphones, as far as the microphones taken to Venus and to Mars, read in the recording of the descent probe that crashed near the colony
tipo: strumento
livello: applica
minuti: 35
luogo: sito:sonda
concetti: sound intensity and level; impedance; Fourier analysis and sampling; speed of sound; transverse and longitudinal waves
fonti: Book of the galaxy, chapter “Waves and superposition”, paragraphs “Sound: speed, intensity, resonance and Doppler” and “Waves, frequencies, Fourier analysis and sampling”; E. C. Wente, “A Condenser Transmitter as a Uniformly Sensitive Instrument for the Absolute Measurement of Sound Intensity”, Physical Review 10 (1917)
c-dp: 20*log10(413/(pPa*(co2*0.044+(1-co2)*0.028)/(8.314*T)*sqrt(1.35*8.314*T/(co2*0.044+(1-co2)*0.028))))
c-pa: 0.02*10^(60/20)/1000*1000/(413/(pPa*(co2*0.044+(1-co2)*0.028)/(8.314*T)*sqrt(1.35*8.314*T/(co2*0.044+(1-co2)*0.028))))
c-dt: 0.2/sqrt(1.35*8.314*T/(co2*0.044+(1-co2)*0.028))*1000
c-cs: sqrt(1.35*8.314*T/(co2*0.044+(1-co2)*0.028))
---
## The probe {#sonda}

To the south of {{colonia}}, on a flat stretch of frozen gravel, lies the descent probe that the first exploration launched from orbit to study the planet’s atmosphere before the landing. Its shell is dented, its parachute reduced to shreds. Among the instruments on board there was a microphone, mounted on a projecting arm, and its recording is kept in the colony’s archive. Freya Halvorsen plays it to Davi Brandão: the rustle of the wind on the arm, a ticking of grains of ice, and in the background, now and then, a deep rumble that lasts a few seconds. The probe recorded for three days, before its batteries were drained by the cold.

To understand what can be heard, Freya suggests to Davi that he first understand how the instrument works.

## What a microphone does {#principio}

A microphone transforms the pressure variations of sound into an electrical signal. Almost all microphones have a thin diaphragm, exposed to the sound on one side. When a compression arrives, the pressure on the diaphragm grows and the diaphragm bends inwards; when a rarefaction arrives, the diaphragm bends outwards. The microphone measures that movement and translates it into an electric voltage that follows, instant by instant, the pressure of the sound. The sensitivity of a microphone is measured in millivolts per pascal: how much voltage it produces for every pascal of pressure variation.

## The carbon of the telephones {#carbone}

The first microphones were born with the telephone. In 1877 and in 1878 several inventors, among them Thomas Edison and Emile Berliner in the United States and David Hughes in England, developed carbon transmitters: a diaphragm pressed on a capsule full of carbon granules, whose electrical resistance changed with the compression. A current passing through the granules varied at the rhythm of the voice. Hughes was the first to use the word microphone, which literally means small sound, for a device of this type. Carbon microphones were robust and sensitive, but noisy and not very faithful: they were good for recognising a voice, bad for music.

## The condenser {#condensatore}

In 1916 the American engineer Edward Wente, at the laboratories of the Bell telephone company, built a microphone of a different type. The diaphragm, an extremely thin sheet of metal, was one of the two plates of a capacitor; the other was a fixed plate, very close to it. When the sound bent the diaphragm, the distance between the plates changed, and with it the capacitance of the capacitor; if the capacitor was kept charged, the variation in capacitance produced a variation in voltage proportional to the pressure. The condenser microphone responded in almost the same way to all audible frequencies, and Wente presented it as an instrument for measuring the intensity of sound absolutely. It is still today the microphone of acoustics laboratories and recording studios.

The flaw of the condenser was the need for a high polarising voltage. In 1962 two researchers at the same laboratories, Gerhard Sessler and James West, did away with it by means of a plastic diaphragm that keeps a permanent electric charge, an electret. Electret microphones, small and cheap, spread to all telephones and recorders. Since the 2000s they have been largely replaced by silicon microphones, tiny capacitors etched on a fragment of chip, built with the techniques of integrated circuits.

## Microphones on other worlds {#mondi}

The microphone has also become an instrument of planetary exploration. In 1982 the Soviet probes Venera 13 and 14, resting on the scorching surface of Venus, recorded with small acoustic sensors the noise of the wind and that of their own mechanisms. In 2005 the Huygens probe, descending into the atmosphere of Titan, Saturn’s large moon, carried an acoustic sensor among its instruments. On Mars, after a few failed attempts, the Perseverance rover recorded in 2021 the first sounds of the surface: the wind, the hum of the blades of the Ingenuity helicopter, the crackling of the laser that vaporises the rocks. The recordings showed a surprisingly silent environment and two speeds of sound, for low frequencies and for high ones.

## The probe’s recording {#registrazione}

Davi analyses the recording with the laptop. The spectrum of the wind shows a lot of energy at low frequencies and almost none above a few thousand hertz: the planet’s thin air absorbs the high notes, and the wind reaches the microphone as a grumble. The ticking of the grains of ice, instead, has higher frequencies: the grains strike the arm of the microphone directly, and the sound travels in the metal, which transmits it much better than air does.

Freya points out to Davi a design problem. The probe’s microphone had been built with the sensitivity of a microphone for the Earth. But in the planet’s air, for the same source, the pressure of the sound is about {{dp|0}} decibels lower, because of the difference in impedance: a voice that on Earth would produce 60 decibels at one metre would here produce pressure variations of just {{pa|2}} millipascals. Many faint sounds ended up below the electrical noise of the microphone. The microphones of Perseverance, for the same reason, had been chosen from among the most sensitive available.

And the deep rumble? Davi compares it with recent recordings from Kwabena Ofori’s seismographs and microphones: they have the same shape, and arrive with the same delay with respect to the images of the flashes of light in the sky. They are the shock waves of meteorites entering the atmosphere, attenuated and drawn out by the journey through the thin air, and recorded by the first human ear that the planet ever had.

## Two microphones for one direction {#direzione}

Freya shows Davi one last idea, which she uses to locate the shock waves of meteorites. A single microphone says when a sound arrives, but it cannot say from where. Two microphones a known distance apart, instead, receive the same sound at slightly different instants, unless the source is exactly on the perpendicular to the line joining them. For two microphones twenty centimetres apart, a sound arriving along the line joining them produces, in the planet’s air, a time difference of about {{dt|2}} milliseconds; for intermediate directions the difference is smaller, proportional to the sine of the angle between the direction of the sound and the perpendicular. By measuring that difference, the direction is obtained.

It is the principle by which our two ears tell us where a sound is coming from, and that of the networks of microphones with which cities on Earth locate gunshots and geophysical stations locate distant explosions. The colony’s station uses three microphones and Kwabena’s geophones, and with the time differences it reconstructs the trajectory of the meteorites that enter the atmosphere.

## Check questions {#controllo}

::: esercizio Sensitivity [base]
A microphone has a sensitivity of 10 mV/Pa. What voltage does it produce for a sound that makes the pressure vary by 0.02 Pa?
>>> soluzione
$10 \times 0.02 = 0.2$ mV.
:::

::: esercizio The probe’s sampling [medio]
The probe’s recorder sampled the signal 16,000 times a second. Up to what frequency could it represent the sound correctly? Why, on the planet, was the limit not very serious?
>>> soluzione
Up to 8000 Hz, half of the sampling frequency. On the planet the thin air strongly absorbs high frequencies, and little energy above a few thousand hertz reaches the microphones.
:::

::: esercizio The angle from the delay [avanzato]
Two microphones 20 cm apart receive a sound with a delay of 0.385 ms, in the planet’s air. What angle does the direction of the sound make with the perpendicular to the line joining them?
>>> soluzione
$\sin\theta = c\,\Delta t/d = {{cs|0}} \times 0.000385/0.20$, about 0.5: the angle is about 30 degrees.
:::
