---
id: m10
titolo: The gravimeter in the shaft
sottotitolo: Instrument described in the main shaft of the Verel mine, where a gravimeter lowered to a depth of five hundred metres measures a gravity a little stronger than at the surface, to understand how spring, superconducting and free-fall gravimeters work, why gravity increases on the way down into the crust and how from the difference between the top and the bottom of the shaft the mean density of the planet is obtained
tipo: strumento
livello: applica
minuti: 35
luogo: sito:miniera
concetti: gravity inside planets; Gauss's law for gravity; mass and structure of planets
fonti: Book of the galaxy, chapter “Gauss’s law: shells, planets and capacitors”, paragraphs “Gauss’s law for gravity” and “The mass of planets and their interior”; for the Harton mine experiment, the histories of geodesy and the biographies of George Biddell Airy
c-dgg: (500/(R*1000))*(2-3*2700/(g/(4/3*pi*6.674e-11*R*1000)))*1e5
c-dgm: (500/(R*1000))*(2-3*2700/(g/(4/3*pi*6.674e-11*R*1000)))*g*1e5
c-rhom: g/(4/3*pi*6.674e-11*R*1000)
---
## The Verel shaft {#pozzo}

The Verel mine extracts metal ores from a vertical shaft five hundred metres deep, dug in the rock a few kilometres from {{colonia}}. Ruggero Bellandi goes down it with Viola Sartirana in the cage of the lift, carrying a padded case: inside is a gravimeter, the instrument that measures gravity with a precision of billionths. At the surface Ruggero has already taken a measurement. At the bottom of the shaft he takes another, and the screen shows a number that surprises Viola: gravity at the bottom of the shaft is stronger than at the surface, by about {{dgg|1}} parts in a hundred thousand.

## Why gravity grows {#cresce}

Viola remembers that inside a uniform planet gravity falls on the way down, and is puzzled. Ruggero shows her with Gauss’s law that two opposite effects act on the way down. The first concerns the distance from the centre: at the bottom of the shaft one is five hundred metres closer to the centre of the planet, and the gravity of the mass beneath grows as the inverse square of the distance, by a fraction $2d/R$, where $d$ is the depth. The second concerns the layer passed through: the rock left above, a shell five hundred metres thick, by the shell theorem no longer pulls downwards, and the mass enclosed decreases. The thin shell behaves like an infinite plane, and its attraction is $2\pi G\rho_c d$ on each side: in going from above to below the shell, gravity decreases by $4\pi G\rho_c d$, where $\rho_c$ is the density of the crust.

Putting the two effects together and using $g = \tfrac43\pi G\bar\rho R$, the relative variation is

$$\frac{\Delta g}{g} = \frac{d}{R}\left(2 - \frac{3\rho_c}{\bar\rho}\right),$$

where $\bar\rho$ is the mean density of the planet. If the planet were uniform, with $\rho_c = \bar\rho$, the bracket would be $-1$ and gravity would fall. But the crust is light, about 2700 kilograms per cubic metre against a mean of about {{rhom|0}}, the bracket is about 0.53, and gravity grows on the way down. It is the first stretch of the same curve that, in Earth, brings gravity to its maximum at the boundary with the core.

## The density of the planet from a shaft {#densita}

Ruggero turns the argument round. By measuring $\Delta g/g$ and knowing the depth of the shaft, the radius of the planet and the density of the rocks of the shaft, the formula gives the mean density of the planet:

$$\bar\rho = \frac{3\rho_c}{2 - (\Delta g/g)(R/d)}.$$

With the Verel measurements, an increase of about {{dgm|1}} milligals over five hundred metres, the result coincides with the density obtained from the orbits of the probe. A shaft and a gravimeter weigh the planet.

## The Harton experiment {#airy}

On Earth the same method was used in 1854 by the English Astronomer Royal George Biddell Airy, in the Harton coal mine, in the north of England, about 380 metres deep. In place of a gravimeter, Airy compared two identical pendulums, one at the surface and one at the bottom of the shaft, synchronised by telegraph signals. The pendulum at the bottom, under a slightly stronger gravity, swung a little faster, and gained about two and a quarter seconds a day on the surface pendulum. From this Airy obtained an increase in gravity of about one part in twenty thousand, and a mean density of Earth of about 6.6 grams per cubic centimetre, a little more than the true value, 5.5, because of the uncertainties about the density of the rocks of the shaft.

