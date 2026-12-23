---
id: m08
titolo: The altimeter that lied
sottotitolo: The wreck of a reconnaissance drone, which crashed into a blade of ice because its ultrasonic altimeter used the Earth’s speed of sound, becomes the study of an error about waves, treating a property of the medium as a universal constant, and of the errors that resemble it
tipo: errore
livello: base
minuti: 30
luogo: sito:relitto
concetti: speed of sound; wavelength, frequency and speed; reflection; mechanical wave
fonti: Book of the galaxy, chapter “Waves and superposition”, paragraph “Sound: speed, intensity, resonance and Doppler”; the story of the drone is invented
c-cs: sqrt(1.35*8.314*T/(co2*0.044+(1-co2)*0.028))
c-te: 2*3/343*1000
c-hr: sqrt(1.35*8.314*T/(co2*0.044+(1-co2)*0.028))*3/343
c-er: 100*(1-sqrt(1.35*8.314*T/(co2*0.044+(1-co2)*0.028))/343)
c-tv: sqrt(1.35*8.314*(T-15)/(co2*0.044+(1-co2)*0.028))
c-lu: sqrt(1.35*8.314*T/(co2*0.044+(1-co2)*0.028))/40000*1000
---
## The wreck {#relitto}

In a field of ice blades to the east of {{colonia}}, where the sun has carved the snow into rows of sharp crests up to two and a half metres tall, lies the wreck of a reconnaissance drone, with a broken propeller and its nose crushed against a blade. The drone was meant to fly over the field at low altitude to photograph it, always staying three metres above the ground. Freya Halvorsen, who took part in the investigation of the accident, takes Davi Brandão there.

## What happened {#accadde}

The drone had been built on another planet and brought to the colony with a load of materials. To keep its altitude above the irregular ground, it used an ultrasonic altimeter: a small loudspeaker, under the belly of the drone, emitted short pulses of sound at 40,000 hertz, and a microphone beside it recorded the echo reflected by the ground. The on-board computer measured the time between the pulse and the echo, multiplied it by the speed of sound and divided it by two, because sound makes the journey there and back, and obtained the distance from the ground.

On its first flight the drone took off normally, reached the field of blades, came down to the altitude set and began to follow the ground. After a few minutes, passing over a row of blades taller than the others, it struck one with its nose and fell.

## The builder’s reasoning {#ragionamento}

The drone’s log showed that the altimeter had worked. The microphone was receiving the echoes, and the computer was calculating an altitude of three metres, stable. The program had been written with a fixed value of the speed of sound: 343 metres per second, the value for the Earth’s air at about twenty degrees. For the builder, the speed of sound was a constant, like the speed of light, and measuring it seemed superfluous.

## The error {#errore}

The speed of sound is a property of the medium, and depends on the temperature and on the molar mass of the gas. In the planet’s air, cold and rich in carbon dioxide, sound travels at about {{cs|0}} metres per second. An echo that, in the Earth’s air, would have come back after about {{te|1}} milliseconds from ground three metres away, in the planet’s air came back after the same time from ground that was much closer:

$$h_\text{true} = \frac{c_\text{planet}\,t}{2} = 3\ \text{m} \times \frac{ {{cs|0}} }{343} \approx {{hr|2}}\ \text{m}.$$

The drone believed that it was flying at three metres and was flying at a little more than two: the altimeter overestimated the altitude by about a third, and the margin above the ground had shrunk by about {{er|0}} per cent. Above the tallest blades, almost two and a half metres tall, the margin had disappeared.

The error is insidious because the measurement seems perfect. The echoes arrive, the numbers are stable, the drone flies without wobbling; only the scale is wrong. An ultrasonic altimeter measures a time, and the distance is the product of that time and a speed that belongs to the air, and that has to be measured in the air in which the drone is flying.

## The correction {#correzione}

After the accident, the colony’s technicians corrected the drones’ program in two ways. The first was obvious: replacing 343 with the planet’s speed of sound. But the speed of sound depends on the temperature, and on the planet the temperature changes a great deal between day and night: with fifteen degrees less, sound slows down to about {{tv|0}} m/s. The second was more robust: a thermometer on board, and a formula that calculates the speed of sound from the temperature measured, as good-quality altimeters and parking sensors on Earth have long done.

Freya added a third correction, out of caution: a continuous comparison with the barometric altimeter and with the navigation receiver, so that a discrepancy between independent instruments sets off an alarm. It is the same lesson as that of the Pitot tubes of aircraft: a single instrument, with a single stored value, is a weak point.

## The echo that gets lost {#eco}

The investigation found a second problem, which had little to do with the speed of sound. In thin air the altimeter’s pulse set off weak, because the loudspeaker under the belly of the drone, for the same vibration, radiated much less power than on Earth, and came back weaker still, because the air strongly absorbs ultrasound. Above four or five metres of altitude the microphone no longer received the echo from the ground, and the altimeter read “out of range”. The program, in this case, kept the last valid altitude. For the drone of the accident, which was flying low, the fault was not decisive; but in a take-off above a precipice it might have been.

Freya draws from this a rule for all instruments that use waves to measure distances: before trusting an echo, we need to know how strong it is, and what the instrument does when the echo is missing. The altimeters of the colony’s drones, after the accident, use pulses of lower frequency, which are absorbed less, and a back-up laser altimeter, which measures the time of flight of light instead of that of sound.

## Errors of the same family {#famiglia}

Freya tells Davi about other errors with the same root, which she has seen people make.

Thinking that a sound changes frequency when it passes from air to water or to ice. The velocity and the wavelength change; the frequency stays that of the source, because every layer of the medium vibrates at the rhythm of the layer that pushes it.

Believing that a louder sound travels faster. For ordinary sounds the speed depends only on the medium: a voice and a distant explosion travel at the same speed, and only the shock waves of very close explosions are a little faster.

Using the wavelength of an ultrasound on Earth to design a sensor on the planet. At 40,000 hertz, in the planet’s air, the wavelength is about {{lu|1}} millimetres, shorter than on Earth, and it changes the size of the details that the sensor manages to see.

In all these cases the error is the same: attributing to the wave a property that belongs to the medium in which it travels.

## Check questions {#controllo}

::: esercizio The echo of the well [base]
A settler drops a stone into a well 30 metres deep and hears the thud. Why is the total time a little longer than that of the fall?
>>> soluzione
Because the sound of the thud has to climb back up the well, and takes about $30/260 \approx 0.12$ s in the planet’s air.
:::

::: esercizio The sensor calibrated on the planet [medio]
An ultrasonic sensor calibrated with the planet’s speed of sound is used inside a module, where sound travels at 343 m/s. Does it overestimate or underestimate distances, and by how much?
>>> soluzione
It underestimates them: the echoes come back more quickly, and the sensor, which uses a speed lower than the true one, calculates distances shorter by about a quarter.
:::

::: esercizio The laser instead of sound [medio]
A laser altimeter measures the time that light takes to go and come back, at 300,000 km/s. What is that time for ground three metres away, and why is the temperature of the air irrelevant to the measurement?
>>> soluzione
$2 \times 3/(3 \times 10^8) = 2 \times 10^{-8}$ s, twenty nanoseconds. The speed of light in the planet’s air differs from that in a vacuum by less than one part in ten thousand, and the temperature of the air changes it even less.
:::
