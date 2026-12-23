---
id: m13
titolo: The argon of another sky
sottotitolo: Case of a potassium-argon date that gave a basalt dyke an age ten times greater than the true one, discovered in the abandoned mine because the dyke came out older than the rock it crosses, to understand how the argon of the air is corrected for and why every planet has its own
tipo: caso
livello: applica
minuti: 35
luogo: sito:miniera-abbandonata
concetti: radiometric dating; beta decay and neutrinos; decay law and half-life
fonti: Book of the galaxy, chapter “Nuclei, decays and dating”, paragraphs “Radiometric dating” and “Common mistakes”; for the argon of Mars, P. R. Mahaffy and collaborators, Science 341, 263, 2013; the story of the mine is invented
c-y1: 123*365.25/year
c-y2: 12*365.25/year
---
## The black dyke {#filone}

The Nene mine was abandoned eight years ago, when the seam of silicates for glass and semiconductors ran out. The tanks, the containers and the machines remain. In the main tunnel the pale pegmatite, from which quartz was extracted, is cut by a dyke of dark basalt, half a metre wide, that rises almost vertically from beneath the floor to the ceiling. A dyke of this kind forms when magma rises along a fracture of a rock that is already solid and cools there: it must therefore be younger than the rock it crosses. This is one of the oldest principles of geology, that of cross-cutting relationships.

Two years ago Ruggiero Ginestra, a young technician of the laboratory of {{colonia}}, was given the task of dating both rocks. The zircons of the pegmatite gave with uranium and lead an age of 85 million years. The basalt, poor in zircons, was dated with potassium and argon, and the result was about 123 million years. The dyke would have been older than the rock into which it had forced its way.

## The method {#metodo}

Viviana Castelbarco goes back over the case with Arnaldo Sabatini, to explain to him where the error lay. Potassium-40 decays with a half-life of 1.25 billion years; about one time in nine it becomes argon-40, by electron capture, and the other times calcium-40, by beta decay. When a basalt is molten, the argon, a noble gas, escapes; when the basalt solidifies, the crystals hold back the argon produced from that moment on. By measuring the potassium and the radiogenic argon-40 one works out the time that has passed since solidification.

There is, however, a complication. Every rock exposed to the air, or formed in contact with it, also contains a little atmospheric argon, which does not come from the decay of its potassium. To remove it one measures argon-36, an isotope that no decay produces in appreciable quantity and that in the rock comes only from the air, and subtracts the atmospheric argon-40 that goes with it:
$$^{40}\mathrm{Ar}_{\rm rad}={}^{40}\mathrm{Ar}_{\rm tot}-R_{\rm air}\cdot{}^{36}\mathrm{Ar},$$
where $R_{\rm air}$ is the ratio between argon-40 and argon-36 in the atmosphere. On Earth it is almost three hundred, and it appears in every manual.

## The error {#errore}

Ruggiero had used the value in the manual, which describes the atmosphere of the Earth. The ratio between argon-40 and argon-36 of an atmosphere depends on the history of the planet: argon-36 is primordial, inherited from the cloud from which the system was born, while argon-40 accumulates over time, coming out of the rocks in which potassium decays. On Mars the Curiosity rover measured a ratio of about 1900; on Venus it is about 1. When the colony finally measured the planet’s air, it found a ratio of about 1500.

With the Earth’s ratio, Ruggiero had subtracted too little atmospheric argon. In the basalt of the dyke the argon of the air was much more abundant than the radiogenic one, and even a proportionally small error on the atmospheric argon became enormous on the radiogenic argon. The numbers, reconstructed by Viviana, for a gram of basalt with 1% of potassium, are these: about $1.0\cdot10^{11}$ atoms of argon-36 and $1.63\cdot10^{14}$ atoms of argon-40 in all. With the ratio 296 there were $1.33\cdot10^{14}$ atoms left to be attributed to decay, and an age of 123 million years; with the ratio 1500 there are $1.3\cdot10^{13}$ left, ten times fewer, and an age of 12 million years. In the planet’s calendar the true age is about {{y2|0}} million local years, and the wrong one counted about {{y1|0}} of them.

## The check that worked {#controllo-geologico}

Viviana stresses that the error was discovered thanks to an independent check, the geometry of the rocks. The dyke had to be younger than the pegmatite, and the laboratory’s result said it was older. Ruggiero kept the age to himself and went looking for the cause. He repeated the measurement on a second sample, obtained the same result, and understood that the error lay in the calculation, and the sample was innocent. From there he came to the atmospheric correction, and to the discovery that nobody, until then, had carefully measured the argon in the planet’s air.

There is a way of avoiding the hypothesis altogether. Several minerals of the same basalt, with different quantities of potassium, are measured, and the ratio between argon-40 and argon-36 and that between potassium-40 and argon-36 are plotted on a graph. The points fall on an isochron, whose intercept gives the initial ratio of the trapped argon, whatever it may be. Done again in this way, the dating of the dyke gave 12 million years and an intercept close to 1500, in agreement with the measurement of the air.

## An error with a precedent {#precedente}

Arnaldo asks whether similar errors happen on Earth. Viviana answers that the problem of excess argon has been known for decades. At the end of the 1960s John Funkhouser and John Naughton dated with potassium and argon the inclusions of deep rock dragged to the surface by a flow of the Hualalai volcano, in Hawaii, erupted in 1800 and 1801, and found apparent ages of hundreds of millions of years. The inclusions contained bubbles of fluid with deep argon, rich in argon-40, which did not come from their potassium. The lesson is the same: a potassium-argon date measures all the argon-40 that the sample contains, and it is up to the geochronologist to tell the part born from decay from the part that arrived in another way.

Ruggiero, Viviana concludes, then wrote the procedure that the laboratory uses today: every date goes together with a geological check, and every correction uses the planet’s own measurements, and leaves aside those of a manual written elsewhere.

## Check questions {#controllo}

::: esercizio The correction [base]
In a sample there are $2.0\times10^{11}$ atoms of argon-36 and $4.0\times10^{14}$ atoms of argon-40. How much radiogenic argon-40 does one obtain with the atmospheric ratio 296? And with 1500?
>>> soluzione
With 296, $4.0\times10^{14}-296\times2.0\times10^{11}\approx3.41\times10^{14}$. With 1500, $4.0\times10^{14}-3.0\times10^{14}=1.0\times10^{14}$: more than three times less.
:::

::: esercizio The argon branch [medio]
Potassium-40 has a total decay constant of $5.54\times10^{-10}$ per year, of which $0.58\times10^{-10}$ towards argon. What fraction of the decays produces argon? What is the half-life?
>>> soluzione
The fraction is $0.58/5.54\approx0.105$, about one in nine or ten. $T_{1/2}=0.693/5.54\times10^{-10}\approx1.25\times10^9$ years.
:::

::: esercizio The dyke and the pegmatite [base]
A basalt dyke crosses a pegmatite dated to 85 million years. What ages are possible for the dyke? What does one conclude from an age of 123 million years?
>>> soluzione
The dyke must be less than 85 million years old. An age of 123 million years is impossible, and points to an error in the measurement or in the calculation.
:::
