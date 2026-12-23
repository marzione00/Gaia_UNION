---
id: m05
titolo: The dice and coloured sheets of the Neri lighthouse
sottotitolo: A laboratory in two parts with material recovered from a collapsed lighthouse; a hundred and twenty dice that decay at every throw, with the half-life, the line of the logarithms and the binomial fluctuations, and a photodiode that measures light through sheets of coloured plastic, with the absorbance that grows by a constant step and the correction for the dark current
tipo: laboratorio
livello: applica
minuti: 50
luogo: sito:faro
concetti: first-order kinetics and half-life; Beer–Lambert law and absorbance; calibration line and uncertainty; microstates, multiplicity and entropy
fonti: Matematica di base, course book, advanced topic P11 “Scala, energia, equilibrio e trasformazioni”, paragraphs “La stessa frazione in tempi uguali”, “Una misura di luce diventa una concentrazione” and “Calibrazione, interpolazione e incertezza”; the class’s results are invented
---
## Material from a collapsed lighthouse {#faro}

The Neri lighthouse guided the ships of the first expedition towards the place where the colony {{colonia}} would arise. Since the colony switched on one of its own, the old lighthouse has been left without maintenance, and sixteen years ago the tower collapsed; it is about 2.2 kilometres from the base, a distance that a radio signal covers in little more than seven microseconds. Bonifacio Brugnoli has recovered from it a box of dice used by the technicians to pass the time during their shifts and the photodiode that monitored the signal lamp. Tecla Pedrazzini uses them for a laboratory on the exponential law, which appears in two different phenomena: a set of objects that is reduced by a fixed fraction at every step, and light that crosses equal layers of material.

## First part: the dice that decay {#dadi}

Every group receives a hundred and twenty dice. The rule is simple: all are thrown together, those that show a six are removed, those left are counted and the step is repeated with these. Every die, at every throw, has a probability of one sixth of being removed, independently of the others and of how many throws it has already survived. It is the same model as that of ideal radioactive decay, in which every nucleus has a fixed probability of decaying per unit of time, whatever its age.

After $n$ throws, the mean number of dice left is $N_0(5/6)^n$. Written with the exponential, $N_0e^{-kn}$ with $k=\ln(6/5)\approx0.182$ per throw, and the half-life is
$$n_{1/2}=\frac{\ln2}{\ln(6/5)}\approx3.80\ \text{throws}.$$
The dice left are halved every three throws and four fifths, whatever the throw from which we begin to count.

## The counts of one group {#conteggi}

Arcangelo Iacobelli’s group records these numbers of dice left, from throw zero to the tenth:

| throw | 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 |
|---|---|---|---|---|---|---|---|---|---|---|---|
| dice | 120 | 98 | 83 | 71 | 58 | 50 | 41 | 35 | 27 | 22 | 19 |

The mean prediction is 120, 100, 83.3, 69.4, 57.9, 48.2, 40.2, 33.5, 27.9, 23.3, 19.4. The counts oscillate around these values, now above now below. To estimate $k$ from the data, the group works out the natural logarithms of the counts and fits a line: the slope turns out to be $-0.185$ per throw, against the $-0.182$ predicted, and the half-life estimated is 3.75 throws. Tecla asks the class to compare the groups: the slopes go from $-0.17$ to $-0.20$, and the mean of the six groups is $-0.183$.

Arcangelo wonders how much the counts should oscillate. After five throws each die is still in play with probability $p=(5/6)^5\approx0.402$, independently of the others, so the number left is a binomial variable with mean $120\,p\approx48.2$ and standard deviation $\sqrt{120\,p(1-p)}\approx5.4$. The group’s count of 50 is a third of a standard deviation from the mean; a count of 40 or of 56 would still be entirely normal. The exponential curve describes the mean value, and a single experiment differs from it by fluctuations whose relative weight decreases when the dice are many. With a hundred and twenty dice the relative fluctuation at the fifth throw is about eleven per cent; with twelve thousand dice it would be ten times smaller. A sample of radioactive material contains an enormous number of nuclei, and for this reason its decay appears as regular as the curve.

