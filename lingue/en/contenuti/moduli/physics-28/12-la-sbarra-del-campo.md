---
id: m12
titolo: The bar of the camp
sottotitolo: Data from the log kept at the camp of the first expedition, which measured the expansion of a metal bar by counting the fringes of an interferometer while the camp went from the cold of night to the heat of day, and an analysis that obtains from them the expansion coefficient, recognises the metal and discovers in the log a count lost during an impact
tipo: dati
livello: applica
minuti: 35
luogo: sito:spedizione
concetti: length measurements with light; Michelson interferometer; path difference; coherence
fonti: Book of the galaxy, chapter “Interference and interferometers”, paragraph “The Michelson interferometer”; the data of the log and the name of the person who kept it are invented
c-tm: Tc
---
## The log of the bar {#registro}

At the camp of the first expedition, in a sealed crate beside the abandoned living modules, the colony of {{colonia}} has found the laboratory log of Brenno Lunardi, the expedition’s physicist. One of his first measurements concerned the material of the beams of the modules: Lunardi wanted to know by how much they lengthened between night and day, given that without an atmosphere the ground of the planet goes in a few hours from intense cold to the heat of an oven, around a mean of about {{tm|0}} degrees. He cut from the beam a bar 200.0 millimetres long, enclosed it in an insulated box with an electric heater and a thermometer, and used it as the moving arm of a Michelson interferometer.

## The method {#metodo}

One end of the bar was fixed to a base of silica glass, which expands extremely little; to the other end was glued the moving mirror of the interferometer. When the bar lengthens by $\Delta L$, the mirror moves by $\Delta L$ and the path of the beam that reaches it changes by $2\Delta L$, because light travels that stretch there and back. Each fringe that passes in front of the detector therefore corresponds to a displacement of half a wavelength. Lunardi used a helium-neon laser of 632.8 nanometres: one fringe for every 316.4 nanometres of lengthening. By counting $N$ fringes,

$$\Delta L = N\,\frac{\lambda}{2}.$$

The coefficient of linear expansion $\alpha$ is obtained from $\Delta L = \alpha L_0 \Delta T$, where $L_0$ is the initial length and $\Delta T$ the change in temperature.

## The data {#dati}

Lunardi heated the bar slowly from −40 °C to +80 °C and noted the cumulative count of the fringes every twenty degrees. Beside the 60 °C line the log bears a note in pencil: “impact near the camp, the signal jumps for a few seconds”.

| Temperature (°C) | Fringes counted from −40 °C |
|---|---|
| −40 | 0 |
| −20 | 108 |
| 0 | 218 |
| 20 | 325 |
| 40 | 436 |
| 60 | 503 |
| 80 | 613 |

## The increments {#incrementi}

The first step of the analysis is to calculate how many fringes pass in each interval of twenty degrees: 108, 110, 107, 111, 67 and 110. Five increments lie between 107 and 111, with a mean of 109.2; one is 67, and it is that of the interval in which the impact fell. The vibration of the ground made the mirror oscillate and blurred the fringes, and the counter lost about 42 of them. Since the count is cumulative, the error is carried into all the lines that follow: the value at 80 °C is wrong by the same amount, while the increment between 60 and 80 °C is correct. The most reasonable correction replaces the wrong increment with the mean of the other five, and brings the total back to about 655 fringes.

## The coefficient {#coefficiente}

With 655 fringes in 120 degrees the total lengthening is $655 \times 316.4 \text{ nm} \approx 207$ micrometres, and

$$\alpha = \frac{\Delta L}{L_0 \Delta T} = \frac{207 \times 10^{-6}}{0.200 \times 120} \approx 8.6 \times 10^{-6}\ \text{K}^{-1}.$$

The comparison with tables of materials is telling. Ordinary steel has a coefficient of about $12 \times 10^{-6}$ per kelvin, aluminium of about $23 \times 10^{-6}$, copper of about $17 \times 10^{-6}$, the invar alloy of about $1.2 \times 10^{-6}$; titanium comes in at around $8.6 \times 10^{-6}$. The expedition’s beams were therefore made of titanium or of one of its alloys, a sensible choice for light structures that have to bear large swings of temperature.

