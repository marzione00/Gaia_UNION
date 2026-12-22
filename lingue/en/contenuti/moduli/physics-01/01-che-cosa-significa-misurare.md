---
id: m01
titolo: What measuring means
sottotitolo: Quantities, units of the International System, significant figures and dimensions in the standards laboratory
tipo: capitolo
livello: base
minuti: 40
luogo: colonia
concetti: physical quantities and units of measurement; International System and defining constants; scientific notation and orders of magnitude; significant figures; dimensional analysis; time and frequency
fonti: Bureau International des Poids et Mesures, The International System of Units (SI), 9th edition (2019); Book of the galaxy, chapter “Measurements, units and uncertainty”, paragraphs on numbers, units and dimensions; JCGM 200:2012, International vocabulary of metrology (VIM)
c-ds: dayH*3600
c-ys: year*86400
c-rm: R*1000
c-cir: 2*3.14159265*R
c-tf: sqrt(2*2/g)
c-tfe: sqrt(2*2/9.81)
---
## A room full of references {#laboratorio}

In the heart of the habitat of {{colonia}} there is a room in which the temperature varies by no more than a tenth of a degree and which nobody enters without gloves. It is the standards laboratory, entrusted to Nora Lindqvist. On the shelves there are an atomic clock brought from the Earth, a series of reference masses in stainless steel, length blocks calibrated to the thousandth of a millimetre, a platinum resistance thermometer with its certificate. Every instrument in the colony, from the kitchen scales to the stopwatches of the laboratories, is periodically compared with these objects.

On the first day of every course Nora repeats the same definition: to measure a quantity means to compare it with a quantity of the same kind chosen as a unit, and to say how many times it contains it. The result of a measurement is therefore always a number accompanied by a unit, and, as will be seen in the modules that follow, by an estimate of how far that number can be trusted.

## Quantities, numbers and units {#grandezze}

A physical quantity is a property of a body or of a phenomenon that can be expressed with a number and a unit: the length of a bar, the mass of a stone, the duration of a day. The complete way of writing a measurement is a product:

$$L = 2.35\ \mathrm{m} = 2.35 \times (1\ \mathrm{m}) .$$

The number, by itself, is without physical meaning. To say that a bar “is 2.35 long” says nothing, until it is specified whether these are metres, feet or inches. Changing the unit changes the number and leaves the quantity unchanged: 2.35 metres are 235 centimetres, and it is the same bar. This observation, trivial in appearance, is the basis of every conversion of units, and the module on the error of the units shows how much it costs to forget it.

## The seven units and the constants {#si}

The International System of Units, adopted by the General Conference on Weights and Measures in 1960, is based on seven fundamental units: the second for time, the metre for length, the kilogram for mass, the ampere for electric current, the kelvin for temperature, the mole for amount of substance and the candela for luminous intensity. All the other units, such as the newton, the joule or the pascal, are obtained from these by products and quotients.

Since 20 May 2019 the seven units have been defined by fixing the exact value of seven constants of nature. The speed of light in vacuum is by definition 299,792,458 metres per second; the Planck constant is exactly $6.626{,}070\,15 \times 10^{-34}$ joule seconds; the frequency of the hyperfine transition of caesium-133, which defines the second, is exactly 9,192,631,770 hertz. In the same way the charge of the electron, the Boltzmann constant, the Avogadro number and the luminous efficacy of a certain green radiation are fixed. Before 2019 the kilogram was the mass of a cylinder of platinum and iridium kept in a safe near Paris; today anyone who has the right instruments can realise it in the laboratory starting from the Planck constant.

For a colony far from the Earth the difference is enormous. A material standard can break, be contaminated or be lost; a constant of nature is the same in every laboratory in the universe. The atomic clock of Nora’s laboratory realises the second by counting the oscillations of the radiation of caesium, and the metre is obtained from the second and from the speed of light.

## Large and small numbers {#notazione}

The measurements of physics range over tens of orders of magnitude. To write them without mistakes scientific notation is used, a number between 1 and 10 multiplied by a power of ten. The numbers of the planet are written like this:

| Quantity | Value | In scientific notation |
|---|---|---|
| Radius of the planet | about {{R|0}} km | ${{rm}}$ m |
| Length of the day | about {{dayH|2}} hours | ${{ds}}$ s |
| Length of the year | about {{year|1}} Earth days | ${{ys}}$ s |
| Gravity at the surface | {{g|3}} m/s² | ${{g}}$ m/s² |

The exponent of the power of ten gives the order of magnitude. The radius of the planet is of the order of a million metres, the length of the year of the order of ten million seconds. Comparing orders of magnitude is the first check of every calculation: if a stone dropped from two metres took an hour to touch the ground, the order of magnitude would say at once that there is a mistake. On {{pianeta}} the fall lasts about {{tf|2}} seconds, a little more than on Earth, where it lasts about {{tfe|2}} seconds.

## Significant figures {#cifre}

The number of figures with which a measurement is written communicates its precision. Writing that gravity is 8.2 metres per second squared means that the second figure is uncertain; writing 8.218 means that the instrument allowed the thousandths to be distinguished. Significant figures are all the figures of a number from the first one different from zero: 0.0450 has three significant figures, because the initial zeros indicate only the position of the decimal point and the final zero says that the ten-thousandth has been measured.

