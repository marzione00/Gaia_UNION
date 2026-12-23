---
id: m04
titolo: Building and calibrating a polarimeter
sottotitolo: Two filters, a tube and a sodium lamp in the greenhouses of {{colonia}}
tipo: esperimento
livello: applica
minuti: 50
luogo: sito:serre
concetti: polarised light; optical activity; polarimeter; specific rotation
fonti: P. Atkins, J. de Paula, Physical Chemistry, 11th ed., ch. 12; D. C. Harris, Quantitative Chemical Analysis, 10th ed., ch. 18; Book of the galaxy, chapter “Chirality and homochirality”, section “Optical activity”
c-gr: g/9.81
---

The greenhouses of {{pianeta}} house the colony’s only sodium lamp, installed there because the crops use its light and because the room has a stabilised power supply.

Tomás Ferreira has built a bench polarimeter around that lamp, to teach the measurement before letting anyone touch the good instrument.

## What is needed {#materiale}

| Component | Specification | Function |
|---|---|---|
| sodium lamp | line at 589 nm | almost monochromatic light |
| polariser | polarising film on a rotating mount | defines the initial plane |
| sample tube | 10.0 cm, glass windows | contains the solution |
| analyser | polarising film on a goniometer, 0.1° divisions | measures the rotation |
| detector | photodiode with amplifier | replaces the eye |
| thermostat | water bath at 20.0 °C | the rotation depends on temperature |

The tube is exactly one decimetre long, and this choice makes the specific rotation numerically equal to the rotation divided by the concentration in grams per millilitre.

## Calibration {#taratura}

The first step is the zero.

The tube is filled with pure solvent, the analyser is rotated to the minimum of transmission, and the angle is read. That reading is the zero of the instrument, and has to be subtracted from every later measurement.

Ferreira imposes three independent readings of the zero, with removal and reinsertion of the tube between one and the next, because a tube put back crooked shifts the zero by a few tenths of a degree.

| Reading | Angle (degrees) |
|---|---|
| first | 179.8 |
| second | 180.1 |
| third | 179.9 |
| mean | 179.93 |
| standard deviation | 0.15 |

The standard deviation of the three readings gives the uncertainty of the zero, and from there the uncertainty of every rotation measured.

## The check with a standard {#standard}

The second step is a substance of known rotation.

A solution of sucrose is prepared with ten grams in a hundred millilitres, that is, $c = 0.100$ grams per millilitre, it is measured, and it is compared with the value expected:

$$\alpha_{\text{expected}} = [\alpha] \, l \, c = 66.5 \times 1.00 \times 0.100 = 6.65^\circ .$$

The measurement of Ferreira’s group gave 186.4 degrees, from which

$$\alpha = 186.4 - 179.93 = 6.47^\circ ,$$

that is, a specific rotation of 64.7 degrees instead of 66.5, a difference of 2.7 per cent.

The difference is explained almost entirely by the uncertainty of the zero: 0.15 degrees out of 6.47 are 2.3 per cent. The concentration weighs less: ten grams weighed with a balance of 0.05 grams of sensitivity give 0.5 per cent, and the volume of a hundred millilitres measured with a class A flask adds 0.1. The temperature counts even less, because the rotation of sucrose changes by about 0.02 per cent per degree.

## The measurement of a sample {#campione}

The third step is the unknown substance.

The group measured a solution of L-alanine at 0.0500 grams per millilitre in dilute hydrochloric acid, obtaining on average 180.66 degrees.

$$\alpha = 180.66 - 179.93 = 0.73^\circ$$

$$[\alpha] = \frac{0.73}{1.00 \times 0.0500} = 14.6^\circ$$

The reference value for L-alanine in hydrochloric acid is plus 14.5 degrees, so the agreement is within 0.7 per cent.

The positive sign says that the substance is dextrorotatory although it carries the letter L, and the module recalls that the two facts are independent: the name comes from the comparison with glyceraldehyde, the sign from the measurement.

## What the bench instrument cannot do {#limite}

The uncertainty of the zero, 0.15 degrees, fixes the limit.

For a substance with a specific rotation of 15 degrees and a concentration of 0.05 grams per millilitre, the rotation of the pure form is 0.75 degrees, so the minimum measurable excess is

$$ee_{\min} = \frac{0.15}{0.75} = 0.20 = 20 \ \% .$$

An excess of twenty per cent is the minimum that this instrument distinguishes, and the interesting excesses lie below it.

Ferreira uses this sum to close the exercise, because it explains why the laboratory spends on chromatography instead of buying a better polarimeter: the sensitivity of polarimetry grows as the square root of the number of readings, so gaining two orders of magnitude would require ten thousand readings per point.

## The check that everybody skips {#controllo}

