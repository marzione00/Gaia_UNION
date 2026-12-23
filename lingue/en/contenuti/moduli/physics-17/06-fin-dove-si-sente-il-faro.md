---
id: m06
titolo: How far the lighthouse is heard
sottotitolo: Order-of-magnitude estimates in front of the navigation lighthouse, to decide whether it is worth fitting it with a foghorn: how much power a horn radiates in thin air, how the intensity falls with distance, how much the helmet of a suit takes away and how far, by comparison, the light of the lantern reaches
tipo: stima
livello: applica
minuti: 40
luogo: minore:faro
concetti: sound intensity and level; impedance; speed of sound; energy and power of a wave; reflection
fonti: Book of the galaxy, chapter “Waves and superposition”, paragraphs “Sound: speed, intensity, resonance and Doppler” and “Real waves: spectrum, dispersion and impedance”
c-zr: 413/(pPa*(co2*0.044+(1-co2)*0.028)/(8.314*T)*sqrt(1.35*8.314*T/(co2*0.044+(1-co2)*0.028)))
c-pp: 10/(413/(pPa*(co2*0.044+(1-co2)*0.028)/(8.314*T)*sqrt(1.35*8.314*T/(co2*0.044+(1-co2)*0.028))))
c-l1: 10*log10(10/(413/(pPa*(co2*0.044+(1-co2)*0.028)/(8.314*T)*sqrt(1.35*8.314*T/(co2*0.044+(1-co2)*0.028))))/(2*pi)/1e-12)
c-re: sqrt(10/(2*pi*1e-6))
c-rp: sqrt(10/(413/(pPa*(co2*0.044+(1-co2)*0.028)/(8.314*T)*sqrt(1.35*8.314*T/(co2*0.044+(1-co2)*0.028))))/(2*pi*1e-6))
c-rc: sqrt(10/(413/(pPa*(co2*0.044+(1-co2)*0.028)/(8.314*T)*sqrt(1.35*8.314*T/(co2*0.044+(1-co2)*0.028))))/(2*pi*1e-3))
c-dl: sqrt(2*R*1000*10)/1000
c-tl: 1000/sqrt(1.35*8.314*T/(co2*0.044+(1-co2)*0.028))
---
## The lighthouse and the fog {#faro}

On the rocky point that closes the bay of {{colonia}} stands a navigation lighthouse, a tower about ten metres tall with a lantern and a radio aerial, which guides the rovers and the sledges on the pack ice when the ice fog rises from the sea. On Earth the lighthouses of foggy coasts almost always have a siren too, a powerful horn that can be heard where the light does not reach. The council of the colony asks Freya Halvorsen whether it is worth fitting one to the lighthouse as well. Freya answers that before buying the siren she wants to do some sums, and calls Davi Brandão.

## The power of the horn {#potenza}

A medium-sized foghorn on Earth radiates a sound power of about ten watts. But the power that a horn manages to put into the air depends on the air itself: the diaphragm of the horn, vibrating with a certain velocity, produces a pressure variation proportional to the impedance of the air, and a power proportional to the impedance. In the planet’s air the impedance is about {{zr|0}} times smaller than on Earth. The same siren, with the same diaphragm and the same motor, would radiate about {{pp|2}} watts.

One might think of pushing the diaphragm harder, with a more powerful motor. Freya points out that the diaphragm has a mechanical limit, beyond which it breaks, and that a horn designed for the Earth’s air already works close to that limit. A siren for thin air would have to be designed from scratch, with a much larger horn, which would match the impedance of the diaphragm better to that of the air.

## How the sound falls off {#distanza}

A source at the top of the lighthouse, radiating towards the sea and the pack ice, distributes its power over a hemisphere, and the intensity at a distance $r$ is

$$I = \frac{P}{2\pi r^2}.$$

One metre from the horn, in the planet’s air, the sound level would be about {{l1|0}} decibels, enough to hurt a bare ear. But the intensity falls with the square of the distance. Let us suppose that to be heard, even by people who are distracted or working, a siren has to reach the ear with at least 60 decibels, an intensity of $10^{-6}$ W/m². On Earth, with ten watts, the siren would reach this level as far as about {{re|0}} metres; on the planet, with the reduced power, as far as about {{rp|0}} metres. The calculation neglects the absorption of the air, which on the planet is strong, especially for high-pitched sounds, and which reduces the range still further.

