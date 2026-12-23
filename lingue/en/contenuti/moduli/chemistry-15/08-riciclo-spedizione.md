---
id: m08
titolo: Bring more hydrogen or bring the separator
sottotitolo: A dialogue at the camp of an expedition on {{pianeta}} between the recovery engineer and a technician who has to fit out the mobile unit that obtains water from the ore: the conversion per pass, the hydrogen to load without recycle, the mass of the separator and the point at which the choice is reversed
tipo: dialogo
livello: applica
minuti: 40
luogo: sito:spedizione
concetti: recycle and purge; conversion and selectivity; mass balances; theoretical, actual and percentage yield; orders of magnitude
fonti: R. M. Felder, R. W. Rousseau, Elementary Principles of Chemical Processes, 3rd edition, Wiley, 2005, chapter 4; G. B. Sanders, W. E. Larson, Progress made in lunar in situ resource utilization under NASA’s exploration technology and development program, Journal of Aerospace Engineering 26 (2013) 5-17; Book of the galaxy, chapter “Yield and mass balances”, section “Recycling”
---
## The scene {#scena}

The expedition’s camp is a rigid tent anchored to the rock, three days by rover from {{colonia}}. The team will stay out for a month to map a deposit, and will obtain its drinking water on the spot, by reducing with hydrogen the ore it digs. Yusra Baran, a technician on her first assignment, has to decide what to load on the rover, and Paloma Restrepo is on the link from the control room.

## The dialogue {#dialogo}

**Yusra.** I’ve got the requirement: forty kilograms of water for the month, between drinking, cooking and washing. The mobile unit reduces ilmenite with hydrogen, like the big furnace. How much hydrogen do I load?

**Paloma.** Begin with the stoichiometry. The reaction is $\mathrm{FeTiO_3 + H_2 \rightarrow Fe + TiO_2 + H_2O}$. How many moles of water do you need?

**Yusra.** Forty thousand grams divided by 18.02: about 2220 moles. And so 2220 moles of hydrogen, that is, $2220 \times 2.016$, about 4.5 kilograms.

**Paloma.** That’s the theoretical minimum. Now the point: the mobile unit converts about 25 per cent of the hydrogen at every pass through the bed of ore. The rest comes out at the bottom together with the steam.

**Yusra.** Then, if I throw it away, I have to load four times as much: eighteen kilograms.

**Paloma.** Exactly. The alternative is to fit the separator: it condenses the steam, keeps the water and sends the hydrogen back to the inlet. With a good separation, the hydrogen you load goes back to being the stoichiometric amount, plus a margin.

**Yusra.** How much does the separator weigh?

**Paloma.** Eleven kilograms, including the pump, and it uses about a hundred watts. Do the sum for the two choices.

**Yusra.** Without the separator: eighteen kilograms of hydrogen, plus the cylinders. With the separator: four and a half of hydrogen plus eleven of equipment, that is, fifteen and a half. I save two and a half kilograms. Less than I thought.

**Paloma.** Because the month is short. Try with a three-month expedition, with three times the water.

**Yusra.** Without the separator, fifty-four kilograms of hydrogen. With the separator, thirteen and a half plus eleven: twenty-four and a half. I save thirty kilograms. The separator pays more and more as the mission gets longer.

**Paloma.** It’s the general rule: the recycling equipment has a fixed mass, while the reactant thrown away grows with the duration. There’s a point where the two choices break even. Where is it, in your case?

**Yusra.** The hydrogen saved is three times the stoichiometric requirement, that is, three times 0.112 kilograms for every kilogram of water. To break even with the separator’s eleven kilograms takes... about thirty-three kilograms of water, that is, twenty-five days of mission.

**Paloma.** Right. Below twenty-five days you take hydrogen, above that you take the separator. And remember that there’s the power too: a hundred watts for a month is seventy-two kilowatt-hours, which the generator has to supply.

## The sulfur in the circuit {#pannelli}

**Yusra.** There’s one thing that doesn’t add up. If the hydrogen goes round in circles, at every pass it picks up something from the bed of ore. Dust, perhaps sulfur.

**Paloma.** Excellent question, and it’s the reason why the separator has a purge tap. The sulfur from the sulfides in the ore forms hydrogen sulfide, which doesn’t condense with the water and stays in the circuit. If you don’t remove it, after two weeks the bed is poisoned and the conversion collapses.

**Yusra.** How much do I purge?

**Paloma.** It depends on how much sulfur there is in the ore. Measure it on the spot in the first few days, then set the tap so that as much sulfur goes out as comes in. In the steady state it’s the only condition that matters.

**Yusra.** And with the purge I lose hydrogen too.

**Paloma.** Yes, a small fraction. Load half a kilogram extra and keep count of how much is left in the cylinders: it’s your mass balance in the field.

## The final load {#carico}

| Item | Without separator | With separator |
|---|---|---|
| hydrogen | 18.0 kg | 5.0 kg |
| equipment | 0 | 11.0 kg |
| total | 18.0 kg | 16.0 kg |
| extra power | 0 | 100 W |

Yusra chooses the separator, because the team might prolong its stay by two weeks, and with the separator it would be enough to dig more ore instead of going back to fetch the cylinders. She notes the decision in the operating log with the line that Paloma has suggested to her: the mass of the recycle is fixed, that of the waste grows with time.

## The margin on the conversion {#margine}

**Yusra.** One more question. The 25 per cent per pass is the value from the acceptance test. In the field dust gets into the bed and the ore varies. If the conversion falls to 15, what changes?

**Paloma.** With the separator, little: the untransformed hydrogen comes back, and you produce the same water by making the gas go round more. The flow of the pump changes, going from four to almost seven times the fresh feed, and so does the electricity consumption.

**Yusra.** And without the separator?

**Paloma.** Without the separator the conversion is the yield. At 15 per cent you’d have to load thirty kilograms of hydrogen instead of eighteen, and if you only notice on the spot the mission gets shorter. It’s the decisive argument: the recycle makes the load independent of the conversion, and so immune to a surprise.

**Yusra.** So the separator buys predictability, even before mass.

**Paloma.** Exactly. Write it like that in the report, because it’s the reason why the colony built the recycle even where the sums broke even.

## Questions {#esercizi}

::: esercizio Breaking even [medio]
With a separator of sixteen kilograms and a conversion of 20 per cent per pass, how many kilograms of water make the separator worthwhile?
>>> soluzione
The saving is four times the stoichiometric amount, that is, $4 \times 0.112 = 0.448$ kilograms of hydrogen per kilogram of water. The break-even point is at $16/0.448 \approx 36$ kilograms of water.
:::

::: esercizio Purging the sulfur [medio]
The ore introduces 20 grams of sulfur a day into the circuit as hydrogen sulfide. If in the purged stream the hydrogen sulfide is 2 per cent by mass, how much of the stream has to be purged every day?
>>> soluzione
Twenty grams of sulfur correspond to about 21 grams of hydrogen sulfide; the purged stream is $21/0.02 \approx 1.1$ kilograms a day.
:::

::: esercizio The immune load [medio]
With the separator, how much hydrogen is needed for forty kilograms of water if the conversion falls from 25 to 15 per cent? And without the separator?
>>> soluzione
With the separator it stays the stoichiometric value, 4.5 kilograms plus the margin. Without the separator it takes $4.5/0.15 \approx 30$ kilograms.
:::
