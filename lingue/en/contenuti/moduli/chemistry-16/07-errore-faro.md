---
id: m07
titolo: The ten per cent that went up the flue
sottotitolo: A mistake noted in the register of the lighthouse of {{pianeta}}: the stock of methane calculated with the higher heating value while the stove sends the vapour away, a watch that ended in the cold, and the correction that distinguishes the two numbers that tables give for the same fuel
tipo: errore
livello: base
minuti: 35
luogo: sito:faro
concetti: calorific value of fuels; enthalpy of phase changes; enthalpy and enthalpy change; heat capacity and specific heat
fonti: ISO 1928:2020, Coal and coke - Determination of gross calorific value; Ullmann’s Encyclopedia of Industrial Chemistry, entry “Natural Gas”, Wiley-VCH; M. W. Chase, NIST-JANAF Thermochemical Tables, 4th edition, 1998, entry “H2O”; Book of the galaxy, chapter “Thermochemistry and calorimetry”, sections “Fuels” and “Enthalpy and changes of state”
---
## The note {#annotazione}

The lighthouse that marks the entrance to the valley of {{pianeta}} is manned by turns, with watches of five days, and is heated with a methane stove. The register of two months ago bears, in a nervous hand, a keeper’s note: “Brought 3.6 kilograms of methane for the five days, as calculated. Fuel ran out in the middle of the last night. Inside temperature down to six degrees. Check the calculation.”

Tiago Ferreira takes the page to class, together with the sheet with the keeper’s sum.

## The keeper’s sum {#conto}

The calculation was orderly. The stove uses 420 watts on average; five terrestrial days are 432,000 seconds; the energy needed is therefore 181 megajoules. The keeper divided by the heating value of methane found in the tables, 55.5 megajoules per kilogram, and obtained 3.26 kilograms, rounded up to 3.6 with a margin of ten per cent.

The students go through the steps again and find them all correct. The fault, says Imani Okoro, summoned to the class, lies in the table.

## The two heating values {#due}

Tables give two values for every fuel, and methane has one of 55.5 and one of 50.0 megajoules per kilogram. The difference lies in the state in which the water produced by the combustion is considered:

$$\mathrm{CH_4 + 2\,O_2 \longrightarrow CO_2 + 2\,H_2O} .$$

If the water is counted as liquid, the heat also includes the enthalpy of condensation of the vapour, 44 kilojoules per mole, that is, 88 for the two moles produced: it is the **higher heating value**, 890.5 kilojoules per mole, 55.5 megajoules per kilogram. If the water is counted as vapour, those 88 kilojoules stay in the vapour that leaves by the flue: it is the **lower heating value**, 802.5 kilojoules per mole, 50.0 megajoules per kilogram.

The ratio between the two is 0.90: the vapour carries away ten per cent of the energy of the methane.

## Where the mistake was {#errore}

The lighthouse stove has a natural draught, with a flue that discharges the gases outside, hot and moist: the water leaves as vapour, and the useful energy is that of the lower heating value. The keeper should have divided by 50.0, obtaining 3.62 kilograms, instead of by 55.5. The ten per cent margin was consumed exactly by the vapour, and nights just a little colder than average were enough to finish the stock four hours before the end of the watch.

Imani points out where the fault really was: in the pairing of the sum with the table, that is, in a correct number applied to a stove that works under another condition. Anyone who reads a table has to verify which state of the products it refers to, just as anyone who reads a yield has to verify on which reactant it is calculated.

## The correction {#correzione}

The new rule of the register distinguishes the colony’s three stoves.

| Appliance | Exhaust | Heating value to use |
|---|---|---|
| lighthouse stove | hot gases up the flue | lower, 50.0 MJ kg⁻¹ |
| tunnel boiler | condensation of the flue gases | higher, 55.5 MJ kg⁻¹ |
| camp stove | free gases | lower, 50.0 MJ kg⁻¹ |

The tunnel boiler recovers the vapour on purpose, because the condensed water goes back to the electrolyser: there the higher heating value is the right one, and it is also the reason why that boiler has an efficiency that seems impossible to anyone who compares it with the lower value.

## A common-sense check {#buonsenso}

Tiago proposes to the class a quick check to make before trusting a sum on fuel. One looks at where the vapour ends up. If it leaves by the flue, the useful energy is the lower one; if it is condensed inside the appliance, it is the higher one. For fuels without hydrogen, such as carbon monoxide or pure carbon, the two values coincide, because their combustion forms no water; the check therefore concerns hydrocarbons, alcohols and hydrogen.

Hydrogen itself is the extreme case, because its whole combustion produces water: its higher heating value is 141.8 megajoules per kilogram and the lower 120.0, with a difference of fifteen per cent. Anyone who sized a fuel cell with the wrong value would be out by almost a sixth.

## The final line {#riga}

In the lighthouse register, beneath the nervous note, there is now a line with the calculation done again: 420 watts for five days make 181 megajoules, divided by 50.0 they give 3.62 kilograms, plus a margin of twenty per cent they make 4.4. Beside it, a note by the next keeper: “The margin covers the nights colder than average, and a mistake with a table eats it all up.”

## The same mistake in another place {#altrove}

Imani tells how the same confusion, years ago, had produced a mistake of the opposite sign in the boiler’s register. Whoever compiled the monthly statement used the lower heating value, because it was the one written on the cylinder, and obtained an efficiency of the boiler of 102 per cent, which for months was attributed to an error of the fuel scales.

The efficiency was real. The tunnel boiler condenses the flue gases, and therefore recovers part of the energy of the vapour: referred to the lower heating value, its efficiency really does exceed a hundred per cent, while referred to the higher one it is 92. It is the reason why makers of condensing boilers declare efficiencies of 105 or 108 per cent, numbers that seem impossible and become clear as soon as one reads which of the two values they refer to.

Tiago draws the general rule for the class from it: an efficiency, like a yield, is a ratio, and a ratio without a statement of the denominator is an incomplete number. Since then, in the boiler’s register, every efficiency has had beside it the letter H, for higher, or the letter L, for lower.

## Questions {#esercizi}

::: esercizio The right stock [base]
How much methane is needed for a seven-day watch with a 500-watt stove with an open flue, with a margin of twenty per cent?
>>> soluzione
The energy is $500 \times 7 \times 86{,}400 = 302$ megajoules; divided by 50.0 they give 6.05 kilograms, which with the margin become 7.3.
:::

::: esercizio The vapour from hydrogen [base]
How much energy stays in the vapour when a kilogram of hydrogen burns, if the two heating values are 141.8 and 120.0 megajoules per kilogram?
>>> soluzione
The difference is 21.8 megajoules, 15 per cent of the higher value.
:::

::: esercizio The efficiency wrongly referred [base]
A condensing boiler delivers to the water 52.0 megajoules for every kilogram of methane burnt. What is its efficiency referred to the higher heating value, 55.5? And referred to the lower, 50.0?
>>> soluzione
Referred to the higher it is $52.0/55.5 \approx 94$ per cent; referred to the lower, $52.0/50.0 = 104$ per cent. The same appliance, two numbers: without the denominator the efficiency means nothing.
:::
