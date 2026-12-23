---
id: m05
titolo: The black plate
sottotitolo: Experiment in the shed of the abandoned greenhouses of Arca, where a student exposes to the light of the star an aluminium plate painted black, measures its heating minute by minute, obtains the flux that arrives at the ground, compares it at two heights of the star to remove the effect of the air and arrives with a thermometer at the luminosity of the star
tipo: esperimento
livello: applica
minuti: 45
luogo: sito:serre-abbandonate
concetti: thermal radiation and emissivity; Stefan-Boltzmann law; temperature, radius and luminosity of stars
fonti: Book of the galaxy, chapter “Thermal radiation and starlight”, paragraphs “The Stefan-Boltzmann law” and “An experiment: measuring the solar constant”; the measurements of the experiment are invented
c-ss: flux*1361
---
## The Arca shed {#capannone}

The Arca greenhouses were abandoned when {{colonia}} built new greenhouses closer to the domes. Their shed still has a roof that opens, and Maddalena Ruspoli has chosen it for a simple experiment with Samuele Vianello: to measure with a plate, a thermometer and a stopwatch how much energy the star sends to one square metre of ground, and from this to work back to the power of the whole star. The plate is a square of aluminium ten centimetres on a side and three millimetres thick, with a mass of 0.10 kilograms, painted matt black on one face. On the back a temperature sensor is glued, and the back and the edges are covered with a layer of insulating foam.

## The procedure {#procedimento}

Samuele leaves the plate in the shade of the shed until it reaches the temperature of the air, −47 degrees. Then he opens the roof, turns the black face perpendicular to the rays of the star, checking that the shadow of the plate is as small as possible, and records the temperature every fifteen seconds. The principle is an energy balance. In the first instants the plate is at the same temperature as its surroundings, and exchanges with them as much energy as it did in the shade; all the power absorbed from the light of the star goes into heating it. The power absorbed is

$$P = mc\,\frac{\Delta T}{\Delta t},$$

with the specific heat of aluminium, which at room temperature is about 900 joules per kilogram and per kelvin and at the temperature of the planet about 830. The flux that arrives on the plate is obtained by dividing by the area, a hundredth of a square metre, and by the absorption coefficient of the black paint, about 0.95. Samuele works with the dark glasses of his suit and without ever looking at the star, even to orient the plate.

## The measurements at noon {#mezzogiorno}

At noon the star is high, sixty degrees above the horizon.

| Time (s) | 0 | 15 | 30 | 45 | 60 |
|---|---|---|---|---|---|
| Temperature (°C) | −47.00 | −45.22 | −43.44 | −41.68 | −39.92 |

In one minute the plate warms by 7.08 degrees, that is 0.118 kelvin per second. The power absorbed is $0.10 \times 830 \times 0.118 \approx 9.8$ watts, and the flux at the ground

$$S = \frac{P}{\alpha A} = \frac{9.8}{0.95 \times 0.010} \approx 1030\ \text{W/m}^2.$$

The points lie almost on a straight line: in the first minute the plate is still cold, and the losses by radiation towards the sky grow little. If Samuele went on, the curve would bend, because the plate, hotter than its surroundings, would radiate more and more, up to an equilibrium temperature at which losses and gains balance.

## The afternoon measurements {#pomeriggio}

In the afternoon, with the star thirty degrees above the horizon, Samuele repeats the measurement with the plate brought back to the temperature of the air and again perpendicular to the rays.

| Time (s) | 0 | 15 | 30 | 45 | 60 |
|---|---|---|---|---|---|
| Temperature (°C) | −47.00 | −45.33 | −43.67 | −42.02 | −40.38 |

The heating is 6.62 degrees per minute, and the perpendicular flux is about 965 watts per square metre. It is lower because, with the star lower down, the light passes through a greater thickness of air before arriving.

## Removing the air {#aria}

The thickness of air crossed, measured in units of the vertical thickness, is called the air mass, and is about $1/\sin h$ for a star at height $h$: 1.155 at sixty degrees, 2.00 at thirty. If the air weakens the light by a factor $e^{-\tau}$ for every vertical thickness, the flux at the ground is $S = S_0 e^{-\tau m}$, where $S_0$ is the flux outside the atmosphere and $m$ the air mass. With two measurements the two unknowns are obtained:

