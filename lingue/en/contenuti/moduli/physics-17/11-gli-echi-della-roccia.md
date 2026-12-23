---
id: m11
titolo: The echoes of the rock
sottotitolo: Dialogue in the mine between the seismologist and the student, who does not understand how a vein of ore can be seen beneath a hundred metres of rock with a hammer and a row of sensors, and discovers with him longitudinal and transverse waves, the reflections at the boundaries between different rocks and the limit that the wavelength sets to details
tipo: dialogo
livello: applica
minuti: 30
luogo: sito:miniera
concetti: transverse and longitudinal waves; reflection; impedance; wavelength, frequency and speed; mechanical wave
fonti: Book of the galaxy, chapter “Waves and superposition”, paragraphs “Mechanical waves: propagation and energy transport” and “Real waves: spectrum, dispersion and impedance”; the dialogue is invented
c-te: 2*120/5500*1000
c-ls: 5500/50
c-rf: (2700*5500-3400*6000)/(2700*5500+3400*6000)
---
## The scene {#scena}

The mine of {{colonia}} works a deposit of metal ores beneath a ridge of rock, a few kilometres from the coast. The management wants to know where the main vein continues, since at a depth of a hundred metres it seems to break off, and has asked Kwabena Ofori for help. Kwabena arrives with a sledgehammer, a steel plate and a row of twenty-four geophones, small vibration sensors that he plants in the ground every five metres. Davi Brandão helps him to lay out the cables.

## The dialogue {#dialogo}

**Davi.** Is one blow of a sledgehammer really enough to see a hundred metres underground?

**Kwabena.** A blow of the sledgehammer on the plate sends a wave into the rock, and rock transmits it much better than air. In a granite the compression wave travels at five or six kilometres per second, twenty times faster than sound in the planet’s air. When it meets the boundary between two different rocks, part of the wave is reflected and comes back to the surface. The geophones record the instant at which the echo arrives.

**Davi.** Like a ship’s sonar.

**Kwabena.** Just like that. If the wave travels at 5500 metres per second and the boundary is at 120 metres, the echo comes back after about {{te|1}} thousandths of a second. From the time and the velocity I get the depth.

**Davi.** And why is it reflected? Rock is rock.

**Kwabena.** Every rock has its own impedance, the product of its density and the velocity of the waves that pass through it. Where two rocks with different impedances touch, part of the wave goes back, and the more the impedances differ the larger that part is. It is the same phenomenon that makes sound reflect off the helmet of a suit, on a small scale. The vein we are looking for is rich in iron oxides, denser than the rock around it: between the granite and the vein, the echo has an amplitude of about {{rf|2}} times that of the incident wave, enough to see it.

**Davi.** What does the minus sign mean?

**Kwabena.** That the echo comes back upside down. When a wave passes from a rock with lower impedance to one with higher impedance, it is reflected with its sign reversed, like a pulse on a string that arrives at a fixed end. The sign of the echo tells us whether the rock below is stiffer or softer.

**Davi.** Do the geophones record only the compression waves?

**Kwabena.** They also record the shear waves, in which the rock moves sideways with respect to the direction of propagation. Shear waves are slower, about half the velocity of the compression waves in granite, and arrive later. They stop at liquids, because a liquid has no resistance to shear: if beneath the vein there were a pocket of water or mud, the shear waves would stop there. This is how, on Earth, seismologists discovered that the planet’s outer core is liquid: the shear waves of earthquakes never pass through it.

**Davi.** What details can I see? A thin vein, a few metres thick?

**Kwabena.** Here is the limit. The blow of the sledgehammer produces waves with frequencies of a few tens of hertz. At 50 hertz, with a velocity of 5500 metres per second, the wavelength is about {{ls|0}} metres. A wave cannot properly tell apart two boundaries that are closer than a fraction of its wavelength, about a quarter. A vein twenty metres thick I see as a single reflection; one three metres thick I hardly see at all.

**Davi.** Then we need to use higher frequencies.

**Kwabena.** High frequencies give finer details, but the rock absorbs them more quickly, and they do not reach as deep. It is the same choice that is made with sounds in thin air, and with waves in all media: detail against range. For a vein at a hundred metres, we use a mechanical vibrator that shakes the plate with a frequency rising from twenty to two hundred hertz in a few seconds, and then the computer puts the echoes back together.

**Davi.** And if the vein really does break off?

**Kwabena.** Then the echo breaks off too. If instead the vein continues but lower down, because a fault has cut it and made it slip, we shall see the echo reappear later, on the more distant geophones. Get the first blow ready: start from the plate near the tunnel.

## The first blow {#colpo}

The first blow of the sledgehammer produces, on the screen of Kwabena’s laptop, twenty-four traces one above the other, one for each geophone. On all of them there appears, after a few milliseconds, a first arrival, which runs almost in a straight line from one geophone to the next: it is the direct wave, which travels just beneath the surface. Later, on all the traces, a second arrival appears, weaker, whose delay grows slowly with the distance from the plate, along a curve in the shape of a hyperbola: it is the echo of the deep boundary. From the shape of the hyperbola Kwabena derives both the depth of the boundary and the average velocity of the waves in the rock above it, with no need to know it in advance.

Davi asks why the curve is a hyperbola. Kwabena has him work it out with a drawing: the echo that arrives at a geophone at a distance $x$ from the plate has travelled a path that goes down to the boundary and comes back up, like a ray of light reflected by a mirror, and its length is $\sqrt{x^2 + 4d^2}$, where $d$ is the depth. The time, divided by the velocity, follows the same shape. Near the plate the delay is that of the vertical echo; far away, the echo arrives almost together with the direct wave.

## What remains of the dialogue {#resta}

In Davi’s notebook the afternoon in the mine becomes a list. In rocks compression waves and shear waves propagate, with different velocities, and only the former pass through liquids. A wave is reflected at the boundary between two media with different impedances, and the echo, when timed, gives the depth of the boundary; its sign says whether the rock below is stiffer or softer. The wavelength fixes the smallest detail that a wave can distinguish, and high frequencies, which are more precise, do not reach as far. They are the same principles with which oil and ores are sought, glaciers are studied and, by looking at earthquakes, it was discovered that the centre of the Earth has a liquid core.

## Check questions {#controllo}

::: esercizio The depth of the echo [base]
An echo comes back after 60 milliseconds, in a rock in which the compression wave travels at 5000 m/s. At what depth is the boundary?
>>> soluzione
The wave travels there and back in 0.060 s, that is 300 m: the boundary is at 150 m.
:::

::: esercizio The two waves of the earthquake [medio]
A seismograph records the compression wave and, 10 seconds later, the shear wave of an earthquake. If the two waves travel at 6 and at 3.5 km/s, how far away did the earthquake occur?
>>> soluzione
The difference between the times is $d(1/3.5 - 1/6) = 10$ s, and so $d \approx 84$ km.
:::

::: esercizio The hyperbola of the echo [avanzato]
With a boundary at 120 m and a velocity of 5500 m/s, after how long does the echo arrive at a geophone 100 m from the plate?
>>> soluzione
The path is $\sqrt{100^2 + 240^2} = 260$ m, and the time $260/5500 \approx 47$ ms, against the approximately 44 ms of the vertical echo.
:::
