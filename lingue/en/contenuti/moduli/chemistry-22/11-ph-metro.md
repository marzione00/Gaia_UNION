---
id: m11
titolo: The pH meter
sottotitolo: How a pH is measured, and what the measurement does not say
tipo: strumento
livello: applica
minuti: 40
luogo: sito:avamposto
concetti: apparent pH; ionic strength; buffer capacity; preparing a buffer; buffering range
fonti: R. G. Bates, Determination of pH: Theory and Practice, 2nd edition, Wiley, 1973, chapters 1 and 10; D. A. Skoog, D. M. West, F. J. Holler, S. R. Crouch, Fundamentals of Analytical Chemistry, 9th edition, Cengage, 2014, chapter 21; IUPAC, Compendium of Chemical Terminology (Gold Book), entry “pH”; Book of the galaxy, chapter “Buffer solutions”, section “Preparing a buffer”
---

## What it measures {#cosa}

A pH meter measures a potential difference between two electrodes immersed in the solution, and converts it into pH through a calibration.

The measuring electrode is a membrane of special glass, a few tens of micrometres thick, which separates the solution under examination from an internal solution of known pH. The hydrogen ions exchange with the alkali ions of the glass lattice on the two sides, and the difference in activity between the two sides generates a potential difference.

The reference electrode, usually silver and silver chloride immersed in concentrated potassium chloride, supplies the fixed potential with respect to which the measurement is made. It communicates with the solution through a porous junction, which is the most delicate part of the instrument.

The relation between potential and pH is Nernst’s, which at 25 degrees gives 59.16 millivolts per unit of pH. The value depends on temperature, and all pH meters have a temperature compensation.

## Why calibration is needed {#taratura}

The Nernst relation gives the theoretical slope and leaves the absolute value open, because every electrode has a potential of its own that depends on the glass, on its age and on the history of the membrane.

The calibration therefore requires two points, on two certified buffers, and determines two parameters.

The zero, that is, the potential that the instrument associates with pH 7, which for an electrode in good condition lies within thirty millivolts of the nominal value.

The slope, that is, the millivolts per unit of pH, which for an electrode in good condition lies between 95 and 102 per cent of the theoretical one.

Pietro Sandri prescribes in the register that both parameters be noted at every calibration, because their drift over time is the indicator that shows when to replace the electrode. A slope that falls below 93 per cent calls for replacement, and one that falls below 95 calls for twice as many calibrations.

## The choice of the calibration buffers {#scelta}

The two buffers must be chosen so as to bracket the pH to be measured.

For measurements around pH 7 one uses the buffers at 4.01 and 7.00; for basic measurements those at 7.00 and 10.01; for acidic measurements those at 1.68 and 4.01. Calibrating on 4 and 7 and then measuring at pH 10 means extrapolating, and the error grows with the distance.

On {{pianeta}} the certified buffers arrive with the cargoes and have an expiry date, because they absorb carbon dioxide from the air of the modules and their pH drifts. The register prescribes that they be kept in airtight containers, that the portion used never be poured back into the bottle, and that every new buffer be checked against the old one before the old one is thrown away.

## What falsifies the reading {#falsa}

Five causes, in order of frequency in the outpost’s laboratory.

**The clogged porous junction.** The salt of the reference solution precipitates in the junction and the electrical contact gets worse. The symptom is a reading that drifts slowly and takes minutes to settle. The remedy is to immerse the tip in hot potassium chloride.

**The dried-out membrane.** An electrode left in the air loses the layer of hydrated gel that allows ion exchange. The symptom is a low slope. The remedy is a night in storage solution, and an electrode that does not recover has to be replaced.

**The alkaline error.** At a pH above 11, the sodium ions compete with the hydrogen ones in the exchange with the glass, and the instrument reads a pH lower than the true one. The error is a few tenths at pH 12 and a whole unit at pH 13 in concentrated sodium solutions. Lithium glass electrodes reduce it.

**Ionic strength.** The electrode measures the activity of the hydrogen ions, and calibration buffers have a low ionic strength. In a concentrated solution the reading departs from the thermodynamic value, and the correction requires calibration buffers at the same ionic strength.

