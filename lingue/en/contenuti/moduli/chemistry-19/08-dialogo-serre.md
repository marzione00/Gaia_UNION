---
id: m08
titolo: How much carbon dioxide in the greenhouses
sottotitolo: A dialogue about the gas level and about equilibrium with the irrigation water
tipo: dialogo
livello: applica
minuti: 40
luogo: sito:serre
concetti: pressure constant; heterogeneous equilibrium; reaction quotient; equilibrium constant; reaction mixture
fonti: W. Stumm, J. J. Morgan, Aquatic Chemistry, 3rd edition, Wiley, 1996, chapters 4 and 8; R. Sander, Compilation of Henry’s Law Constants, Atmospheric Chemistry and Physics 15 (2015) 4399-4981; R. H. Petrucci et al., General Chemistry, 11th edition, Pearson, 2017, section 15-3; Book of the galaxy, chapter “Chemical equilibrium”, section “Constants in pressure”
---

## The level that falls {#tenore}

**Rohan.** Here’s the problem. In the greenhouses we keep the carbon dioxide at 900 parts per million, which is a good value for the plants, and the sensor drops to 700 by itself in the course of a day. The recirculation is closed, the plants consume, and the difference I top up doesn’t match the consumption figure.

**Nadia.** How much do you top up?

**Rohan.** About forty per cent more than the plants absorb, measured from their growth.

**Nadia.** And where does the rest go?

**Rohan.** That’s what I’d like to know. The greenhouse is tight, I’ve tested it under pressure.

**Nadia.** How much water is there inside?

**Rohan.** In the irrigation tanks, about four cubic metres. Plus the water in the substrate.

**Nadia.** There’s your rest.

## Water as a reservoir {#serbatoio}

**Rohan.** Water absorbs carbon dioxide, I know that. I thought it became saturated and then stopped.

**Nadia.** It becomes saturated with respect to the pressure above it. If you raise the pressure in the gas, the equilibrium shifts and the water takes up some more, until the ratio goes back to what it was. The law is Henry’s: the dissolved concentration is proportional to the partial pressure in the gas.

**Rohan.** So every time I top up, part of it goes into the water.

**Nadia.** And it stays there as long as the pressure in the gas doesn’t fall. Then it comes back. The water is a reservoir, and it fills and empties according to the direction in which you shift the gas.

**Rohan.** How big is this reservoir?

**Nadia.** We can calculate it. Henry’s constant for carbon dioxide at twenty degrees is about 3.4 hundredths of a mole per litre per bar. At 900 parts per million, with a total pressure of {{pBar|3}} bars, the partial pressure is $900\times10^{-6} \times {{pBar|3}} = 6.3\times10^{-4}$ bars.

**Rohan.** Which in water makes?

**Nadia.** $3.4\times10^{-2} \times 6.3\times10^{-4} = 2.1\times10^{-5}$ moles per litre. Over four thousand litres that’s 0.086 moles, or 3.8 grams.

**Rohan.** Three point eight grams. Not much.

**Nadia.** And in the gas, how much is there?

## Comparing the two reservoirs {#confronto}

**Rohan.** The greenhouse has a volume of two hundred and fifty cubic metres. At 900 parts per million and {{pBar|3}} bars...

**Nadia.** Do the sum with the equation of state.

**Rohan.** The partial pressure is $6.3\times10^{-4}$ bars, that is, 63 pascals. The volume 250 cubic metres, the temperature 295 kelvins. $n = pV/(RT) = 63 \times 250/(8.314 \times 295) = 6.4$ moles, that is, 280 grams.

**Nadia.** So there are 280 grams in the gas and 3.8 in the water. The liquid reservoir is a little under one and a half per cent of the gaseous one. It isn’t enough to explain your forty per cent.

**Rohan.** And so?

**Nadia.** So the water in the tanks isn’t pure water. What’s its pH?

**Rohan.** Eight point two. We correct it for the nutrients.

**Nadia.** There we are. At pH 8.2 most of the dissolved carbon is in the form of hydrogencarbonate. Henry’s law governs only the dissolved carbon dioxide, and the hydrogencarbonate comes on top.

## The sum redone with the pH {#ph}

**Nadia.** The first dissociation of carbonic acid has a constant of $4.3\times10^{-7}$. The ratio between hydrogencarbonate and dissolved carbon dioxide is $K/[\mathrm{H^+}]$, and at pH 8.2 the hydrogen ion is $6.3\times10^{-9}$ molar.

**Rohan.** So the ratio is $4.3\times10^{-7}/6.3\times10^{-9} = 68$.

**Nadia.** Sixty-eight times more hydrogencarbonate than dissolved carbon dioxide. Your liquid reservoir is multiplied by sixty-nine.

**Rohan.** Two hundred and sixty grams. Almost as much as the gas.

**Nadia.** And this explains the forty per cent, and also why the greenhouse settles on a new value after a few days instead of falling for ever. The reservoir fills up and then stops.

**Rohan.** Can I use it to my advantage?

**Nadia.** You can. Lower the pH of the tanks to seven and the reservoir shrinks by a factor of thirteen, because the ratio of hydrogencarbonate to carbon dioxide falls to 4.3. The level in the gas becomes much easier to hold, and the topping up falls.

**Rohan.** The plants prefer eight point two.

**Nadia.** Then keep the pH and accept the topping up, knowing where it goes. That was the question.

## What changed in the greenhouses {#cambio}

Rohan changed two things. The first was the moment of the topping up, moved to the early morning, when the plants begin to consume: the carbon dioxide let in is used before it has time to equilibrate with the water.

The second was covering the irrigation tanks with floating panels, which reduce the exchange surface by four fifths. Equilibrium with the water is reached all the same, and takes days instead of hours, so that the daily cycle of the greenhouse barely touches it.

The consumption of carbon dioxide for topping up fell by twenty-eight per cent, and the equilibrium register gives the number with Rohan’s note: the hidden reservoir was in the water, and we have learnt to keep it closed instead of filling it every day.

## Questions {#esercizi}

::: esercizio The liquid reservoir [medio]
Why does the pH of the water change the quantity of carbon dioxide that it can absorb?
>>> soluzione
Because only the dissolved carbon dioxide obeys Henry’s law, and part of it turns into hydrogencarbonate. At high pH the equilibrium favours the hydrogencarbonate, so the total carbon absorbed grows far beyond the value given by Henry’s law alone.
:::

::: esercizio The ratio at pH 7 [medio]
What is the ratio between hydrogencarbonate and dissolved carbon dioxide at pH 7.0, with $K = 4.3\times10^{-7}$?
>>> soluzione
$[\mathrm{H^+}] = 10^{-7}$, so the ratio is $4.3\times10^{-7}/10^{-7} = 4.3$, that is, sixteen times less than at pH 8.2.
:::

::: esercizio The floating panels [avanzato]
The panels reduce the exchange surface without changing the equilibrium constant. Why do they work, then?
>>> soluzione
Because they slow down the attainment of equilibrium. The final composition would stay the same, and the daily cycle of the greenhouse is faster than the new equilibration time, so the water has no time to exchange significant quantities.
:::
