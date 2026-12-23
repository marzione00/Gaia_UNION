---
id: m10
titolo: The lime kiln that did not fire
sottotitolo: A heterogeneous equilibrium against the planet’s air
tipo: caso
livello: applica
minuti: 45
luogo: sito:miniera
concetti: heterogeneous equilibrium; pressure constant; reaction quotient; equilibrium constant; standard Gibbs energy of reaction
fonti: R. H. Petrucci et al., General Chemistry, 11th edition, Pearson, 2017, sections 15-3 and 13-5; M. W. Chase, NIST-JANAF Thermochemical Tables, 4th edition, 1998, entries “CaCO3” and “CaO”; R. S. Boynton, Chemistry and Technology of Lime and Limestone, 2nd edition, Wiley, 1980, chapter 7; Book of the galaxy, chapter “Chemical equilibrium”, section “Heterogeneous equilibria”
c-pco2: pBar*co2
---

## The problem {#problema}

{{colonia}} needs lime for mortars, for correcting the pH of the soils and for capturing the excess carbon dioxide in the living modules. It is obtained by heating calcium carbonate, which abounds on the plateau:

$$\mathrm{CaCO_3(s)} \rightleftharpoons \mathrm{CaO(s)} + \mathrm{CO_2(g)} .$$

The first kiln was built by copying a terrestrial design, with a closed chamber heated to 900 degrees. After eight hours of firing the material extracted was carbonate, practically unchanged. The temperature was the right one, the fuel had been burnt, and the reaction had not taken place.

## The diagnosis {#diagnosi}

Núria Bastida was called in and did a sum that takes up half a page of the register.

The equilibrium constant of the reaction, since there are two pure solids and one gas, is $K_p = p_{\mathrm{CO_2}}$, that is, the pressure of carbon dioxide at equilibrium. From the thermodynamic tables, the standard Gibbs energy of the reaction at 298 kelvins is plus 130.4 kilojoules per mole, with an enthalpy of plus 178.3 and an entropy of plus 160.6 joules per mole per kelvin.

At 900 degrees, that is, 1173 kelvins, one recalculates:

$$\Delta G^\circ = 178{,}300 - 1173 \times 160.6 = -10{,}100 \ \text{J/mol} ,$$

so

$$K_p = \exp\!\left(\frac{10{,}100}{8.314 \times 1173}\right) = 2.8 \ \text{bar} .$$

At 900 degrees the equilibrium pressure of carbon dioxide is 2.8 bars. On Earth, where the air contains 4 ten-thousandths of a bar, the comparison is overwhelming and limestone decomposes without difficulty.

On {{pianeta}} the air contains {{pco2|3}} bars of it. The comparison is still in favour of decomposition, and the margin is much narrower.

## Why, then, the kiln did not fire {#perche}

The narrow margin explains the sensitivity, and the actual cause was found by measuring the atmosphere inside the kiln.

In the closed chamber the carbon dioxide produced by the decomposition accumulated. Starting from the {{pco2|3}} bars of the planet’s air, it was enough to decompose a tiny fraction of the carbonate for the pressure to rise to the 2.8 bars of equilibrium. At that point the quotient equalled the constant, and the reaction stopped.

The quantitative sum confirms it. The chamber had a free volume of 1.8 cubic metres; bringing the partial pressure from 0.238 to 2.8 bars requires

$$n = \frac{\Delta p\,V}{RT} = \frac{2.56\times10^5 \times 1.8}{8.314 \times 1173} = 47.3 \ \text{moles} ,$$

that is, 4.7 kilograms of carbonate decomposed out of a charge of three tonnes. It is 0.16 per cent, invisible to the analysis, and the kiln had arrived at its equilibrium.

## The correction {#correzione}

The first solution was to open the kiln. A terrestrial lime kiln works in countercurrent, with the air crossing the bed and carrying away the carbon dioxide, and the copied design had left out the chimney, judging it superfluous.

Once the kiln is open to the atmosphere, the partial pressure of carbon dioxide in the gas of the chamber cannot exceed the total pressure of the planet, that is, {{pBar|3}} bars. The value is four times smaller than the constant at 900 degrees, and the quotient therefore stays far from equilibrium whatever the flow of the fan.

The kiln, open and with a modest draught, began to fire. The yield remained low, however: after eight hours the heart of the largest blocks was still carbonate, and the analysis gave a conversion of sixty-two per cent instead of the ninety-five required.

## The front inside the block {#fronte}

The second diagnosis concerns what happens inside a block of limestone instead of in the chamber.

The decomposition begins at the surface and advances towards the inside, leaving behind it a porous layer of oxide. The carbon dioxide produced at the front has to cross that layer to get out, and the crossing requires a difference in pressure. At the front, therefore, the partial pressure is higher than in the chamber, and the thicker the layer to be crossed, the higher it is.

When the pressure at the front reaches the constant, the front stops, and the block is left with an intact core. The measurement on sectioned blocks gave, at 900 degrees, a core seven centimetres in diameter in the twenty-centimetre blocks, in agreement with a pressure at the front close to 2.8 bars.

## The final choice {#scelta}

Two remedies were possible: reducing the size of the pieces, or raising the temperature.

Reducing the size shortens the path of the gas, and costs one more crushing and a greater pressure drop in the bed. Raising the temperature increases the constant, widening the margin between the pressure at the front and the equilibrium value. At 1000 degrees, that is, 1273 kelvins,

$$\Delta G^\circ = 178{,}300 - 1273 \times 160.6 = -26{,}100 \ \text{J/mol} ,$$

from which $K_p = \exp(26{,}100/(8.314 \times 1273)) = 11.8$ bars, four times the value at 900 degrees.

The present kiln adopts both remedies in part: it works at 1010 degrees, with the size reduced to ten centimetres and a fan of 0.9 cubic metres per minute, and produces 1.2 tonnes of lime per day with a conversion of ninety-seven per cent. The fuel consumption is eighteen per cent higher than that foreseen by the original design, and this is what the correction has cost.

The register closes the page with Núria’s observation: the terrestrial design worked because the Earth’s air is almost free of carbon dioxide and its total pressure is one and a half times the local one, and those were assumptions about which the design was silent. Unstated assumptions are the ones we pay for.

## Questions {#esercizi}

::: esercizio The constant of the heterogeneous equilibrium [base]
Why does the constant of this reaction contain only the pressure of the carbon dioxide?
>>> soluzione
Because the carbonate and the oxide are pure solids, whose activity is one by definition of the standard state. Only the gaseous or dissolved species therefore remain in the constant.
:::

::: esercizio The fraction that is enough [medio]
Why was it enough to decompose 0.16 per cent of the charge to stop the kiln?
>>> soluzione
Because the free volume of the kiln is small compared with the charge, so a few tens of moles of gas are enough to bring the partial pressure to the equilibrium value. Once that value is reached the quotient equals the constant and the reaction stops.
:::

::: esercizio The temperature chosen [avanzato]
Calculate $K_p$ at 1100 degrees and check that the margin grows further.
>>> soluzione
At 1373 kelvins, $\Delta G^\circ = 178{,}300 - 1373 \times 160.6 = -42{,}200$ J/mol, so $K_p = \exp(42{,}200/(8.314 \times 1373)) = 40.4$ bars. The margin over the 0.238 bars of the air is more than a hundred and fifty times.
:::

::: esercizio The unstated assumption [medio]
Which assumption did the terrestrial design contain without declaring it, and how could it have been discovered earlier?
>>> soluzione
That the air contains a negligible quantity of carbon dioxide. It would have been discovered by comparing the reaction quotient in the local conditions with the constant, that is, by doing the sum before building.
:::
