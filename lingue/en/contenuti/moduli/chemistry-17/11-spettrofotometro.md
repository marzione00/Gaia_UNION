---
id: m11
titolo: Following a reaction with light
sottotitolo: How the spectrophotometer at the outpost on {{pianeta}} measures a concentration from the light that a solution absorbs, why the law that governs it makes the measurement continuous and non-destructive, and how a reaction that finishes in a thousandth of a second is followed
tipo: strumento
livello: applica
minuti: 45
luogo: sito:avamposto
concetti: measuring velocity; average velocity and instantaneous velocity; rate constant; first-order reactions; orders of magnitude
fonti: A. Beer, Bestimmung der Absorption des rothen Lichts in farbigen Flüssigkeiten, Annalen der Physik und Chemie 86 (1852) 78-88; D. C. Harris, Quantitative Chemical Analysis, 9th edition, Freeman, 2015, chapters 18 and 19; B. Chance, The accelerated and stopped-flow methods, Journal of the Franklin Institute 229 (1940) 613-640; Book of the galaxy, chapter “Reaction rate”, section “How the rate is measured”
---
## What it is for {#scopo}

In the laboratory of the outpost on {{pianeta}} the instrument most used is a bench spectrophotometer: a source of light, a monochromator that selects one wavelength of it, a holder for the cuvette and a detector. It serves to measure how much light a solution absorbs, and from there the concentration of a coloured substance.

For kinetics it is the ideal instrument, because the measurement is continuous, quick and leaves the solution intact: the same cuvette stays in the beam for the whole reaction, and the graph of the concentration over time builds itself.

## The principle {#principio}

A coloured solution absorbs a fraction of the light that passes through it, and the fraction depends on how many absorbing particles the beam meets. From this follows the law that bears the names of Lambert and Beer:

$$A = \varepsilon\,b\,c ,$$

where $A$ is the absorbance, $\varepsilon$ the molar absorption coefficient, characteristic of the substance and of the wavelength, $b$ the optical path, that is, the thickness crossed, and $c$ the concentration.

The absorbance is defined as the logarithm of the ratio between the light going in and the light coming out: an absorbance of 1 means that a tenth of the light gets through, of 2 that a hundredth does. The logarithmic definition is precisely what makes the absorbance proportional to the concentration.

## An example {#esempio}

Anjali Raghunathan measures a solution of the coloured complex that the laboratory uses as an indicator, with a coefficient of 5500 litres per mole per centimetre at 540 nanometres, in a one-centimetre cuvette.

| Absorbance | Concentration (mol L⁻¹) |
|---|---|
| 0.550 | $1.00 \times 10^{-4}$ |
| 0.275 | $5.00 \times 10^{-5}$ |
| 0.120 | $2.18 \times 10^{-5}$ |

Since the absorbance is proportional to the concentration, the graph of the logarithm of the absorbance against time has the same slope as that of the logarithm of the concentration: to determine the constant of a first-order reaction one can work directly with the absorbance, without converting anything. The students appreciate the shortcut, and Anjali reminds them that it holds only for the first order, because for the other orders the conversion is needed.

## The useful range {#intervallo}

The instrument works well between absorbances of about 0.1 and 1.5. Below 0.1 the difference between the light going in and the light coming out is small and the noise dominates; above 1.5 too little light reaches the detector, and small departures from the law become large errors in the concentration.

Hence two practical rules of the laboratory. The first is to choose the wavelength of the absorption maximum, where the coefficient is large and the measurement little sensitive to a small calibration error of the monochromator. The second is to dilute or change cuvette, instead of working out of range: cuvettes of 0.5 and 5 centimetres make it possible to halve the absorbance or to multiply it by five.

## Fast reactions {#veloci}

A bench spectrophotometer requires mixing the reactants, closing the lid and starting the measurement: about thirty seconds, during which a rapid reaction is already over.

For those there is an accessory, the stopped-flow device. Two syringes push the reactants into a mixing chamber and then into an observation cell; when the flow stops abruptly against a stop, there is a fresh, homogeneous mixture in the cell, and the measurement begins within a thousandth of a second. The method, perfected in the 1930s and 1940s for enzymes, makes it possible to follow reactions that finish in a few milliseconds.

The outpost has one, seldom used: on {{pianeta}}, Anjali observes, the problem is almost always the opposite, that is, following a reaction that lasts for weeks without the instrument drifting out of calibration in the meantime.

## Precautions {#cautele}

The laboratory notebook lists the pitfalls. The blank has to be made with the same cuvette and with the solvent of the trial, because the solvent too absorbs a little. Cuvettes have to be handled by their frosted faces, and a fingerprint is worth a few hundredths of absorbance. Air bubbles in the cell falsify the reading and have to be removed by tilting the cuvette. Very concentrated solutions depart from the law, because the particles interact and the coefficient changes. The temperature of the cell has to be controlled, because the reaction being followed depends on it: thermostatted cells are the norm in kinetic measurements.

## Why one works at the absorption maximum {#massimo}

Anjali carefully explains the choice of the wavelength, because it is the decision that most often ruins a kinetic measurement made by beginners.

A dye absorbs over a wide band, with a maximum. Working at the maximum has three advantages. The coefficient is the largest possible, and so the measurement is sensitive. The curve, at that point, is flat, and a small error in the wavelength selected changes the coefficient very little. Finally the overlap with the absorption of other species is usually smaller, because the maxima of different substances fall at different points.

There is one case in which it is worth moving away from the maximum: when the solution is too concentrated and the absorbance goes out of the useful range. Instead of diluting, one can choose a point on the side of the band, where the coefficient is smaller. Anjali advises against it for kinetic measurements, because on the side the curve is steep and the measurement becomes sensitive to every drift of the monochromator, which in a long measurement is inevitable.

In reactions in which a coloured product appears and a coloured reactant disappears there is a special point, called isosbestic, at which the two substances have the same coefficient and the absorbance stays constant for the whole reaction. That point is useless for following the kinetics, and extremely useful as a check: if the absorbance at the isosbestic point changes, something more than the two expected substances is at work in the mixture.

## Questions {#esercizi}

::: esercizio The concentration from the absorbance [medio]
With a coefficient of 4200 litres per mole per centimetre and a cuvette of 1.0 centimetre, what concentration gives an absorbance of 0.84?
>>> soluzione
$c = 0.84/4200 = 2.0 \times 10^{-4}$ moles per litre.
:::

::: esercizio The constant from the absorbance [medio]
The absorbance of a reactant falls from 0.800 to 0.200 in 240 seconds, in a first-order reaction. What is the constant?
>>> soluzione
$k = \ln(0.800/0.200)/240 = 1.386/240 = 5.8 \times 10^{-3}$ per second.
:::

::: esercizio The isosbestic point [medio]
During a reaction the absorbance at the isosbestic point grows by ten per cent. What does one deduce?
>>> soluzione
That there is a third absorbing species in the mixture, or that something has changed in the cell, for example a cloudiness: with only the two species expected the absorbance at that point would stay constant.
:::
