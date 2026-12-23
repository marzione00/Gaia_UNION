---
id: m05
titolo: The neon of the regolith
sottotitolo: Five successive heatings of a dust sample, the ratios between the isotopes of neon and the part that comes from the star
tipo: dati
livello: applica
minuti: 40
luogo: sito:sonda
concetti: isotopes; isotopic abundance; mass spectrometry; isotopes as tracers; isotopic fractionation; average atomic mass
fonti: V. S. Heber et al., Isotopic mass fractionation of solar wind. Evidence from fast and slow solar wind collected by the Genesis mission, The Astrophysical Journal 759 (2012) 121; R. Wieler, Noble gases in the solar system, Reviews in Mineralogy and Geochemistry 47 (2002) 21-70; Book of the galaxy, chapter “Atoms, isotopes and average mass”, paragraph “The mass spectrometer”
c-a1: 5.2
c-a2: 8.9
c-a3: 4.1
c-a4: 1.6
c-a5: 0.9
c-tot: a1+a2+a3+a4+a5
c-cos: a1*0.01+a2*0.04+a3*0.17+a4*0.52+a5*0.87
c-pcos: cos/tot*100
c-r1: 13.65
c-r2: 13.26
c-r3: 11.57
c-r4: 7.03
c-r5: 2.49
c-rb: (a1*r1+a2*r2+a3*r3+a4*r4+a5*r5)/tot
c-f3: (13.78-r3)/(13.78-0.80)*100
c-fsw: 1/a^2
---
## The sample and the method {#metodo}

The diary of the laboratory of {{colonia}} records the analysis of a regolith sample collected beside the measuring probe installed a few kilometres from the dome. The sample is a fine dust, with grains of a few tens of micrometres. Ingrid Solheim weighed out a few milligrams of it, shut them in a small crucible connected to the mass spectrometer and heated them in steps: 400, 600, 800, 1000 and 1200 degrees. At every step the gases released by the sample were purified, the heavier noble gases were held back on a cold surface, and the neon was measured.

The method of stepwise heating exploits a physical difference between the two possible origins of the neon in the grains. The neon carried by the wind of the star was driven into the outermost layers of the grains, a few tenths of a micrometre deep, in a lattice damaged by the very impacts of the ions: it comes out at relatively low temperatures. The neon produced by cosmic rays was formed instead inside the grains, by nuclear reactions on the magnesium, silicon and aluminium of the minerals, and is distributed throughout the intact crystal lattice: it comes out only at high temperatures, when the mineral begins to melt.

## The data {#dati}

| Step | Neon-22 released (arbitrary units) | $^{20}\mathrm{Ne}/^{22}\mathrm{Ne}$ | $^{21}\mathrm{Ne}/^{22}\mathrm{Ne}$ |
|---|---:|---:|---:|
| 400 °C | {{a1|1}} | {{r1|2}} | 0.041 |
| 600 °C | {{a2|1}} | {{r2|2}} | 0.066 |
| 800 °C | {{a3|1}} | {{r3|2}} | 0.172 |
| 1000 °C | {{a4|1}} | {{r4|2}} | 0.458 |
| 1200 °C | {{a5|1}} | {{r5|2}} | 0.744 |

The quantity of neon-22 is given in arbitrary units, proportional to the number of atoms, because for the interpretation it is the proportions that count. For comparison, three reference compositions are needed. The neon of the solar wind, measured by the Genesis mission, which collected samples of it in orbit between 2001 and 2004, has a ratio $^{20}\mathrm{Ne}/^{22}\mathrm{Ne}$ of about 13.78 and a ratio $^{21}\mathrm{Ne}/^{22}\mathrm{Ne}$ of about 0.033. The neon produced by cosmic rays in rocks has very different ratios, both close to 0.8 or 0.9. The neon of the Earth’s air has ratios of about 9.8 and 0.029. The star of {{pianeta}} is a yellow dwarf similar to the Sun, and the laboratory adopts the solar composition for its wind.