## The spring gravimeter {#molla}

Ruggero’s gravimeter is a spring instrument, born of the studies of the 1930s. A small mass hangs from a spring designed so that a minute variation in gravity produces a wide displacement, measured by an electronic sensor. The instrument measures the differences in gravity between one point and another, without giving its absolute value, with a precision of a few microgals, billionths of gravity. For such fine measurements Ruggero has to correct the readings for the tides of the star, which make gravity oscillate by several hundred microgals every day, and for the slow drift of the spring, which stretches with time.

## The other gravimeters {#altri}

Viola asks whether there are instruments that measure the true value of gravity. Ruggero describes two of them to her. The absolute gravimeter lets a reflecting prism fall in a vacuum and follows its fall with a laser interferometer, counting the fringes: from the position measured at extremely precise intervals of time it obtains the acceleration, with a precision of a few microgals. The superconducting gravimeter levitates a small niobium sphere, cooled to a few kelvin, in the magnetic field of a superconducting coil; the current needed to hold it still measures gravity with extraordinary stability, and these instruments record for years the tides, the variations of the groundwater and even the slow oscillations of the planet after great earthquakes.

## The tides in the gravimeter {#maree}

Before going back up, Ruggero shows Viola a week’s record from the gravimeter, left standing at the bottom of the shaft. The reading oscillates with a regular rhythm, twice in each of the planet’s days, with an amplitude of a few hundred microgals. It is the tide of the star: the star pulls the part of the planet nearest to it a little more strongly than the centre, and the furthest part a little less, and the difference deforms the planet and changes gravity at every point. On the planet, which orbits very close to its star, the tide is stronger than the one the Sun produces on Earth, and without moons it is the only tide. The gravimeter sees it in the rock too, because the ground itself rises and falls by some tens of centimetres twice a day. For the measurements of the shaft, Ruggero subtracts the tide calculated from the position of the star, and only afterwards compares the top and the bottom.

## Summary {#riassunto}

On the way down a shaft two effects act: the gravity of the mass beneath grows, by a fraction $2d/R$, and the layer passed through stops pulling downwards, taking away $4\pi G\rho_c d$. The result is $\Delta g/g = (d/R)(2 - 3\rho_c/\bar\rho)$: in a planet with a light crust and a dense interior gravity grows on the way down, by about 40 milligals in the 500 m of the Verel shaft. From the measurement the mean density is obtained, as Airy did in 1854 in the Harton mine with two pendulums, finding about 6.6 g/cm³. Spring gravimeters measure differences in gravity to the microgal, absolute ones follow the fall of a prism with an interferometer, superconducting ones hold a niobium sphere suspended and record for years the smallest variations.

## Check questions {#controllo}

::: esercizio The faster pendulum [base]
If gravity increases by one part in twenty thousand, by how much does the period of a pendulum change, given that it goes as $1/\sqrt g$?
>>> soluzione
It decreases by about half of the relative variation, that is by one part in forty thousand: in a day of 86,400 seconds the pendulum gains about 2.2 seconds.
:::

::: esercizio A uniform planet [medio]
In a uniform planet, by how much would gravity change at the bottom of the Verel shaft, compared with the surface?
>>> soluzione
With $\rho_c = \bar\rho$ the bracket is $-1$, and $\Delta g/g = -d/R = -500/5.728 \times 10^{6} \approx -8.7 \times 10^{-5}$: gravity would decrease.
:::

::: esercizio Airy’s density of Earth [avanzato]
Airy measured $\Delta g/g \approx 5.2 \times 10^{-5}$ in a shaft of 383 m, with $R = 6371$ km. What mean density do you obtain with rocks of 2.5 g/cm³?
>>> soluzione
$(\Delta g/g)(R/d) \approx 5.2 \times 10^{-5} \times 1.66 \times 10^{4} \approx 0.87$, and $\bar\rho = 3 \times 2.5/(2 - 0.87) \approx 6.6$ g/cm³.
:::