## The helmet {#casco}

The calculation gets worse when we consider who has to hear the siren. In the open the settlers wear a pressurised suit with the helmet closed. The sound, to reach the ear, has to pass from the thin air outside to the wall of the helmet, and from the wall to the air inside. At every boundary between media of very different impedance almost all the energy is reflected, and the helmet, designed also to insulate from the noise of the engines, takes some tens of decibels away from the sound. If the siren has to reach the ear with 60 decibels after losing thirty of them in the helmet, it has to reach the helmet with 90 decibels, and on the planet this happens only within about {{rc|0}} metres of the lighthouse. A siren that can be heard about a dozen metres away is no use for guiding anyone in the fog.

## Light and radio {#luce}

Davi compares the siren with the lantern. The light of the lighthouse, seen from a rover, reaches as far as the horizon, if the fog allows it: for a lighthouse ten metres tall and an observer on the ground, at about $\sqrt{2Rh}$, that is at about {{dl|1}} kilometres, on such a large planet. In thick fog the range of the light is greatly reduced, and here lies the advantage of sirens on Earth: sound waves, much longer than the droplets of fog, pass through the fog almost undisturbed. But on the planet this advantage is cancelled by the thin air.

The lighthouse, however, already has an instrument that passes through the fog and reaches far: its radio transmitter. Radio waves need no medium, pass through the ice fog and reach the radios of the suits, which translate them into an acoustic signal directly inside the helmet. This is why the colony’s lighthouse has always been without a siren: the colony, without making a theory of it, had already chosen the right medium.

## The time that sound takes {#tempo}

Freya adds one last estimate. Even when it can be heard, sound arrives late: one kilometre from the lighthouse, a sound signal would take about {{tl|1}} seconds, against the few microseconds of the radio. For a danger signal the delay does not matter; for a system that measures distances by timing the sound, as was done by ships on Earth that compared the sound of a siren with a radio signal emitted at the same instant, it would instead be a precious piece of information.

## A horn for thin air {#tromba}

Davi asks whether there is a way of making a siren work in the planet’s air too. Freya explains to him that the problem of a diaphragm vibrating in air of small impedance is solved, at least in part, by the shape of the horn. A horn is a tube that widens gradually, from the narrow throat, where the diaphragm pushes hard on a little air, to the wide mouth, where the wave moves a lot of air with little force. The gradual passage between the two cross-sections matches the impedance of the diaphragm to that of the open air, and reduces the energy that would be reflected back towards the diaphragm. It is the same principle as that of the horn gramophones of the early twentieth century, which without any electric amplification filled a room with the sound of a needle.

To work well, however, the mouth of a horn must be large compared with the wavelength of the sound that it emits. For a sound of 200 hertz, which in the planet’s air is about one metre thirty long, a mouth of several metres would be needed, and a horn just as long. Freya concludes that a siren for the planet would be an enormous, costly object, and useless in any case for those who are wearing a helmet: the calculation, once again, comes out in favour of the radio.

## The uncertainties {#incertezze}

Davi’s estimates have large uncertainties. The power of sirens on Earth varies by a factor of ten from one model to another. The level needed to be heard depends on the background noise, on the attention and on the hearing of the listener. The attenuation of the helmet depends on the model of suit and on the frequency. The absorption of the thin air, neglected here, shortens the distances still more. But the conclusion is solid: on the planet, a siren in the open can be heard, by those wearing a helmet, at tens of metres, never at kilometres.

## Check questions {#controllo}

::: esercizio Doubling the distance [base]
By how many decibels does the level of a siren fall when the distance doubles, neglecting absorption?
>>> soluzione
The intensity falls by a factor of four, and the level by $10\log_{10}4 \approx 6$ dB.
:::

::: esercizio A siren ten times more powerful [medio]
If a siren ten times more powerful could be built, by how much would the distance at which it can be heard with a certain level grow?
>>> soluzione
The distance grows with the square root of the power: by about $\sqrt{10} \approx 3.2$ times.
:::

::: esercizio The mouth of the horn [medio]
What is the wavelength of a sound of 100 Hz in the planet’s air? Why does a small horn radiate it badly?
>>> soluzione
$\lambda = 260/100 = 2.6$ m. A horn with a mouth much smaller than the wavelength matches the impedance badly, and a large part of the energy goes back towards the diaphragm.
:::