## A variant with two faces {#variante}

A second round uses a different rule: the dice that show a five or a six are removed, with probability one third at every throw. The constant becomes $k=\ln(3/2)\approx0.405$, and the half-life falls to $\ln2/\ln1.5\approx1.71$ throws. Arcangelo observes that the probability per throw has doubled, while the half-life has been reduced to less than half: $k$ and the probability per throw coincide only when the probability is small, because $\ln\frac1{1-q}\approx q$ for $q$ close to zero.

## Second part: light through the sheets {#fogli}

The photodiode of the lighthouse produces a current proportional to the light that strikes it, read by an ammeter in arbitrary units. Bonifacio mounts it in front of a lamp, and between the two the class inserts, one after another, identical sheets of red plastic. The readings, from zero to six sheets, are

| sheets | 0 | 1 | 2 | 3 | 4 | 5 | 6 |
|---|---|---|---|---|---|---|---|
| reading | 1000 | 809 | 655 | 531 | 434 | 354 | 292 |

If every sheet lets through the same fraction of the light that strikes it, the light after $n$ sheets is $I_0T^n$, and the absorbance $\log_{10}(I_0/I)$ grows by a constant step at every sheet, as the Beer–Lambert law predicts for successive layers. The class works out the absorbances from the readings: 0; 0.092; 0.184; 0.275; 0.363; 0.451; 0.535. The steps are 0.092, 0.092, 0.091, 0.088, 0.088, 0.084: instead of staying constant, they decrease.

Bonifacio explains the problem. The photodiode, even in the dark, produces a small current, and the instrument reads 40 units with the lamp off. That current is added to every reading and is the same with any number of sheets; it has to be subtracted before the logarithm is calculated, as the intercept of the calibration line represented the contribution of the background. With the corrected readings, $I-40$, the absorbances become 0; 0.096; 0.193; 0.291; 0.387; 0.485; 0.581, and the steps oscillate between 0.096 and 0.099. The least-squares line has slope 0.0969 per sheet, that is a transmittance of $10^{-0.0969}\approx0.80$: every sheet lets 80 per cent of the light through. The effect of the dark current is stronger where there is little light, because there a constant contribution weighs more in proportion.

## What the two parts have in common {#confronto}

Tecla asks the class to compare the two experiments. In both a quantity is reduced by a fixed fraction at every step, and the logarithm turns the curve into a straight line. The differences are instructive. The dice are few, and random fluctuations are visible; light is made of an enormous number of photons, and the readings of the photodiode are regular, while the main error is systematic, the dark current. A random fluctuation is reduced by repeating the measurement and taking the mean; a systematic error stays the same at every repetition, and is eliminated only by recognising its cause.

## To work on the measurements again {#esercizi}

::: esercizio Eight-sided dice [base]
The experiment is repeated with eight-sided dice, removing those that show an eight. What is the half-life in throws?
>>> soluzione
The probability of staying in play is $7/8$ at every throw, so $n_{1/2}=\ln2/\ln(8/7)\approx5.19$ throws.
:::

::: esercizio The count after eight throws [medio]
With 120 six-sided dice, work out the mean and the standard deviation of the number of dice left after eight throws, and judge the group’s count of 27.
>>> soluzione
The probability of being left after eight throws is $(5/6)^8\approx0.233$; the mean is about 27.9 and the standard deviation $\sqrt{120\cdot0.233\cdot0.767}\approx4.6$. The count of 27 is less than a fifth of a standard deviation from the mean.
:::

::: esercizio The dark current forgotten [medio]
With six sheets the reading is 292 and the dark current 40. Work out the absorbance of the six sheets with and without the correction and the relative error made by forgetting it.
>>> soluzione
Without the correction $\log_{10}(1000/292)\approx0.535$; with the correction $\log_{10}(960/252)\approx0.581$. Forgetting the dark current underestimates the absorbance by about 8 per cent, and the error would grow with more sheets.
:::