## A coefficient that grows {#cresce}

When the data are divided into two halves a detail emerges. Between −40 and 20 °C 325 fringes pass, that is 5.42 fringes per degree; between 20 and 80 °C, with the correction, about 330 pass, that is 5.50 per degree. The coefficient grows slightly with temperature, from about $8.57$ to about $8.70 \times 10^{-6}$ per kelvin, as happens in almost all metals. The difference is five fringes in more than three hundred, and Lunardi’s count is reliable to within one or two fringes per interval: the signal is weak, and before drawing conclusions from it the measurement ought to be repeated.

## The hidden errors {#sistematici}

The count of the fringes is only one of the sources of error. The second is the thermometer. The heater warmed the box from the outside, and the centre of the bar followed the temperature with a certain delay: if Lunardi had read the thermometer while the bar was still colder, he would have attributed to each temperature too small a lengthening. The log says that he heated by twenty degrees in an hour and waited half an hour before each reading; with a bar a few millimetres in section, half an hour is enough for the temperature to even out. The third source is the base. Lunardi fixed the bar and the beam splitter to the same block of silica, so that the expansion of the base, already fifteen times smaller than that of titanium, would move the two arms together without changing the path difference. The fourth source, which on Earth would be the most troublesome, is missing here. In air the wavelength of the laser changes with the refractive index, which depends on temperature and pressure; in the expedition’s box, empty of air like every place in the open on the planet, the wavelength was the nominal one.

## What it says about the beams {#travi}

A titanium beam ten metres long that goes from −40 °C to +80 °C lengthens by about $8.6 \times 10^{-6} \times 10 \times 120 \approx 10$ millimetres. The joints of the colony’s living modules are designed with a play of a few centimetres for this very reason, and the seals between one dome and the next are elastic. The same measurement, repeated today by the colony on the new alloys from the mine, is made with Lunardi’s own method, with an electronic counter that follows the fringes even when the ground is vibrating.

## Summary {#riassunto}

The log of the first expedition measures the expansion of a 200 mm bar by counting the fringes of a Michelson interferometer: each fringe corresponds to half a wavelength, 316.4 nm with the helium-neon laser. The increments every twenty degrees reveal a count lost during an impact, which is corrected with the mean of the others. With about 655 fringes in 120 degrees the coefficient is about $8.6 \times 10^{-6}$ per kelvin, that of titanium, and it grows slightly with temperature. A beam of ten metres lengthens by about a centimetre between night and day.

## Check questions {#controllo}

::: esercizio One fringe too many [base]
By how much does the estimate of $\Delta L$ change if the total count is wrong by a single fringe?
>>> soluzione
By half a wavelength, 316.4 nm, that is about 0.15% of the total lengthening of 207 µm.
:::

::: esercizio The aluminium bar [medio]
How many fringes would Lunardi have counted, over the same temperature interval, with an aluminium bar of 200 mm?
>>> soluzione
$\Delta L = 23 \times 10^{-6} \times 0.200 \times 120 \approx 552$ µm, and $N = 2\Delta L/\lambda = 2 \times 552 \times 10^{-6}/632.8 \times 10^{-9} \approx 1745$ fringes.
:::

::: esercizio The alternative correction [avanzato]
Instead of the mean of the other five increments, one could use the mean of the two neighbouring increments, 111 and 110. By how much does $\alpha$ change, and which choice is easier to defend?
>>> soluzione
With 110.5 in place of 109.2 the total goes up from about 655.2 to about 656.5 fringes, and $\alpha$ changes by about 0.2%, much less than the uncertainty of the count. Using the neighbours takes account of the growth of the coefficient with temperature, so it is slightly easier to defend; the difference between the two choices is in any case negligible.
:::