**Temperature.** The instrument’s temperature compensation corrects the Nernst slope and leaves uncovered the change of the pH of the sample itself with temperature, which for a phosphate buffer is minus 0.003 units per degree. Precision measurements are made at a controlled temperature.

## What the measurement does not say {#tace}

The point that the buffer register repeats on every page concerns what the pH meter leaves out.

A pH meter gives the pH and nothing else. The buffer capacity, which is the decisive quantity for knowing whether a solution will hold, requires a titration.

The quick procedure that the laboratory uses to estimate it takes five minutes: one draws twenty millilitres of the sample, adds 0.20 millilitres of 0.100 molar hydroxide, that is, 0.020 millimoles, and reads the pH again. The capacity is the quantity added per litre divided by the change in pH.

For a sample that goes from 7.10 to 7.25 after that addition, the capacity is $0.001/0.15 = 0.0067$ moles per litre per unit of pH.

The register prescribes this check on every buffer prepared and on every point of the circuit once a week, and Hanne Vestergaard considers it the most useful of the measurements that the plant makes.

## The other methods of measuring pH {#altri}

The glass electrode is the reference method, and the laboratory uses three others, each for a reason.

**Colorimetric indicators.** An impregnated strip or a drop of indicator solution gives the pH with a resolution of half a unit, in a few seconds and without instruments. The laboratory uses them for quick checks and for the points of the circuit where all that matters is whether the pH is within range.

The limit is twofold: the resolution, and the fact that the indicator itself is a weak acid, so in poorly buffered solutions it alters the pH. In a sample with a capacity below 0.0005 moles per litre per unit of pH, a drop of indicator shifts the reading by a tenth of a unit.

**Spectrophotometric indicators.** By measuring the absorbance of an indicator at two wavelengths one obtains the ratio between its two forms, and from that the pH with a precision of a few thousandths. It is one of the most precise methods there are, and it requires knowing the pKa of the indicator under the conditions of measurement.

The laboratory uses it for reference measurements and for calibrating the electrodes when the certified buffers have expired.

**Solid-state electrodes.** Membranes of iridium oxide or antimony oxide respond to pH like glass, with a smaller slope and greater robustness. The laboratory has two, mounted permanently in the circuit, where a glass electrode would break.

Their drift is greater, so they require weekly calibration against a glass electrode, and their response depends on the redox potential of the solution, which in circuits with disinfectants produces errors.

## The comparison between the methods {#confronto}

| Method | Resolution | Time | Use in the laboratory |
|---|---|---|---|
| indicator strips | 0.5 units | 10 s | quick checks |
| indicator in solution | 0.2 units | 30 s | well-buffered samples |
| glass electrode | 0.01 units | 1 min | routine measurements |
| spectrophotometry | 0.003 units | 20 min | reference and calibrations |
| solid-state electrode | 0.05 units | continuous | monitoring of the circuit |

Pietro Sandri points out that the time column counts as much as the resolution one: a measurement that takes twenty minutes is not made six times a day at six points, and continuous monitoring is worth more than a precise measurement made once a week.

## Questions {#esercizi}

::: esercizio The two parameters [base]
Which two parameters does the calibration of a pH meter determine, and why are two points needed?
>>> soluzione
The zero and the slope. Two points are needed because the electrode has both a potential of its own and a response per unit of pH, and a single point would correct only the first.
:::

::: esercizio The low slope [medio]
An electrode gives a slope of 91 per cent. What is to be done?
>>> soluzione
It is replaced. Below 93 per cent the electrode is no longer reliable; between 93 and 95 it can be used with twice as many calibrations.
:::

::: esercizio The alkaline error [avanzato]
Why does an ordinary glass electrode at pH 13 read a value lower than the true one?
>>> soluzione
Because at that pH hydrogen ions are extremely rare and the sodium ions, which are abundant, compete with them in the exchange with the glass lattice. The membrane responds in part to the sodium, and the potential corresponds to a lower apparent pH.
:::

::: esercizio The five-minute check [medio]
How is the buffer capacity of a sample estimated with just the pH meter and a burette?
>>> soluzione
One adds a known, small quantity of strong base to a known volume of sample and reads the pH again. The capacity is the quantity added per litre divided by the change in pH observed.
:::
