---
id: m07
titolo: Four times the pressure
sottotitolo: The technician of a lighthouse on {{pianeta}} calculates that a cylinder warmed by the sun will quadruple its pressure and empties it as a precaution; the lighthouse register tells where the mistake lay, together with a second slip over the pressures read on the gauges
tipo: errore
livello: base
minuti: 30
luogo: sito:faro
concetti: Charles's law and absolute temperature; ideal gas equation of state; pressure and its units; orders of magnitude
fonti: W. Thomson, On an absolute thermometric scale founded on Carnot’s theory of the motive power of heat, Philosophical Magazine 33 (1848) 313-317; Bureau International des Poids et Mesures, The International System of Units (SI), 9th edition, 2019, definition of the kelvin; Book of the galaxy, chapter “Gases and the gaseous state”, boxes “Temperatures in degrees Celsius” and “The tyre after the journey”
---
## The note {#annotazione}

The lighthouse at the tip of the coast west of {{colonia}} guides the fishing boats and the teams that come back at sunset. Its emergency lantern works on a cylinder of compressed gas, kept in a niche in the tower. One morning, the technician on duty reads 50 bars on the cylinder at 10 degrees, the temperature of the niche at dawn. The weather report forecasts a day of full sun, and the niche, which faces south, reaches 40 degrees in summer. The technician does a quick sum: if the temperature goes from 10 to 40 degrees, it quadruples, and with it, at constant volume, the pressure. Two hundred bars, well above the 120 for which the cylinder is certified. As a precaution the valve is opened and half the gas let out, with everything noted in the register.

## Where the mistake lies {#errore}

The technician’s reasoning is right in form and wrong in the numbers. At constant volume the pressure of a gas is proportional to the temperature, but to the absolute temperature, measured in kelvins from absolute zero. Degrees Celsius have their zero at the melting temperature of ice, a choice convenient for everyday life but arbitrary for a gas. Going from 10 to 40 degrees Celsius means going from 283 to 313 kelvins, an increase of about 11 per cent, a long way from a factor of four.

The correct sum is

$$P_2 = P_1\,\frac{T_2}{T_1} = 50 \times \frac{313.15}{283.15} \approx 55\ \text{bar} ,$$

a long way from the certified 120 bars. The cylinder was in no danger, and the gas let out was wasted.

## Why the absolute scale {#perche}

Mattias Lund, the colony’s teacher, uses the note to explain where the Kelvin scale comes from. If the volume of a gas at constant pressure is measured at various temperatures and the line is extended downwards, it reaches zero volume at $-273.15$ degrees Celsius, for all gases. In 1848 William Thomson proposed counting temperatures from that point. With the absolute scale, the gas laws become simple proportionalities: doubling the absolute temperature doubles the pressure at constant volume. With degrees Celsius the proportionality disappears, and a gas at zero degrees Celsius, which obviously has a pressure, would seem to have none.

## The second mistake {#secondo}

On the same page of the register, the technician had also noted the pressure of the tyres of the lighthouse’s small vehicle, checked in the morning: 2.0 bars on the gauge, at 10 degrees. After a drive along the coast in the sun, with the tyres at 40 degrees, the prediction had been 2.0 times 313/283, that is, 2.2 bars. The sum, this time in kelvins, seemed right; but the gauge measures gauge pressure, that is, the difference between the pressure inside the tyre and the pressure outside. In the gas laws absolute pressure is needed.

The lighthouse vehicle, however, works in the open, where the outside pressure is about {{pBar|1}} bars. The absolute pressure in the tyre, in the morning, was therefore about {{pBar|1}} plus 2.0 bars. On warming by thirty degrees, it grows by 11 per cent: about two bars more, which the gauge reads as a gauge pressure of almost four bars, double that of the morning. The mistake, here, went the opposite way to the first: the technician had underestimated the increase, and on this planet, where the outside pressure is extremely high, the underestimate is large.

## A common-sense check {#buon-senso}

Mattias asks the class how the technician could have noticed the mistake without doing sums. The answer comes from a common experience: if a sunny afternoon quadrupled the pressure of cylinders, every summer cylinders would explode all over the colony, and the tyres of the vehicles would burst on every journey. Nobody has ever seen it happen. A result that contradicts everyday experience is the simplest sign of a mistake. A second check comes from limiting cases: with proportionality in degrees Celsius, a gas cooled from 10 to zero degrees would have zero pressure, and one taken below zero a negative pressure, which makes no physical sense. It is enough to think for a moment about these cases to see that the right scale must have its zero elsewhere, where the pressure really would vanish.

## The correction in the register {#correzione}

Beneath the two notes, the head of the lighthouse has written two rules in capital letters. In the gas laws the temperature is always in kelvins: add 273.15 to the degrees Celsius before taking any ratio. And the pressure is always absolute: add the outside pressure to the reading of the gauge, if the gauge measures gauge pressure. On {{pianeta}}, where the outside pressure is sixteen times the Earth’s, the second rule counts more than elsewhere.

## The same mistake elsewhere {#altrove}

The mistake with degrees Celsius turns up in many forms. Anyone who says that a day at 30 degrees is twice as hot as one at 15 makes the same slip: the absolute temperature grows by only five per cent. Anyone who calculates the swelling of a sounding balloon without converting the temperatures to kelvins finds absurd volumes, sometimes negative above the altitude at which the air falls below zero degrees. And anyone who prepares a mixture of gases in a warm cylinder and uses it in a cold tunnel has to correct the pressure by the ratio of the absolute temperatures, instead of by their difference. In all these cases the check is the same: convert first, calculate afterwards. On {{pianeta}}, where the air temperatures are close to the Earth’s, the mistake has nothing exotic about it, and for that very reason it is easy to make.

## Questions {#esercizi}

::: esercizio The cylinder at night [base]
The same cylinder, at 55 bars and 40 degrees in the afternoon, cools to 5 degrees at night. What pressure does the technician read at dawn?
>>> soluzione
$P = 55 \times 278.15/313.15 \approx 48.9$ bars.
:::

::: esercizio When the temperature doubles [base]
To what temperature in degrees Celsius must a gas at 10 degrees be brought for its pressure, at constant volume, to double?
>>> soluzione
The absolute temperature must double, from 283.15 to 566.3 kelvins, that is, about 293 degrees Celsius.
:::