In calculations the result cannot be more precise than the data. In multiplications and divisions we keep the number of significant figures of the least precise datum; in additions and subtractions we keep the decimal position of the least precise datum. The paragraph [Numbers, scales, units and significant figures](unit:physics-01#s-0-2) of the book gives further examples. These rules are an approximation of the propagation of uncertainties, which the third chapter of this planet treats in full; they serve to avoid the most frequent mistake, that of copying from the calculator eight figures of which six are without meaning.

## Dimensions {#dimensioni}

Every quantity has a dimension, that is a combination of the fundamental quantities. A speed has the dimensions of a length divided by a time, a force those of a mass times a length divided by a time squared. Dimensions allow a precious check of formulas, discussed in the paragraph [Physical dimensions and the checking of equations](unit:physics-01#s-0-3) of the book: the two sides of a physical equation must have the same dimensions, and only quantities with the same dimensions can be added.

Consider the formula for the time of fall from a height $h$, $t = \sqrt{2h/g}$. Under the root there is a length divided by an acceleration, that is a metre divided by a metre per second squared, which gives a second squared; the root gives a second. The formula is dimensionally correct. A technician who wrote $t = \sqrt{2g/h}$ would obtain the inverse of a second, and the check of the dimensions would discover the mistake before any measurement. The dimensional check has a limit, however: it does not see pure numerical factors, like the 2 of the formula, which have to be obtained from physics.

## Multiples, submultiples and conversions {#prefissi}

To avoid numbers with too many zeros the International System uses prefixes that multiply the unit by powers of a thousand: kilo for a thousand, mega for a million, giga for a billion; milli for a thousandth, micro for a millionth, nano for a billionth. In the colony prefixes are met everywhere. The panels of the power station produce a few hundred kilowatts; the timer of the light gates reads the millisecond; Emeka’s caliper distinguishes hundredths of a millimetre, that is ten micrometres; the light of the star has its maximum intensity around 750 nanometres, in the red, because the star is colder than the Sun.

A conversion of units is always a multiplication by a factor equal to one, written in a suitable way. To go from 72 kilometres per hour to metres per second we multiply by a thousand metres divided by one kilometre, which is one, and by one hour divided by 3600 seconds, which is again one:

$$72\ \frac{\mathrm{km}}{\mathrm{h}} \times \frac{1000\ \mathrm{m}}{1\ \mathrm{km}} \times \frac{1\ \mathrm{h}}{3600\ \mathrm{s}} = 20\ \frac{\mathrm{m}}{\mathrm{s}} .$$

Writing the units beside the numbers, and cancelling them like algebraic letters, is the surest way of not going wrong. When wrong units are left at the end of the calculation, for example square metres where metres were expected, the mistake has already been discovered.

## What is measured on this planet {#pianeta}

The first crew arrived on {{pianeta}} with few data from the probes and many measurements to make. Gravity was measured with a pendulum and with the fall of stones from a monolith; the length of the day with the shadow of a rod planted in the ground; the radius of the planet with the time taken by a probe in orbit to complete one turn. Each of these measurements required the ideas of this module: a shared unit, the right number of figures, the check of dimensions and of orders of magnitude. The circumference of the planet, about {{cir|0}} kilometres, is today written on the door of the laboratory, beside its uncertainty.

::: sintesi What to take away
- To measure is to compare with a unit; the result is a number with a unit and an uncertainty.
- Since 2019 the seven units of the International System have been defined by seven constants of nature with an exact value.
- Scientific notation shows the order of magnitude, the first check of every calculation.
- Significant figures communicate precision; the result of a calculation cannot be more precise than the data.
- The two sides of a physical equation have the same dimensions; the dimensional check discovers many mistakes, though numerical factors escape it.
:::

## Check questions {#controllo}

::: esercizio The day in seconds [base]
Express in seconds, in scientific notation and with four significant figures, the length of the day of {{pianeta}}, {{dayH|2}} hours.
>>> soluzione
${{dayH|2}} \times 3600 \approx {{ds}}$ seconds. With four significant figures we write $9.065 \times 10^4$ s.
:::

::: esercizio How many figures [base]
How many significant figures have 0.00820; 8.20 × 10⁴; 1200.0? What ambiguity does the number 1200 present?
>>> soluzione
Three, three and five. The number 1200 is ambiguous, because it remains uncertain whether the final zeros have been measured, and it may have from two to four significant figures; scientific notation, for example 1.2 × 10³ or 1.200 × 10³, removes the doubt.
:::

::: esercizio The wrong formula [medio]
A colonist proposes for the speed of a stone that falls from a height $h$ the formula $v = 2gh$. Use dimensional analysis to show that it is wrong and propose a dimensionally consistent correction.
>>> soluzione
$gh$ has the dimensions of a metre per second squared times a metre, that is of a square metre per second squared: it is the square of a speed. The correct formula is $v = \sqrt{2gh}$, which has the dimensions of a speed; the factor 2 comes from the physics of the fall, which dimensions ignore.
:::
