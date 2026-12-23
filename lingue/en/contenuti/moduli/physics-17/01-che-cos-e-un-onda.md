---
id: m01
titolo: What a wave is
sottotitolo: Field chapter on mechanical waves, from the rope shaken between two pillars of the colony to the spring stretched out in the corridor, from the relation between wavelength, frequency and velocity to the velocity on a stretched string, as far as the energy that a wave carries without carrying the rope
tipo: capitolo
livello: base
minuti: 55
luogo: colonia
concetti: mechanical wave; transverse and longitudinal waves; wavelength, frequency and speed; speed on a string; energy and power of a wave; speed of sound
fonti: Book of the galaxy, chapter “Waves and superposition”, paragraph “Mechanical waves: propagation and energy transport”
c-tw: 30*g
c-vr: sqrt(30*g/0.2)
c-ve: sqrt(30*9.81/0.2)
c-l2: sqrt(30*g/0.2)/2
c-pw: 0.5*0.2*(2*pi*2)^2*0.1^2*sqrt(30*g/0.2)
c-cs: sqrt(1.35*8.314*T/(co2*0.044+(1-co2)*0.028))
c-ls: sqrt(1.35*8.314*T/(co2*0.044+(1-co2)*0.028))/440
---
## The rope between the pillars {#fune}

The living modules of {{colonia}} stand on pillars, tall enough to stay above the snow that the wind piles up in winter, and are connected by enclosed walkways. Between two pillars, in a sheltered yard, the school keeps a rope twenty metres long, fixed to a ring at one end and, at the other, passed over a pulley and kept taut by a sandbag of 30 kg. Here Davi Brandão carries out his first experiment on waves, with his pressure suit and heavy gloves on.

Davi jerks up the end of the rope near the ring and lowers it again. A ripple, a hump in the rope, leaves his hand and runs along the rope as far as the pulley, where it flips over and comes back upside down. Halfway along the rope Davi has tied a red ribbon. When the hump passes, the ribbon goes up and down; but it always stays at the same distance from the ring. What runs along the rope is the shape of the disturbance; the rope, point by point, merely rises and falls again.

## What a wave is {#definizione}

