---
id: m14
titolo: When waves rebel
sottotitolo: Among the ruins of the first expedition’s camp, the register of the crew’s acoustic experiments becomes a list of the hypotheses of the ideal wave and of the cases in which they fail, from large amplitudes that become shocks to solitary waves, from absorption to refraction in layered air, down to the scale of molecules, below which sound ceases to exist
tipo: limiti
livello: approfondisci
minuti: 40
luogo: sito:spedizione
concetti: shock waves and Mach number; dispersion, phase and group velocity; superposition and interference; speed of sound; reflection; sound intensity and level
fonti: Book of the galaxy, chapter “Waves and superposition”, paragraphs “Real waves: spectrum, dispersion and impedance” and “Partial differential equations and boundary conditions”; J. S. Russell, “Report on Waves”, Report of the British Association for the Advancement of Science (1844)
c-lm: 1.381e-23*T/(1.414*pi*(3.5e-10)^2*pPa)*1e6
c-le: 1.381e-23*288/(1.414*pi*(3.5e-10)^2*101325)*1e6
c-fm: sqrt(1.35*8.314*T/(co2*0.044+(1-co2)*0.028))/(1.381e-23*T/(1.414*pi*(3.5e-10)^2*pPa))/1e6
---
## The acoustic register {#registro}

The camp of the first expedition stands on a gravelly terrace above the coast, a few hours from {{colonia}}: concrete platforms, a broken aerial mast, the empty shell of a laboratory module. The colony’s archive keeps the register of an engineer of the crew who, in the first weeks, studied how sound behaved in the planet’s air in order to design the alarm systems. Freya Halvorsen considers it the first document of acoustics of the planet, and reads it with Davi Brandão, sitting on the base of the mast. Every page describes a case in which sound behaved differently from what the wave equation predicts.

## Large amplitudes {#ampiezze}

The first page concerns the explosions used for soundings of the ground. At a great distance the explosions reached the microphones as a rounded thud; close by, as a sharp crack, a sudden jump in pressure followed by a slower fall.

The wave equation describes waves of small amplitude, in which the speed of sound is the same at every point of the wave. In a very intense wave, however, the compressed zones are hotter and denser, and sound travels a little faster in them than in the rarefied zones. The crests of the wave catch up with the troughs that precede them, and the front of the wave steepens until it becomes an abrupt jump: a shock wave. The boom of supersonic aircraft and the crack of a nearby lightning bolt have this shape. As it moves away the wave loses energy, the amplitude falls, and the front becomes rounded again: far from an explosion, sound goes back to being linear.

## Solitary waves {#solitarie}

The second page is a curiosity. During the opening of the pack ice, the engineer saw a single smooth hump, several metres long, travelling up a narrow channel of open water, advancing without breaking up and without being followed by other waves.

A similar observation, in a Scottish canal, had struck in 1834 the engineer John Scott Russell, who followed on horseback for kilometres a solitary wave raised by a barge that had stopped abruptly. In a shallow channel, long waves are dispersive, and would tend to spread out; but tall waves travel a little faster than low ones, an effect of the amplitude. In a solitary wave the two effects compensate each other exactly, and the hump keeps its shape. Superposition, for these waves, ceases to hold in the simple sense: two solitary waves that meet pass through each other, but they come out of it with a small shift, as if they had pushed each other.

## Absorption {#assorbimento}

The third page concerns alarms. A high-pitched siren, which on Earth can be heard far away, on the planet died out in a few tens of metres; a low-pitched siren reached much farther. In the ideal wave equation energy is conserved, and a wave in a perfectly elastic medium travels for ever. In real air, instead, part of the energy of the sound is transformed into heat, because of the viscosity and the thermal conduction of the air, and because of the delay with which the molecules, above all those of carbon dioxide, exchange energy between their translational and vibrational motions. Absorption grows strongly with frequency, and is much stronger in thin air, where every molecule has to transmit a larger fraction of the energy of the wave.

## Layered air {#rifrazione}

The fourth page is the most surprising. On calm nights above the pack ice, the engineer heard the sounds of the camp, the hum of the generators, at distances much greater than by day.

At night, above the pack ice, the colder, denser air stagnates near the ice, and the air above is a little milder. Sound is faster in warm air: a wavefront that rises obliquely finds higher up an air in which it runs faster, and its upper part advances more quickly than the lower one. The front bends downwards, and the sound that would have gone towards the sky is folded back towards the ice, where it can travel far. It is the refraction of sound, the same phenomenon that bends light in a lens. By day, with the ground warmer than the air above it, the opposite happens, and sound is bent upwards, leaving shadow zones on the ground. The wave equation in a uniform medium does not predict this, because it supposes the same speed everywhere.

## The scale of molecules {#molecole}

The last page is a theoretical note, written in the margin. The wave equation treats air as a continuous medium, which is compressed and rarefied smoothly. But air is made of molecules, which travel on average a certain stretch, the mean free path, before colliding with another one. A sound wave makes sense only if its wavelength is much greater than that stretch: the compressions have to involve many collisions.

In the Earth’s air at sea level the mean free path is about {{le|2}} micrometres; in the thin air of the planet it is longer, about {{lm|2}} micrometres, because the molecules are less crowded. Sound ceases to exist, as a wave, when its wavelength comes close to this scale: for the planet’s air, at frequencies of a few hundred megahertz, around {{fm|0}}. Long before that, however, absorption has already put it out.

## The balance sheet {#bilancio}

Freya closes the register with a list. The wave equation describes well waves of small amplitude, in a uniform, elastic and continuous medium. Large waves steepen into shocks; waves in a dispersive medium separate, unless the amplitude holds them together; every real medium absorbs, high frequencies most of all; a layered medium bends waves; and below the scale of molecules the continuous medium no longer exists. In each case the equation remains the starting point, to which the corrections that the case requires are added.

## Check questions {#controllo}

::: esercizio The sound of the night [base]
Why, above a frozen lake, on calm nights, can distant sounds be heard that by day do not arrive?
>>> soluzione
Because at night the air near the ice is colder than the air above it, and sound, faster higher up, is bent downwards: the fronts that would rise towards the sky go back towards the ice.
:::

::: esercizio The low-pitched siren [medio]
Why, for an alarm on the planet, is a low-pitched siren better than a high-pitched one, even if the human ear is less sensitive to low sounds?
>>> soluzione
Because the absorption of the air grows strongly with frequency, and in thin air high-pitched sounds die out in a few tens of metres: a low-pitched sound loses much less energy along the way and reaches farther.
:::