## Reading the data {#lettura}

The first step releases neon with ratios close to those of the stellar wind. As the temperature rises the ratio between neon-20 and neon-22 decreases and that between neon-21 and neon-22 increases, up to the last step, where the ratios approach the cosmogenic ones. In a graph that plots $^{20}\mathrm{Ne}/^{22}\mathrm{Ne}$ against $^{21}\mathrm{Ne}/^{22}\mathrm{Ne}$, the five points lie almost on a straight line joining the point of the stellar wind to the cosmogenic one. It is the behaviour expected for a mixture of two components: every step contains a part of one and a part of the other, in proportions that change with the temperature.

The position of a point on the line says what part of its neon-22 is cosmogenic. For the third step, with a ratio of 11.57, the fraction of cosmogenic neon-22 is

$$f = \frac{13.78 - 11.57}{13.78 - 0.80} \approx {{f3|0}}\% .$$

Repeating the calculation for all the steps and weighting by the quantities released, the cosmogenic neon-22 comes out at about {{pcos|0}}% of the total; the rest comes from the star. The average ratio between neon-20 and neon-22 of the whole sample, obtained by weighting each step by its quantity of neon-22, is {{rb|2}}.

## What is learned {#significato}

The most interesting figure for Kofi Mensah, the geologist, is the quantity of cosmogenic neon. Since cosmic rays produce neon-21 and neon-22 in minerals at a known rate, which depends on the composition of the mineral and on the depth, the quantity accumulated says how long the sample has been within the first metre of ground. The interesting figure for Ingrid is instead the quantity of stellar neon, which depends on the time of direct exposure of the surface of the grains to the wind of the star. On {{pianeta}} this wind is about {{fsw|1}} times more intense than at the Earth’s distance from the Sun, and the grains become saturated with stellar gas faster than lunar grains.

The table also shows a use of isotopic abundances that goes beyond the average atomic mass. The average mass of the neon of this sample, calculated with the abundances of the first step, would be slightly different from that of the neon on Earth, but for the colony’s chemists the difference is irrelevant. For geologists, on the contrary, it is the very small differences between the isotopic ratios that contain the information.

## Precautions {#cautele}

Ingrid lists three cautions in the diary. The first concerns interferences: at mass 20 the spectrometer also receives doubly ionised argon-40 and the occasional water molecule with oxygen-18, at mass 22 doubly ionised carbon dioxide. All of them must be measured and subtracted, or removed before the analysis. The second concerns contamination: the air of the domes contains traces of neon with ratios close to those on Earth, and every leak in the purification line adds to the sample neon with a ratio of 9.8, which would shift the points off the line. This is why before every analysis a blank is measured, that is the gas collected with the empty crucible at the same temperature. The third concerns fractionation: during diffusion out of the grain the light isotopes are slightly faster, and the first steps may come out slightly enriched in neon-20. The effect is small compared with the differences between the components, but it limits the precision with which the composition of the stellar wind is reconstructed.

## Check questions {#controllo}

::: esercizio The step at 1000 degrees [base]
Using the formula from the reading of the data, work out the fraction of cosmogenic neon-22 in the step at 1000 degrees.
>>> soluzione
$f = (13.78 - 7.03)/(13.78 - 0.80) \approx 0.52$, that is about 52%. The step contains about half stellar neon and half cosmogenic neon.
:::

::: esercizio A point off the line [medio]
In another analysis a step gives $^{20}\mathrm{Ne}/^{22}\mathrm{Ne} = 10.5$ and $^{21}\mathrm{Ne}/^{22}\mathrm{Ne} = 0.030$, a point far from the line between the two components. Which explanation is most likely?
>>> soluzione
The point is close to the composition of the Earth’s air, 9.8 and 0.029. The most likely explanation is contamination with the air of the domes, to be verified with the blank and with a check on the seals of the line.
:::
