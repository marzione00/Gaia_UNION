---
id: m07
titolo: The wrong degrees in the exponent
sottotitolo: A mistake noted in the register of the lighthouse of {{pianeta}}: a prediction about how long a stock would last made by putting degrees Celsius into the Arrhenius equation, an absurd result taken as good and the rule that the register now bears at the head of the page
tipo: errore
livello: base
minuti: 35
luogo: sito:faro
concetti: Arrhenius equation; comparison between two temperatures; activation energy; Arrhenius plot; orders of magnitude
fonti: K. J. Laidler, Chemical Kinetics, 3rd edition, Harper and Row, 1987, chapter 4; IUPAC, Quantities, Units and Symbols in Physical Chemistry, 3rd edition, RSC Publishing, 2007, section 2.12; P. Atkins, J. de Paula, Physical Chemistry, 11th edition, Oxford University Press, 2018, chapter 17D; Book of the galaxy, chapter “Temperature and activation”, section “Common mistakes”
---
## The note {#annotazione}

The lighthouse that marks the entrance to the valley of {{pianeta}} keeps a stock of reagent for the reserve chemical generator, and the keeper has to declare every six months how much of it is still active. The register bears, with a date three months ago, this calculation:

“Stock kept at 2 degrees instead of 12. Activation energy 85 kJ/mol. Ratio between the rates: $\exp[(85{,}000/8.314)(1/12 - 1/2)] = \exp(-4260)$. Decay practically nil. Stock declared intact.”

Ingvild Rasch takes the page to class, and the students’ first reaction is a laugh: an exponent of minus four thousand two hundred and sixty has no physical meaning.

## Where the mistake lies {#errore}

In the Arrhenius equation the temperature is absolute, in kelvins. The keeper put in degrees Celsius, and the result is meaningless for three reasons that the class lists.

The first is numerical: $1/12 - 1/2$ is $-0.417$, while with absolute temperatures $1/285 - 1/275$ is $-1.28 \times 10^{-4}$, that is, three thousand times less. The exponent turns out enormous and the ratio absurd.

The second is conceptual: the Celsius scale has a conventional zero, fixed at the melting point of ice, while in the Boltzmann exponential the temperature measures the average energy of the molecules, which becomes zero only at absolute zero. A ratio between temperatures, or a reciprocal, makes sense only on a scale that starts from there.

The third is a practical warning: with degrees Celsius, a temperature of zero degrees would give a division by zero, and a negative temperature would change the sign of the exponent. Any formula in which the temperature appears as a reciprocal or as a factor needs kelvins.

## The correct sum {#conto}

Doing the calculation again with absolute temperatures, 275 and 285 kelvins:

$$\ln\frac{k_{275}}{k_{285}} = \frac{85{,}000}{8.314}\left(\frac{1}{285} - \frac{1}{275}\right) = -1.30 ,$$

that is, a ratio of 0.27. Keeping the stock at 2 degrees instead of 12 slows the decay 3.7 times: a real and precious gain, a long way from the total halt declared.

With a half-life of 40 days at 12 degrees, at 2 degrees it becomes 148 days. Over six months, the stock kept in the cold retains 43 per cent of its activity instead of 4: the difference between a usable reserve and one to be thrown away.

## Why nobody had noticed {#accorto}

The class discusses the point that Ingvild considers most instructive. The mistake was in full view, because the exponent of minus four thousand two hundred and sixty was written in the register. Nobody had read it as absurd, because the final result, “decay practically nil”, was the one the keeper expected.

It is a mistake that can be recognised with a plausibility check, and Ingvild states three of them for formulas with exponentials.

The exponents of chemical quantities are almost always between minus fifty and plus fifty: $e^{-50}$ is already $2 \times 10^{-22}$, and no chemical phenomenon requires more.

A ratio between rate constants, for temperature differences of a few tens of degrees, is between one and a few hundred.

A result that confirms exactly what one hoped for should be checked twice instead of once.

## The correction in the register {#correzione}

The page of the register now has, at its head, three printed lines: the temperature in the Arrhenius equation is in kelvins; the ratio between two constants is calculated with the difference between the reciprocals of the absolute temperatures; an exponent beyond fifty in absolute value indicates a mistake.

Beneath them, the next keeper added the table of the slowing factors for the storage temperatures available at the lighthouse, calculated once and for all and checked by Olof Lindén.

## The sum done again for all the temperatures {#tabella}

The next keeper, instead of doing the calculation again every six months, asked Olof Lindén for a ready-made table, and this is the table that today is glued inside the cupboard of the stores.

| Storage temperature | Slowing factor with respect to 12 °C | Half-life (days) |
|---|---|---|
| 12 °C, cabin | 1.0 | 40 |
| 2 °C, storeroom | 3.7 | 148 |
| −10 °C, insulated outer compartment | 20 | 800 |
| −30 °C, outside in the shade | 490 | 20,000 |

The table makes visible something that the sum by itself conceals: between the storeroom and the outer compartment there is a factor of more than five, and between the outer compartment and the shade in the open a factor of almost twenty-five. On a cold planet the choice of the shelf counts for more than the choice of the container.

The keeper added a practical note. The outer compartments have a disadvantage: every time something is taken one has to go out or open a hatch, and the reagent goes from minus thirty to twelve degrees and back. For stocks that are used often the storeroom is best; for reserve stocks, the outside.

## A second, subtler mistake {#sottile}

Ingvild adds a case that the register reports three pages further on, because it is the same mistake in a less evident form.

A keeper had correctly calculated, in kelvins, the slowing factor between the cabin and the outer compartment, and had then applied that factor to a different stock, with another activation energy. The slowing factor, in fact, depends on the substance, and using one obtained for another is like using the wrong molar mass.

The difference is large. Between 285 and 243 kelvins, an activation energy of 50 kilojoules per mole gives a factor of 38; one of 90, a factor of 710. Declaring a stock intact by using its neighbour’s factor can be wrong by almost twenty times.

The rule that the register added is simple: every substance has its own row in the table, with its activation energy and its date of measurement. Ready-made tables save time and invite one to use them out of place, and it is for this reason that each bears at its head the name of the substance to which it refers.

## Questions {#esercizi}

::: esercizio The right ratio [base]
With $E_a = 85$ kilojoules per mole, how many times does a reaction slow down in going from 20 to 5 degrees?
>>> soluzione
$\ln(k_2/k_1) = (85{,}000/8.314)(1/293 - 1/278) = -1.88$, so the ratio is 0.15: it slows down 6.5 times.
:::

::: esercizio The plausibility check [base]
A calculation gives a ratio between constants of $10^{30}$ for a difference of ten degrees. What does one suspect?
>>> soluzione
A mistake in the units, almost certainly degrees Celsius in place of kelvins: ten degrees, with reasonable activation energies, give factors between one and five.
:::
