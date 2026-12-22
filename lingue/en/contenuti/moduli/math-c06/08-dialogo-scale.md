---
id: m08
titolo: A misleading scale?
sottotitolo: [sottotitolo] A dialogue at the weather station on the advantages and traps of logarithmic scales
tipo: dialogo
livello: applica
minuti: 25
luogo: sito:stazione
concetti: logarithmic scales (decibels, magnitudes, pH); semi-logarithmic graphs; definition of logarithm; properties of logarithms
fonti: [fonti] Matematica di base, course book; Book of the galaxy, chapter “Acids, bases and pH”, section on the pH scale; the characters are invented
c-db: 10*log10(1000)
c-m3: 10^(6-3)
c-e3: 10^(1.5*3)
---
## The scene {#scena}

In the weather station of the area, during a sandstorm that prevents them from going out, the supply officer Amira Selassié and the geologist Pavel Okonkwo are waiting for the wind to drop. The graphs of the sensors run across the station’s screen: the pressure, the dust in the air, the vibrations of the ground. One of the graphs has a vertical axis with the marks 1, 10, 100, 1000 equally spaced. The dialogue that follows starts from there. The reader is invited to judge every argument.

## The dialogue {#dialogo}

**Amira.** Here is a graph I cannot stand. The axis goes from 1 to 1000, but 10 and 100 are at the same distance as 100 and 1000. So a difference of 900 looks the same as one of 90. It is a way of making big things look small.

**Pavel.** It is a graph of the concentration of dust. On calm days it is a few units, in storms it reaches thousands. On a normal axis the calm days would be squashed at the bottom, all equal to zero. On this axis you see both.

**Amira.** But I also see a storm that looks just three times as high as a calm day, when in reality there is a thousand times as much dust.

**Pavel.** That is true, if you read it like a normal axis. The trick is to read distances as ratios. Each mark is a factor of ten. A storm that stands three marks above a calm day has a thousand times its dust. It is the same principle as logarithms: multiplications become equal shifts.

**Amira.** And what about those who don’t know?

**Pavel.** Those who don’t know read it wrongly. It is a real risk: logarithmic scales work only if the person reading them recognises them. This is why a good graph states it in the caption, and the marks carry the true values instead of their logarithms.

**Amira.** Then let us take another scale. The colony’s seismologist says that yesterday’s tremor was of magnitude 6 and last week’s of magnitude 3. So yesterday it shook twice as much.

**Pavel.** No, and it is the most common mistake with these scales. The magnitude of earthquakes is the decimal logarithm of the amplitude of the recorded oscillations, with some corrections. Three units of difference mean an amplitude {{m3|0}} times greater. And the energy released grows even faster: about thirty-two times for each unit, so three units are a factor of about thirty thousand.

**Amira.** Thirty thousand times. And the number has gone only from 3 to 6. This confirms what I was saying: the scale hides the differences.

**Pavel.** The scale compresses the differences; that is its purpose. Earthquakes go from imperceptible tremors to catastrophic events, with energies that differ by tens of orders of magnitude. A linear scale would have numbers with twenty digits. The price to pay is that we have to remember that each unit is a factor.

**Amira.** Let us try with another one. The noise of the greenhouse pumps is measured in decibels. If the new pump makes 30 decibels more than the old one, is it thirty times as noisy?

**Pavel.** Every ten decibels correspond to a factor of ten in the intensity of the sound. Thirty decibels more are a factor of a thousand in intensity: $10\log_{10}1000 = {{db|0}}$ decibels. But here there is a detail that will prove you partly right. The human ear perceives intensity more or less logarithmically: a sound ten times as intense is perceived as about twice as loud, far less than ten times. So the decibel scale, besides being convenient, is close to the way we hear.

**Amira.** So sometimes the logarithm describes things as we perceive them. But what about the dust and the earthquakes?

**Pavel.** With the dust what counts is how much of it you breathe, and there the factor of a thousand is real. With earthquakes what counts is the energy, and there the factor of thirty thousand is real. In those cases the logarithmic scale is a tool for calculation more than a description of perception.

**Amira.** One last objection. On your graph the zero is missing. Are there no days without dust?

**Pavel.** Excellent remark. On a logarithmic axis zero is ruled out, because the logarithm of zero does not exist, and on approaching zero the graph goes down without end. A day with exactly no dust cannot be represented, nor can a negative value. For data that can vanish logarithmic scales should not be used, or else we shift the zero by adding a constant and say so.

## [tit] The verdict {#giudizio}

The dialogue contains correct statements, wrong statements and statements that are only partly correct. Here is a possible assessment.

1. **“The scale makes big things look small” (Amira).** Only partly correct. The logarithmic scale compresses large differences, and it is a risk for those who do not recognise it; but it makes legible, on the same graph, values that differ by many orders of magnitude, which is impossible on a linear scale.
2. **“Distances are read as ratios” (Pavel).** Correct. On a logarithmic axis equal distances correspond to equal ratios: it is the property $\log(ab) = \log a + \log b$.
3. **“Magnitude 6 is twice magnitude 3” (Amira).** Wrong. Each unit of magnitude multiplies the amplitude by ten; three units by a thousand.
4. **“Thirty decibels more are a factor of a thousand” (Pavel).** Correct, for the intensity of the sound.
5. **“The ear perceives more or less logarithmically” (Pavel).** Correct as an approximation: the sensation of loudness grows much more slowly than the physical intensity. The numerical detail, the doubling of the sensation for a factor of ten, is an approximate rule of thumb.
6. **“Zero cannot be placed on a logarithmic axis” (Pavel, on Amira’s objection).** Correct, and Amira’s objection is the sharpest in the dialogue: it identifies a real limit of logarithmic scales.

The dialogue shows that logarithmic scales are a powerful tool with one condition of use: anyone reading them must know that each step is a multiplicative factor. The pH, which the book presents in the chapter on acids and bases, is another scale of this type: a solution at pH 3 has a concentration of hydrogen ions a hundred times greater than one at pH 5.

## Check questions {#controllo}

::: esercizio [blocco] Two marks higher [base]
On a logarithmic axis with marks 1, 10, 100, 1000, a point lies halfway between the marks 10 and 100. Which value does it represent?
>>> soluzione
The value whose logarithm is halfway between 1 and 2, that is $10^{1.5} \approx 31.6$. On a logarithmic axis the midpoint between two values is their geometric mean, $\sqrt{10\cdot 100}$, and the arithmetic mean 55 falls higher up.
:::

::: esercizio [blocco] The pH of the melted ice [medio]
A sample of water obtained by melting the ice from underground has pH 4, the water of the tanks pH 7. How many times higher is the concentration of hydrogen ions in the sample?
>>> soluzione
Three units of pH correspond to a factor $10^3 = 1000$: the sample has a concentration of hydrogen ions a thousand times higher.
:::
