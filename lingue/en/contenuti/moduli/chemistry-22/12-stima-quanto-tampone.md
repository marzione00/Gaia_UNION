---
id: m12
titolo: How much buffer is needed
sottotitolo: An estimate of the concentration needed, and the check that corrects it
tipo: stima
livello: applica
minuti: 40
luogo: raro:cratere
concetti: buffer capacity; preparing a buffer; addition of a strong acid; dilution of a buffer; buffering range
fonti: D. D. Van Slyke, On the Measurement of Buffer Values, Journal of Biological Chemistry 52 (1922) 525-570; D. A. Skoog, D. M. West, F. J. Holler, S. R. Crouch, Fundamentals of Analytical Chemistry, 9th edition, Cengage, 2014, chapter 9; W. Stumm, J. J. Morgan, Aquatic Chemistry, 3rd edition, Wiley, 1996, chapter 4; Book of the galaxy, chapter “Buffer solutions”, section “Buffer capacity”
---

## The question {#domanda}

The laboratory of {{colonia}} has to prepare the buffer for a two-hundred-litre bacterial culture tank, which the biology department will use for six weeks.

The tank requires pH 7.0, with a margin of two tenths, and the bacteria produce lactic acid. The question is what concentration of phosphate buffer is needed.

## First number: how much acid arrives {#acido}

The production of acid depends on the metabolism and on the population density, and the biology department supplies an estimate based on the consumption of substrate.

Every gram of glucose consumed produces, in the metabolism of these bacteria, 0.8 millimoles of lactic acid. The tank receives 40 grams of glucose a day, so it produces 32 millimoles of acid a day, that is, 0.16 millimoles per litre per day.

Over six weeks, that is, forty-two days, the total acid is 6.7 millimoles per litre.

## Second number: how far the pH may shift {#pH}

The margin is two tenths, so the permitted drift is 0.2 units. The buffer, however, is to be prepared at the centre of the range, that is, at pH 7.0, and may drift downwards by 0.2.

It is best to be prudent and size it on 0.15 units, leaving a margin for errors in preparation and for the drift of the electrode.

## Third number: the capacity needed {#capacita}

The capacity needed is the quantity of acid to be absorbed divided by the permitted change in pH:

$$\beta = \frac{6.7\times10^{-3}}{0.15} = 0.045 \ \text{mol/(L·pH unit)} .$$

From Van Slyke’s formula, the total concentration needed is $\beta/0.576$, that is, 0.078 molar, because at pH 7.0 the phosphate pair is practically at its pKa of 7.20.

The correction for the distance from the pKa, which is 0.2 units, reduces the capacity to ninety-five per cent of the maximum, so the concentration rises to 0.082 molar.

## The check that changes the answer {#controllo}

The sum gives 0.082 molar, and the check finds two flaws.

The first concerns calcium. The culture solution contains 0.20 millimoles per litre of calcium, and phosphate at 0.082 molar would make it precipitate, as the module on the greenhouses showed. At pH 7.0 thirty-nine per cent of the phosphate is in the divalent form, that is, 0.031 molar, and the quotient is $2.0\times10^{-4} \times 0.031 = 6.3\times10^{-6}$ against a solubility product of $2.3\times10^{-7}$, that is, twenty-seven times above it.

The second concerns metabolism. The bacteria consume phosphate to build nucleic acids and membranes, and the biology department estimates the consumption at 0.4 millimoles per litre over six weeks. The figure is small compared with the concentration of the buffer, and has to be added.

## The solution adopted {#soluzione}

The precipitation of calcium ruled out concentrated phosphate, and the solution was to change strategy instead of pair.

Instead of sizing the buffer for six weeks, the laboratory sized it for one week and planned a weekly correction with strong base, under the control of the pH meter.

The sum for one week gives 1.1 millimoles per litre of acid produced, a needed capacity of 0.0073 and a concentration of 0.013 molar. At that concentration the quotient of phosphate with calcium is $1.0\times10^{-6}$, that is, four times the solubility product: the supersaturation stays modest, the precipitation is slow and the weekly check catches it.

The tank was run in this way for the six weeks, with six corrections of 220 millilitres of 1.0 molar hydroxide each, and the pH swung between 6.88 and 7.04.

## The lesson {#lezione}

The register reports the episode as an example of a correct estimate that led to an impracticable solution.

The capacity sum was right, and the constraint lay elsewhere: the concentration that the capacity required exceeded the one that the chemistry of the solution tolerated.

The way out consists in reducing the quantity of acid to be absorbed, that is, in shortening the interval between corrections, instead of increasing the capacity. Hanne Vestergaard states it like this in the register: when the capacity required is too great, one divides the problem over time.

The solution has a cost in attention instead of in material, and the register observes that this is the kind of cost that estimates neglect, because it appears in no formula.

## The table the laboratory uses {#tabella}

After the episode of the tank, the register acquired a table that sums up the sizing for recurring cases, so that the sum does not have to be redone each time.

| Application | Daily load | Interval between checks | Permitted drift | Concentration |
|---|---|---|---|---|
| bacterial culture tank | 0.16 mmol/L | 7 days | 0.15 | 0.014 M |
| hydroponic greenhouses | 3.0 mmol/L | 1 day | 0.20 | 0.031 M |
| main circuit | 0.8 mmol/L | 7 days | 0.40 | 0.056 M |
| germination tank | 2.0 mmol/L | 3 days | 0.15 | 0.069 M |
| analytical bath | 0.02 mmol/L | 30 days | 0.05 | 0.022 M |

The concentration column is calculated with the formula of the module, corrected for the distance from the pKa of the pair actually used in each application.

The table shows something that the single sum hides: applications with very different loads end up with similar concentrations, because the interval between checks and the permitted drift compensate. The analytical bath receives a hundred and fifty times less acid than the greenhouses and requires a concentration that is two thirds of theirs, because it is checked once a month with a tolerance of five hundredths.

Hanne Vestergaard points out that this explains why buffer concentrations between 0.02 and 0.05 molar appear in so many protocols. They are the values that result from ordinary combinations of load, interval and tolerance, and anyone who copies them without redoing the sum often gets it right and goes wrong in the extreme cases.

## Questions {#esercizi}

::: esercizio The capacity needed [base]
With 6.7 millimoles per litre of acid to be absorbed and 0.15 units of permitted drift, what capacity is needed?
>>> soluzione
$\beta = 6.7\times10^{-3}/0.15 = 0.045$ moles per litre per unit of pH, which at a pH close to the pKa requires a total concentration of about 0.078 molar.
:::

::: esercizio The prudential margin [medio]
Why is the sizing done on 0.15 units instead of on the 0.2 permitted?
>>> soluzione
To leave a margin for errors in preparing the buffer and for the drift of the pH meter’s electrode, which together amount to a few hundredths of a unit.
:::

::: esercizio Dividing over time [avanzato]
Why does sizing the buffer for one week instead of six solve the problem of the calcium?
>>> soluzione
Because it reduces the acid to be absorbed six times, hence the capacity needed and with it the concentration of phosphate. At 0.013 molar the quotient with calcium is four times the solubility product instead of twenty-seven, and the precipitation is slow enough to be caught by the weekly check.
:::

::: esercizio The hidden cost [medio]
What cost does the solution adopted involve, and why do estimates neglect it?
>>> soluzione
The cost in attention, that is, six checks and six corrections instead of a single preparation. Estimates neglect it because it appears in no formula and is not measured in material or in energy.
:::