$$\tau = \frac{\ln(1030/965)}{2.00 - 1.155} \approx 0.08, \qquad S_0 = 1030 \times e^{0.08 \times 1.155} \approx 1130\ \text{W/m}^2.$$

The thin air of the planet therefore takes away only about eight per cent of the light for every vertical thickness. The value found for outside the atmosphere is close to the flux that the settlers know from the probes, about {{ss|0}} watts per square metre, with a difference of about one per cent. The two-height method bears the name of the American Samuel Langley, who at the end of the nineteenth century used it to measure the solar constant from mountain tops, followed in the decades after by his pupils.

## The power of the star {#potenza}

Now Samuele takes the last step. The power of the star is spread over a sphere of radius equal to the distance of the planet, about 3.45 astronomical units, that is $5.17 \times 10^{11}$ metres. The luminosity is

$$L = 4\pi d^2 S_0 \approx 4\pi \times (5.17 \times 10^{11})^2 \times 1130 \approx 3.8 \times 10^{27}\ \text{W},$$

about ten times the luminosity of the Sun. With an aluminium plate, a thermometer and a stopwatch, Samuele has weighed the power of a star.

## What weighs on the error {#errore}

Samuele lists the sources of error. The absorption coefficient of the paint is known to within a few percentage points, and weighs directly on the result. The specific heat of aluminium changes with temperature: if Samuele had used the room temperature value instead of the one at −47 degrees, he would have overestimated the flux by about eight per cent. The orientation of the plate counts for little: an error of five degrees reduces the flux intercepted only by the cosine of five degrees, 0.4 per cent. The insulating foam on the back is not perfect, and a small part of the heat is lost right from the start. On the whole, the result is reliable to within about five per cent.

## Summary {#riassunto}

A black plate of mass $m$ and specific heat $c$ exposed to light warms at an initial rate $\Delta T/\Delta t$, and the power absorbed is $mc\,\Delta T/\Delta t$; divided by the area and by the absorption coefficient it gives the flux at the ground, about 1030 W/m² at noon and 965 W/m² with the star at thirty degrees. The comparison of the two air masses, with $S = S_0 e^{-\tau m}$, gives a loss of about 8 per cent per vertical thickness and a flux outside the atmosphere of about 1130 W/m². Multiplying by $4\pi d^2$ we obtain a luminosity of about $3.8 \times 10^{27}$ W, ten times that of the Sun. The main uncertainties come from the paint, from the specific heat and from the insulation.

## Check questions {#controllo}

::: esercizio The heavier plate [base]
With a plate of twice the mass and the same black face, how does the heating per minute change?
>>> soluzione
It is halved: the power absorbed is the same, and is spread over twice the heat capacity.
:::

::: esercizio On Earth [medio]
On Earth, on a clear day, an identical plate warms by 6 K in one minute. What flux does this indicate?
>>> soluzione
With the specific heat at room temperature, $P = 0.10 \times 900 \times 0.10 = 9.0$ W and $S = 9.0/(0.95 \times 0.010) \approx 950$ W/m², about 70% of the solar constant.
:::

::: esercizio The air mass at dawn [medio]
With $\tau = 0.08$, what perpendicular flux would arrive with the star 10° above the horizon, if the air mass is about 5.6?
>>> soluzione
$S = 1130 \times e^{-0.08 \times 5.6} \approx 1130 \times 0.64 \approx 720$ W/m².
:::

::: esercizio The equilibrium temperature of the plate [avanzato]
If the plate lost heat only by radiating from its black face, with emissivity 0.95, towards surroundings that send it the radiation of a body at 200 K, what temperature would it reach under a flux of 1030 W/m²?
>>> soluzione
At equilibrium $0.95 \times 1030 = 0.95\sigma(T^4 - 200^4)$, so $T^4 = 1030/5.67 \times 10^{-8} + 1.6 \times 10^{9} \approx 1.98 \times 10^{10}$ and $T \approx 375$ K, about 100 °C.
:::