There is one error that the exercise is built to make people commit.

Many groups measure the zero once only, at the beginning of the session, and go on for two hours.

The sodium lamp heats up, the thermostatic bath fluctuates, the tube is taken out and put back: the zero shifts.

This year’s group measured the zero at intervals of twenty minutes for two hours.

| Minutes from switching on | Zero (degrees) |
|---|---|
| 0 | 179.9 |
| 20 | 180.2 |
| 40 | 180.4 |
| 60 | 180.5 |
| 80 | 180.5 |
| 100 | 180.6 |
| 120 | 180.5 |

The zero shifts by 0.6 degrees in the first hour and then stabilises, so a measurement made at minute twenty using the zero of minute zero is wrong by 0.3 degrees, double the statistical uncertainty.

The rule that came out of it, which holds for the good instrument as much as for the bench one, requires switching on the lamp an hour beforehand and measuring the zero again every five samples.

## The dependence on temperature {#temperatura}

The specific rotation changes with temperature, and the thermostatic bath serves to keep it still.

For sucrose the coefficient is about minus 0.02 per cent per degree, so a deviation of five degrees produces an error of 0.1 per cent, which is negligible.

For other substances the coefficient is much greater.

| Substance | Variation per degree (%) | Error for 5 °C (%) |
|---|---|---|
| sucrose | −0.02 | 0.1 |
| tartaric acid | −0.25 | 1.3 |
| camphor | −0.09 | 0.5 |
| nicotine | −0.13 | 0.7 |

The second row explains why Pasteur’s measurements on tartaric acid required care: an error of ten degrees would have produced a deviation of two and a half per cent.

The physical reason for the dependence lies in the conformations: as the temperature rises the molecule populates different conformations, with different contributions to the rotation, so the mean value changes.

In rigid substances, such as camphor, the dependence is smaller; in flexible ones, such as tartaric acid with its two hydroxyl groups free to rotate, it is greater.

## The exercise with the unknown sample {#incognito}

The final part of the exercise gives each group a sample without a label, to be identified among four possibilities.

| Candidate | [α] expected (degrees) | Molar mass (g/mol) |
|---|---|---|
| sucrose | +66.5 | 342.3 |
| D-glucose | +52.7 | 180.2 |
| D-alanine | −14.5 | 89.1 |
| L-tartaric acid | +12.0 | 150.1 |

The procedure requires three steps.

**First step.** A known quantity is weighed, dissolved in a known volume, the rotation is measured and the specific rotation is obtained.

**Second step.** The value is compared with the four candidates, taking the uncertainty into account. The sign immediately separates D-alanine from the other three.

**Third step.** If two candidates remain compatible, the measurement is repeated at a different concentration, because a concentration error shifts the value and an independent repetition reveals it.

The group of the seventh season obtained plus 51.9 degrees, compatible with D-glucose within 1.5 per cent and incompatible with the other three substances.

The final check, suggested by Ferreira, is mutarotation: a fresh solution of D-glucose shows a rotation that changes over time, from an initial plus 112 degrees to the equilibrium value of plus 52.7, because the two ring forms interconvert. None of the other three candidates shows this behaviour, so the check is decisive.

## Questions {#esercizi}

::: esercizio Specific rotation from the reading [base]
A sample gives a reading of 183.4 degrees with the zero at 179.9, in a tube of 1 decimetre with a concentration of 0.0800 grams per millilitre. What is the specific rotation?
>>> soluzione
$\alpha = 183.4 - 179.9 = 3.5$ degrees, so $[\alpha] = 3.5/(1.00 \times 0.0800) = 43.8$ degrees.
:::

::: esercizio The zero that slides [medio]
A group measures the zero on switching on and then eight samples in the following hour. Using the data in the table, what mean systematic error does it introduce into the rotation?
>>> soluzione
The zero grows from 179.9 to 180.5 in the hour, so the mean deviation over the period is about 0.35 degrees. All the rotations turn out systematically greater by that quantity, an error that repeating the readings does not reduce, because it is systematic instead of random.
:::

::: esercizio The weight of the concentration [avanzato]
In the comparison with the standard, the difference observed is 2.7 per cent. Check whether the uncertainty on the concentration justifies it, assuming 0.05 grams of uncertainty on the weighing of 10 grams and 0.10 millilitres in 100.
>>> soluzione
The relative uncertainty on the mass is $0.05/10 = 0.5$ per cent, that on the volume $0.10/100 = 0.1$ per cent. Added in quadrature they give 0.51 per cent on the concentration, so 0.51 per cent on the specific rotation. The difference of 2.7 per cent has therefore to be attributed almost entirely to the zero, whose uncertainty of 0.15 degrees out of 6.47 is 2.3 per cent.
:::