A [mechanical wave](unit:physics-17#s-5-9) is a disturbance that propagates in a material medium, such as a string, air, water or rock. Every portion of the medium, when the disturbance reaches it, moves away from its rest position, pulls or pushes the neighbouring portions and goes back; the neighbouring portions do the same with their own neighbours, and the disturbance advances. The wave carries energy and information from one point to another; the medium, as a whole, stays where it is.

The idea that a wave carries matter is the most common misunderstanding on this subject. A buoy in the sea rises and falls as the waves pass, yet it does not travel with them towards the shore; the crowd in a stadium doing the “Mexican wave” sends a wave from one side of the stands to the other, while every spectator stays in place. What moves is the pattern of the disturbance.

## Transverse and longitudinal {#tipi}

In the rope in the yard, the disturbance advances along the rope and the rope moves perpendicularly to it, up and down: it is a transverse wave. In the corridor of a module, Davi stretches out on the floor a long coil spring, held by a classmate at the other end, and gives it a sharp blow along its axis. A zone of compressed coils runs along the spring, followed by a zone of spread-out coils: the coils move back and forth in the same direction in which the disturbance advances. It is a longitudinal wave.

Sound in air is a longitudinal wave: as the sound passes, the air is compressed and rarefied in the direction of propagation. In solids both types can propagate, because a solid resists both compression and shear: earthquakes, and the tremors of the pack ice that Kwabena Ofori records with his geophones, produce longitudinal waves, which are faster, and transverse waves, which are slower, and the two arrive at the instruments at different moments. Liquids and gases resist compression alone, and inside them only longitudinal waves propagate.

## Wavelength, frequency and velocity {#periodiche}

If Davi shakes the rope up and down regularly, instead of just once, a succession of crests and troughs runs along the rope: a periodic wave. Two successive crests are one wavelength apart, $\lambda$. The number of oscillations that each point of the rope completes in one second is the frequency, $f$, measured in hertz; the time of one oscillation is the period, $T = 1/f$. In one period the wave advances by one wavelength, and its velocity is

$$v = \frac{\lambda}{T} = \lambda f.$$

The relation is simple and fundamental. The velocity depends on the medium, the frequency on the source; the wavelength adapts. If Davi shakes the rope more quickly, the crests move closer together, and the wave runs at the same velocity.

A periodic wave whose profile has the shape of a sinusoid is called a harmonic wave. The displacement of a point of the rope, at position $x$ and at time $t$, is written

$$y(x, t) = A \sin(kx - \omega t),$$

with amplitude $A$, wavenumber $k = 2\pi/\lambda$ and angular frequency $\omega = 2\pi f$. The profile moves towards increasing $x$ with velocity $\omega/k$, which is once again $\lambda f$.

## The velocity on a string {#corda}

How fast does a wave run along the rope? The velocity depends on two properties of the rope: the tension $T$, which pulls every stretch towards its rest position and speeds up the motion, and the mass per unit length $\mu$, which slows it down with its inertia. An analysis with Newton’s second law, worked out in another module of this planet, gives

$$v = \sqrt{\frac{T}{\mu}}.$$

The rope in the yard has a mass of 0.2 kg per metre. The tension is the weight of the sandbag, which on the planet, with its gravity, is about {{tw|0}} newtons. The velocity of the waves is about {{vr|1}} m/s, and Davi’s hump takes less than half a second to cover the twenty metres. On Earth the same bag would pull less, and the wave would run at about {{ve|1}} m/s: on the planet, with the same mass as a counterweight, ropes are tighter.

If Davi shakes the rope twice a second, the wavelength is $v/f$, about {{l2|1}} metres: on the twenty-metre rope there is room for a little less than one wave.

## The energy of a wave {#energia}

To shake the rope Davi has to work hard: every oscillation of his hand supplies energy to the rope, and the wave carries it away along the rope. Every stretch of the rope, as the wave passes, has kinetic energy, because it moves, and elastic potential energy, because it is deformed. For a harmonic wave on a string, the average power carried is

$$\bar P = \tfrac12\, \mu\, \omega^2 A^2\, v.$$

The power grows with the square of the amplitude and with the square of the frequency. A wave with an amplitude of 10 centimetres and two oscillations per second, on the rope in the yard, carries on average about {{pw|0}} watts. Doubling the amplitude makes the power four times as great, and doubling the frequency makes it four times as great again. This is why high-pitched sounds, for the same amplitude of the displacement of the air, carry much more energy than low-pitched ones.

## A wave in thin air {#aria}

Outside the modules, sound travels in a medium very different from the air of the Earth. The planet’s air is extremely thin and cold, and made up largely of carbon dioxide. The speed of sound in a gas depends on the temperature and on the molar mass of the gas, and here it is about {{cs|0}} metres per second, much less than the 343 of the Earth’s air. A tuning fork vibrating at 440 hertz produces in the open a wave about {{ls|2}} metres long. Inside the pressurised modules, where the air is similar to the Earth’s, the same tuning fork produces a wave about 78 centimetres long: the frequency is the same, the medium is different, and the wavelength adapts.

In the open, however, the sound of the tuning fork can hardly be heard even a few steps away. Thin air transmits vibrations badly: for the same amplitude of vibration of the source, it carries away much less energy, and it absorbs it quickly. The reason, linked to the density of the air and to a quantity called impedance, is the subject of a later chapter.

## Waves in ice and in rock {#solidi}

Kwabena Ofori, passing through the yard, adds for Davi an observation from his own trade. The pack ice in front of the colony creaks continually, and every creak is a small fracture that sends two waves into the ice: a compression wave, which runs at almost four kilometres per second, and a shear wave, which runs at about half of that. The geophones of the station, a few kilometres away, receive them separated by an interval that grows with the distance of the fracture. The same two waves pass through the rock beneath the colony, faster still.

In all these media the same rule holds: the velocity of a wave grows with the stiffness of the medium, which calls every portion back towards its rest position, and decreases with its inertia, that is with its density. For the string the stiffness is the tension; for a gas it is the resistance to compression; for a solid it is its elastic constants. Davi notes that the formula for the string, $\sqrt{T/\mu}$, has the same structure as all the others: the square root of a stiffness divided by an inertia.

## Summary {#riassunto}

A mechanical wave is a disturbance that propagates in a medium, carrying energy and information without carrying the medium. In transverse waves the medium moves perpendicularly to the direction of propagation, in longitudinal waves parallel to it; in solids both propagate, in fluids only the longitudinal ones. In a periodic wave the velocity is the product of the wavelength and the frequency; the velocity depends on the medium and the frequency on the source. On a stretched string the velocity is $\sqrt{T/\mu}$, and the power carried by a harmonic wave grows with the square of the amplitude and of the frequency. In the thin, cold air of the planet sound is slower than on Earth.

## Check questions {#controllo}

::: esercizio The red ribbon [base]
When the hump passes beneath the red ribbon, in which direction does the ribbon move? And where is it after the hump has passed?
>>> soluzione
It moves up and then down, perpendicularly to the rope; after the hump has passed it returns to its starting position, at the same distance from the ring.
:::

::: esercizio The tighter rope [base]
If Davi replaces the 30 kg bag with one of 120 kg, how does the velocity of the waves on the rope change?
>>> soluzione
The tension becomes four times as great and the velocity, which grows with the square root of the tension, doubles.
:::

::: esercizio The tuning fork inside and outside [medio]
Why does the frequency of a tuning fork stay the same inside and outside the modules, while the wavelength changes?
>>> soluzione
The frequency is fixed by the source, which vibrates 440 times a second in both cases. The speed of sound depends on the medium, and the wavelength, equal to the ratio between velocity and frequency, changes with it.
:::

::: esercizio Twice the power [medio]
Davi wants to double the power of the wave on the rope without changing the frequency. By how much must he increase the amplitude?
>>> soluzione
The power grows with the square of the amplitude: the amplitude has to be multiplied by $\sqrt 2$, about 1.41.
:::

::: esercizio The distant fracture [avanzato]
A geophone receives the compression wave of a fracture of the pack ice and, 1.5 seconds later, the shear wave. With velocities of 3.8 and 1.9 km/s, how far away did the fracture occur?
>>> soluzione
The difference between the times is $d(1/1.9 - 1/3.8) = d/3.8$ seconds per kilometre, and setting it equal to 1.5 s gives $d \approx 5.7$ km.
:::
