---
id: m06
titolo: How many inhabitants on the stromatolites
sottotitolo: [sottotitolo] An estimate of the number of small animals that graze on the microbial mats of the domes along a shore, starting from six sampling squares; the mean of the counts, the estimated surface of the domes, the spread that decides the margin of the estimate and the random choice of the squares that avoids a biased sample
tipo: stima
livello: applica
minuti: 35
luogo: raro:stromatoliti
concetti: mean, median and mode; variance and standard deviation; conclusions proportionate to the data; classical probability
fonti: [fonti] Matematica di base, course book, chapter “Combinatoria, probabilità e statistica”, paragraphs “Raccolta e rappresentazione dei dati”, “Centro e dispersione” and “Scegliere una conclusione proporzionata ai dati”; the counts are invented
---
## [tit] The domes and their inhabitants {#cupole}

The Crustae Fenza are forty layered domes, up to 1.7 metres high, along the shore and partly submerged. They are built by mats of photosynthetic micro-organisms, which grow towards the light, trap grains of sediment and make carbonate precipitate, one layer after another. On the domes that stand out of the water live small shelled animals, a few millimetres long, which graze on the microbial mats. Fiorenza Malatesta, the researcher of the Excubitorium Riva of {{colonia}}, wants to know how many there are, to understand whether they are consuming the mats faster than they grow.

Counting them all is impossible: they are too many, small and scattered over an irregular surface. Annunziata Varchi takes the class to prepare an estimate by sampling.

## [tit] The sampling squares {#quadrati}

The method is simple. A square frame with sides of 20 centimetres is laid on the surface of a dome, the animals inside the frame are counted, this is repeated at other points, and the result is extended to the whole surface. Each square covers $0.2\cdot0.2=0.04$ square metres.

Ippolito Gualandi proposes putting the squares on the domes closest to the walkway, where it is easy to work. Fiorenza stops him: the domes near the walkway are the most trodden on and the most exposed, and they might host fewer animals than the others. A sample chosen for convenience risks being biased, and increasing the number of squares in the same place does not correct the defect. The class numbers the forty domes, wholly or partly out of the water, draws six numbers by lot, and on each dome drawn also chooses by lot the position of the frame, throwing a die for the sector. Every point of the domes thus has the same probability of being chosen.

## [tit] The counts {#conteggi}

In the six squares the class counts 12, 8, 15, 10, 9 and 14 animals. The mean is $68/6\approx11.3$ animals per square, that is about $11.3/0.04\approx283$ animals per square metre.

For the surface of the domes Fiorenza uses a simple model. The domes resemble hemispheres, and for their typical size a radius of 0.8 metres is a good average. The surface of a hemisphere is $2\pi r^2$, about 4 square metres per dome, and for forty domes about 160 square metres. The estimate is
$$283\cdot160\approx45{,}000\ \text{animals}.$$

## [tit] How reliable it is {#affidabilita}

Annunziata asks the class to look at the spread of the counts. The values go from 8 to 15, with a standard deviation of about 2.6 animals per square, almost a quarter of the mean. If the six squares had all fallen on the poorest points, the estimate would have dropped towards 32,000; on the richest points it would have risen towards 60,000. These are extreme and unlikely cases, because the mean of six counts varies much less than a single count, but they show that the figure of 45,000 has to be accompanied by a margin. With the tools of inferential statistics, which the class will meet later, the margin can be calculated precisely; for now Fiorenza writes “between about 40,000 and 50,000”.

Ippolito asks which part of the estimate is the most uncertain. Fiorenza points to the surface: the mean radius of 0.8 metres is an assessment by eye, and an error of 10% in the radius becomes an error of 21% in the surface, because the surface depends on the square of the radius. The domes, moreover, depart from the hemisphere, and the submerged parts perhaps host other animals, or none. The uncertainty about the model of the surface weighs as much as that of the counts.

## [tit] A second method: marking and recapturing {#ricattura}

To check the estimate the class proposes a method that biologists use for animal populations. Some animals are captured, marked with a harmless sign and released; after a few days a second group is captured and the marked ones are counted. If the marked animals have mixed with the others, their fraction in the second group should be close to their fraction in the whole population. Calling $M$ the marked ones, $C$ those captured the second time and $R$ the marked ones found again among these, the estimate of the population is
$$N\approx\frac{M\,C}{R}.$$
Fiorenza makes a trial: she marks 900 animals on different domes, and a week later she collects 1000, among them 20 marked. The estimate is $900\cdot1000/20=45{,}000$, close to that of the squares. With 15 or 25 marked animals found again the estimate would have been 60,000 or 36,000: the method is very sensitive to the small number $R$. It works if no animal is born, dies or moves between the two captures, if the marks stay visible and if the marked animals let themselves be captured like the others. Two methods with different hypotheses that give similar results make the estimate more credible than either of the two taken alone.

## [tit] An estimate to be compared {#confronto}

The estimate becomes useful when it is compared with another quantity. Fiorenza has measured in the laboratory that an animal grazes on average about two square millimetres of microbial mat a day. Forty-five thousand animals therefore consume about $45{,}000\cdot2=90{,}000$ square millimetres a day, that is 0.09 square metres, out of 160 square metres of surface: less than a thousandth a day. The microbial mats grow back in a few weeks, and the consumption is sustainable even if the estimate were wrong by a factor of two.

Annunziata stresses the form of the conclusion. Fiorenza avoids stating that the animals are exactly 45,000, or that their number will stay the same, and maintains only that, with the data collected and with a wide margin, their consumption is much lower than the growth of the mats. The conclusion is proportionate to the data, and it would remain valid even with a large error in the estimate.

## What remains {#bilancio}

An estimate by sampling counts in some squares and extends the result to the total surface; the squares have to be chosen at random, because a sample chosen for convenience may be biased, and increasing the measurements in the same place does not correct the bias. The mean of the counts gives the density, the standard deviation indicates how much the counts vary, and therefore how uncertain the estimate is. The model of the surface brings uncertainty too, amplified when a quantity enters squared. A conclusion proportionate to the data compares the estimate with another quantity and stands even if the estimate is imprecise. Fiorenza will repeat the sampling in six months’ time, with six new squares drawn by lot.

## Check questions {#controllo}

::: esercizio [blocco] A different density [medio]
If the six squares had given 6, 9, 7, 8, 5 and 7 animals, what would be the estimate of the total with the same surface?
>>> soluzione
Mean $42/6=7$ per square, that is $7/0.04=175$ per square metre; total about $175\cdot160=28{,}000$.
:::

::: esercizio [blocco] The radius of the domes [medio]
If the mean radius of the domes were 0.9 metres instead of 0.8, by how much would the estimated surface change?
>>> soluzione
The surface grows like the square of the radius: $(0.9/0.8)^2\approx1.27$, that is about 27% more, about 204 square metres.
:::

::: esercizio [blocco] A sample by lot [medio]
Six domes out of 40 are drawn by lot. What is the probability that a given dome, the one near the walkway, is among those drawn?
>>> soluzione
The groups of 6 that contain it are $\binom{39}5$, all the groups $\binom{40}6$. The ratio is $6/40=0.15$: every dome has the same probability of being chosen.
:::
