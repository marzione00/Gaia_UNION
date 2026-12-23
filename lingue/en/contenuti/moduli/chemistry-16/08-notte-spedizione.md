---
id: m08
titolo: How much fuel for one night
sottotitolo: A dialogue at the camp of an expedition on {{pianeta}} between the head of fuels and a young geologist who has to prepare the load: the power lost by the tent, the twenty-two hours of night, the comparison between burning methane and heating with batteries, and the stones that warm up by day to give back heat by night
tipo: dialogo
livello: applica
minuti: 40
luogo: sito:spedizione
concetti: calorific value of fuels; heat capacity and specific heat; heat and work; enthalpy and enthalpy change; orders of magnitude
fonti: ASHRAE Handbook, Fundamentals, 2021, chapter 18; Ullmann’s Encyclopedia of Industrial Chemistry, entry “Natural Gas”, Wiley-VCH; D. R. Lide (ed.), CRC Handbook of Chemistry and Physics, 85th edition, CRC Press, 2004, section 12; Book of the galaxy, chapter “Thermochemistry and calorimetry”, sections “Heat and heat capacity” and “Fuels”
c-notte: dayH/2
---
## The scene {#scena}

The camp is a rigid tent anchored to the rock, two days by rover from {{colonia}}. The team will stay out for ten days on a survey, and Borna, a geologist on his first assignment, is preparing the load under the supervision of Eleni Vasilakis, on the link from the colony. The difficulty is the night: the day on {{pianeta}} lasts about {{dayH|0}} hours, and the night, with it, lasts about {{notte|0}}.

## The dialogue {#dialogo}

**Borna.** The tent’s manual gives a heat-losing surface of twenty square metres and a coefficient of 1.5 watts per square metre per kelvin. We want eighteen degrees inside, and at night outside it gets to minus twenty-two.

**Eleni.** Begin with the power. What’s the jump in temperature?

**Borna.** Forty kelvins. So $1.5 \times 20 \times 40 = 1200$ watts.

**Eleni.** A household radiator. And for a whole night?

**Borna.** Twenty-two hours are 79,200 seconds: 95 megajoules.

**Eleni.** Good. Now translate it into methane. The tent’s stove discharges its gases outside.

**Borna.** Then I use the lower heating value, 50 megajoules per kilogram. That’s 1.9 kilograms a night. For ten days, that is, five nights of the planet, about ten kilograms.

**Eleni.** Plus the efficiency of the stove, which isn’t one.

**Borna.** At 85 per cent they become 11.2 kilograms. Less than I feared.

**Eleni.** Methane is an energy-dense fuel, and that’s the reason why the colony produces it. Now compare it with the other possibility: heating with the current from the batteries.

**Borna.** Ninety-five megajoules are 26 kilowatt-hours. Our batteries weigh about five kilograms per kilowatt-hour, so a hundred and thirty kilograms for a single night. Impossible.

**Eleni.** That’s why we carry a fuel. A kilogram of methane is worth, as thermal energy, about seventy kilograms of battery. We carry electricity for the motors and the instruments, where it’s really needed.

## The stones {#pietre}

**Borna.** In the manual there’s a note on heat storage. It says to warm stones in the sun during the day and keep them inside the tent at night. Is it worth it?

**Eleni.** Do the sum. Granite has a specific heat of 0.79 joules per gram per kelvin. A hundred kilograms of stones warmed by sixty degrees, how much do they give back?

**Borna.** $100{,}000 \times 0.79 \times 60$, that is, 4.7 megajoules. Five per cent of the night.

**Eleni.** And how much do they weigh?

**Borna.** A hundred kilograms for five per cent. The equivalent methane weighs a hundred grams.

**Eleni.** So?

**Borna.** The stones are collected on the spot. They add nothing to the load, and a good deal to the work of whoever moves them.

**Eleni.** Exactly, and that’s the reason why the note exists. Storing heat in stones pays when the material is already there, never when it has to be carried. The same goes for water: a fifty-litre drum heated to fifty degrees gives back, as it cools to twenty, a little over six megajoules, and you’re taking the drum anyway for drinking.

## The air in the tent {#aria}

**Borna.** One last thing. When I open the door, how much do I lose?

**Eleni.** The air of {{pianeta}} is dense: at a pressure of {{pBar|1}} bars, a cubic metre weighs more than four and a half kilograms. If you change eight cubic metres of air, how much energy does it take to warm it by forty degrees?

**Borna.** Thirty-seven kilograms of air, with a specific heat of about one: 1.5 megajoules. An open door costs me the equivalent of twenty minutes of stove.

**Eleni.** And on a planet with the Earth’s air it would cost you a quarter of that. The tent’s double door is no luxury.

## The final load {#carico}

| Item | Mass |
|---|---|
| methane for five nights | 11.2 kg |
| margin of twenty per cent | 2.2 kg |
| cylinders and stove | 9.0 kg |
| thermal total | 22.4 kg |

Borna notes in his notebook the sentence that Eleni repeats to him on every expedition: the first question is always how many watts, the second how many hours, and only the third which fuel.

## The margin and the real cold {#margine}

**Borna.** One last check. The manual gives minus twenty-two degrees as the average night minimum. What if one night went down to minus thirty-five?

**Eleni.** Do the sum again with the right jump.

**Borna.** The jump becomes fifty-three kelvins instead of forty: the power rises to 1590 watts and the night costs 126 megajoules, that is, 2.5 kilograms of methane instead of 1.9. Thirty per cent more.

**Eleni.** And that’s the reason for the margin of twenty per cent, which covers almost three exceptional nights out of five. If the forecast gives a cold spell, the margin goes up to forty.

**Borna.** I can also lower the inside temperature.

**Eleni.** Of course, and it’s the most effective lever, because the consumption is proportional to the jump. Going down from eighteen to fourteen degrees reduces the jump from forty to thirty-six: ten per cent less methane, at the price of sleeping with your clothes on. On an expedition people do it.

**Borna.** And insulating the tent better?

**Eleni.** It’s the best lever, because it acts on the coefficient, and it’s decided when the tent is built instead of the evening before leaving. The double skin supplied with it brings the coefficient from 1.5 to 1.1 watts per square metre per kelvin: a quarter less methane for every night.

## Questions {#esercizi}

::: esercizio The larger tent [medio]
A tent with a heat-losing surface of thirty square metres and the same coefficient, with a jump of thirty kelvins, how much methane does it use in a night of {{pianeta}}, with a stove at 85 per cent?
>>> soluzione
The power is $1.5 \times 30 \times 30 = 1350$ watts; in twenty-two hours that is 107 megajoules, that is, $107/(50 \times 0.85) \approx 2.5$ kilograms.
:::

::: esercizio Storing heat in water [medio]
How much water would be needed, heated to fifty degrees and cooled to twenty, to cover half of the 95-megajoule night?
>>> soluzione
$47.5 \times 10^6/(4186 \times 30) \approx 378$ kilograms: a mass impossible to carry.
:::
