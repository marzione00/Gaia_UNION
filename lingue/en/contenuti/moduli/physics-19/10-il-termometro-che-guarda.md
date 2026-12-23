---
id: m10
titolo: The thermometer that looks
sottotitolo: Instrument studied on the radiometer of a crashed probe and on the engineers’ pocket pyrometer, from William Herschel’s discovery of the infrared to bolometers and modern thermal cameras, on Wien’s law, on emissivity and on the error that makes a cold, shiny pipe look extremely hot
tipo: strumento
livello: applica
minuti: 35
luogo: sito:sonda
concetti: heat radiation; heat and temperature; thermal conduction; convection
fonti: Book of the galaxy, chapter “Heat and heat capacity”, paragraph “Energy transfer: conduction, convection and radiation”; W. Herschel, “Experiments on the refrangibility of the invisible rays of the sun”, Philosophical Transactions of the Royal Society 90 (1800)
c-lw: 2898/T
c-ll: 2898/1450
c-ls: 2898/3560
c-rm: 0.1*5.67e-8*303^4+0.9*5.67e-8*T^4
c-ta: ((0.1*5.67e-8*303^4+0.9*5.67e-8*T^4-0.05*5.67e-8*T^4)/(0.95*5.67e-8))^0.25-273.15
c-tb: ((0.95*5.67e-8*303^4+0.05*5.67e-8*T^4-0.05*5.67e-8*T^4)/(0.95*5.67e-8))^0.25-273.15
---
## The probe {#sonda}

The Bolis Lira came down on the planet many years before the colony, to measure its ground and its atmosphere. Its parachute tore in the dense air, which was braking it with a force greater than expected, and the probe touched the ground too fast, bending its legs; it worked for a few weeks, then the heat melted its electronics. Its most precious instrument was an infrared radiometer, a small cylinder pointed at the ground, which measured the temperature of the rocks without touching them.

Wanjiru Kamau takes Lukas Steiner there because in the colony the same principle is everywhere: every cooling technician carries a pyrometer in their pocket, an infrared thermometer that is pointed like a torch and reads the temperature of a pipe or of a wall in an instant. Wanjiru wants Lukas to understand how it works, and above all when it is wrong.

## Invisible radiation {#herschel}

In 1800 the astronomer William Herschel split the light of the Sun with a prism and put thermometers with blackened bulbs in the different colours of the spectrum. He noticed that the temperature grew on going from violet to red, and that it went on growing beyond the red, in a region where the eye saw nothing. He concluded that the Sun emits invisible radiation, which he called calorific rays: it was the discovery of the infrared.

In the course of the nineteenth century it was understood that every body emits infrared radiation, in a quantity that grows rapidly with temperature. In 1880 the American Samuel Langley invented the bolometer, a thin strip of blackened platinum whose electrical resistance changes when radiation warms it, capable of measuring tiny variations in temperature. Modern thermal cameras use the same principle with arrays of thousands of microbolometers, each of which is a pixel of the image.

## Wien’s law {#wien}

A hot body emits radiation over a wide range of wavelengths, with a maximum at a wavelength that depends on its temperature. Wien’s displacement law says that the maximum falls at

$$\lambda_\text{max} = \frac{b}{T}, \qquad b \approx 2898\ \mu\text{m·K}.$$

The planet’s rocks, at {{T|0}} K, emit most at around {{lw|1}} micrometres, in the infrared, far from the visible. The lava of the lake, at 1450 K, at around {{ll|1}} micrometres, in the near infrared; this is why it looks red, because the tail of its emission just enters the visible. The star, a red dwarf with a surface at about 3600 K, has its maximum at around {{ls|2}} micrometres, on the border between red and infrared.

The colony’s pyrometers measure radiation in a band between 8 and 14 micrometres, where the maximum of bodies at room temperature falls and where air absorbs little. From the power received in that band, the instrument calculates the temperature.

## The problem of emissivity {#emissivita}

The calculation requires a piece of information that the instrument does not have, the emissivity of the surface. A black body emits all the radiation predicted from its temperature; a real surface emits a fraction $\varepsilon$ of it, and reflects part of the radiation that reaches it from the surroundings. For rocks, wood, paint and skin the emissivity in the infrared is high, between 0.9 and 0.98, and reflection counts for little. For shiny metals it is extremely low, around 0.05 or 0.1, and the surface behaves like a mirror.

The pocket pyrometer is usually calibrated for an emissivity of 0.95. Pointed at a rock, it reads well. Pointed at a shiny copper pipe, it is badly wrong, because the radiation that it receives is almost all that of the surroundings reflected by the pipe.

## The cold pipe that looked hot {#errore}

Wanjiru shows Lukas a real case. A shiny copper pipe of the cooling circuit, with an emissivity of about 0.1, carries cool water at 30 °C; around it, the walls and the air are at {{Tc|0}} degrees. The pipe emits little, 10 per cent of what a black body at 30 °C would emit, and reflects 90 per cent of the radiation of the hot walls.

The total radiation that leaves the pipe towards the pyrometer, in an approximation that considers the whole spectrum, is about {{rm|0}} W/m². The instrument, convinced that it is looking at a surface with emissivity 0.95, looks for the temperature that would produce that radiation, and reads about {{ta|0}} °C. The cold pipe looks almost as hot as the walls.

The remedy is simple: a piece of black insulating tape on the pipe, with an emissivity close to 0.95. After a few minutes the tape has the temperature of the pipe, and the pyrometer pointed at the tape reads about {{tb|0}} °C, the right temperature. All the colony’s technicians have a roll of black tape in their toolbox.

## Looking for the leaks {#perdite}

With the thermal camera, which shows an image instead of a single number, Wanjiru looks every month for leaks of cold in the walls of the modules. From outside the walls are at the temperature of the air; from inside they are a little hotter where the insulation is faulty, because there the heat from outside passes more easily. A badly sealed joint between two mycelium panels appears as a lighter line in the image, a difference of a couple of degrees that would be invisible to the eye. The mycelium walls, matt and rough, have a high emissivity, and the readings are reliable.

## Summary {#riassunto}

Herschel discovered infrared radiation in 1800, and Langley invented the bolometer to measure it in 1880; modern thermal cameras use arrays of microbolometers. Every body radiates with a maximum at the wavelength given by Wien’s law, $\lambda_\text{max} = b/T$: bodies at room temperature in the infrared at around 10 micrometres, lava and stars at shorter wavelengths, towards the visible. A pyrometer deduces the temperature from the radiation received, assuming an emissivity; on shiny metal surfaces, which reflect the surroundings, the error may be enormous. A piece of black tape solves the problem. Thermal cameras reveal faults in insulation as small differences in temperature.

## Check questions {#controllo}

::: esercizio The maximum of the human body [base]
At what wavelength does the maximum of the emission of human skin fall, at about 307 K?
>>> soluzione
$\lambda_\text{max} = 2898/307 \approx 9.4$ micrometres, in the infrared.
:::

::: esercizio The shiny pot [medio]
Arjun points the pyrometer at a shiny steel pot full of boiling water, in a kitchen at 30 °C. Does the pyrometer read a temperature higher or lower than the true one?
>>> soluzione
Lower. The pot emits little, because it has a low emissivity, and reflects the radiation of the kitchen, which is colder: the pyrometer sees less radiation than that of a black body at the temperature of the pot.
:::

::: esercizio The black tape [medio]
Why do you have to wait a few minutes after sticking on the black tape, before measuring?
>>> soluzione
The tape has to reach the temperature of the pipe by conduction. Until it is in equilibrium with it, the pyrometer measures the temperature of the tape, still close to that of the surroundings.
:::
