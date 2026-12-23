---
id: m10
titolo: Heat or catalyse
sottotitolo: The case that the mine of {{pianeta}} discusses every year: speeding up the leaching by raising the temperature of the tanks or by adding a catalyst, with the sum of the energy, that of the catalyst used up and the mixed choice that the meeting has approved for three years
tipo: caso
livello: applica
minuti: 50
luogo: sito:miniera
concetti: catalysts; Arrhenius equation; comparison between two temperatures; activation energy; heterogeneous catalysis; orders of magnitude
fonti: F. Habashi, Principles of Extractive Metallurgy, volume 2, Gordon and Breach, 1970, chapter 6; I. Chorkendorff, J. W. Niemantsverdriet, Concepts of Modern Catalysis and Kinetics, 3rd edition, Wiley-VCH, 2017, chapters 1 and 8; ASHRAE Handbook, HVAC Systems and Equipment, 2020, chapter 9; Book of the galaxy, chapter “Temperature and activation”, section “Catalysts”
c-tc: Tc
---
## The question {#questione}

The mine of {{pianeta}} treats the ore in leaching tanks, where an acid solution dissolves the useful metal. At the temperature of the surroundings the reaction would take months; the tanks are therefore heated to forty-five degrees, and the heating is the mine’s largest item of consumption.

For three years Olof Lindén has been proposing an alternative: a catalyst that lowers the barrier by fifteen kilojoules per mole, tested in the laboratory. Zeynep Aydın and Bakary Traoré make the comparison again every year, and Ingvild Rasch takes the class there to watch.

## The data of the problem {#dati}

| Quantity | Value |
|---|---|
| activation energy without catalyst | 64 kJ mol⁻¹ |
| lowering given by the catalyst | 15 kJ mol⁻¹ |
| present temperature of the tanks | 45 °C |
| outside temperature | {{tc|0}} °C |
| volume treated | 40 m³ a day |
| present cycle time | 30 h |

## First road: heating more {#scaldare}

To halve the cycle time the constant has to be doubled. With an activation energy of 64 kilojoules per mole, starting from 318 kelvins:

$$\frac{1}{T_2} = \frac{1}{318} - \frac{8.314 \times 0.693}{64{,}000} = 3.055 \times 10^{-3} ,$$

that is, $T_2 = 327$ kelvins, nine degrees more.

The cost is calculated in two parts. Heating the forty cubic metres a day by nine more degrees takes $40{,}000 \times 4.186 \times 9 \approx 1.5$ gigajoules a day. The losses of the tanks, proportional to the difference from the outside, grow from a jump of 58 to one of 67 degrees, that is, by sixteen per cent: with present losses estimated at 2.0 gigajoules a day, that is another 0.3.

In all, 1.8 gigajoules a day, that is, 500 kilowatt-hours: a fifth of what the mine’s panels produce.

## Second road: the catalyst {#catalizzare}

The catalyst lowers the barrier by fifteen kilojoules per mole. At 318 kelvins the gain in rate is

$$e^{15{,}000/(8.314 \times 318)} = e^{5.67} \approx 290 ,$$

that is, almost three hundred times: much more than the factor of two required. The mine could therefore lower the temperature of the tanks instead of raising it.

Requiring that the product of the catalyst’s gain and the loss due to the cooling give a factor of two, one finds that the tanks could go down to 251 kelvins, well below zero, and keep a cycle of fifteen hours; in practice it would be enough to turn off the heating and keep them just above the freezing point of the solution. The saving on heating would be almost total.

The cost is the catalyst. One kilogram is needed for every hundred cubic metres treated, that is, four hundred grams a day, and the catalyst is prepared in the colony with a process that uses 60 megajoules per kilogram: twenty-five megajoules a day, that is, one per cent of the previous road.

## Why the meeting does not choose the catalyst {#perche}

The sum seems closed, and the class expects the obvious decision. Zeynep explains why for three years the meeting has chosen otherwise.

The catalyst tested in the laboratory loses half its activity in twenty days, poisoned by the sulfur in the ore. The real consumption would therefore be three or four times the calculated one, and above all the activity would vary over time, making it necessary to keep adjusting the temperature to hold the cycle constant.

With cold tanks, moreover, another step becomes slow: the dissolving of the metal from the surface of the grains is speeded up by the catalyst, while diffusion in the liquid stays as it was. The laboratory trials, done with vigorous stirring, concealed this limit, and in a forty-cubic-metre tank the mixing is much weaker.

Finally the heat of the tanks serves another purpose: the plant recovers the residual heat of the spent solution to preheat the process water, and cold tanks would make that exchanger useless.

## The mixed choice {#mista}

The meeting has approved, for the third year, an intermediate solution: catalyst in the first two tanks, where the ore is fresh and the sulfur less abundant, unchanged temperature in the other four. The overall cycle time has fallen from thirty to twenty-two hours, the consumption of catalyst is a third of that of the full solution, and the exchanger goes on working.

Bakary notes in the temperature log the criterion that the meeting uses: a catalyst is judged on its behaviour after a month in service, instead of on its initial activity in the laboratory.

## What the class learns {#classe}

Ingvild sums up for the class. The Arrhenius equation says how much is gained in rate, both by heating and by catalysing, and that sum is done in two lines. The decision, however, depends on four things that the equation ignores: the life of the catalyst, the steps that become slow when the chemical one speeds up, the secondary uses of the heat and the cost of preparing the catalyst itself.

The students notice the similarity to the comparison between the three roads for heating a tunnel, on the planet of thermochemistry: there too the energy balance was correct and insufficient.

## What the decisive test would measure {#decisiva}

Before closing, the class asks what would be needed to settle the question for good, instead of putting it off for a year.

Zeynep lists three measurements, and they are those that the meeting has asked for next year.

The first is a curve of the activity of the catalyst against time, on a real tank and with the real ore, for at least ninety days. The laboratory trials last a week and do not see the poisoning.

The second is determining which step is the slowest with cold tanks: it is done by varying the stirring, as in the module on the probe, and measuring whether the rate changes.

The third is a complete heat balance of the plant with cold tanks, taking account of the exchanger now fed by the residual heat. It is a sum to be done with the instruments of the planet of thermochemistry, and Bakary Traoré has already set it up.

Ingvild points out to the class the structure of the decision: the kinetic sum, which is done in two lines, pointed out a road; the three measurements serve to verify the hypotheses that that sum took for granted. It is the way in which a theoretical prediction becomes a choice of plant.

## Questions {#esercizi}

::: esercizio The gain from the catalyst in the cold [medio]
With a lowering of 15 kilojoules per mole, how many times does the reaction speed up at 273 kelvins?
>>> soluzione
$e^{15{,}000/(8.314 \times 273)} = e^{6.61} \approx 740$ times: more than at 318 kelvins, where the factor is 290.
:::

::: esercizio The equivalent temperature [medio]
By how many degrees would one have to heat, starting from 318 kelvins with $E_a = 64$ kilojoules per mole, to obtain the same factor of 290 as the catalyst?
>>> soluzione
$1/T_2 = 1/318 - (8.314 \times 5.67)/64{,}000 = 2.409 \times 10^{-3}$, that is, $T_2 = 415$ kelvins: almost a hundred degrees more, impossible with an open aqueous solution.
:::
