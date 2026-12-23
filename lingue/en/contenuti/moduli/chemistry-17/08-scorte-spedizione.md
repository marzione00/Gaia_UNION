---
id: m08
titolo: How long a reactant lasts
sottotitolo: A dialogue at the camp of an expedition on {{pianeta}} between the head of stores and a young technician who has to decide how much reagent to load: first-order decay, the half-life that changes with the storage temperature, and the difference between taking more of it and keeping it cold
tipo: dialogo
livello: applica
minuti: 40
luogo: sito:spedizione
concetti: first-order reactions; half-life; rate constant; factors that change the rate; orders of magnitude
fonti: P. Atkins, J. de Paula, Physical Chemistry, 11th edition, Oxford University Press, 2018, chapter 17B; ICH, Stability Testing of New Drug Substances and Products Q1A(R2), 2003, sections 2.1 and 2.2; J. E. House, Principles of Chemical Kinetics, 2nd edition, Academic Press, 2007, chapter 2; Book of the galaxy, chapter “Reaction rate”, section “First-order reactions”
c-tc: Tc
---
## The scene {#scena}

The expedition’s camp is a rigid module anchored to the rock, four days by rover from {{colonia}}. The team will stay out for thirty terrestrial days to map a fault, and takes with it a reagent that serves to fix the samples as soon as they are taken. The reagent decomposes by itself, slowly, and Teodor, a technician on his first assignment, has to decide how much of it to load. Saoirse Bannon follows him over the link from the colony.

## The dialogue {#dialogo}

**Teodor.** I need two hundred millilitres of active reagent on the last day. The data sheet says that it decomposes by first order, with a half-life of forty days at minus twenty degrees.

**Saoirse.** Good. How much is left after thirty days?

**Teodor.** The constant is $0.693/40 = 0.0173$ per day. In thirty days the factor is $e^{-0.52}$, that is, 0.59: fifty-nine per cent is left.

**Saoirse.** So how much do you load?

**Teodor.** $200/0.59 \approx 340$ millilitres. I’ll take 350.

**Saoirse.** Watch one thing: you need the active reagent on the last day, and so the sum is right. But which case are you keeping it in?

**Teodor.** In the insulated case, with the other liquids, at minus twenty.

**Saoirse.** What if you kept it outside, at the temperature of the surface, {{tc|0}} degrees?

**Teodor.** It would decompose more slowly, because it’s colder. By how much?

**Saoirse.** The data sheet also gives the half-life at minus fifty: two hundred and eighty days, seven times longer.

**Teodor.** Then in thirty days there’d be $e^{-0.693 \times 30/280}$ left, that is, ninety-three per cent. 215 millilitres would be enough instead of 350.

**Saoirse.** A hundred and thirty-five millilitres saved, and a smaller container. Cold, here, is a resource.

## The other side of the coin {#rovescio}

**Teodor.** There’s a problem though. If I keep it outside, when I use it it’s at minus fifty: does it freeze?

**Saoirse.** It freezes at minus thirty-eight. You have to warm it before using it, and every time you warm it you make it decay faster for the time it stays warm.

**Teodor.** How much does one warming cost?

**Saoirse.** At twenty degrees the half-life falls to two days. If you keep it warm for two hours for every use, the factor is $e^{-0.693 \times (2/24)/2}$, that is, 0.971: you lose three per cent at every cycle.

**Teodor.** Ten uses, a quarter of the total. That’s a lot.

**Saoirse.** It’s the sum you have to do: warm a little at a time. Warm only the portion you need, and leave the rest outside.

**Teodor.** Then I’ll divide the 215 millilitres into ten vials of a little over twenty and warm one at a time.

**Saoirse.** Exactly. That way every vial goes through a single warming, and you lose the three per cent once only.

## The final sum {#finale}

| Strategy | Storage | Load needed |
|---|---|---|
| insulated case | −20 °C for 30 days | 350 mL |
| exposed, single vial | −50 °C, ten warmings | 290 mL |
| exposed, ten vials | −50 °C, one warming per vial | 222 mL |

Teodor loads ten vials of 23 millilitres, with a margin of five per cent, and notes in his notebook the sentence that Saoirse repeats to him: a stock is sized on the time it stays warm, instead of on the time it exists.

## Why the first order simplifies everything {#primo}

**Teodor.** A student’s question. Why is the sum so clean?

**Saoirse.** Because the first order has a constant half-life. Every period of storage multiplies what’s left by a factor that depends only on the time and the temperature, and the factors multiply one another. Thirty days in the cold and two hours in the warm give $0.93 \times 0.97$: no need to know how much there was at the beginning.

**Teodor.** And if it were zero-order?

**Saoirse.** Then you’d lose a fixed quantity a day, independent of how much you have, and taking more of it would give you a proportionally longer life. They’re two different worlds, and the reagent’s data sheet always says which of the two.

## The margin and the measurement {#margine}

**Teodor.** I still have a doubt. The half-life on the data sheet is measured in the laboratory, on a sample in a glass vial in the dark. Mine is in a plastic vial inside a case that’s opened ten times.

**Saoirse.** A fair doubt, and it’s the reason why the margin exists. What can change compared with the laboratory?

**Teodor.** The light, if the case stays open. The contact with the plastic, if the material absorbs or catalyses something. The moisture, if air from the greenhouses gets in when the case is opened in the warm.

**Saoirse.** All three, and the third is the worst. Water speeds up the decomposition of this reagent, and a vial opened in a damp room takes up enough moisture to halve its life.

**Teodor.** Then I’ll open the vials outside, in the cold.

**Saoirse.** Where there’s no air at all. Exactly: it’s one of the few things that are easier on this planet than elsewhere.

**Teodor.** So the five per cent margin is enough?

**Saoirse.** If you open the vials outside, yes. When you come back, measure how much active reagent you have left and write it in the register of times: that’s how the next person’s data sheet gets more precise.

**Teodor.** I ought to measure halfway through the expedition too, so I have a point in the middle.

**Saoirse.** Excellent idea. Two points and a first-order law give a constant, and one constant measured in the field is worth more than ten estimated in the laboratory.

## Questions {#esercizi}

::: esercizio The long expedition [medio]
With a half-life of 280 days, how much reagent is needed to have 200 active millilitres after ninety days?
>>> soluzione
The factor is $e^{-0.693 \times 90/280} = e^{-0.223} = 0.80$: it takes $200/0.80 = 250$ millilitres.
:::

::: esercizio The cost of a warming [medio]
How much is lost by keeping the reagent at twenty degrees for eight hours, with a half-life of two days?
>>> soluzione
$e^{-0.693 \times (8/24)/2} = e^{-0.116} = 0.89$: eleven per cent is lost.
:::
